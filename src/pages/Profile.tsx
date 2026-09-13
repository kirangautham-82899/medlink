import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { UserCircle2 } from 'lucide-react'
import { useAuth } from '../auth/AuthProvider'

export default function Profile() {
  const { user, logout } = useAuth()

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur p-6 shadow-lg shadow-violet-900/5 dark:border-slate-800 dark:bg-slate-900/70"
        >
          <p className="text-sm text-gray-700 dark:text-slate-300">You are not logged in.</p>
          <div className="mt-4 flex gap-3">
            <Link to="/login" className="rounded-lg bg-violet-600 px-4 py-2 text-white hover:bg-violet-700">Login</Link>
            <Link to="/register" className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Register</Link>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 py-14">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mb-6 text-center">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
            <UserCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">{user.name}</h1>
          <p className="text-sm text-gray-500 dark:text-slate-400">{user.email}</p>
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur p-6 shadow-lg shadow-violet-900/5 dark:border-slate-800 dark:bg-slate-900/70">
          <dl className="grid grid-cols-3 gap-4 text-sm">
            <dt className="text-gray-500 dark:text-slate-400">Name</dt>
            <dd className="col-span-2 font-medium text-gray-900 dark:text-white">{user.name}</dd>
            <dt className="text-gray-500 dark:text-slate-400">Email</dt>
            <dd className="col-span-2 font-medium text-gray-900 dark:text-white">{user.email}</dd>
            <dt className="text-gray-500 dark:text-slate-400">User ID</dt>
            <dd className="col-span-2 text-gray-700 dark:text-slate-300 truncate">{user.id}</dd>
          </dl>
          <div className="mt-6 flex gap-3">
            <button onClick={logout} className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Logout</button>
            <Link to="/finder" className="rounded-lg bg-violet-600 px-4 py-2 text-white hover:bg-violet-700">Back to Finder</Link>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
