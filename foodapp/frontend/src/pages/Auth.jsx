// pages/Auth.jsx - Login and Register tabs
import { useState }        from 'react'
import { useNavigate }     from 'react-router-dom'
import { useAuth }         from '../context/AuthContext'
import toast               from 'react-hot-toast'

export default function Auth() {
  const [tab,      setTab]      = useState('login')   // 'login' | 'register'
  const [form,     setForm]     = useState({ name: '', email: '', password: '', phone: '' })
  const { login, register, loading } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    let result
    if (tab === 'login') {
      result = await login(form.email, form.password)
    } else {
      result = await register(form.name, form.email, form.password, form.phone)
    }
    if (result.success) {
      toast.success(tab === 'login' ? 'Welcome back! 👋' : 'Account created! 🎉')
      navigate('/')
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Card */}
        <div className="card p-8">
          {/* Logo */}
          <div className="text-center mb-6">
            <span className="text-4xl">🍔</span>
            <h2 className="text-2xl font-bold text-white mt-2">
              {tab === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {tab === 'login' ? 'Sign in to order food' : 'Join FoodApp today'}
            </p>
          </div>

          {/* Tab switcher */}
          <div className="flex rounded-xl bg-dark-600 p-1 mb-6">
            {['login', 'register'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all
                  ${tab === t ? 'bg-brand text-white' : 'text-gray-400 hover:text-white'}`}
              >
                {t === 'login' ? 'Login' : 'Register'}
              </button>
            ))}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Full Name</label>
                <input
                  className="input"
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Email</label>
              <input
                className="input"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Password</label>
              <input
                className="input"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
            {tab === 'register' && (
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Phone (optional)</label>
                <input
                  className="input"
                  type="tel"
                  name="phone"
                  placeholder="+91 9999999999"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? 'Please wait...'
                : tab === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Demo credentials hint */}
          {tab === 'login' && (
            <p className="text-gray-600 text-xs text-center mt-4">
              No account? Switch to Register tab above.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
