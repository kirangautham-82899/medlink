import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../auth/AuthProvider'

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await register(name, email, password)
      nav('/profile')
    } catch (e: any) {
      setError(e?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-600/30">
            <UserPlus className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">Create your account</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">Join MedLink to save your medications and preferences</p>
        </div>
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur p-6 shadow-lg shadow-violet-900/5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600 dark:bg-rose-500/10">
              {error}
            </motion.p>
          )}
          <label className="block text-sm">
            <span className="text-gray-700 dark:text-slate-300">Name</span>
            <input className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white" value={name} onChange={(e)=>setName(e.target.value)} required />
          </label>
          <label className="block text-sm">
            <span className="text-gray-700 dark:text-slate-300">Email</span>
            <input className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
          </label>
          <label className="block text-sm">
            <span className="text-gray-700 dark:text-slate-300">Password</span>
            <input className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
          </label>
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            className="w-full rounded-lg bg-violet-600 px-4 py-2 font-medium text-white shadow-md shadow-violet-600/25 hover:bg-violet-700 disabled:opacity-60"
          >
            {loading ? 'Creating…' : 'Create account'}
          </motion.button>
          <p className="text-xs text-gray-600 dark:text-slate-400">Already have an account? <Link to="/login" className="text-violet-700 hover:underline dark:text-violet-400">Login</Link></p>
        </motion.form>
      </motion.div>
    </div>
  )
}
