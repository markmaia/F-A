import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      // Success! Redirect to dashboard
      navigate('/admin/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A1628] px-6">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="text-center mb-8">
          <Link to="/" className="font-serif text-3xl text-[#142D4E] tracking-wide">
            F<span className="text-[#C6A15B]">&</span>A
          </Link>
          <h1 className="font-serif text-2xl text-[#142D4E] mt-4">Admin Portal</h1>
          <p className="text-sm text-[#142D4E]/50 mt-2">Sign in to manage your properties and inquiries.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-6 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-[#142D4E]/60 font-bold ml-1">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#F7F5F0] border border-[#142D4E]/10 p-4 rounded-xl text-sm text-[#142D4E] focus:outline-none focus:border-[#C6A15B] mt-2"
              placeholder="admin@faithhomes.co.ke"
            />
          </div>
          <div>
            <label className="text-[10px] uppercase tracking-widest text-[#142D4E]/60 font-bold ml-1">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#F7F5F0] border border-[#142D4E]/10 p-4 rounded-xl text-sm text-[#142D4E] focus:outline-none focus:border-[#C6A15B] mt-2"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#142D4E] hover:bg-[#C6A15B] text-white font-bold text-sm uppercase tracking-widest py-4 rounded-xl transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}