import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, ChefHat, LogOut, User, Search, BarChart2, Home, PlusCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import ThemeToggle from './ThemeToggle'
import toast from 'react-hot-toast'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSignOut = async () => {
    await signOut()
    toast.success('Signed out successfully')
    navigate('/')
    setMobileOpen(false)
  }

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard', icon: Home },
    { to: '/search', label: 'Find PGs', icon: Search },
    { to: '/compare', label: 'Compare', icon: BarChart2 },
    { to: '/write-review', label: 'Write Review', icon: PlusCircle },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-red-500 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <ChefHat size={18} className="text-white" />
            </div>
            <div>
              <span className="text-lg font-black gradient-text">FoodTruth</span>
              <div className="text-[10px] text-gray-400 dark:text-gray-500 -mt-1 font-medium leading-none">Hostel Food Ratings</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {user && navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(to)
                    ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/profile"
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all group"
                >
                  <img
                    src={profile?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'U')}&background=f97316&color=fff`}
                    alt={profile?.name}
                    className="w-8 h-8 rounded-full ring-2 ring-brand-200 dark:ring-brand-800 group-hover:ring-brand-400 transition-all"
                  />
                  <div>
                    <div className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-none">{profile?.name?.split(' ')[0] || 'User'}</div>
                    <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{profile?.role === 'parent' ? '👨‍👩‍👧 Parent' : '🎓 Student'}</div>
                  </div>
                </Link>
                <button
                  onClick={handleSignOut}
                  className="p-2 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                  title="Sign out"
                >
                  <LogOut size={17} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth?mode=login" className="btn-secondary text-sm py-2 px-4">Sign In</Link>
                <Link to="/auth?mode=signup" className="btn-primary text-sm py-2 px-4">Sign Up Free</Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle compact />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 animate-slide-up">
          <div className="px-4 py-3 space-y-1">
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800"
                  onClick={() => setMobileOpen(false)}
                >
                  <img
                    src={profile?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'U')}&background=f97316&color=fff`}
                    alt={profile?.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{profile?.name || 'User'}</div>
                    <div className="text-xs text-gray-500">{profile?.email}</div>
                  </div>
                </Link>
                <div className="border-t border-gray-100 dark:border-gray-800 pt-2 mt-2">
                  {navLinks.map(({ to, label, icon: Icon }) => (
                    <Link
                      key={to}
                      to={to}
                      className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive(to)
                          ? 'bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon size={18} />
                      {label}
                    </Link>
                  ))}
                </div>
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-3 px-3 py-3 w-full rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2 py-2">
                <Link to="/auth?mode=login" className="btn-secondary text-sm text-center" onClick={() => setMobileOpen(false)}>Sign In</Link>
                <Link to="/auth?mode=signup" className="btn-primary text-sm text-center" onClick={() => setMobileOpen(false)}>Sign Up Free</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
