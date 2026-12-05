import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAchievements } from '../hooks/useAchievements'
import { ACHIEVEMENTS } from '../data/achievements'
import { supabase } from '../lib/supabase'

const TIER_COLORS: Record<string, string> = {
  bronze: 'from-amber-700 to-amber-500',
  silver: 'from-gray-400 to-gray-300',
  gold: 'from-yellow-500 to-yellow-300',
  platinum: 'from-cyan-400 to-sky-300',
  diamond: 'from-fuchsia-500 to-purple-400',
}

export function ProfilePage() {
  const { totalWords, unlockedIds } = useAchievements()
  const [username, setUsername] = useState('')
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)

  // получаем текущего пользователя
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUserId(session?.user?.id ?? null)
    })
  }, [])

  // подгружаем имя из профиля
  useEffect(() => {
    if (!userId) return
    supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => {
        if (data?.username) setUsername(data.username)
      })
  }, [userId])

    const saveUsername = async () => {
    if (!userId) return
    const name = username.trim()
    if (!name) {
      alert('Имя не может быть пустым')
      return
    }

    setSaving(true)
    setSaved(false)

    // проверка, не занято ли имя другим пользователем
    const { data: existing } = await supabase
      .from('profiles')
      .select('id')
      .ilike('username', name)
      .neq('id', userId)
      .maybeSingle()

    if (existing) {
      setSaving(false)
      alert('Это имя уже занято. Выбери другое.')
      return
    }

    const { error } = await supabase
      .from('profiles')
      .update({ username: name })
      .eq('id', userId)

    setSaving(false)
    if (error) {
      if (error.code === '23505') {
        alert('Это имя уже занято. Выбери другое.')
      } else {
        alert('Ошибка: ' + error.message)
      }
    } else {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text dark:bg-bg-dark dark:text-text-dark p-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Профиль</h1>
          <Link
            to="/"
            className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 text-sm"
          >
            ← На главную
          </Link>
        </div>

        {/* Имя */}
        <div className="p-4 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 space-y-2">
          <div className="font-semibold">Имя в лидерборде</div>
          <div className="flex gap-2">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Например, kohanovski"
              maxLength={20}
              className="flex-1 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-bg dark:bg-bg-dark outline-none focus:border-accent"
            />
            <button
              onClick={saveUsername}
              disabled={saving || !userId}
              className="px-4 py-2 rounded-lg bg-accent text-white font-semibold disabled:opacity-50"
            >
              {saving ? '...' : saved ? '✓' : 'Сохранить'}
            </button>
          </div>
          {!userId && (
            <div className="text-sm text-danger">
              Войдите, чтобы сохранить имя.
            </div>
          )}
        </div>

        {/* Статистика */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700">
            <div className="text-sm opacity-70">Всего слов напечатано</div>
            <div className="text-4xl font-bold mt-2">{totalWords}</div>
          </div>
          <div className="p-6 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700">
            <div className="text-sm opacity-70">Достижений открыто</div>
            <div className="text-4xl font-bold mt-2">
              {unlockedIds.length} / {ACHIEVEMENTS.length}
            </div>
          </div>
        </div>

        {/* Достижения */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Достижения</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ACHIEVEMENTS.map((a) => {
              const unlocked = totalWords >= a.threshold
              const progress = Math.min(100, Math.round((totalWords / a.threshold) * 100))
              return (
                <div
                  key={a.id}
                  className={`p-4 rounded-2xl border transition ${
                    unlocked
                      ? 'border-transparent bg-gradient-to-br text-white ' + TIER_COLORS[a.tier]
                      : 'border-gray-200 dark:border-gray-700 bg-surface dark:bg-surface-dark opacity-80'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl ${unlocked ? '' : 'grayscale opacity-60'}`}>
                      {a.icon}
                    </span>
                    <div className="flex-1">
                      <div className="font-bold">{a.title}</div>
                      <div className="text-xs opacity-80">{a.description}</div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="h-2 rounded-full bg-black/20 overflow-hidden">
                      <div
                        className={`h-full ${unlocked ? 'bg-white/80' : 'bg-accent'}`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="text-xs mt-1 opacity-80">
                      {Math.min(totalWords, a.threshold)} / {a.threshold}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
              {/* Опасная зона */}
        <div className="p-4 rounded-2xl border border-danger/50 space-y-2">
          <div className="font-semibold text-danger">Опасная зона</div>
          <div className="text-sm opacity-70">
            Удаление аккаунта необратимо: пропадут профиль, прогресс и результаты.
          </div>
          <button
            onClick={async () => {
              if (!confirm('Удалить аккаунт навсегда? Это действие необратимо.')) return
              const { error } = await supabase.rpc('delete_my_account')
              if (error) {
                alert('Ошибка удаления: ' + error.message)
                return
              }
              await supabase.auth.signOut()
              window.location.href = '/'
            }}
            className="px-4 py-2 rounded-lg bg-danger text-white font-semibold hover:opacity-90 transition"
          >
            Удалить аккаунт
          </button>
        </div>
    </div>
  )
}