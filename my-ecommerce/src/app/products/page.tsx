'use client';

import React from 'react';
import './page.css';
import ProductCard from '@/Components/ProductCard/ProductCard';
import useSWR from 'swr';
import { getProducts } from '@/Lib/products';

export default function ProductsPage() {

  const { data: products, error } = useSWR('/products', getProducts);

  if (error) return <div>Erreur de chargement des produits</div>;
  if (!products) return <div>Chargement...</div>;

  return (
    <div className="products-page">
      <h1>Nos Produits</h1>

      <div className="products-grid">
        {products.map((p) =>
          p ? <ProductCard key={p.id} product={p} /> : null
        )}
      </div>
    </div>
  );
}

