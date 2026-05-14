import { getGrade } from '../data/mockData'

export default function FoodTruthScore({ score, size = 'md', showLabel = true }) {
  const numScore = parseFloat(score)
  const { grade, color, bg, label } = getGrade(numScore)
  const circumference = 220
  const offset = circumference - (circumference * numScore) / 10

  const ringColor = numScore >= 9 ? '#10b981' : numScore >= 8 ? '#22c55e' : numScore >= 7 ? '#3b82f6' : numScore >= 6 ? '#eab308' : numScore >= 5 ? '#f97316' : '#ef4444'

  const sizes = {
    sm: { svgSize: 80, r: 30, cx: 40, strokeWidth: 6, scoreSize: 'text-lg', gradeSize: 'text-xs' },
    md: { svgSize: 120, r: 44, cx: 60, strokeWidth: 8, scoreSize: 'text-2xl', gradeSize: 'text-sm' },
    lg: { svgSize: 160, r: 60, cx: 80, strokeWidth: 10, scoreSize: 'text-3xl', gradeSize: 'text-base' },
  }

  const s = sizes[size] || sizes.md
  const circumReal = 2 * Math.PI * s.r
  const offsetReal = circumReal - (circumReal * numScore) / 10

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg width={s.svgSize} height={s.svgSize} className="-rotate-90">
          <circle
            cx={s.cx} cy={s.cx} r={s.r}
            fill="none"
            stroke="currentColor"
            className="text-gray-200 dark:text-gray-700"
            strokeWidth={s.strokeWidth}
          />
          <circle
            cx={s.cx} cy={s.cx} r={s.r}
            fill="none"
            stroke={ringColor}
            strokeWidth={s.strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumReal}
            strokeDashoffset={offsetReal}
            style={{ transition: 'stroke-dashoffset 1.5s ease-in-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`${s.scoreSize} font-black text-gray-900 dark:text-white`}>{score}</span>
          <span className={`${s.gradeSize} font-bold ${color}`}>{grade}</span>
        </div>
      </div>
      {showLabel && (
        <div className="text-center">
          <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${bg} ${color}`}>
            {label}
          </div>
          <div className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">Food Truth Score™</div>
        </div>
      )}
    </div>
  )
}
