'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { jwtDecode } from 'jwt-decode'
import { api } from '@/Lib/api'

type User = {
  id: number
  username: string
  email?: string
  role?: string
}

type AuthContextType = {
  user: User | null
   token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  loading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const [token, setToken] = useState<string | null>(null)


  //  Charger le user au démarrage si token existe
  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      try {
        const payload: any = jwtDecode(token)
        setUser({
          id: payload.sub,
          username: payload.username,
          email: payload.email,
          role: payload.role,
        })
      } catch (err) {
        console.error('Erreur de décodage JWT:', err)
        localStorage.removeItem('access_token')
      }
    }
    setLoading(false)
  }, [])

  //  Login avec email + password
  async function login(email: string, password: string) {
    const res = await api(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      },
      { useCredentials: false }
    )
    


    if (!res || !res.access_token) throw new Error('Token non reçu')

    const newToken = res.access_token
    localStorage.setItem('access_token', newToken)
    setToken(newToken)

    // Décode le token JWT pour extraire les infos
    const payload: any = jwtDecode(newToken)
    setUser({
      id: payload.sub,
      username: payload.username,
      email: payload.email,
      role: payload.role,
    })
  }

  //  Logout simple
  function logout() {
    localStorage.removeItem('access_token')
    setUser(null)
    setToken(null)
  }
  //ajout du token
  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

//  Hook custom
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

