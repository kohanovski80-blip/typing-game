import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

interface ProfileRow {
  id: string
  total_words: number
  username: string | null
}

interface WpmRow {
  user_id: string
  wpm: number
  score: number
  accuracy: number
  created_at: string
  username: string | null
}

type Tab = 'words' | 'wpm'

export function LeaderboardPage() {
  const [tab, setTab] = useState<Tab>('words')
  const [wordsRows, setWordsRows] = useState<ProfileRow[]>([])
  const [wpmRows, setWpmRows] = useState<WpmRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [myId, setMyId] = useState<string | null>(null)

  // узнаём свой id
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setMyId(session?.user?.id ?? null)
    })
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')

    ;(async () => {
      if (tab === 'words') {
        const { data, error } = await supabase
          .from('profiles')
          .select('id, total_words, username')
          .order('total_words', { ascending: false })
          .limit(50)
        if (cancelled) return
        if (error) setError(error.message)
        else setWordsRows(data ?? [])
      } else {
        const { data, error } = await supabase
          .from('game_results')
          .select('user_id, wpm, score, accuracy, created_at')
          .order('wpm', { ascending: false })
          .limit(200)

        if (cancelled) return
        if (error) {
          setError(error.message)
          setLoading(false)
          return
        }

        const best = new Map<string, WpmRow>()
        for (const r of data ?? []) {
          if (!best.has(r.user_id)) {
            best.set(r.user_id, { ...r, username: null })
          }
        }
        const rows = Array.from(best.values()).slice(0, 50)

        if (rows.length > 0) {
          const ids = rows.map((r) => r.user_id)
          const { data: profiles } = await supabase
            .from('profiles')
            .select('id, username')
            .in('id', ids)
          const nameMap = new Map(profiles?.map((p) => [p.id, p.username]) ?? [])
          for (const r of rows) r.username = nameMap.get(r.user_id) ?? null
        }

        setWpmRows(rows)
      }
      setLoading(false)
    })()

    return () => { cancelled = true }
  }, [tab])

  const myInWords = myId ? wordsRows.some((r) => r.id === myId) : false
  const myInWpm = myId ? wpmRows.some((r) => r.user_id === myId) : false

  return (
    <div className="min-h-screen bg-bg text-text dark:bg-bg-dark dark:text-text-dark p-4 sm:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-2xl sm:text-3xl font-bold">Таблица рекордов</h1>
          <Link
            to="/"
            className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 text-sm"
          >
            ← На главную
          </Link>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setTab('words')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              tab === 'words' ? 'bg-accent text-white' : 'border border-gray-300 dark:border-gray-600'
            }`}
          >
            По словам
          </button>
          <button
            onClick={() => setTab('wpm')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              tab === 'wpm' ? 'bg-accent text-white' : 'border border-gray-300 dark:border-gray-600'
            }`}
          >
            По WPM
          </button>
        </div>

        {loading && <div className="opacity-70">Загрузка...</div>}
        {error && <div className="text-danger">Ошибка: {error}</div>}

        {/* По словам */}
        {!loading && !error && tab === 'words' && (
          <>
            {myId && !myInWords && (
              <div className="p-3 rounded-xl bg-accent/10 text-accent text-sm">
                Тебя пока нет в топ-50. Сыграй ещё, чтобы подняться!
              </div>
            )}
            {wordsRows.length === 0 && (
              <div className="opacity-70">Пока никто не играл. Будь первым!</div>
            )}
            <div className="space-y-2">
              {wordsRows.map((r, i) => {
                const isMe = r.id === myId
                return (
                  <div
                    key={r.id}
                    className={`flex items-center justify-between p-3 sm:p-4 rounded-xl border ${
                      isMe
                        ? 'bg-accent/10 border-accent'
                        : 'bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 text-center font-bold text-lg shrink-0">
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                      </span>
                      <span className="font-medium truncate">
                        {r.username || `Игрок ${r.id.slice(0, 6)}`}
                        {isMe && <span className="ml-2 text-xs opacity-70">(ты)</span>}
                      </span>
                    </div>
                    <span className="font-bold shrink-0">{r.total_words} слов</span>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {/* По WPM */}
        {!loading && !error && tab === 'wpm' && (
          <>
            {myId && !myInWpm && (
              <div className="p-3 rounded-xl bg-accent/10 text-accent text-sm">
                У тебя пока нет завершённых забегов. Сыграй до Game Over — и попадёшь в рейтинг!
              </div>
            )}
            {wpmRows.length === 0 && (
              <div className="opacity-70">Нет результатов. Сыграй забег!</div>
            )}
            <div className="space-y-2">
              {wpmRows.map((r, i) => {
                const isMe = r.user_id === myId
                return (
                  <div
                    key={r.user_id}
                    className={`flex items-center justify-between p-3 sm:p-4 rounded-xl border ${
                      isMe
                        ? 'bg-accent/10 border-accent'
                        : 'bg-surface dark:bg-surface-dark border-gray-200 dark:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 text-center font-bold text-lg shrink-0">
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
                      </span>
                      <span className="font-medium truncate">
                        {r.username || `Игрок ${r.user_id.slice(0, 6)}`}
                        {isMe && <span className="ml-2 text-xs opacity-70">(ты)</span>}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-bold">{r.wpm} WPM</div>
                      <div className="text-xs opacity-70">
                        {r.score} очков · {r.accuracy}%
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </div>
  )
}