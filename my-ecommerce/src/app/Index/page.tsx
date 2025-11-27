'use client'

import React from 'react'
import useSWR from 'swr';
import './page.css'
import { api } from '@/Lib/api';
import Product from '@/Components/ProductCard/ProductCard';




const fetcher = (url: string) => api(url);

const IndexPage = () => {
   const { data, error } = useSWR('/products', fetcher);

  if (error) return <div className='err-cargement'>Erreur chargement</div>;
  if (!data) return <div className='chargement'>Chargement...</div>;

  return (
    <div className='catalogue'>
      <h1>Catalogue</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {data.map((p: any) => <Product key={p.id} product={p} />)}
      </div>
    </div>
  );
}

export default IndexPage
