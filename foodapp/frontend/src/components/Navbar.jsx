// components/Navbar.jsx - Fixed top navigation bar
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { totalItems }   = useCart()
  const navigate         = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-dark-800 border-b border-dark-600">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🍔</span>
          <span className="text-xl font-bold text-white">
            Food<span className="text-brand">App</span>
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          {user && (
            <Link to="/orders" className="hover:text-white transition-colors">My Orders</Link>
          )}
        </div>

        {/* Right side: cart + auth */}
        <div className="flex items-center gap-3">

          {/* Cart button (only if logged in) */}
          {user && (
            <Link to="/cart" className="relative p-2 hover:text-brand transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand text-white text-xs
                                 w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          )}

          {/* Auth button */}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="hidden md:block text-sm text-gray-400">
                Hi, <span className="text-white font-medium">{user.name.split(' ')[0]}</span>
              </span>
              <button onClick={handleLogout} className="btn-outline text-sm py-1.5">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="btn-primary text-sm py-1.5">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
