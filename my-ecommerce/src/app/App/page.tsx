import React, { Component } from 'react'
import './page.css'
import { AuthProvider } from '@/Context/AuthContext';
import Navbar from '@/Components/Navbar/Navbar';
import { AppProps } from 'next/app';


const page = ({ Component, pageProps }: AppProps) => {
  return (
    <AuthProvider>
      <Navbar />
      <main style={{ padding: 16 }}>
        <Component {...pageProps} />
      </main>
    </AuthProvider>
  );
}

export default page
