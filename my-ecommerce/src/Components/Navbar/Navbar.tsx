'use client'

import React from 'react'
import './Navbar.css'
import Link from 'next/link';
import { useAuth } from '@/Context/AuthContext';




const Navbar = () => {
    const { user, logout } = useAuth();
    return (
        <nav>
            <div className='logo'>ENGEH-SHOP</div>
            <div className='nav-link'>
                
                    <div className='list'><Link  href="/">Accueil</Link></div>
                    <div className='list'><Link  href="/cart">Panier</Link></div>
                
                
                {user ? (
                    <> 
                        
                        <div className='list'><Link  href="/profile">{user.username}</Link></div>
                        {user.role === 'admin' && <div className='list'><Link  href="/admin">Admin</Link></div>}
                        <button  onClick={() => logout()}>Déconnexion</button>
                       
                        
                    </>
                ) : (
                    <>  
                        <div className='list btn-1'><Link href="/login">Connexion</Link></div>
                        <div className='list btn-2'><Link href="/signup">Inscription</Link></div>
                       
                       
                    </>
                )}
            </div>

        </nav>
    );
}

export default Navbar






