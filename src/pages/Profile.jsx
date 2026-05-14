import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Mail, GraduationCap, Edit2, Save, LogOut, Star, Shield, Clock, ChefHat, Award, Settings } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { reviews, hostels } from '../data/mockData'
import { StarDisplay } from '../components/StarRating'
import toast from 'react-hot-toast'

export default function Profile() {
  const { profile, signOut, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: profile?.name || '',
    college: profile?.college || '',
  })
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('reviews')

  const userReviews = reviews.filter(r => !r.isAnonymous).slice(0, 3)

  const handleSave = async () => {
    setSaving(true)
    await updateProfile({ name: form.name, college: form.college })
    setSaving(false)
    setEditing(false)
    toast.success('Profile updated!')
  }

  const handleSignOut = async () => {
    await signOut()
    toast.success('Signed out successfully')
    navigate('/')
  }

  const stats = [
    { label: 'Reviews Written', value: profile?.reviewCount || userReviews.length, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Verified Reviews', value: userReviews.filter(r => r.isVerifiedResident).length, icon: Shield, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Helpful Votes', value: userReviews.reduce((a, r) => a + r.helpfulCount, 0), icon: Award, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Member Since', value: new Date(profile?.joinedAt || Date.now()).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }), icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">

        {/* Profile Card */}
        <div className="card p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Avatar */}
            <div className="relative">
              <img
                src={profile?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(profile?.name || 'U')}&background=f97316&color=fff&size=128`}
                alt={profile?.name}
                className="w-24 h-24 rounded-2xl ring-4 ring-brand-100 dark:ring-brand-900/30"
              />
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
                <span className="text-[10px]">{profile?.role === 'parent' ? '👨‍👩‍👧' : '🎓'}</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="space-y-3">
                  <input
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="input-field text-lg font-bold"
                    placeholder="Your name"
                  />
                  <input
                    value={form.college}
                    onChange={e => setForm(f => ({ ...f, college: e.target.value }))}
                    className="input-field text-sm"
                    placeholder="College/University"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSave} disabled={saving} className="btn-primary text-sm py-2 px-4 flex items-center gap-1.5">
                      <Save size={15} /> {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button onClick={() => setEditing(false)} className="btn-secondary text-sm py-2 px-4">Cancel</button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-black text-gray-900 dark:text-white">{profile?.name || 'User'}</h1>
                      <div className="flex items-center gap-1.5 mt-1 text-gray-500 dark:text-gray-400 text-sm">
                        <Mail size={13} />
                        {profile?.email}
                      </div>
                      {profile?.college && (
                        <div className="flex items-center gap-1.5 mt-0.5 text-gray-500 dark:text-gray-400 text-sm">
                          <GraduationCap size={13} />
                          {profile.college}
                        </div>
                      )}
                      <div className="mt-2">
                        <span className={`badge ${profile?.role === 'parent' ? 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400' : 'bg-brand-100 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400'}`}>
                          {profile?.role === 'parent' ? '👨‍👩‍👧 Parent' : '🎓 Student'}
                        </span>
                        {profile?.isDemoUser && (
                          <span className="badge bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 ml-2">Demo Account</span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setEditing(true)}
                      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      <Edit2 size={17} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="card p-4 flex flex-col items-center text-center">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-2`}>
                <Icon size={18} className={color} />
              </div>
              <div className="text-xl font-black text-gray-900 dark:text-white">{value}</div>
              <div className="text-xs text-gray-400 dark:text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div>
          <div className="flex border-b border-gray-200 dark:border-gray-700 mb-5">
            {[
              { id: 'reviews', label: 'My Reviews' },
              { id: 'settings', label: 'Settings' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-3 text-sm font-medium border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-brand-500 text-brand-600 dark:text-brand-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {userReviews.length === 0 ? (
                <div className="text-center py-12">
                  <ChefHat size={48} className="text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-gray-600 dark:text-gray-400 mb-2">No reviews yet</h3>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mb-4">Share your hostel food experience to help other students</p>
                  <Link to="/write-review" className="btn-primary text-sm inline-flex items-center gap-2">
                    <Star size={15} /> Write Your First Review
                  </Link>
                </div>
              ) : (
                <>
                  {userReviews.map(review => {
                    const hostel = hostels.find(h => h.id === review.hostelId)
                    return (
                      <Link key={review.id} to={`/hostel/${hostel?.slug}`} className="card-hover p-4 block">
                        <div className="flex items-start gap-3">
                          <img src={hostel?.images?.[0]} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <div className="font-semibold text-gray-900 dark:text-white text-sm">{hostel?.name}</div>
                              <StarDisplay value={review.overallRating} size="sm" />
                            </div>
                            <div className="text-xs text-gray-400 dark:text-gray-500 mb-1">{hostel?.city}</div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{review.comment}</p>
                            <div className="flex items-center gap-2 mt-2">
                              {review.isVerifiedResident && (
                                <span className="badge bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 flex items-center gap-0.5 text-[10px]">
                                  <Shield size={8} /> Verified
                                </span>
                              )}
                              <span className="text-[10px] text-gray-400 dark:text-gray-500">{review.helpfulCount} found helpful</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                  <div className="text-center">
                    <Link to="/write-review" className="btn-primary text-sm inline-flex items-center gap-2">
                      <Star size={15} /> Write Another Review
                    </Link>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-4">
              <div className="card p-5">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Settings size={18} className="text-gray-400" />
                  Account Settings
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">Email Notifications</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">New responses to your reviews</div>
                    </div>
                    <div className="w-10 h-5 bg-brand-500 rounded-full relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">Weekly Digest</div>
                      <div className="text-xs text-gray-400 dark:text-gray-500">Top-rated hostels near your college</div>
                    </div>
                    <div className="w-10 h-5 bg-gray-200 dark:bg-gray-700 rounded-full relative cursor-pointer">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSignOut}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 border-red-200 dark:border-red-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium text-sm transition-all"
              >
                <LogOut size={17} />
                Sign Out of FoodTruth
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
