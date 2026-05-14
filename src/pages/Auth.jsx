import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { ChefHat, Eye, EyeOff, Loader2, GraduationCap, Users, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Auth() {
  const [params] = useSearchParams()
  const [mode, setMode] = useState(params.get('mode') === 'signup' ? 'signup' : 'login')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    college: '',
    role: 'student',
  })

  const { signUp, signIn, user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) navigate('/dashboard')
  }, [user, navigate])

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (mode === 'signup') {
        if (!form.name.trim()) return toast.error('Please enter your name')
        if (form.password.length < 6) return toast.error('Password must be at least 6 characters')

        const { error } = await signUp(form)
        if (error) throw error

        toast.success(`Welcome to FoodTruth, ${form.name.split(' ')[0]}! 🎉`, { duration: 4000 })
        navigate('/dashboard')
      } else {
        const { error } = await signIn({ email: form.email, password: form.password })
        if (error) throw error

        toast.success('Welcome back!')
        navigate('/dashboard')
      }
    } catch (err) {
      toast.error(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Back link */}
      <div className="p-4">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors">
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-brand-500 to-red-500 rounded-2xl shadow-xl mb-4">
              <ChefHat size={28} className="text-white" />
            </div>
            <h1 className="text-2xl font-black text-gray-900 dark:text-white">FoodTruth</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
              {mode === 'signup' ? 'Create your free account' : 'Welcome back'}
            </p>
          </div>

          {/* Card */}
          <div className="card p-8">
            {/* Tabs */}
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-xl p-1 mb-6">
              {[
                { key: 'login', label: 'Sign In' },
                { key: 'signup', label: 'Sign Up' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setMode(key)}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    mode === key
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="label block mb-1.5">Full Name</label>
                  <input
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Rahul Sharma"
                    className="input-field"
                  />
                </div>
              )}

              <div>
                <label className="label block mb-1.5">Email Address</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="rahul@college.edu"
                  className="input-field"
                />
              </div>

              <div>
                <label className="label block mb-1.5">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="Min. 6 characters"
                    className="input-field pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {mode === 'signup' && (
                <>
                  <div>
                    <label className="label block mb-1.5">College / University (optional)</label>
                    <input
                      name="college"
                      type="text"
                      value={form.college}
                      onChange={handleChange}
                      placeholder="Delhi University"
                      className="input-field"
                    />
                  </div>

                  <div>
                    <label className="label block mb-1.5">I am a...</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'student', label: 'Student', icon: GraduationCap, desc: 'Living in / looking for a hostel' },
                        { value: 'parent', label: 'Parent', icon: Users, desc: 'Checking options for my child' },
                      ].map(({ value, label, icon: Icon, desc }) => (
                        <label
                          key={value}
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            form.role === value
                              ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20'
                              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                          }`}
                        >
                          <input
                            type="radio"
                            name="role"
                            value={value}
                            checked={form.role === value}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          <Icon size={22} className={form.role === value ? 'text-brand-500' : 'text-gray-400 dark:text-gray-500'} />
                          <span className={`text-sm font-semibold ${form.role === value ? 'text-brand-600 dark:text-brand-400' : 'text-gray-700 dark:text-gray-300'}`}>{label}</span>
                          <span className="text-[11px] text-gray-400 dark:text-gray-500 text-center leading-tight">{desc}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 mt-2 py-3.5"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : mode === 'signup' ? (
                  'Create Account'
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
              {mode === 'signup' ? (
                <>Already have an account?{' '}
                  <button onClick={() => setMode('login')} className="text-brand-500 hover:text-brand-600 font-semibold">Sign in</button>
                </>
              ) : (
                <>Don't have an account?{' '}
                  <button onClick={() => setMode('signup')} className="text-brand-500 hover:text-brand-600 font-semibold">Sign up free</button>
                </>
              )}
            </p>
          </div>

          {/* Demo note */}
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
            <p className="text-xs text-blue-600 dark:text-blue-400 text-center">
              <strong>Demo mode:</strong> Sign up works instantly without email verification. Your profile updates immediately after sign up.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
