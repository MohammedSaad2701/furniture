import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { api, useStore } from '@/lib/store'
import type { Product } from '@/lib/products-data'

interface Order {
  id: string
  items: (Product & { quantity: number })[]
  amount: number
  confirmed: number
  created_at: number
}

export default function Orders() {
  const { user } = useStore()
  const [orders, setOrders] = useState<Order[]>()
  const [error, setError] = useState('')
  useEffect(() => {
    if (user) api<Order[]>('orders').then(setOrders).catch(err => setError(err.message))
  }, [user])
  if (!user) return <Navigate to="/auth/login" replace />
  return (
    <section className="max-w-3xl mx-auto px-6 pt-32 pb-20 min-h-[70vh]">
      <h1 className="font-serif text-5xl mb-10">My orders</h1>
      {error || (!orders ? 'Loading…' : !orders.length && 'You have no orders yet.')}
      {orders?.map(order => (
        <article key={order.id} className="border-t py-6">
          <div className="flex justify-between gap-4 mb-4">
            <span>{new Date(order.created_at * 1000).toLocaleDateString()} · {order.confirmed ? 'Payment submitted' : 'Payment pending'}</span>
            <strong>₹{(order.amount / 100).toLocaleString('en-IN')}</strong>
          </div>
          {order.items.map(item => <p key={item.id}>{item.name} × {item.quantity}</p>)}
        </article>
      ))}
    </section>
  )
}
