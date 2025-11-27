'use client'
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import './page.css';
import { api } from '@/Lib/api';

const SignupPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      
      const res = await api('/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          email,
          password,
          username,
        }),
      });

     
      localStorage.setItem('access_token', res.access_token);

      toast.success('inscription réussie !')

      setTimeout(() => {
      router.push('/')
    }, 6000)

    
    } catch (err: any) {
      toast.error('Erreur d\'inscription : ' + err.message);
      
    }
  }

  return (
    <div className='signup'>
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label>Nom d'utilisateur</label>
        <input
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit">S'inscrire</button>
      </form>

      <ToastContainer />
    </div>
  );
}

export default SignupPage;

