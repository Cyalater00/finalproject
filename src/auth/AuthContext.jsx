import { createContext, useContext, useState } from 'react'

const STORAGE_KEY = 'balcony-field-notes-user'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const username = localStorage.getItem(STORAGE_KEY)
    return username ? { username } : null
  })

  const login = (username) => {
    const authenticatedUser = { username: username.trim() }
    localStorage.setItem(STORAGE_KEY, authenticatedUser.username)
    setUser(authenticatedUser)
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: Boolean(user), login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
