'use client'

import React, { useEffect, useState } from 'react';
import './page.css';
import Link from 'next/link';

const CartPage = () => {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);
  }, []);

  const removeItem = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  }

  // *** TU AJOUTES ICI ***
  const increaseQty = (index: number) => {
    const newCart = [...cart];
    newCart[index].qty = (newCart[index].qty || 1) + 1;
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  }

  const decreaseQty = (index: number) => {
    const newCart = [...cart];
    if ((newCart[index].qty || 1) > 1) {
      newCart[index].qty -= 1;
      setCart(newCart);
      localStorage.setItem('cart', JSON.stringify(newCart));
    }
  }
  // *** FIN AJOUT ***

  const total = cart.reduce((s, p) => s + p.price * (p.qty || 1), 0);

  return (
    <div className='cart'>
      <h1>Panier</h1>
      {cart.length === 0 ? <p>Panier vide</p> : (
        <>
          <ul>
            {cart.map((p, i) => (
              <li key={i}>
                {p.name} — {p.price}€ x {p.qty || 1}

                <button style={{ marginLeft:10 }} onClick={() => increaseQty(i)}>+</button>
                <button style={{ marginLeft:10 }} onClick={() => decreaseQty(i)}>-</button>
                <button style={{ marginLeft:10 }} onClick={() => removeItem(i)}>x</button>
              </li>
            ))}
          </ul>

          <p>Total: {total} €</p>

          <div className='button'>
            <Link href="/checkout"><button>Commander</button></Link>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;






