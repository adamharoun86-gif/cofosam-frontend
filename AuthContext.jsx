import { createContext, useState, useEffect, useCallback } from 'react'
import { authService } from './authService'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [permissions, setPermissions] = useState([])

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')
      if (token && storedUser) {
        try {
          const response = await authService.me()
          setUser(response.data)
          setPermissions(response.data.permissions || [])
          setIsAuthenticated(true)
        } catch (error) {
          logout()
        }
      }
      setIsLoading(false)
    }
    initAuth()
  }, [])

  const login = useCallback(async (credentials) => {
    try {
      const response = await authService.login(credentials)
      const { token, user } = response.data
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
      setUser(user)
      setPermissions(user.permissions || [])
      setIsAuthenticated(true)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.response?.data?.message || 'Erreur de connexion' }
    }
  }, [])

  const logout = useCallback(async () => {
    try { await authService.logout() } catch (error) {}
    finally {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setUser(null)
      setPermissions([])
      setIsAuthenticated(false)
    }
  }, [])

  const hasRole = useCallback((roles) => {
    if (!user) return false
    if (Array.isArray(roles)) return roles.includes(user.role)
    return user.role === roles
  }, [user])

  const hasPermission = useCallback((permission) => permissions.includes(permission), [permissions])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, permissions, login, logout, hasRole, hasPermission }}>
      {children}
    </AuthContext.Provider>
  )
}
