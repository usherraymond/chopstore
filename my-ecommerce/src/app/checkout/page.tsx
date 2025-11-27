'use client';

import React from 'react';
import './page.css';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/Context/AuthContext';
import { api } from '@/Lib/api';

const Checkout = () => {
  const { user } = useAuth();
  const router = useRouter();

  async function handleCheckout() {
    if (!user) {
      router.push('/login');
      return;
    }
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');

    try {
      await api('/orders', {
        method: 'POST',
        body: JSON.stringify({ items: cart }),
      }, { useCredentials: false }); 
      localStorage.removeItem('cart');
      alert('Commande passée');
      router.push('/profile');
    } catch (err: any) {
      alert('Erreur: ' + err.message);
    }
  }

  return (
    <div className='check'>
      <h1>Checkout</h1>
      <button onClick={handleCheckout}>Payer</button>
    </div>
  );
}

export default Checkout;

