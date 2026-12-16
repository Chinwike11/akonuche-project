import { createContext, useContext, useState } from 'react'
import { api } from '../api.js'

const AuthContext = createContext(null)
const SESSION_KEY = 'akonuche-session'

const read = () => { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)) } catch { return null } }

// Passwords are now checked by the server. The browser only keeps who you are and a token.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read()?.user ?? null)  // null = nobody logged in
  const start = ({ user, token }) => {
    setUser(user)
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ user, token })) } catch { /* ignore */ }
  }
  const send = async (path, body, requiredRole) => {
    try {
      const r = await api(path, { method: 'POST', body })
      if (requiredRole && r.user.role !== requiredRole) return { ok: false, error: 'This account is not authorised for the admin area.' }
      start(r)
      return { ok: true, user: r.user }
    } catch (e) { return { ok: false, error: e.message } }
  }
  const register = ({ name, email, password, role }) => send('/auth/register', { name, email, password, role })
  const login = (email, password, requiredRole) => send('/auth/login', { email, password }, requiredRole)
  const logout = () => { setUser(null); try { sessionStorage.removeItem(SESSION_KEY) } catch { /* ignore */ } }
  return <AuthContext.Provider value={{ user, register, login, logout }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
