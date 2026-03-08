import { createContext, useContext, useEffect, useMemo, useState } from 'react'

type User = {
  id: string
  name: string
  email: string
}

type AuthContextValue = {
  user: User | null
  signup: (name: string, email: string, password: string) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const LS_KEY_USERS = 'app_users'
const LS_KEY_SESSION = 'app_session'

function delay(ms: number) {
  return new Promise((res) => setTimeout(res, ms))
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const raw = localStorage.getItem(LS_KEY_SESSION)
    if (raw) {
      try {
        const saved = JSON.parse(raw) as User
        setUser(saved)
      } catch {}
    }
  }, [])

  useEffect(() => {
    if (user) {
      localStorage.setItem(LS_KEY_SESSION, JSON.stringify(user))
    } else {
      localStorage.removeItem(LS_KEY_SESSION)
    }
  }, [user])

  async function signup(name: string, email: string, password: string) {
    await delay(500)
    const raw = localStorage.getItem(LS_KEY_USERS)
    const users = raw ? (JSON.parse(raw) as Array<User & { password: string }>) : []
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
    if (exists) {
      throw new Error('Email already registered')
    }
    const newUser: User & { password: string } = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
    }
    users.push(newUser)
    localStorage.setItem(LS_KEY_USERS, JSON.stringify(users))
    setUser({ id: newUser.id, name: newUser.name, email: newUser.email })
  }

  async function login(email: string, password: string) {
    await delay(400)
    const raw = localStorage.getItem(LS_KEY_USERS)
    const users = raw ? (JSON.parse(raw) as Array<User & { password: string }>) : []
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
    if (!found) {
      throw new Error('Invalid email or password')
    }
    setUser({ id: found.id, name: found.name, email: found.email })
  }

  function logout() {
    setUser(null)
  }

  const value = useMemo<AuthContextValue>(() => ({ user, signup, login, logout }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
