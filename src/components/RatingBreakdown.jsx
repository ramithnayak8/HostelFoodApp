import { Flame, Droplets, Layers, Scale, DollarSign, Leaf } from 'lucide-react'

const metrics = [
  { key: 'taste', label: 'Taste', icon: Flame, color: 'bg-red-400', desc: 'How good does it taste?' },
  { key: 'hygiene', label: 'Hygiene', icon: Droplets, color: 'bg-blue-400', desc: 'Kitchen & serving cleanliness' },
  { key: 'variety', label: 'Variety', icon: Layers, color: 'bg-purple-400', desc: 'Menu diversity across days' },
  { key: 'quantity', label: 'Quantity', icon: Scale, color: 'bg-amber-400', desc: 'Sufficient portions?' },
  { key: 'valueForMoney', label: 'Value', icon: DollarSign, color: 'bg-green-400', desc: 'Worth the price?' },
  { key: 'freshness', label: 'Freshness', icon: Leaf, color: 'bg-emerald-400', desc: 'Is food freshly cooked?' },
]

export default function RatingBreakdown({ data, compact = false }) {
  if (compact) {
    return (
      <div className="grid grid-cols-3 gap-2">
        {metrics.map(({ key, label, icon: Icon, color }) => (
          <div key={key} className="flex flex-col items-center p-2 rounded-xl bg-gray-50 dark:bg-gray-700/50">
            <div className={`w-6 h-6 ${color} rounded-lg flex items-center justify-center mb-1`}>
              <Icon size={12} className="text-white" />
            </div>
            <span className="text-sm font-bold text-gray-900 dark:text-white">{data[key]?.toFixed(1)}</span>
            <span className="text-[10px] text-gray-400 dark:text-gray-500">{label}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {metrics.map(({ key, label, icon: Icon, color, desc }) => {
        const val = data[key] || 0
        const pct = (val / 5) * 100
        return (
          <div key={key} className="flex items-center gap-3">
            <div className={`w-8 h-8 ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <Icon size={14} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{val.toFixed(1)}</span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${color} rounded-full transition-all duration-1000`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
