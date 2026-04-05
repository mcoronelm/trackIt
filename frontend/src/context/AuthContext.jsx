import { createContext, useState, useEffect, useCallback } from 'react'
import client from '../api/client'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  // On mount, check if tokens exist and fetch user profile
  useEffect(() => {
    const access = localStorage.getItem('access')
    if (!access) { setLoading(false); return }
    client.get('/auth/me/')
      .then(res => setUser(res.data))
      .catch(() => {
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')
      })
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (email, password) => {
    const { data } = await client.post('/auth/login/', { email, password })
    localStorage.setItem('access',  data.access)
    localStorage.setItem('refresh', data.refresh)
    const profile = await client.get('/auth/me/')
    setUser(profile.data)
  }, [])

  const register = useCallback(async (email, username, password) => {
    await client.post('/auth/register/', { email, username, password })
    await login(email, password)
  }, [login])

  const logout = useCallback(() => {
    localStorage.removeItem('access')
    localStorage.removeItem('refresh')
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
