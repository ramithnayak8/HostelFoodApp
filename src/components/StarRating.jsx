import { useState } from 'react'
import { Star } from 'lucide-react'

export default function StarRating({ value = 0, onChange, size = 'md', showValue = false, readonly = false }) {
  const [hovered, setHovered] = useState(0)

  const sizes = {
    xs: { star: 12, gap: 'gap-0.5' },
    sm: { star: 16, gap: 'gap-1' },
    md: { star: 20, gap: 'gap-1' },
    lg: { star: 28, gap: 'gap-1.5' },
    xl: { star: 36, gap: 'gap-2' },
  }

  const { star, gap } = sizes[size] || sizes.md
  const display = hovered || value

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center ${gap}`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            disabled={readonly}
            onClick={() => !readonly && onChange?.(i)}
            onMouseEnter={() => !readonly && setHovered(i)}
            onMouseLeave={() => !readonly && setHovered(0)}
            className={`transition-all duration-100 ${readonly ? 'cursor-default' : 'cursor-pointer hover:scale-110'}`}
          >
            <Star
              size={star}
              className={`transition-colors duration-100 ${
                i <= display
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700'
              }`}
            />
          </button>
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {value > 0 ? value.toFixed(1) : '—'}
        </span>
      )}
    </div>
  )
}

export function StarDisplay({ value, total = 5, size = 'sm' }) {
  const percentage = (value / total) * 100

  return (
    <div className="flex items-center gap-2">
      <div className="relative flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size === 'sm' ? 14 : 18}
            className="fill-gray-200 dark:fill-gray-700 text-gray-200 dark:text-gray-700"
          />
        ))}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${percentage}%` }}
        >
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={size === 'sm' ? 14 : 18}
                className="fill-amber-400 text-amber-400 flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
      <span className="text-sm font-bold text-gray-800 dark:text-gray-200">{value?.toFixed(1)}</span>
    </div>
  )
}
