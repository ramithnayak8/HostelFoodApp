import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle({ compact = false }) {
  const { isDark, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      className={`relative flex items-center gap-2 ${
        compact
          ? 'p-2 rounded-xl'
          : 'px-3 py-2 rounded-xl'
      } bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 group`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div className="relative w-10 h-5 bg-gray-300 dark:bg-brand-500 rounded-full transition-colors duration-300">
        <div
          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${
            isDark ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </div>
      {!compact && (
        <span className="text-sm font-medium text-gray-600 dark:text-gray-300 w-4">
          {isDark ? <Moon size={15} /> : <Sun size={15} />}
        </span>
      )}
    </button>
  )
}
