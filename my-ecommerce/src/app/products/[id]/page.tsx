'use client';

import React from 'react';
import './page.css';
import { useParams } from 'next/navigation';
import useSWR from 'swr';
import { api } from '../../../Lib/api';

const fetcher = (url: string) => api(url);

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data, error } = useSWR(id ? `/products/${id}` : null, fetcher);

  if (error) return <div>Erreur de chargement du produit.</div>;
  if (!data) return <div>Chargement...</div>;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((item: any) => item.id === data.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: data.id, name: data.name, price: data.price, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Produit ajouté au panier !');
  };

  return (
    <div className="product-page">
      <h1>{data.name}</h1>
      <img
        src={`http://localhost:5000${data.imageUrl}`}
        alt={data.name}
        className="product-image"
      />

      <p><strong>Prix :</strong> {data.price} €</p>
      <p>{data.description}</p>

      <button onClick={handleAddToCart} className="add-to-cart-btn">
        Ajouter au panier
      </button>
    </div>
  );
}

