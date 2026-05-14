import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X, ChevronDown, Search as SearchIcon, LayoutGrid, LayoutList, MapPin } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import HostelCard from '../components/HostelCard'
import { hostels } from '../data/mockData'

const FOOD_TYPES = ['All', 'Pure Veg', 'Non-Veg', 'Both']
const GENDERS = ['All', 'Boys', 'Girls', 'Co-ed']
const TYPES = ['All', 'PG', 'Hostel']
const CITIES = ['All', 'Delhi', 'Mumbai', 'Bengaluru', 'Pune', 'Jaipur']
const SORT_OPTIONS = [
  { value: 'score', label: 'Food Truth Score' },
  { value: 'rating', label: 'Overall Rating' },
  { value: 'reviews', label: 'Most Reviewed' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
]

export default function Search() {
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [filters, setFilters] = useState({
    city: params.get('city') || 'All',
    foodType: 'All',
    gender: 'All',
    type: 'All',
    minScore: 0,
    maxRent: 20000,
  })
  const [sort, setSort] = useState('score')
  const [showFilters, setShowFilters] = useState(false)
  const [view, setView] = useState('grid')

  useEffect(() => {
    setQuery(params.get('q') || '')
    if (params.get('city')) setFilters(f => ({ ...f, city: params.get('city') }))
  }, [params])

  const filtered = hostels
    .filter(h => {
      if (filters.city !== 'All' && h.city !== filters.city) return false
      if (filters.gender !== 'All' && h.gender !== filters.gender.toLowerCase().replace('co-ed', 'mixed')) return false
      if (filters.type !== 'All' && h.type !== filters.type.toLowerCase()) return false
      if (filters.foodType !== 'All') {
        const map = { 'Pure Veg': 'veg', 'Non-Veg': 'nonveg', 'Both': 'both' }
        if (h.foodType !== map[filters.foodType]) return false
      }
      if (h.foodTruthScore < filters.minScore) return false
      if (h.monthlyRent > filters.maxRent) return false
      if (query) {
        const q = query.toLowerCase()
        return (
          h.name.toLowerCase().includes(q) ||
          h.area.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.nearColleges?.some(c => c.toLowerCase().includes(q))
        )
      }
      return true
    })
    .sort((a, b) => {
      if (sort === 'score') return b.foodTruthScore - a.foodTruthScore
      if (sort === 'rating') return b.overallRating - a.overallRating
      if (sort === 'reviews') return b.totalReviews - a.totalReviews
      if (sort === 'price_asc') return a.monthlyRent - b.monthlyRent
      if (sort === 'price_desc') return b.monthlyRent - a.monthlyRent
      return 0
    })

  const setFilter = (key, val) => setFilters(f => ({ ...f, [key]: val }))

  const activeFilterCount = [
    filters.city !== 'All',
    filters.foodType !== 'All',
    filters.gender !== 'All',
    filters.type !== 'All',
    filters.minScore > 0,
    filters.maxRent < 20000,
  ].filter(Boolean).length

  const FilterChip = ({ label, options, filterKey, labelMap }) => (
    <div className="flex flex-wrap gap-2">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => setFilter(filterKey, opt)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            filters[filterKey] === opt
              ? 'bg-brand-500 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-black text-gray-900 dark:text-white mb-1">
            {query ? `Results for "${query}"` : 'Browse All Hostels & PGs'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {filtered.length} hostel{filtered.length !== 1 ? 's' : ''} found
            {filters.city !== 'All' ? ` in ${filters.city}` : ''}
          </p>
        </div>

        {/* Search bar */}
        <div className="mb-6">
          <SearchBar placeholder="Search by college, area, or hostel name..." />
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
              showFilters || activeFilterCount > 0
                ? 'bg-brand-500 border-brand-500 text-white'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <SlidersHorizontal size={15} />
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-white text-brand-600 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* City quick filter */}
          {CITIES.slice(1).map(city => (
            <button
              key={city}
              onClick={() => setFilter('city', filters.city === city ? 'All' : city)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
                filters.city === city
                  ? 'bg-brand-500 text-white'
                  : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              <MapPin size={12} />
              {city}
            </button>
          ))}

          {activeFilterCount > 0 && (
            <button
              onClick={() => setFilters({ city: 'All', foodType: 'All', gender: 'All', type: 'All', minScore: 0, maxRent: 20000 })}
              className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600 font-medium ml-auto"
            >
              <X size={14} /> Clear all
            </button>
          )}

          {/* Sort + View */}
          <div className="ml-auto flex items-center gap-2">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-400"
            >
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <div className="flex bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setView('grid')}
                className={`p-2 transition-colors ${view === 'grid' ? 'bg-brand-500 text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-2 transition-colors ${view === 'list' ? 'bg-brand-500 text-white' : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
              >
                <LayoutList size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Expanded filters */}
        {showFilters && (
          <div className="card p-5 mb-6 space-y-4 animate-slide-up">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="label block mb-2">Food Type</label>
                <FilterChip options={FOOD_TYPES} filterKey="foodType" />
              </div>
              <div>
                <label className="label block mb-2">Gender</label>
                <FilterChip options={GENDERS} filterKey="gender" />
              </div>
              <div>
                <label className="label block mb-2">Type</label>
                <FilterChip options={TYPES} filterKey="type" />
              </div>
              <div>
                <label className="label block mb-2">
                  Max Rent: <span className="text-gray-900 dark:text-white font-bold">₹{filters.maxRent.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min={3000}
                  max={20000}
                  step={500}
                  value={filters.maxRent}
                  onChange={e => setFilter('maxRent', parseInt(e.target.value))}
                  className="w-full accent-brand-500"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>₹3,000</span>
                  <span>₹20,000</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <SearchIcon size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-600 dark:text-gray-400 mb-2">No hostels found</h3>
            <p className="text-gray-400 dark:text-gray-500">Try changing your search or filters</p>
          </div>
        ) : (
          <div className={view === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
            : 'space-y-4'
          }>
            {filtered.map(hostel => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
