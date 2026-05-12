// pages/Home.jsx - Landing page with restaurant listing
import { useState, useEffect } from 'react'
import api               from '../utils/api'
import RestaurantCard    from '../components/RestaurantCard'

const CUISINES = ['All', 'Indian', 'Chinese', 'American', 'Italian', 'Japanese', 'Mexican']

export default function Home() {
  const [restaurants, setRestaurants] = useState([])
  const [filtered,    setFiltered]    = useState([])
  const [loading,     setLoading]     = useState(true)
  const [search,      setSearch]      = useState('')
  const [activeCuisine, setActiveCuisine] = useState('All')

  useEffect(() => {
    fetchRestaurants()
  }, [])

  // Re-filter whenever search or cuisine changes
  useEffect(() => {
    let result = restaurants
    if (activeCuisine !== 'All') {
      result = result.filter((r) => r.cuisine.includes(activeCuisine))
    }
    if (search.trim()) {
      result = result.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase())
      )
    }
    setFiltered(result)
  }, [search, activeCuisine, restaurants])

  const fetchRestaurants = async () => {
    try {
      const { data } = await api.get('/api/restaurants')
      setRestaurants(data)
      setFiltered(data)
    } catch (err) {
      console.error('Failed to fetch restaurants', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">

      {/* ── Hero Section ─────────────────────── */}
      <div className="rounded-3xl bg-gradient-to-br from-brand/20 to-dark-700
                      border border-brand/20 p-8 mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
          Hungry? We've got you 🍕
        </h1>
        <p className="text-gray-400 text-lg mb-6">
          Order from the best restaurants around you
        </p>

        {/* Search bar */}
        <div className="max-w-xl mx-auto relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
               fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            className="input pl-12"
            placeholder="Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* ── Cuisine Filter Chips ─────────────── */}
      <div className="flex gap-3 overflow-x-auto pb-2 mb-8 scrollbar-hide">
        {CUISINES.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCuisine(c)}
            className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium border transition-all
              ${activeCuisine === c
                ? 'bg-brand border-brand text-white'
                : 'border-dark-500 text-gray-400 hover:border-brand/50 hover:text-white'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ── Restaurant Grid ──────────────────── */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="card h-64 animate-pulse bg-dark-700" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <div className="text-5xl mb-4">🍽️</div>
          <p className="text-lg">No restaurants found</p>
        </div>
      ) : (
        <>
          <p className="text-gray-500 text-sm mb-4">
            {filtered.length} restaurant{filtered.length !== 1 ? 's' : ''} found
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r) => (
              <RestaurantCard key={r._id} restaurant={r} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
