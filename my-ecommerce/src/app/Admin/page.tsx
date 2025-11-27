import React, { useEffect } from 'react'
import './page.css'
import { useAuth } from '@/Context/AuthContext';
import { useRouter } from 'next/router';


const AdminPage = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') router.replace('/login');
    }
  }, [user, loading]);

  if (loading || !user) return <div className='charge'>Chargement...</div>;
  return <div className='admin'><h1>Panel Admin</h1><p>Bienvenue {user.username}</p></div>;
}

export default AdminPage
