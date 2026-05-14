import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, X, BarChart2, Trophy, Minus, TrendingUp, TrendingDown, Shield } from 'lucide-react'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'
import { hostels, getGrade } from '../data/mockData'
import HostelCard from '../components/HostelCard'
import FoodTruthScore from '../components/FoodTruthScore'
import { StarDisplay } from '../components/StarRating'

const METRICS = [
  { key: 'taste', label: 'Taste' },
  { key: 'hygiene', label: 'Hygiene' },
  { key: 'variety', label: 'Variety' },
  { key: 'quantity', label: 'Quantity' },
  { key: 'valueForMoney', label: 'Value' },
  { key: 'freshness', label: 'Freshness' },
]

const COLORS = ['#f97316', '#3b82f6', '#8b5cf6']

export default function Compare() {
  const [params] = useSearchParams()
  const [selected, setSelected] = useState([])
  const [showPicker, setShowPicker] = useState(false)

  useEffect(() => {
    const h1 = params.get('h1')
    if (h1) {
      const hostel = hostels.find(h => h.id === parseInt(h1))
      if (hostel) setSelected([hostel])
    }
  }, [params])

  const addHostel = (hostel) => {
    if (selected.length >= 3) return
    if (!selected.find(h => h.id === hostel.id)) {
      setSelected(prev => [...prev, hostel])
    }
    setShowPicker(false)
  }

  const removeHostel = (id) => setSelected(prev => prev.filter(h => h.id !== id))

  const radarData = METRICS.map(({ key, label }) => ({
    metric: label,
    ...selected.reduce((acc, hostel, i) => ({ ...acc, [hostel.name.slice(0, 15)]: hostel[key] }), {}),
  }))

  const getBest = (key) => {
    if (selected.length === 0) return null
    return selected.reduce((best, h) => h[key] > best[key] ? h : best, selected[0])
  }

  const winner = selected.length > 0 ? getBest('foodTruthScore') : null

  const availableToAdd = hostels.filter(h => !selected.find(s => s.id === h.id))

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2 mb-1">
            <BarChart2 size={24} className="text-brand-500" />
            Compare Hostels
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Select up to 3 hostels for a detailed side-by-side comparison</p>
        </div>

        {/* Selection row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[0, 1, 2].map(i => {
            const hostel = selected[i]
            return (
              <div key={i}>
                {hostel ? (
                  <div className="card overflow-hidden">
                    <div className="relative">
                      <img src={hostel.images?.[0]} alt={hostel.name} className="w-full h-36 object-cover" />
                      {i === 0 && winner?.id === hostel.id && selected.length > 1 && (
                        <div className="absolute top-2 left-2 bg-amber-400 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                          <Trophy size={12} /> Winner
                        </div>
                      )}
                      <button
                        onClick={() => removeHostel(hostel.id)}
                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="p-3">
                      <div className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1">{hostel.name}</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">{hostel.city}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <FoodTruthScore score={hostel.foodTruthScore} size="sm" showLabel={false} />
                        <span className="text-sm font-bold text-gray-900 dark:text-white">₹{hostel.monthlyRent?.toLocaleString()}/mo</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowPicker(true)}
                    className="w-full h-full min-h-[180px] border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-2xl flex flex-col items-center justify-center gap-2 hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-900/10 transition-all group"
                  >
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 group-hover:bg-brand-100 dark:group-hover:bg-brand-900/20 rounded-xl flex items-center justify-center transition-colors">
                      <Plus size={22} className="text-gray-400 dark:text-gray-500 group-hover:text-brand-500" />
                    </div>
                    <span className="text-sm font-medium text-gray-400 dark:text-gray-500 group-hover:text-brand-500">Add Hostel {i + 1}</span>
                  </button>
                )}
              </div>
            )
          })}
        </div>

        {/* Hostel picker modal */}
        {showPicker && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
                <h3 className="font-bold text-gray-900 dark:text-white">Select a Hostel</h3>
                <button onClick={() => setShowPicker(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <div className="overflow-y-auto p-4 space-y-3">
                {availableToAdd.map(hostel => (
                  <button
                    key={hostel.id}
                    onClick={() => addHostel(hostel)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-left"
                  >
                    <img src={hostel.images?.[0]} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-1">{hostel.name}</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">{hostel.city}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs font-bold text-brand-500">Score: {hostel.foodTruthScore}</span>
                        <span className="text-xs text-gray-400">₹{hostel.monthlyRent?.toLocaleString()}/mo</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {selected.length >= 2 && (
          <>
            {/* Winner banner */}
            {winner && (
              <div className="card p-4 mb-6 bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border border-amber-200 dark:border-amber-800 flex items-center gap-3">
                <Trophy size={24} className="text-amber-500 flex-shrink-0" />
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">
                    🏆 {winner.name} wins with Food Truth Score™ {winner.foodTruthScore}/10
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Best overall considering consistency, taste, hygiene, and value for money
                  </div>
                </div>
              </div>
            )}

            {/* Radar Chart */}
            <div className="card p-5 mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Food Quality Radar</h3>
              <div className="flex flex-wrap gap-3 mb-4">
                {selected.map((h, i) => (
                  <div key={h.id} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{h.name.slice(0, 20)}</span>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12, fill: '#6b7280' }} />
                  {selected.map((h, i) => (
                    <Radar
                      key={h.id}
                      name={h.name}
                      dataKey={h.name.slice(0, 15)}
                      stroke={COLORS[i]}
                      fill={COLORS[i]}
                      fillOpacity={0.15}
                      strokeWidth={2}
                    />
                  ))}
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Metric-by-metric comparison */}
            <div className="card p-5 mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Metric Comparison</h3>
              <div className="space-y-4">
                {[
                  { key: 'foodTruthScore', label: 'Food Truth Score™', max: 10 },
                  { key: 'overallRating', label: 'Overall Rating', max: 5 },
                  ...METRICS.map(m => ({ ...m, max: 5 })),
                  { key: 'consistencyScore', label: 'Consistency %', max: 100 },
                  { key: 'monthlyRent', label: 'Monthly Rent (₹)', max: 20000, reverse: true },
                ].map(({ key, label, max, reverse }) => {
                  const best = reverse
                    ? selected.reduce((b, h) => h[key] < b[key] ? h : b, selected[0])
                    : selected.reduce((b, h) => h[key] > b[key] ? h : b, selected[0])

                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
                        <span className="text-xs text-gray-400 dark:text-gray-500">Best: {best.name.slice(0, 15)}</span>
                      </div>
                      <div className="space-y-1.5">
                        {selected.map((h, i) => {
                          const val = h[key]
                          const pct = reverse ? (1 - val / max) * 100 : (val / max) * 100
                          const isBest = h.id === best.id
                          return (
                            <div key={h.id} className="flex items-center gap-3">
                              <span className="text-xs w-3 font-bold" style={{ color: COLORS[i] }}>{i + 1}</span>
                              <div className="flex-1 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all duration-700"
                                  style={{ width: `${pct}%`, backgroundColor: COLORS[i], opacity: isBest ? 1 : 0.5 }}
                                />
                              </div>
                              <span className={`text-xs font-bold w-14 text-right ${isBest ? '' : 'text-gray-400 dark:text-gray-500'}`} style={{ color: isBest ? COLORS[i] : undefined }}>
                                {key === 'monthlyRent' ? `₹${val?.toLocaleString()}` : key === 'consistencyScore' ? `${val}%` : val?.toFixed?.(1) || val}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Summary table */}
            <div className="card overflow-hidden mb-6">
              <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white">Quick Summary</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700/50">
                    <tr>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Feature</th>
                      {selected.map((h, i) => (
                        <th key={h.id} className="px-4 py-3 text-xs font-semibold uppercase" style={{ color: COLORS[i] }}>
                          {h.name.slice(0, 15)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {[
                      { label: 'FT Score™', key: 'foodTruthScore' },
                      { label: 'Rent/Month', key: 'monthlyRent', fmt: v => `₹${v?.toLocaleString()}` },
                      { label: 'Meals/Day', key: 'mealsPerDay' },
                      { label: 'Food Type', key: 'foodType', fmt: v => v === 'veg' ? '🥦 Veg' : v === 'nonveg' ? '🍗 Non-Veg' : '🍛 Both' },
                      { label: 'Total Reviews', key: 'totalReviews' },
                      { label: 'Verified Reviews', key: 'verifiedReviews' },
                      { label: 'Consistency', key: 'consistencyScore', fmt: v => `${v}%` },
                    ].map(({ label, key, fmt }) => (
                      <tr key={key} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 font-medium">{label}</td>
                        {selected.map(h => (
                          <td key={h.id} className="px-4 py-3 text-sm font-bold text-center text-gray-900 dark:text-white">
                            {fmt ? fmt(h[key]) : h[key]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {selected.length === 0 && (
          <div className="text-center py-16">
            <BarChart2 size={56} className="text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-600 dark:text-gray-400 mb-2">Start comparing hostels</h3>
            <p className="text-gray-400 dark:text-gray-500 text-sm max-w-xs mx-auto">
              Add up to 3 hostels and get a detailed side-by-side comparison with radar charts
            </p>
          </div>
        )}

        {selected.length === 1 && (
          <div className="text-center py-10">
            <p className="text-gray-500 dark:text-gray-400">Add at least one more hostel to start comparing</p>
          </div>
        )}
      </div>
    </div>
  )
}
