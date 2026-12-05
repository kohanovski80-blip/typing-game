import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)
    try {
      await signUp(email, password)
      setInfo('Готово! Проверь почту для подтверждения (если включено в Supabase).')
      setTimeout(() => navigate('/login'), 2000)
    } catch (err: any) {
      setError(err.message || 'Ошибка регистрации')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg text-text dark:bg-bg-dark dark:text-text-dark p-8">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="text-3xl font-bold text-center mb-6">Регистрация</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-surface dark:bg-surface-dark outline-none focus:border-accent"
        />
        <input
          type="password"
          placeholder="Пароль (мин. 6 символов)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-surface dark:bg-surface-dark outline-none focus:border-accent"
        />

        {error && <div className="text-danger text-sm">{error}</div>}
        {info && <div className="text-success text-sm">{info}</div>}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-accent text-white font-semibold disabled:opacity-50"
        >
          {loading ? 'Создаём...' : 'Зарегистрироваться'}
        </button>

        <div className="text-center text-sm opacity-70">
          Уже есть аккаунт?{' '}
          <Link to="/login" className="text-accent hover:underline">
            Войти
          </Link>
        </div>
        <div className="text-center text-sm">
          <Link to="/" className="opacity-70 hover:underline">
            ← На главную
          </Link>
        </div>
      </form>
    </div>
  )
}