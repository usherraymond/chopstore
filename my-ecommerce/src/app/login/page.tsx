'use client'

import React, { useState } from 'react'
import './page.css'
import { useRouter } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@/Context/AuthContext'
import { FiEye, FiEyeOff } from 'react-icons/fi' // <-- import des icônes

const LoginPage = () => {
  const router = useRouter()
  const { login } = useAuth() 
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false) // <-- état pour afficher le mot de passe

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!email || !password) {
      toast.error('Veuillez remplir tous les champs')
      return
    }

    try {
      setLoading(true)

      await login(email, password)

      toast.success('Connexion réussie')

      setTimeout(() => {
        router.push('/') 
      }, 2000)
    } catch (err: any) {
      toast.error('Erreur de connexion : ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login">
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="ex: user@gmail.com"
          required
        />

        <label>Mot de passe</label>
        <div className="password-input">
          <input
            type={showPassword ? 'text' : 'password'} // <-- toggle type
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="********"
            required
          />
          <span
            className="password-toggle"
            onClick={() => setShowPassword(prev => !prev)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default LoginPage







