// pages/Orders.jsx - User order history
import { useState, useEffect } from 'react'
import api from '../utils/api'

// Map status → color + label
const STATUS = {
  pending:          { color: 'bg-yellow-500/20 text-yellow-400',  label: 'Pending' },
  confirmed:        { color: 'bg-blue-500/20 text-blue-400',      label: 'Confirmed' },
  preparing:        { color: 'bg-orange-500/20 text-orange-400',  label: 'Preparing' },
  out_for_delivery: { color: 'bg-purple-500/20 text-purple-400',  label: 'Out for Delivery' },
  delivered:        { color: 'bg-green-500/20 text-green-400',    label: 'Delivered' },
  cancelled:        { color: 'bg-red-500/20 text-red-400',        label: 'Cancelled' },
}

export default function Orders() {
  const [orders,  setOrders]  = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/orders')
      .then(({ data }) => setOrders(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card h-32 animate-pulse bg-dark-700" />
        ))}
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">📦</div>
        <h2 className="text-2xl font-bold text-white mb-2">No orders yet</h2>
        <p className="text-gray-500">Your order history will appear here</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">My Orders</h1>

      <div className="space-y-4">
        {orders.map((order) => {
          const s = STATUS[order.status] || STATUS.pending
          return (
            <div key={order._id} className="card p-5">
              {/* Header row */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-bold text-white text-lg">
                    {order.restaurant?.name || 'Restaurant'}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className={`badge ${s.color}`}>{s.label}</span>
              </div>

              {/* Items list */}
              <div className="space-y-1 mb-3">
                {order.items.map((item, idx) => (
                  <p key={idx} className="text-gray-400 text-sm">
                    {item.quantity}× {item.name} — ₹{item.price * item.quantity}
                  </p>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-dark-500 pt-3 flex items-center justify-between text-sm">
                <span className="text-gray-500">📍 {order.deliveryAddress}</span>
                <span className="font-bold text-white">₹{order.totalAmount}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
