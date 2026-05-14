import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  MapPin, Star, Shield, AlertTriangle, ChevronRight, Heart, Share2,
  TrendingUp, TrendingDown, Minus, Utensils, PlusCircle, BarChart2,
  CheckCircle2, Phone, Clock, Users, Wifi, Wind, Camera, MessageSquare
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { hostels, reviews, foodPulses, getGrade } from '../data/mockData'
import FoodTruthScore from '../components/FoodTruthScore'
import RatingBreakdown from '../components/RatingBreakdown'
import ReviewCard from '../components/ReviewCard'
import { StarDisplay } from '../components/StarRating'
import FoodPulseCard from '../components/FoodPulseCard'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const mealRatingConfig = [
  { key: 'breakfastRating', label: 'Breakfast', emoji: '🌅', time: '7–9 AM' },
  { key: 'lunchRating', label: 'Lunch', emoji: '☀️', time: '12–2 PM' },
  { key: 'dinnerRating', label: 'Dinner', emoji: '🌙', time: '7–9 PM' },
  { key: 'sundaySpecialRating', label: 'Sunday Special', emoji: '🎉', time: 'Sunday' },
]

export default function HostelDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [liked, setLiked] = useState(false)
  const [activeImage, setActiveImage] = useState(0)
  const [showParentCard, setShowParentCard] = useState(false)

  const hostel = hostels.find(h => h.slug === slug)
  const hostelReviews = reviews.filter(r => r.hostelId === hostel?.id)
  const hostelPulses = foodPulses.filter(p => p.hostelId === hostel?.id)

  useEffect(() => {
    if (!hostel) navigate('/search')
  }, [hostel, navigate])

  if (!hostel) return null

  const { grade, color, bg, label } = getGrade(hostel.foodTruthScore)

  const trendData = hostel.trend.map((val, i) => ({
    month: hostel.trendMonths[i],
    rating: val,
  }))

  const trendDiff = hostel.trend[hostel.trend.length - 1] - hostel.trend[0]
  const TrendIcon = trendDiff > 0.2 ? TrendingUp : trendDiff < -0.2 ? TrendingDown : Minus
  const trendColor = trendDiff > 0.2 ? 'text-green-500' : trendDiff < -0.2 ? 'text-red-500' : 'text-gray-400'

  const amenityIcons = { WiFi: Wifi, AC: Wind, CCTV: Camera, Laundry: CheckCircle2, Gym: Users, Geyser: CheckCircle2, Parking: CheckCircle2 }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'reviews', label: `Reviews (${hostelReviews.length})` },
    { id: 'pulse', label: `Food Pulse (${hostelPulses.length})` },
    { id: 'meals', label: 'Meal Ratings' },
  ]

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href)
    toast.success('Link copied to clipboard!')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-4">
          <Link to="/search" className="hover:text-brand-500 transition-colors">Hostels</Link>
          <ChevronRight size={14} />
          <Link to={`/search?city=${hostel.city}`} className="hover:text-brand-500 transition-colors">{hostel.city}</Link>
          <ChevronRight size={14} />
          <span className="text-gray-700 dark:text-gray-300 font-medium">{hostel.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column — main content */}
          <div className="lg:col-span-2 space-y-6">

            {/* Images */}
            <div className="relative rounded-2xl overflow-hidden h-64 sm:h-80 bg-gray-200 dark:bg-gray-700">
              <img
                src={hostel.images?.[activeImage]}
                alt={hostel.name}
                className="w-full h-full object-cover"
              />
              {hostel.images?.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                  {hostel.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-2 h-2 rounded-full transition-all ${i === activeImage ? 'bg-white w-4' : 'bg-white/50'}`}
                    />
                  ))}
                </div>
              )}
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={() => { setLiked(!liked); toast.success(liked ? 'Removed from saved' : 'Saved!') }}
                  className={`p-2.5 rounded-xl backdrop-blur-sm transition-all ${liked ? 'bg-red-500 text-white' : 'bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:text-red-500'}`}
                >
                  <Heart size={18} className={liked ? 'fill-white' : ''} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-xl bg-white/80 dark:bg-gray-800/80 text-gray-600 dark:text-gray-300 hover:text-brand-500 backdrop-blur-sm"
                >
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Header info */}
            <div>
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-2xl font-black text-gray-900 dark:text-white">{hostel.name}</h1>
                  <div className="flex items-center gap-1.5 mt-1.5 text-gray-500 dark:text-gray-400">
                    <MapPin size={14} />
                    <span className="text-sm">{hostel.address}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${hostel.foodType === 'veg' ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400' : hostel.foodType === 'nonveg' ? 'bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400' : 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400'} text-sm px-3 py-1`}>
                    {hostel.foodType === 'veg' ? '🥦 Pure Veg' : hostel.foodType === 'nonveg' ? '🍗 Non-Veg' : '🍛 Both'}
                  </span>
                  <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm px-3 py-1 capitalize">
                    {hostel.gender === 'boys' ? '♂ Boys' : hostel.gender === 'girls' ? '♀ Girls' : '⚥ Co-ed'}
                  </span>
                </div>
              </div>

              {/* Red flags */}
              {hostel.redFlags?.length > 0 && (
                <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-2">
                  <AlertTriangle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-red-600 dark:text-red-400 mb-1">Red Flags Detected</div>
                    {hostel.redFlags.map((flag, i) => (
                      <div key={i} className="text-xs text-red-500 dark:text-red-400">• {flag}</div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlights */}
              {hostel.highlights?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {hostel.highlights.map((h, i) => (
                    <span key={i} className="text-xs bg-amber-50 dark:bg-amber-900/10 text-amber-700 dark:text-amber-400 px-3 py-1.5 rounded-full flex items-center gap-1">
                      ✨ {h}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-gray-700">
              <div className="flex gap-1 overflow-x-auto">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                      activeTab === tab.id
                        ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Food metrics breakdown */}
                <div className="card p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <Utensils size={18} className="text-brand-500" />
                    6-Dimension Food Rating
                  </h3>
                  <RatingBreakdown data={hostel} />
                </div>

                {/* Trend chart */}
                <div className="card p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
                      <TrendingUp size={18} className="text-green-500" />
                      Quality Trend (6 months)
                    </h3>
                    <div className={`flex items-center gap-1 text-sm font-medium ${trendColor}`}>
                      <TrendIcon size={16} />
                      {trendDiff > 0 ? '+' : ''}{trendDiff.toFixed(1)}
                    </div>
                  </div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis domain={[1, 5]} tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(val) => [val.toFixed(1), 'Rating']} />
                      <Line
                        type="monotone"
                        dataKey="rating"
                        stroke="#f97316"
                        strokeWidth={3}
                        dot={{ fill: '#f97316', r: 5 }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Nearby colleges */}
                <div className="card p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <MapPin size={18} className="text-brand-500" />
                    Nearby Colleges
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {hostel.nearColleges?.map(c => (
                      <span key={c} className="text-sm bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-lg">
                        🎓 {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="card p-5">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-3">Amenities</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {hostel.amenities?.map(a => {
                      const Icon = amenityIcons[a] || CheckCircle2
                      return (
                        <div key={a} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <CheckCircle2 size={15} className="text-green-500 flex-shrink-0" />
                          {a}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {hostel.verifiedReviews} of {hostel.totalReviews} reviews are from verified residents
                  </div>
                  {user && (
                    <Link to="/write-review" className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5">
                      <PlusCircle size={15} />
                      Write Review
                    </Link>
                  )}
                </div>
                {hostelReviews.length === 0 ? (
                  <div className="text-center py-12 text-gray-400 dark:text-gray-500">
                    No reviews yet. Be the first to review!
                  </div>
                ) : (
                  hostelReviews.map(r => <ReviewCard key={r.id} review={r} />)
                )}
              </div>
            )}

            {activeTab === 'pulse' && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Live photos from residents showing today's actual meals
                </p>
                {hostelPulses.length === 0 ? (
                  <div className="text-center py-12 text-gray-400 dark:text-gray-500">
                    No food pulses yet for this hostel.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {hostelPulses.map(p => <FoodPulseCard key={p.id} pulse={p} />)}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'meals' && (
              <div className="space-y-4">
                <p className="text-sm text-gray-500 dark:text-gray-400">Individual ratings by meal time</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {mealRatingConfig.map(({ key, label, emoji, time }) => {
                    const val = hostel[key]
                    const { grade: g, color: c } = getGrade(val * 2)
                    return (
                      <div key={key} className="card p-4 text-center">
                        <div className="text-3xl mb-2">{emoji}</div>
                        <div className="text-sm font-semibold text-gray-900 dark:text-white">{label}</div>
                        <div className="text-xs text-gray-400 dark:text-gray-500 mb-2">{time}</div>
                        <div className="text-2xl font-black text-gray-900 dark:text-white">{val?.toFixed(1)}</div>
                        <div className={`text-xs font-bold mt-1 ${c}`}>{g}</div>
                        <div className="mt-2 h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-brand-400 rounded-full"
                            style={{ width: `${(val / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
                <div className="card p-4 bg-brand-50 dark:bg-brand-900/10 border border-brand-100 dark:border-brand-800">
                  <div className="text-sm text-brand-700 dark:text-brand-300 font-medium">
                    💡 Tip: Meal ratings are computed from reviews that mention specific meal times. Sunday specials typically get the highest ratings!
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right column — sidebar */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">

            {/* Food Truth Score card */}
            <div className="card p-5 text-center">
              <FoodTruthScore score={hostel.foodTruthScore} size="lg" />
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <StarDisplay value={hostel.overallRating} size="md" />
                <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{hostel.totalReviews} total reviews</div>
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5 text-sm">
                <Shield size={14} className="text-green-500" />
                <span className="text-green-600 dark:text-green-400 font-medium">{hostel.verifiedReviews} verified residents</span>
              </div>
            </div>

            {/* Consistency score */}
            <div className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-900 dark:text-white text-sm">Consistency Score</span>
                <span className={`text-lg font-black ${hostel.consistencyScore >= 80 ? 'text-green-500' : hostel.consistencyScore >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
                  {hostel.consistencyScore}%
                </span>
              </div>
              <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${
                    hostel.consistencyScore >= 80 ? 'bg-green-400' : hostel.consistencyScore >= 60 ? 'bg-amber-400' : 'bg-red-400'
                  }`}
                  style={{ width: `${hostel.consistencyScore}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                {hostel.consistencyScore >= 80
                  ? 'Highly consistent — you know what to expect every day'
                  : hostel.consistencyScore >= 60
                  ? 'Moderately consistent — occasional variations'
                  : 'Inconsistent — quality varies significantly day to day'}
              </p>
            </div>

            {/* Pricing */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">Pricing</h3>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">Monthly Rent</span>
                <span className="font-bold text-gray-900 dark:text-white">₹{hostel.monthlyRent?.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">Security Deposit</span>
                <span className="font-bold text-gray-900 dark:text-white">₹{hostel.securityDeposit?.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500 dark:text-gray-400">Meals/day</span>
                <span className="font-bold text-gray-900 dark:text-white">{hostel.mealsPerDay}</span>
              </div>
              {user ? (
                <Link to="/write-review" className="btn-primary w-full text-center text-sm flex items-center justify-center gap-2">
                  <MessageSquare size={15} />
                  Write a Review
                </Link>
              ) : (
                <Link to="/auth?mode=signup" className="btn-primary w-full text-center text-sm flex items-center justify-center gap-2">
                  Sign Up to Review
                </Link>
              )}
            </div>

            {/* Parent Report Card button */}
            <div className="card p-5">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                👨‍👩‍👧 Parent Report Card
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                Simplified summary with grade and key insights for parents making decisions.
              </p>
              <button
                onClick={() => setShowParentCard(!showParentCard)}
                className="btn-secondary w-full text-sm"
              >
                {showParentCard ? 'Hide Report' : 'View Report Card'}
              </button>
              {showParentCard && (
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 space-y-3 animate-fade-in">
                  <div className={`text-center p-4 rounded-xl ${bg}`}>
                    <div className={`text-5xl font-black ${color}`}>{grade}</div>
                    <div className={`text-sm font-semibold ${color} mt-1`}>{label}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Overall Grade</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-green-600 dark:text-green-400 mb-1.5">✅ Positives</div>
                    {(hostel.highlights || ['Good food quality', 'Well maintained']).slice(0, 3).map((h, i) => (
                      <div key={i} className="text-xs text-gray-600 dark:text-gray-400 mb-1">• {h}</div>
                    ))}
                  </div>
                  {hostel.redFlags?.length > 0 && (
                    <div>
                      <div className="text-xs font-semibold text-red-500 mb-1.5">⚠️ Concerns</div>
                      {hostel.redFlags.map((flag, i) => (
                        <div key={i} className="text-xs text-gray-600 dark:text-gray-400 mb-1">• {flag}</div>
                      ))}
                    </div>
                  )}
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Quick Verdict</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      {hostel.foodTruthScore >= 8
                        ? '✅ Strong recommendation. Food quality is excellent and consistent.'
                        : hostel.foodTruthScore >= 7
                        ? '👍 Good option. Food is above average with minor concerns.'
                        : '⚠️ Consider alternatives. Food quality is below average.'}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Compare */}
            <Link
              to={`/compare?h1=${hostel.id}`}
              className="card p-4 flex items-center gap-3 hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <BarChart2 size={18} className="text-purple-500" />
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm">Compare with others</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">Side-by-side comparison</div>
              </div>
              <ChevronRight size={16} className="text-gray-400 ml-auto" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
