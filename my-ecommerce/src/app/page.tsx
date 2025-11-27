'use client';

import React, { useEffect, useState } from 'react';
import Navbar from "@/Components/Navbar/Navbar";
import ProductCard from "@/Components/ProductCard/ProductCard";
import Protecte from "@/Components/Protecte/Protecte";
import Footer from "@/Components/Footer/Footer";

import './home.css'

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/products');
        if (!res.ok) throw new Error('Erreur récupération produits');
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div>
      <Navbar />
      <Protecte />

      <div className="products-container">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <Footer/>
    </div>
  );
}

