import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      // Load demo user from localStorage
      const demoUser = localStorage.getItem('demo_user')
      if (demoUser) {
        const parsed = JSON.parse(demoUser)
        setUser(parsed)
        setProfile(parsed)
      }
      setLoading(false)
      return
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      setLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) fetchProfile(session.user.id)
      else setProfile(null)
    })

    return () => subscription.unsubscribe()
  }, [])

  async function fetchProfile(userId) {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    if (data) setProfile(data)
  }

  async function signUp({ email, password, name, college, role }) {
    if (!isSupabaseConfigured) {
      const demoUser = {
        id: 'demo-' + Date.now(),
        email,
        name,
        college,
        role,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f97316&color=fff`,
        joinedAt: new Date().toISOString(),
        reviewCount: 0,
        isDemoUser: true,
      }
      localStorage.setItem('demo_user', JSON.stringify(demoUser))
      setUser(demoUser)
      setProfile(demoUser)
      return { data: demoUser, error: null }
    }

    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return { data: null, error }

    const { error: profileError } = await supabase.from('profiles').insert({
      id: data.user.id,
      name,
      email,
      college,
      role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=f97316&color=fff`,
    })

    if (!profileError) fetchProfile(data.user.id)
    return { data, error: profileError }
  }

  async function signIn({ email, password }) {
    if (!isSupabaseConfigured) {
      const demoUser = localStorage.getItem('demo_user')
      if (demoUser) {
        const parsed = JSON.parse(demoUser)
        setUser(parsed)
        setProfile(parsed)
        return { data: parsed, error: null }
      }
      return { data: null, error: { message: 'No account found. Please sign up first.' } }
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  }

  async function signOut() {
    if (!isSupabaseConfigured) {
      localStorage.removeItem('demo_user')
      setUser(null)
      setProfile(null)
      return
    }
    await supabase.auth.signOut()
    setUser(null)
    setProfile(null)
  }

  async function updateProfile(updates) {
    if (!isSupabaseConfigured) {
      const updated = { ...profile, ...updates }
      localStorage.setItem('demo_user', JSON.stringify(updated))
      setProfile(updated)
      setUser(updated)
      return { data: updated, error: null }
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id)
      .select()
      .single()
    if (data) setProfile(data)
    return { data, error }
  }

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
