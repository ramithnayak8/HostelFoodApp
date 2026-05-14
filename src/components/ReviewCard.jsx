import { useState } from 'react'
import { ThumbsUp, Shield, EyeOff, Clock, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react'
import { StarDisplay } from './StarRating'
import { getTimeAgo } from '../data/mockData'

const mealEmoji = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' }

export default function ReviewCard({ review }) {
  const [helpful, setHelpful] = useState(review.helpfulCount)
  const [voted, setVoted] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [showResponse, setShowResponse] = useState(false)

  const isLong = review.comment.length > 200

  const handleHelpful = () => {
    if (!voted) {
      setHelpful(h => h + 1)
      setVoted(true)
    }
  }

  const subMetrics = [
    { label: 'Taste', val: review.taste },
    { label: 'Hygiene', val: review.hygiene },
    { label: 'Variety', val: review.variety },
    { label: 'Quantity', val: review.quantity },
    { label: 'Value', val: review.valueForMoney },
    { label: 'Freshness', val: review.freshness },
  ]

  return (
    <div className="card p-4 space-y-3">
      {/* Header */}
      <div className="flex items-start gap-3">
        <img
          src={review.userAvatar}
          alt={review.userName}
          className="w-10 h-10 rounded-full flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center flex-wrap gap-1.5">
            <span className="font-semibold text-gray-900 dark:text-white text-sm">{review.userName}</span>
            {review.isVerifiedResident && (
              <span className="badge bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 flex items-center gap-0.5">
                <Shield size={9} /> Verified Resident
              </span>
            )}
            {review.isAnonymous && (
              <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 flex items-center gap-0.5">
                <EyeOff size={9} /> Anonymous
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-400 dark:text-gray-500">{review.userCollege}</span>
            {review.stayDuration && (
              <>
                <span className="text-gray-300 dark:text-gray-600">·</span>
                <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-0.5">
                  <Clock size={10} /> Stayed {review.stayDuration}
                </span>
              </>
            )}
          </div>
        </div>
        <div className="text-right">
          <StarDisplay value={review.overallRating} />
          <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 flex items-center justify-end gap-1">
            {mealEmoji[review.mealHighlight]} {review.mealHighlight}
          </div>
        </div>
      </div>

      {/* Sub-metrics */}
      <div className="grid grid-cols-6 gap-1">
        {subMetrics.map(({ label, val }) => (
          <div key={label} className="text-center">
            <div className="text-xs font-bold text-gray-800 dark:text-gray-200">{val}</div>
            <div className="text-[9px] text-gray-400 dark:text-gray-500 leading-tight">{label}</div>
          </div>
        ))}
      </div>

      {/* Review text */}
      <div>
        <p className={`text-sm text-gray-700 dark:text-gray-300 leading-relaxed ${!expanded && isLong ? 'line-clamp-3' : ''}`}>
          {review.comment}
        </p>
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-brand-500 hover:text-brand-600 font-medium mt-1 flex items-center gap-0.5"
          >
            {expanded ? <><ChevronUp size={13} /> Show less</> : <><ChevronDown size={13} /> Read more</>}
          </button>
        )}
      </div>

      {/* Photos */}
      {review.photos?.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {review.photos.map((photo, i) => (
            <img
              key={i}
              src={photo}
              alt="Food photo"
              className="h-20 w-20 object-cover rounded-xl flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
            />
          ))}
        </div>
      )}

      {/* Owner response */}
      {review.response && (
        <div className="bg-brand-50 dark:bg-brand-900/10 border border-brand-100 dark:border-brand-800 rounded-xl p-3">
          <button
            className="flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 w-full"
            onClick={() => setShowResponse(!showResponse)}
          >
            <MessageCircle size={13} />
            Owner Response
            {showResponse ? <ChevronUp size={12} className="ml-auto" /> : <ChevronDown size={12} className="ml-auto" />}
          </button>
          {showResponse && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">{review.response}</p>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-gray-400 dark:text-gray-500">{getTimeAgo(review.date)}</span>
        <button
          onClick={handleHelpful}
          className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
            voted
              ? 'bg-brand-100 dark:bg-brand-900/30 text-brand-600 dark:text-brand-400'
              : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
        >
          <ThumbsUp size={13} />
          Helpful ({helpful})
        </button>
      </div>
    </div>
  )
}
