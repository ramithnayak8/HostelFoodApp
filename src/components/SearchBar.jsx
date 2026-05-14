import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin, X, Loader2 } from 'lucide-react'
import { colleges } from '../data/mockData'

export default function SearchBar({ size = 'md', placeholder = 'Search by college, area or city...' }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const filtered = query.length > 1
    ? colleges.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.city.toLowerCase().includes(query.toLowerCase()) ||
        c.area.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  const handleSearch = (term) => {
    setLoading(true)
    setTimeout(() => {
      navigate(`/search?q=${encodeURIComponent(term || query)}`)
      setQuery('')
      setFocused(false)
      setLoading(false)
    }, 300)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && query.trim()) handleSearch()
    if (e.key === 'Escape') { setFocused(false); inputRef.current?.blur() }
  }

  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('[data-searchbar]')) setFocused(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isLg = size === 'lg'

  return (
    <div className="relative w-full" data-searchbar>
      <div className={`flex items-center gap-3 ${isLg ? 'px-5 py-4' : 'px-4 py-3'} bg-white dark:bg-gray-800 border-2 ${focused ? 'border-brand-400 shadow-lg shadow-brand-100/50 dark:shadow-brand-900/30' : 'border-gray-200 dark:border-gray-700'} rounded-2xl transition-all duration-200`}>
        {loading ? (
          <Loader2 size={isLg ? 22 : 18} className="text-brand-500 animate-spin flex-shrink-0" />
        ) : (
          <Search size={isLg ? 22 : 18} className="text-gray-400 dark:text-gray-500 flex-shrink-0" />
        )}
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${isLg ? 'text-base' : 'text-sm'}`}
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
            <X size={16} />
          </button>
        )}
        <button
          onClick={() => query.trim() && handleSearch()}
          className="btn-primary text-sm py-2 px-4 hidden sm:flex items-center gap-1.5"
        >
          Search
        </button>
      </div>

      {/* Dropdown suggestions */}
      {focused && (filtered.length > 0 || query.length > 1) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
          {filtered.length > 0 ? (
            <>
              <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Suggestions</span>
              </div>
              {filtered.map((c, i) => (
                <button
                  key={i}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                  onClick={() => handleSearch(c.name)}
                >
                  <div className="w-8 h-8 bg-brand-100 dark:bg-brand-900/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} className="text-brand-500" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-800 dark:text-gray-200">{c.name}</div>
                    <div className="text-xs text-gray-400 dark:text-gray-500">{c.area}, {c.city}</div>
                  </div>
                </button>
              ))}
            </>
          ) : (
            <div className="px-4 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
              Press Enter to search for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  )
}
