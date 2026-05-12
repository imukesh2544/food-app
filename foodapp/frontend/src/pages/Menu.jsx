// pages/Menu.jsx - Restaurant menu page
import { useState, useEffect } from 'react'
import { useParams, Link }     from 'react-router-dom'
import api      from '../utils/api'
import FoodCard from '../components/FoodCard'
import { useCart } from '../context/CartContext'

export default function Menu() {
  const { id }           = useParams()
  const { totalItems, totalAmount } = useCart()
  const [restaurant, setRestaurant] = useState(null)
  const [foods,      setFoods]      = useState([])
  const [loading,    setLoading]    = useState(true)
  const [activeCategory, setActiveCategory] = useState('All')

  useEffect(() => {
    fetchData()
  }, [id])

  const fetchData = async () => {
    try {
      const [restRes, foodRes] = await Promise.all([
        api.get(`/api/restaurants/${id}`),
        api.get(`/api/foods?restaurant=${id}`),
      ])
      setRestaurant(restRes.data)
      setFoods(foodRes.data)
    } catch (err) {
      console.error('Failed to load menu', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="h-56 rounded-2xl animate-pulse bg-dark-700 mb-6" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="card h-32 animate-pulse bg-dark-700 mb-4" />
        ))}
      </div>
    )
  }

  if (!restaurant) {
    return (
      <div className="text-center py-20 text-gray-400">
        Restaurant not found.{' '}
        <Link to="/" className="text-brand hover:underline">Go home</Link>
      </div>
    )
  }

  // Derive unique categories from foods
  const categories = ['All', ...new Set(foods.map((f) => f.category))]
  const displayed  = activeCategory === 'All'
    ? foods
    : foods.filter((f) => f.category === activeCategory)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">

      {/* ── Restaurant Header ─────────────────── */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-56">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6">
          <h1 className="text-3xl font-bold text-white mb-1">{restaurant.name}</h1>
          <p className="text-gray-300 text-sm">{restaurant.cuisine} · {restaurant.address}</p>
          <div className="flex items-center gap-4 mt-2 text-sm">
            <span className="flex items-center gap-1 bg-green-600 text-white px-2 py-0.5 rounded-lg font-bold text-xs">
              ★ {restaurant.rating}
            </span>
            <span className="text-gray-300">🕐 {restaurant.deliveryTime}</span>
            <span className="text-gray-300">
              {restaurant.deliveryFee === 0 ? '🆓 Free delivery' : `₹${restaurant.deliveryFee} delivery`}
            </span>
          </div>
        </div>
      </div>

      {/* ── Category Tabs ─────────────────────── */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-all
              ${activeCategory === cat
                ? 'bg-brand border-brand text-white'
                : 'border-dark-500 text-gray-400 hover:border-brand/50'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Food List ─────────────────────────── */}
      <div className="space-y-4">
        {displayed.length === 0 ? (
          <p className="text-gray-500 text-center py-10">No items in this category</p>
        ) : (
          displayed.map((food) => <FoodCard key={food._id} food={food} />)
        )}
      </div>

      {/* ── Floating Cart Bar ─────────────────── */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 inset-x-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-96 z-40">
          <Link
            to="/cart"
            className="flex items-center justify-between bg-brand hover:bg-brand-dark
                       text-white px-5 py-4 rounded-2xl shadow-2xl transition-colors"
          >
            <div className="flex items-center gap-2">
              <span className="bg-white/20 text-white text-xs font-bold px-2 py-0.5 rounded-lg">
                {totalItems}
              </span>
              <span className="font-semibold">View Cart</span>
            </div>
            <span className="font-bold">₹{totalAmount}</span>
          </Link>
        </div>
      )}
    </div>
  )
}
