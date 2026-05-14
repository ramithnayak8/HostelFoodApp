import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Flame, Droplets, Layers, Scale, DollarSign, Leaf, EyeOff, Shield, Camera, X, CheckCircle2, Loader2 } from 'lucide-react'
import StarRating from '../components/StarRating'
import { hostels } from '../data/mockData'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

const metrics = [
  { key: 'taste', label: 'Taste', icon: Flame, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/10', desc: 'How good does the food taste? Consider flavour, seasoning, and cooking.' },
  { key: 'hygiene', label: 'Hygiene', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/10', desc: 'How clean is the kitchen and dining area? Are utensils and serving dishes clean?' },
  { key: 'variety', label: 'Variety', icon: Layers, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/10', desc: 'Does the menu change daily/weekly? Are there different dishes offered?' },
  { key: 'quantity', label: 'Quantity', icon: Scale, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/10', desc: 'Are the portion sizes sufficient? Do you leave the table feeling full?' },
  { key: 'valueForMoney', label: 'Value for Money', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/10', desc: 'Is the food quality worth the price you are paying?' },
  { key: 'freshness', label: 'Freshness', icon: Leaf, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/10', desc: 'Is food freshly cooked? Are vegetables and ingredients fresh?' },
]

const STEPS = ['select', 'ratings', 'details', 'submit']

export default function WriteReview() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState({
    hostelId: '',
    overallRating: 0,
    taste: 0,
    hygiene: 0,
    variety: 0,
    quantity: 0,
    valueForMoney: 0,
    freshness: 0,
    mealHighlight: 'lunch',
    stayDuration: '',
    isVerifiedResident: false,
    isAnonymous: false,
    comment: '',
    photos: [],
  })

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const selectedHostel = hostels.find(h => h.id === parseInt(form.hostelId))

  const canNext = () => {
    if (step === 0) return form.hostelId && form.overallRating > 0
    if (step === 1) return Object.values({ taste: form.taste, hygiene: form.hygiene, variety: form.variety, quantity: form.quantity, valueForMoney: form.valueForMoney, freshness: form.freshness }).every(v => v > 0)
    if (step === 2) return form.comment.trim().length >= 30
    return true
  }

  const handleSubmit = async () => {
    if (!user) {
      toast.error('Please sign in to submit a review')
      navigate('/auth?mode=login')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500)) // Simulate API call
    toast.success('Review submitted successfully! 🎉 Thank you for helping fellow students.', { duration: 5000 })
    navigate(`/hostel/${selectedHostel?.slug}`)
  }

  const stepLabels = ['Choose Hostel', 'Rate Food', 'Write Review', 'Submit']
  const stepIcons = ['🏠', '⭐', '✍️', '🚀']

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link to="/dashboard" className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            <ChevronLeft size={20} className="text-gray-600 dark:text-gray-400" />
          </Link>
          <div>
            <h1 className="text-xl font-black text-gray-900 dark:text-white">Write a Review</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Help other students make the right choice</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {stepLabels.map((label, i) => (
            <div key={i} className="flex flex-col items-center flex-1">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-1 transition-all ${
                i < step ? 'bg-green-500 shadow-lg' : i === step ? 'bg-brand-500 shadow-lg shadow-brand-200 dark:shadow-brand-900 scale-110' : 'bg-gray-200 dark:bg-gray-700'
              }`}>
                {i < step ? '✓' : stepIcons[i]}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-brand-600 dark:text-brand-400' : 'text-gray-400 dark:text-gray-500'}`}>
                {label}
              </span>
              {i < stepLabels.length - 1 && (
                <div className={`h-0.5 flex-1 absolute hidden`} />
              )}
            </div>
          ))}
        </div>

        <div className="card p-6 space-y-6">

          {/* Step 0: Select hostel + overall rating */}
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <label className="label block mb-2">Which hostel/PG are you reviewing?</label>
                <select
                  value={form.hostelId}
                  onChange={e => setField('hostelId', e.target.value)}
                  className="input-field"
                >
                  <option value="">Select a hostel...</option>
                  {hostels.map(h => (
                    <option key={h.id} value={h.id}>{h.name} — {h.city}</option>
                  ))}
                </select>
              </div>

              {form.hostelId && (
                <div className="p-4 bg-brand-50 dark:bg-brand-900/10 rounded-xl border border-brand-100 dark:border-brand-800 flex items-center gap-3">
                  <img src={selectedHostel?.images?.[0]} alt="" className="w-14 h-14 rounded-lg object-cover" />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{selectedHostel?.name}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{selectedHostel?.address}</div>
                  </div>
                </div>
              )}

              <div>
                <label className="label block mb-3">Overall food rating</label>
                <StarRating value={form.overallRating} onChange={v => setField('overallRating', v)} size="xl" showValue />
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {form.overallRating === 5 ? '⭐ Exceptional — restaurant-level quality' :
                    form.overallRating === 4 ? '👍 Very good — would recommend' :
                    form.overallRating === 3 ? '😐 Average — it is okay' :
                    form.overallRating === 2 ? '👎 Poor — needs major improvement' :
                    form.overallRating === 1 ? '❌ Very poor — inedible or unhygienic' : ''}
                </div>
              </div>

              <div>
                <label className="label block mb-2">Best meal of the day?</label>
                <div className="flex gap-3">
                  {[
                    { val: 'breakfast', emoji: '🌅', label: 'Breakfast' },
                    { val: 'lunch', emoji: '☀️', label: 'Lunch' },
                    { val: 'dinner', emoji: '🌙', label: 'Dinner' },
                  ].map(({ val, emoji, label }) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setField('mealHighlight', val)}
                      className={`flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all flex flex-col items-center gap-1 ${
                        form.mealHighlight === val
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-600 dark:text-brand-400'
                          : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                      }`}
                    >
                      <span className="text-xl">{emoji}</span>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: 6-dimension ratings */}
          {step === 1 && (
            <div className="space-y-5">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Rate each dimension honestly. These scores build our Food Truth Score™ and help future students make informed choices.
              </p>
              {metrics.map(({ key, label, icon: Icon, color, bg, desc }) => (
                <div key={key} className={`p-4 ${bg} rounded-xl`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon size={16} className={color} />
                    <span className="font-semibold text-gray-900 dark:text-white text-sm">{label}</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">{desc}</p>
                  <StarRating value={form[key]} onChange={v => setField(key, v)} size="lg" showValue />
                </div>
              ))}
            </div>
          )}

          {/* Step 2: Written review */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="label block mb-2">Write your review (minimum 30 characters)</label>
                <textarea
                  value={form.comment}
                  onChange={e => setField('comment', e.target.value)}
                  placeholder="Share your honest experience about the food. What did you love? What could improve? Any specific dishes that stood out?"
                  rows={5}
                  className="input-field resize-none"
                />
                <div className="flex justify-end mt-1">
                  <span className={`text-xs ${form.comment.length < 30 ? 'text-red-400' : 'text-green-500'}`}>
                    {form.comment.length} / 30+ characters
                  </span>
                </div>
              </div>

              <div>
                <label className="label block mb-2">How long did you stay?</label>
                <select value={form.stayDuration} onChange={e => setField('stayDuration', e.target.value)} className="input-field">
                  <option value="">Select duration...</option>
                  {['< 1 month', '1-3 months', '3-6 months', '6-12 months', '1+ year'].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.isVerifiedResident ? 'border-green-500 bg-green-50 dark:bg-green-900/10' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}
                >
                  <input type="checkbox" checked={form.isVerifiedResident} onChange={e => setField('isVerifiedResident', e.target.checked)} className="mt-0.5 accent-green-500" />
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-sm text-gray-900 dark:text-white">
                      <Shield size={14} className="text-green-500" /> I am/was a resident here
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Verified resident reviews carry more weight in our scoring system
                    </div>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.isAnonymous ? 'border-gray-500 bg-gray-50 dark:bg-gray-700/50' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'}`}
                >
                  <input type="checkbox" checked={form.isAnonymous} onChange={e => setField('isAnonymous', e.target.checked)} className="mt-0.5 accent-gray-500" />
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-sm text-gray-900 dark:text-white">
                      <EyeOff size={14} className="text-gray-500" /> Post anonymously
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Your name won't be shown. Use this if you're worried about retaliation from the PG owner.
                    </div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Step 3: Confirm & Submit */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-4xl mb-2">🚀</div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Ready to submit?</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Review your ratings before submitting</p>
              </div>

              <div className="card p-4 space-y-2">
                <div className="font-semibold text-gray-900 dark:text-white">{selectedHostel?.name}</div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  Overall: {'⭐'.repeat(form.overallRating)} ({form.overallRating}/5)
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {metrics.map(({ key, label, color, icon: Icon }) => (
                    <div key={key} className="text-center p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">{form[key]}/5</div>
                      <div className="text-[10px] text-gray-400 dark:text-gray-500">{label}</div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 italic mt-2 border-t border-gray-100 dark:border-gray-700 pt-2">
                  "{form.comment.slice(0, 100)}{form.comment.length > 100 ? '...' : ''}"
                </p>
                <div className="flex gap-2 mt-1">
                  {form.isVerifiedResident && <span className="badge bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 flex items-center gap-0.5"><Shield size={9} /> Verified</span>}
                  {form.isAnonymous && <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 flex items-center gap-0.5"><EyeOff size={9} /> Anonymous</span>}
                </div>
              </div>

              <div className="p-3 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-700 dark:text-amber-400">
                ℹ️ Your review will be publicly visible. By submitting, you confirm this is your genuine experience.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-700">
            <button
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className="btn-secondary text-sm flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} /> Back
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={!canNext()}
                className="btn-primary text-sm flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next <ChevronRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="btn-primary text-sm flex items-center gap-2"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={16} />}
                {loading ? 'Submitting...' : 'Submit Review'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
