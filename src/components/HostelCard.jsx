import { Link } from 'react-router-dom'
import { MapPin, Users, Utensils, TrendingUp, TrendingDown, Minus, Shield, AlertTriangle, ArrowRight } from 'lucide-react'
import { StarDisplay } from './StarRating'
import FoodTruthScore from './FoodTruthScore'

export default function HostelCard({ hostel, compact = false, selected = false, onSelect }) {
  const trendDiff = hostel.trend
    ? hostel.trend[hostel.trend.length - 1] - hostel.trend[hostel.trend.length - 2]
    : 0

  const TrendIcon = trendDiff > 0.1 ? TrendingUp : trendDiff < -0.1 ? TrendingDown : Minus
  const trendColor = trendDiff > 0.1 ? 'text-green-500' : trendDiff < -0.1 ? 'text-red-500' : 'text-gray-400'

  const foodTypeColors = {
    veg: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
    nonveg: 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400',
    both: 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400',
  }

  const genderColors = {
    boys: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
    girls: 'bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400',
    mixed: 'bg-teal-100 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400',
  }

  return (
    <div
      className={`card-hover overflow-hidden group ${selected ? 'ring-2 ring-brand-500' : ''}`}
      onClick={onSelect ? () => onSelect(hostel) : undefined}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={hostel.images?.[0]}
          alt={hostel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className={`badge ${foodTypeColors[hostel.foodType]} capitalize backdrop-blur-sm`}>
            {hostel.foodType === 'both' ? '🍛 Veg & Non-Veg' : hostel.foodType === 'veg' ? '🥦 Pure Veg' : '🍗 Non-Veg'}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`badge ${genderColors[hostel.gender]} capitalize backdrop-blur-sm`}>
            {hostel.gender === 'boys' ? '♂ Boys' : hostel.gender === 'girls' ? '♀ Girls' : '⚥ Co-ed'}
          </span>
        </div>
        {hostel.redFlags?.length > 0 && (
          <div className="absolute bottom-3 left-3">
            <span className="badge bg-red-500/90 text-white backdrop-blur-sm flex items-center gap-1">
              <AlertTriangle size={10} />
              {hostel.redFlags.length} Red Flag{hostel.redFlags.length > 1 ? 's' : ''}
            </span>
          </div>
        )}
        <div className="absolute bottom-3 right-3">
          <span className="badge bg-gray-900/70 text-white backdrop-blur-sm">
            {hostel.type === 'pg' ? 'PG' : 'Hostel'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-gray-900 dark:text-white text-base leading-snug line-clamp-1">{hostel.name}</h3>
            <div className="flex items-center gap-1 mt-1 text-gray-500 dark:text-gray-400">
              <MapPin size={12} className="flex-shrink-0" />
              <span className="text-xs truncate">{hostel.address}</span>
            </div>
          </div>
          <FoodTruthScore score={hostel.foodTruthScore} size="sm" showLabel={false} />
        </div>

        {/* Ratings row */}
        <div className="flex items-center justify-between mb-3">
          <StarDisplay value={hostel.overallRating} />
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <TrendIcon size={13} className={trendColor} />
            <span>{hostel.totalReviews} reviews</span>
          </div>
        </div>

        {/* Mini food metrics */}
        <div className="grid grid-cols-3 gap-1.5 mb-3">
          {[
            { label: 'Taste', val: hostel.taste, color: 'text-red-500' },
            { label: 'Hygiene', val: hostel.hygiene, color: 'text-blue-500' },
            { label: 'Value', val: hostel.valueForMoney, color: 'text-green-500' },
          ].map(({ label, val, color }) => (
            <div key={label} className="text-center p-1.5 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className={`text-sm font-bold ${color}`}>{val?.toFixed(1)}</div>
              <div className="text-[10px] text-gray-400 dark:text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        {/* Colleges */}
        <div className="flex items-start gap-1.5 mb-3">
          <Users size={12} className="text-gray-400 dark:text-gray-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
            Near: {hostel.nearColleges?.slice(0, 2).join(', ')}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
          <div>
            <span className="text-base font-bold text-gray-900 dark:text-white">₹{hostel.monthlyRent?.toLocaleString()}</span>
            <span className="text-xs text-gray-400 dark:text-gray-500">/month</span>
          </div>
          <div className="flex items-center gap-2">
            {hostel.verifiedReviews > 0 && (
              <div className="flex items-center gap-0.5 text-xs text-green-600 dark:text-green-400">
                <Shield size={11} />
                <span>{hostel.verifiedReviews} verified</span>
              </div>
            )}
            <Link
              to={`/hostel/${hostel.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1"
            >
              View <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
