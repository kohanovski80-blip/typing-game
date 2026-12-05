import { Link } from 'react-router-dom'
import { useSettings } from '../hooks/useSettings'
import { supabase } from '../lib/supabase'

export function SettingsPage() {
  const { settings, update, reset } = useSettings()

  return (
    <div className="min-h-screen bg-bg text-text dark:bg-bg-dark dark:text-text-dark p-8">
      <div className="max-w-xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Настройки</h1>
          <Link
            to="/"
            className="px-3 py-1 rounded-lg border border-gray-300 dark:border-gray-600 text-sm"
          >
            ← На главную
          </Link>
        </div>

        {/* Backspace */}
        <label className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 cursor-pointer">
          <div>
            <div className="font-semibold">Разрешать исправления (Backspace)</div>
            <div className="text-sm opacity-70">
              Если выключить — опечатку уже не исправить, слово считается ошибочным
            </div>
          </div>
          <input
            type="checkbox"
            checked={settings.backspaceAllowed}
            onChange={(e) => update('backspaceAllowed', e.target.checked)}
            className="w-5 h-5 accent-accent"
          />
        </label>


        {/* Частота спавна */}
        <div className="p-4 rounded-xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Частота появления слов</div>
            <div className="text-sm opacity-70">×{settings.spawnRate.toFixed(1)}</div>
          </div>
          <input
            type="range"
            min={0.3}
            max={2.5}
            step={0.1}
            value={settings.spawnRate}
            onChange={(e) => update('spawnRate', Number(e.target.value))}
            className="w-full mt-3 accent-accent"
          />
        </div>

        {/* Звуки */}
        <label className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 cursor-pointer">
          <div>
            <div className="font-semibold">Звуки</div>
            <div className="text-sm opacity-70">Нажатия, ошибки, достижения</div>
          </div>
          <input
            type="checkbox"
            checked={settings.soundEnabled}
            onChange={(e) => update('soundEnabled', e.target.checked)}
            className="w-5 h-5 accent-accent"
          />
        </label>

        {/* Сброс настроек */}
        <button
          onClick={reset}
          className="w-full py-2 rounded-xl border border-gray-300 dark:border-gray-600 text-sm"
        >
          Сбросить настройки
        </button>

        {/* Сброс прогресса (локально + облако) */}
        <button
          onClick={async () => {
            if (!confirm('Сбросить общий счётчик слов и все достижения? Это действие необратимо.')) return
            localStorage.removeItem('typing-game-total-words')

            const { data: { session } } = await supabase.auth.getSession()
            const userId = session?.user?.id
            if (userId) {
              await supabase.from('profiles').update({ total_words: 0 }).eq('id', userId)
            }

            window.location.reload()
          }}
          className="w-full py-2 rounded-xl border border-danger text-danger text-sm hover:bg-danger/10 transition"
        >
          Сбросить прогресс (слова и достижения)
        </button>
      </div>
    </div>
  )
}