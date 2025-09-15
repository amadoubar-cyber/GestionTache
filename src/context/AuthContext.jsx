import { createContext, useContext, useState, useEffect } from 'react'
import { apiRequest, apiConfig } from '../config/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté au chargement
    const savedUser = localStorage.getItem('user')
    const token = localStorage.getItem('token')
    
    if (savedUser && token) {
      // Vérifier si le token est encore valide
      verifyToken().then((isValid) => {
        if (isValid) {
          setUser(JSON.parse(savedUser))
        } else {
          logout()
        }
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [])

  const verifyToken = async () => {
    try {
      await apiRequest(apiConfig.endpoints.auth.verify)
      return true
    } catch (error) {
      return false
    }
  }

  const signup = async (email, password, name) => {
    try {
      const response = await apiRequest(apiConfig.endpoints.auth.signup, {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      })
      
      // Sauvegarder le token et l'utilisateur
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      setUser(response.user)
      
      return { success: true, user: response.user }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const login = async (email, password) => {
    try {
      const response = await apiRequest(apiConfig.endpoints.auth.login, {
        method: 'POST',
        body: JSON.stringify({ email, password })
      })
      
      // Sauvegarder le token et l'utilisateur
      localStorage.setItem('token', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      setUser(response.user)
      
      return { success: true, user: response.user }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }

  const resetPassword = async (email) => {
    try {
      const response = await apiRequest(apiConfig.endpoints.auth.forgotPassword, {
        method: 'POST',
        body: JSON.stringify({ email })
      })
      
      return { 
        success: true, 
        message: response.message
      }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const value = {
    user,
    loading,
    signup,
    login,
    logout,
    resetPassword
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
