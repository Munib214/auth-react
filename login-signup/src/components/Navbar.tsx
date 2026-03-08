import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user } = useAuth()
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-white/70 dark:bg-neutral-900/60 border-b border-neutral-200/60 dark:border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500"></span>
          <span className="font-semibold">AuthApp</span>
        </Link>
        <div className="flex items-center gap-2">
          {!user && (
            <>
              <Link to="/login" className="secondary-btn px-3 py-1.5">Login</Link>
              <Link to="/signup" className="primary-btn px-3 py-1.5">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
