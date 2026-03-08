import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-500/10 dark:from-neutral-900 dark:to-neutral-800 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold">Dashboard</h1>
          <button className="secondary-btn" onClick={handleLogout}>Logout</button>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="auth-card p-6">
            <h2 className="text-lg font-semibold">Welcome</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">Logged in as {user?.name} ({user?.email})</p>
          </div>
          <div className="auth-card p-6">
            <h2 className="text-lg font-semibold">Stats</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">This is a dummy card.</p>
          </div>
          <div className="auth-card p-6">
            <h2 className="text-lg font-semibold">Quick Actions</h2>
            <div className="mt-3 flex gap-3">
              <button className="primary-btn">Primary</button>
              <button className="secondary-btn">Secondary</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
