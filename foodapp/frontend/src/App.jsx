// App.jsx - Root component with route definitions
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Navbar      from './components/Navbar'
import Home        from './pages/Home'
import Menu        from './pages/Menu'
import Cart        from './pages/Cart'
import Auth        from './pages/Auth'
import Orders      from './pages/Orders'
import PrivateRoute from './components/PrivateRoute'

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-dark-900">
          <Navbar />
          <main className="pt-16">   {/* offset for fixed navbar */}
            <Routes>
              <Route path="/"            element={<Home />} />
              <Route path="/menu/:id"    element={<Menu />} />
              <Route path="/auth"        element={<Auth />} />
              {/* Protected routes — require login */}
              <Route path="/cart"   element={<PrivateRoute><Cart /></PrivateRoute>} />
              <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
