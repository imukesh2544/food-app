// pages/Cart.jsx - Shopping cart and checkout
import { useState }       from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart }        from '../context/CartContext'
import { useAuth }        from '../context/AuthContext'
import api                from '../utils/api'
import toast              from 'react-hot-toast'

export default function Cart() {
  const { items, totalAmount, updateQuantity, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [address, setAddress]   = useState(user?.address || '')
  const [placing, setPlacing]   = useState(false)

  const deliveryFee = totalAmount > 0 ? 40 : 0
  const grandTotal  = totalAmount + deliveryFee

  const placeOrder = async () => {
    if (!address.trim()) return toast.error('Please enter a delivery address')
    if (items.length === 0) return

    setPlacing(true)
    try {
      // Build order payload
      const restaurantId = items[0].food.restaurant._id || items[0].food.restaurant
      const orderItems   = items.map((i) => ({
        food:     i.food._id,
        name:     i.food.name,
        price:    i.food.price,
        quantity: i.quantity,
      }))

      await api.post('/api/orders', {
        restaurantId,
        items: orderItems,
        deliveryAddress: address,
        paymentMethod: 'cash_on_delivery',
      })

      await clearCart()
      toast.success('Order placed successfully! 🎉')
      navigate('/orders')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order')
    } finally {
      setPlacing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-white mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add some delicious food to get started!</p>
        <Link to="/" className="btn-primary">Browse Restaurants</Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-6">Your Cart</h1>

      <div className="grid md:grid-cols-3 gap-6">

        {/* ── Cart Items ─────────────────── */}
        <div className="md:col-span-2 space-y-3">
          {items.map(({ food, quantity }) => (
            <div key={food._id} className="card p-4 flex items-center gap-4">
              <img
                src={food.image}
                alt={food.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0 bg-dark-600"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100' }}
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate">{food.name}</p>
                <p className="text-brand font-bold">₹{food.price}</p>
              </div>
              {/* Quantity controls */}
              <div className="flex items-center gap-2 bg-dark-600 rounded-xl px-1">
                <button
                  onClick={() => updateQuantity(food._id, quantity - 1)}
                  className="w-8 h-8 flex items-center justify-center text-brand font-bold hover:bg-dark-500 rounded-lg"
                >−</button>
                <span className="text-white font-semibold min-w-[1.5rem] text-center">{quantity}</span>
                <button
                  onClick={() => updateQuantity(food._id, quantity + 1)}
                  className="w-8 h-8 flex items-center justify-center text-brand font-bold hover:bg-dark-500 rounded-lg"
                >+</button>
              </div>
              <p className="font-bold text-white w-16 text-right">₹{food.price * quantity}</p>
            </div>
          ))}
        </div>

        {/* ── Order Summary ──────────────── */}
        <div className="space-y-4">
          {/* Bill */}
          <div className="card p-5">
            <h3 className="font-bold text-white mb-4">Bill Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Item total</span>
                <span>₹{totalAmount}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Delivery fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="border-t border-dark-500 pt-2 flex justify-between font-bold text-white">
                <span>To pay</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="card p-5">
            <h3 className="font-bold text-white mb-3">Delivery Address</h3>
            <textarea
              className="input resize-none h-24 text-sm"
              placeholder="Enter your full delivery address..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          {/* Place Order button */}
          <button
            onClick={placeOrder}
            disabled={placing}
            className="btn-primary w-full py-3 text-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {placing ? 'Placing Order...' : `Place Order · ₹${grandTotal}`}
          </button>
          <p className="text-gray-600 text-xs text-center">Cash on delivery</p>
        </div>
      </div>
    </div>
  )
}
