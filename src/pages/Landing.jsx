import { Link } from 'react-router-dom'
import { ChefHat, Star, Shield, TrendingUp, Zap, BarChart2, Clock, ArrowRight, CheckCircle2, Users, Search } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import { hostels } from '../data/mockData'
import HostelCard from '../components/HostelCard'
import FoodTruthScore from '../components/FoodTruthScore'

export default function Landing() {
  const topHostels = [...hostels].sort((a, b) => b.foodTruthScore - a.foodTruthScore).slice(0, 3)

  const features = [
    {
      icon: Zap,
      color: 'from-orange-400 to-red-400',
      title: 'Food Pulse',
      desc: 'Live photos of meals being served RIGHT NOW. Know exactly what you\'re signing up for before you move in.',
    },
    {
      icon: BarChart2,
      color: 'from-blue-400 to-indigo-400',
      title: 'Food Truth Score™',
      desc: 'Our proprietary 0–10 score that factors in consistency, recency, and verified-resident reviews. Far more honest than a simple star average.',
    },
    {
      icon: Star,
      color: 'from-amber-400 to-yellow-400',
      title: '6-Dimension Rating',
      desc: 'Taste, Hygiene, Variety, Quantity, Value for Money, and Freshness — rated separately, so you know exactly where a place excels or falls short.',
    },
    {
      icon: Shield,
      color: 'from-green-400 to-emerald-400',
      title: 'Verified Residents Only',
      desc: 'Reviews from people who actually lived there carry more weight. No fake reviews, no bribes. Just honest food opinions.',
    },
    {
      icon: TrendingUp,
      color: 'from-purple-400 to-pink-400',
      title: 'Quality Trend Tracker',
      desc: 'Is the food getting better or worse? Our trend chart shows 6 months of data so you can see if management is improving.',
    },
    {
      icon: Users,
      color: 'from-teal-400 to-cyan-400',
      title: 'Parent Report Card',
      desc: 'A simplified grade card (A/B/C/D/F) with auto-generated insights specifically designed for parents making decisions.',
    },
  ]

  const steps = [
    { num: '01', title: 'Search by College or Area', desc: 'Type your university name or neighborhood and see all nearby PGs and hostels.' },
    { num: '02', title: 'Check the Food Truth Score', desc: 'Our composite score tells you the real story beyond star ratings.' },
    { num: '03', title: 'Read Verified Reviews', desc: 'Reviews from real residents, rated across 6 food dimensions.' },
    { num: '04', title: 'Watch the Food Pulse', desc: 'See photos of today\'s actual meals before deciding.' },
  ]

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-red-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-28">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 bg-brand-500/10 border border-brand-500/20 text-brand-300 px-4 py-2 rounded-full text-sm font-medium">
              <Zap size={14} className="text-brand-400" />
              The rating system that Google hasn't built — yet
            </div>
          </div>

          {/* Headline */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Stop guessing about
              <span className="gradient-text"> hostel food.</span>
              <br />Start knowing.
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              FoodTruth is the only hostel rating platform built specifically around food quality — with live meal photos, 6-dimension ratings, and a consistency score that tells you if it's reliable.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link to="/auth?mode=signup" className="btn-primary text-base py-3.5 px-8 w-full sm:w-auto flex items-center justify-center gap-2">
                Get Started Free <ArrowRight size={18} />
              </Link>
              <Link to="/search" className="btn-secondary text-base py-3.5 px-8 w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 border-white/20 text-white hover:bg-white/20">
                <Search size={18} />
                Browse Hostels
              </Link>
            </div>

            {/* Search bar */}
            <div className="max-w-2xl mx-auto">
              <SearchBar size="lg" placeholder="Search by college, area or city..." />
            </div>

            {/* Social proof */}
            <div className="flex items-center justify-center gap-8 mt-10">
              {[
                { label: 'Reviews', value: '2,400+' },
                { label: 'Hostels Listed', value: '180+' },
                { label: 'Cities', value: '12' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-black text-white">{value}</div>
                  <div className="text-xs text-gray-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Food Truth Score explainer */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-brand-100 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400 px-3 py-1.5 rounded-full text-sm font-semibold mb-6">
                Our Innovation
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-6 leading-tight">
                Introducing the
                <span className="gradient-text"> Food Truth Score™</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-8 leading-relaxed">
                Unlike Google's simple star average, our score accounts for <strong className="text-gray-900 dark:text-white">consistency</strong>, <strong className="text-gray-900 dark:text-white">recency</strong>, and <strong className="text-gray-900 dark:text-white">review verification</strong>. A place with 4.2 stars that's been declining gets scored differently than one that's been improving.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Consistency Multiplier', desc: 'Rewards hostels with reliable, consistent food quality' },
                  { label: 'Recency Weight', desc: 'Recent reviews matter more — reflects current reality' },
                  { label: 'Verification Bonus', desc: 'Reviews from verified residents carry extra weight' },
                  { label: '6-Dimension Average', desc: 'Taste, Hygiene, Variety, Quantity, Value, Freshness' },
                ].map(({ label, desc }) => (
                  <div key={label} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-brand-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-white text-sm">{label}: </span>
                      <span className="text-gray-500 dark:text-gray-400 text-sm">{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-6 justify-center">
              {[
                { score: '9.1', name: 'Green Leaf Ladies Hostel', city: 'Delhi' },
                { score: '8.7', name: 'Koramangala Student Hub', city: 'Bengaluru' },
                { score: '8.4', name: 'Sunrise PG for Boys', city: 'Delhi' },
              ].map(({ score, name, city }) => (
                <div key={name} className="card p-6 w-48 flex flex-col items-center text-center gap-3">
                  <FoodTruthScore score={score} size="md" />
                  <div>
                    <div className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{name}</div>
                    <div className="text-xs text-gray-400 dark:text-gray-500 mt-1">{city}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-4">
              What makes FoodTruth different
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto">
              We've rethought hostel food ratings from scratch — built for students and parents, not just reviewers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, color, title, desc }) => (
              <div key={title} className="card p-6 hover:shadow-md transition-all duration-200 group">
                <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base mb-2">{title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white">Top Rated Hostels</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1">Based on our Food Truth Score™</p>
            </div>
            <Link to="/search" className="btn-secondary text-sm flex items-center gap-1.5">
              View All <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {topHostels.map(hostel => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mb-4">How it works</h2>
            <p className="text-gray-500 dark:text-gray-400 text-lg">Find the right hostel in 4 simple steps</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-100 dark:bg-gray-800 hidden sm:block" />
            <div className="space-y-10">
              {steps.map(({ num, title, desc }) => (
                <div key={num} className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-500 to-red-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white font-black text-sm">{num}</span>
                  </div>
                  <div className="pt-2">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{title}</h3>
                    <p className="text-gray-500 dark:text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-br from-brand-500 to-red-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <ChefHat size={48} className="text-white/80 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Ready to find a hostel you can trust?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Join thousands of students making informed decisions about where they eat and live.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth?mode=signup"
              className="bg-white text-brand-600 hover:bg-gray-50 font-bold px-8 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2"
            >
              Sign Up Free <ArrowRight size={18} />
            </Link>
            <Link
              to="/search"
              className="bg-white/20 hover:bg-white/30 text-white font-bold px-8 py-3.5 rounded-xl transition-all border border-white/30 flex items-center justify-center gap-2"
            >
              Browse Without Signing Up
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-red-500 rounded-lg flex items-center justify-center">
                <ChefHat size={16} className="text-white" />
              </div>
              <span className="text-white font-black text-lg">FoodTruth</span>
            </div>
            <p className="text-gray-500 text-sm text-center">
              © 2025 FoodTruth. The honest hostel food rating platform for Indian students and parents.
            </p>
            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <Link to="/search" className="hover:text-white transition-colors">Find PGs</Link>
              <Link to="/auth?mode=signup" className="hover:text-white transition-colors">Sign Up</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
