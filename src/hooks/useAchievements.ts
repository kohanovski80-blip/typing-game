import { useCallback, useEffect, useRef, useState } from 'react'
import { ACHIEVEMENTS } from '../data/achievements'
import { supabase } from '../lib/supabase'

const STORAGE_KEY = 'typing-game-total-words'
const SYNC_DEBOUNCE_MS = 2000

function loadLocal(): number {
  const raw = localStorage.getItem(STORAGE_KEY)
  const n = raw ? parseInt(raw, 10) : 0
  return Number.isFinite(n) ? n : 0
}

export function useAchievements() {
  const [totalWords, setTotalWords] = useState<number>(() => loadLocal())
  const [newlyUnlocked, setNewlyUnlocked] = useState<string[]>([])
  const [userId, setUserId] = useState<string | null>(null)

  const syncTimerRef = useRef<number | null>(null)
  const pendingValueRef = useRef<number | null>(null)

  // следим за пользователем
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user?.id ?? null)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setUserId(session?.user?.id ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  // при логине — подтянуть облачное значение
  useEffect(() => {
    if (!userId) return
    let cancelled = false
    ;(async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('total_words')
        .eq('id', userId)
        .maybeSingle()

      if (cancelled) return
      if (error) {
        console.error('profiles select error:', error)
        return
      }

      if (!data) {
        const local = loadLocal()
        await supabase.from('profiles').insert({ id: userId, total_words: local })
        setTotalWords(local)
      } else {
        setTotalWords(data.total_words)
        localStorage.setItem(STORAGE_KEY, String(data.total_words))
      }
    })()
    return () => { cancelled = true }
  }, [userId])

  // локальное сохранение всегда
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(totalWords))
  }, [totalWords])

  // отправка в облако с дебаунсом
  const flushToCloud = useCallback(
    async (value: number) => {
      if (!userId) return
      const { error } = await supabase
        .from('profiles')
        .update({ total_words: value, updated_at: new Date().toISOString() })
        .eq('id', userId)
      if (error) console.error('profiles update error:', error)
    },
    [userId]
  )

  const scheduleSync = useCallback(
    (value: number) => {
      pendingValueRef.current = value
      if (syncTimerRef.current !== null) return
      syncTimerRef.current = window.setTimeout(() => {
        syncTimerRef.current = null
        const v = pendingValueRef.current
        pendingValueRef.current = null
        if (v !== null) flushToCloud(v)
      }, SYNC_DEBOUNCE_MS)
    },
    [flushToCloud]
  )

  const addWords = useCallback(
    (n: number) => {
      if (n <= 0) return
      setTotalWords((prev) => {
        const next = prev + n
        const before = ACHIEVEMENTS.filter((a) => prev >= a.threshold).map((a) => a.id)
        const after = ACHIEVEMENTS.filter((a) => next >= a.threshold).map((a) => a.id)
        const fresh = after.filter((id) => !before.includes(id))
        if (fresh.length > 0) {
          setNewlyUnlocked((cur) => [...cur, ...fresh])
        }
        scheduleSync(next)
        return next
      })
    },
    [scheduleSync]
  )

  /** Принудительно синхронизировать с облаком (например, при Game Over) */
  const flush = useCallback(() => {
    if (syncTimerRef.current !== null) {
      clearTimeout(syncTimerRef.current)
      syncTimerRef.current = null
    }
    const v = pendingValueRef.current
    pendingValueRef.current = null
    if (v !== null) flushToCloud(v)
  }, [flushToCloud])

  const dismissNotification = useCallback((id: string) => {
    setNewlyUnlocked((cur) => cur.filter((x) => x !== id))
  }, [])

  const unlockedIds = ACHIEVEMENTS.filter((a) => totalWords >= a.threshold).map((a) => a.id)

  return {
    totalWords,
    unlockedIds,
    newlyUnlocked,
    addWords,
    dismissNotification,
    flush,
  }
}