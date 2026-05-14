import { useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, Star, Zap, Search, BarChart2, PlusCircle, MapPin, ArrowRight, Building2, Award, ChevronRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import SearchBar from '../components/SearchBar'
import HostelCard from '../components/HostelCard'
import { FoodPulseFeed } from '../components/FoodPulseCard'
import { hostels, foodPulses, reviews } from '../data/mockData'
import FoodTruthScore from '../components/FoodTruthScore'
import { StarDisplay } from '../components/StarRating'

export default function Dashboard() {
  const { profile } = useAuth()
  const [activeCity, setActiveCity] = useState('All')

  const cities = ['All', 'Delhi', 'Mumbai', 'Bengaluru', 'Pune', 'Jaipur']

  const filteredHostels = activeCity === 'All'
    ? hostels
    : hostels.filter(h => h.city === activeCity)

  const topRated = [...hostels].sort((a, b) => b.foodTruthScore - a.foodTruthScore).slice(0, 4)
  const trending = [...hostels].sort((a, b) => b.totalReviews - a.totalReviews).slice(0, 4)

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = profile?.name?.split(' ')[0] || 'there'

  const quickStats = [
    { label: 'Hostels Listed', value: '180+', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Verified Reviews', value: '2,400+', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Cities Covered', value: '12', icon: MapPin, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Active Today', icon: Zap, value: 'Live', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' },
  ]

  const quickActions = [
    { label: 'Find PGs Near Me', desc: 'Search by college or area', icon: Search, to: '/search', color: 'from-blue-500 to-indigo-600' },
    { label: 'Write a Review', desc: 'Share your food experience', icon: PlusCircle, to: '/write-review', color: 'from-brand-500 to-red-500' },
    { label: 'Compare Hostels', desc: 'Side-by-side comparison', icon: BarChart2, to: '/compare', color: 'from-purple-500 to-pink-500' },
    { label: 'My Profile', desc: 'View your reviews', icon: Award, to: '/profile', color: 'from-green-500 to-teal-500' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">

        {/* Welcome header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 dark:text-white">
              {greeting}, {firstName}! 👋
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm sm:text-base">
              {profile?.role === 'parent'
                ? 'Find the safest, best-fed hostel for your child'
                : 'Find your next home with great food'}
            </p>
          </div>
          {profile?.college && (
            <div className="flex items-center gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-xl">
              <MapPin size={14} className="text-brand-500" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{profile.college}</span>
            </div>
          )}
        </div>

        {/* Search Bar */}
        <SearchBar size="lg" />

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickStats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="card p-4 flex items-center gap-3">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <Icon size={18} className={color} />
              </div>
              <div>
                <div className="text-lg font-black text-gray-900 dark:text-white">{value}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="section-title mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickActions.map(({ label, desc, icon: Icon, to, color }) => (
              <Link
                key={to}
                to={to}
                className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-md`}>
                  <Icon size={22} className="text-white" />
                </div>
                <div className="font-semibold text-gray-900 dark:text-white text-sm">{label}</div>
                <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Food Pulse */}
        <FoodPulseFeed
          pulses={foodPulses}
          title="Food Pulse"
          subtitle="What's being served at hostels right now"
        />

        {/* Top Rated by FoodTruth Score */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <Award size={20} className="text-amber-500" />
                Top Rated
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Highest Food Truth Score™</p>
            </div>
            <Link to="/search" className="text-sm text-brand-500 hover:text-brand-600 font-medium flex items-center gap-1">
              See all <ChevronRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {topRated.map(hostel => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        </div>

        {/* Browse by City */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title flex items-center gap-2">
              <MapPin size={20} className="text-brand-500" />
              Browse by City
            </h2>
          </div>
          {/* City filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
            {cities.map(city => (
              <button
                key={city}
                onClick={() => setActiveCity(city)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeCity === city
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredHostels.slice(0, 6).map(hostel => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
          {filteredHostels.length > 6 && (
            <div className="text-center mt-6">
              <Link to={`/search?city=${activeCity}`} className="btn-secondary inline-flex items-center gap-2">
                View all in {activeCity} <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>

        {/* Recent Reviews highlight */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title flex items-center gap-2">
              <TrendingUp size={20} className="text-green-500" />
              Recent Highlights
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.slice(0, 3).map(review => {
              const hostel = hostels.find(h => h.id === review.hostelId)
              return (
                <Link key={review.id} to={`/hostel/${hostel?.slug}`} className="card-hover p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <img src={review.userAvatar} alt="" className="w-9 h-9 rounded-full flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white">{review.userName}</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">{hostel?.name}</div>
                    </div>
                    <StarDisplay value={review.overallRating} />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                    "{review.comment}"
                  </p>
                </Link>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}
