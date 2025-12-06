'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Initialize demo user if no users exist
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    if (users.length === 0) {
      const demoUser = {
        id: 'user-1',
        email: 'demo@eduhub.com',
        password: 'demo123',
        fullName: 'Demo User',
        role: 'Student',
        createdAt: new Date().toISOString()
      }
      users.push(demoUser)
      localStorage.setItem('users', JSON.stringify(users))
    }
    
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user')
    const storedToken = localStorage.getItem('token')
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      // For MVP, simple authentication - in production, use real API
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const user = users.find(u => u.email === email && u.password === password)
      
      if (user) {
        const token = `token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        const userData = {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role || 'Student'
        }
        
        localStorage.setItem('user', JSON.stringify(userData))
        localStorage.setItem('token', token)
        setUser(userData)
        return { success: true, user: userData }
      } else {
        return { success: false, error: 'Invalid email or password' }
      }
    } catch (error) {
      return { success: false, error: 'Login failed. Please try again.' }
    }
  }

  const signup = async (fullName, email, password) => {
    try {
      // Check if user already exists
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      const existingUser = users.find(u => u.email === email)
      
      if (existingUser) {
        return { success: false, error: 'User with this email already exists' }
      }

      // Create new user
      const newUser = {
        id: `user-${Date.now()}`,
        email,
        password, // In production, hash this!
        fullName,
        role: 'Student',
        createdAt: new Date().toISOString()
      }

      users.push(newUser)
      localStorage.setItem('users', JSON.stringify(users))

      // Auto login after signup
      const token = `token-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const userData = {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role
      }
      
      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', token)
      setUser(userData)
      
      return { success: true, user: userData }
    } catch (error) {
      return { success: false, error: 'Signup failed. Please try again.' }
    }
  }

  const logout = () => {
    localStorage.removeItem('user')
    localStorage.removeItem('token')
    setUser(null)
    // Use window.location for immediate redirect
    if (typeof window !== 'undefined') {
      window.location.href = '/login'
    } else {
      router.push('/login')
    }
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

