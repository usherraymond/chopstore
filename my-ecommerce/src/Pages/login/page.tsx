'use client'

import React, { useState } from 'react'
import './Login.css'
import { useAuth } from '../../Context/AuthContext';
import { useRouter } from 'next/navigation'; 

const page = () => {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/'); 
    } catch (err: any) {
      alert('Erreur login: ' + err.message);
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Se connecter</button>
      </form>
    </div>
  );
}

export default page;

