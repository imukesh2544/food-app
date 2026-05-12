// context/CartContext.jsx - Global shopping cart state
import { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'
import { useAuth } from './AuthContext'
import toast from 'react-hot-toast'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [items, setItems] = useState([])   // [{ food, quantity }]

  // Load cart from backend when user logs in
  useEffect(() => {
    if (user) fetchCart()
    else      setItems([])
  }, [user])

  const fetchCart = async () => {
    try {
      const { data } = await api.get('/api/cart')
      setItems(data)
    } catch { /* ignore */ }
  }

  const addToCart = async (food) => {
    if (!user) {
      toast.error('Please login to add items')
      return
    }
    try {
      const { data } = await api.post('/api/cart', { foodId: food._id, quantity: 1 })
      setItems(data)
      toast.success(`${food.name} added to cart!`)
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add item')
    }
  }

  const updateQuantity = async (foodId, quantity) => {
    try {
      const { data } = await api.put(`/api/cart/${foodId}`, { quantity })
      setItems(data)
    } catch { /* ignore */ }
  }

  const clearCart = async () => {
    try {
      await api.delete('/api/cart')
      setItems([])
    } catch { /* ignore */ }
  }

  // Computed values
  const totalItems  = items.reduce((s, i) => s + i.quantity, 0)
  const totalAmount = items.reduce((s, i) => s + i.food.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ items, totalItems, totalAmount, addToCart, updateQuantity, clearCart, fetchCart }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
