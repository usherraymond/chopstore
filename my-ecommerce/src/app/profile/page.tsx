'use client'

import React, { useEffect, useState } from 'react'
import { useAuth } from '@/Context/AuthContext'
import { api } from '@/Lib/api'

type OrderItem = {
  id: number
  productId: number
  name: string
  qty: number
  price: number
}

type Order = {
  id: number
  userId: number
  total: number
  items: OrderItem[]
}

const ProfilePage = () => {
  const [orders, setOrders] = useState<Order[]>([])
  const { user, token } = useAuth()

  useEffect(() => {
    if (!user || !token) return

    const fetchOrders = async () => {
      try {
        const res = await fetch('http://localhost:5000/orders', {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
        })
        if (!res.ok) throw new Error('Erreur récupération commandes')
        const data: Order[] = await res.json()
        console.log('Commandes reçues du backend:', data)
        setOrders(data)
      } catch (err: any) {
        console.error(err)
      }
    }

    fetchOrders()
  }, [user, token])

  return (
    <div>
      <h1>Mon profil</h1>

      {orders.length === 0 ? (
        <p>Aucune commande passée</p>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={{ border: '1px solid #ccc', padding: '1rem', marginBottom: '1rem' }}>
            <h2>Commande #{order.id}</h2>
            <p>Total: {order.total} €</p>
            <h3>Articles :</h3>
            <ul>
              {order.items.map(item => (
                <li key={item.id}>
                  {item.name} — {item.qty} x {item.price} € = {item.qty * item.price} €
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  )
}

export default ProfilePage



