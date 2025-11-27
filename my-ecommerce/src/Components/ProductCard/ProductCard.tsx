'use client';

import React from 'react';
import Link from 'next/link';
import './ProductCard.css';

interface ProductProps {
  product: {
    id?: number;
    name: string;
    description: string;
    price: number;
    imageUrl?: string;
  };
}

const ProductCard: React.FC<ProductProps> = ({ product }) => {
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existing = cart.find((p: any) => p.id === product.id);
    if (existing) {
      existing.qty = (existing.qty || 1) + 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} ajouté au panier !`);
  };

  // 🔹 Vérifie la valeur de product.imageUrl
  console.log('Image URL du produit:', product.imageUrl);

  return (
    <div className="product-card">
      <img
        src={
          product.imageUrl
            ? `http://localhost:5000${product.imageUrl}`
            : `http://localhost:5000/image/placeholder.jpg`
        }
        alt={product.name}
        className="product-image"
      />

      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <p className="product-price">{product.price} €</p>
      </div>

      <div className="product-actions">
        <button onClick={addToCart}>Ajouter au panier</button>
        <Link href={`/products/${product.id}`}>Voir détails</Link>
      </div>
    </div>
  );
};


export default ProductCard;



