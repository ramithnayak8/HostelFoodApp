import { useState } from 'react'
import { Zap, ThumbsUp, Shield, Star } from 'lucide-react'
import { getTimeAgo } from '../data/mockData'
import { hostels } from '../data/mockData'

const mealConfig = {
  breakfast: { label: 'Breakfast', emoji: '🌅', color: 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400' },
  lunch: { label: 'Lunch', emoji: '☀️', color: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400' },
  dinner: { label: 'Dinner', emoji: '🌙', color: 'bg-indigo-100 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' },
}

export default function FoodPulseCard({ pulse }) {
  const [helpful, setHelpful] = useState(pulse.helpfulCount)
  const [voted, setVoted] = useState(false)
  const meal = mealConfig[pulse.mealType] || mealConfig.lunch
  const hostel = hostels.find(h => h.id === pulse.hostelId)

  const timeSince = getTimeAgo(pulse.date)
  const isRecent = (new Date() - new Date(pulse.date)) < 3600000 * 3 // < 3 hours

  return (
    <div className="card overflow-hidden group">
      {/* Photo */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={pulse.photo}
          alt={pulse.description}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Live badge */}
        {isRecent && (
          <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            <span className="live-dot w-1.5 h-1.5 bg-white rounded-full" />
            LIVE
          </div>
        )}

        {/* Meal type */}
        <div className="absolute top-3 right-3">
          <span className={`badge backdrop-blur-sm bg-white/90 dark:bg-gray-900/90 text-gray-700 dark:text-gray-200`}>
            {meal.emoji} {meal.label}
          </span>
        </div>

        {/* Rating overlay */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-sm font-bold px-2 py-1 rounded-lg">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          {pulse.quickRating}/5
        </div>

        {/* Hostel name */}
        <div className="absolute bottom-3 left-3">
          <div className="text-white text-sm font-semibold drop-shadow">{hostel?.name}</div>
          <div className="text-white/70 text-xs drop-shadow">{hostel?.area}, {hostel?.city}</div>
        </div>
      </div>

      {/* Body */}
      <div className="p-3">
        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 mb-3">
          🍽️ {pulse.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-400">by {pulse.userName}</span>
              {pulse.isVerified && (
                <span className="text-green-500" title="Verified resident">
                  <Shield size={11} />
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 dark:text-gray-500">{timeSince}</span>
            <button
              onClick={() => { if (!voted) { setHelpful(h => h + 1); setVoted(true) } }}
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition-all ${voted ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-400'}`}
            >
              <ThumbsUp size={11} /> {helpful}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function FoodPulseFeed({ pulses, title = 'Food Pulse', subtitle }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title flex items-center gap-2">
            <Zap size={20} className="text-brand-500" />
            {title}
          </h2>
          {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {pulses.map(pulse => (
          <FoodPulseCard key={pulse.id} pulse={pulse} />
        ))}
      </div>
    </div>
  )
}
