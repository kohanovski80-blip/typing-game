import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function HomePage() {
  const { user, loading, signOut } = useAuth()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8 bg-bg text-text dark:bg-bg-dark dark:text-text-dark">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
        Typing Game
      </h1>
      <p className="opacity-70">Тренируй скорость печати на русском и английском</p>

      {!loading && (
        <div className="text-sm opacity-80">
          {user ? (
            <span className="flex items-center gap-2">
              Вы вошли как <b>{user.email}</b>
              <button onClick={signOut} className="text-danger underline">
                Выйти
              </button>
            </span>
          ) : (
            'Вы не вошли'
          )}
        </div>
      )}

      <div className="flex flex-col gap-3 w-72 mt-4">
        <Link
          to="/game"
          className="px-6 py-3 rounded-2xl bg-accent text-white text-center font-semibold hover:bg-accent-hover transition shadow-lg shadow-accent/20"
        >
          ▶ Играть
        </Link>
        <Link
          to="/profile"
          className="px-6 py-3 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-center hover:shadow-md transition"
        >
          👤 Профиль
        </Link>
        <Link
          to="/settings"
          className="px-6 py-3 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-center hover:shadow-md transition"
        >
          ⚙️ Настройки
        </Link>
        <Link
          to="/instructions"
          className="px-6 py-3 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-center hover:shadow-md transition"
        >
          📖 Как играть
        </Link>
        <Link
          to="/leaderboard"
          className="px-6 py-3 rounded-2xl bg-surface dark:bg-surface-dark border border-gray-200 dark:border-gray-700 text-center hover:shadow-md transition"
        >
          🏆 Таблица рекордов
        </Link>
        {!user && (
          <>
            <Link
              to="/login"
              className="px-6 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 text-center hover:bg-surface dark:hover:bg-surface-dark transition"
            >
              Войти
            </Link>
            <Link
              to="/register"
              className="px-6 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 text-center hover:bg-surface dark:hover:bg-surface-dark transition"
            >
              Регистрация
            </Link>
          </>
        )}
      </div>
    </div>
  )
}