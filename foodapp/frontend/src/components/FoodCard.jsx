// components/FoodCard.jsx - Individual food item card with add to cart
import { useCart } from '../context/CartContext'

export default function FoodCard({ food }) {
  const { addToCart, items, updateQuantity } = useCart()
  const { _id, name, description, price, image, isVeg, category } = food

  // Check if this food is already in cart
  const cartItem = items.find((i) => i.food._id === _id)

  return (
    <div className="card flex gap-4 p-4">

      {/* Text info */}
      <div className="flex-1 min-w-0">
        {/* Veg / Non-veg indicator */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className={`w-4 h-4 rounded-sm border-2 flex items-center justify-center shrink-0
            ${isVeg ? 'border-green-500' : 'border-red-500'}`}>
            <span className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
          </span>
          <span className="text-xs text-gray-500">{category}</span>
        </div>

        <h4 className="font-semibold text-white text-base leading-snug mb-1">{name}</h4>
        <p className="text-gray-500 text-sm line-clamp-2 mb-3">{description}</p>
        <p className="text-brand font-bold text-lg">₹{price}</p>
      </div>

      {/* Image + Add button */}
      <div className="flex flex-col items-center gap-2 shrink-0">
        <div className="w-28 h-24 rounded-xl overflow-hidden bg-dark-600">
          <img
            src={image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200'}
            alt={name}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200' }}
          />
        </div>

        {/* Quantity controls or Add button */}
        {cartItem ? (
          <div className="flex items-center gap-2 bg-dark-600 rounded-xl px-1">
            <button
              onClick={() => updateQuantity(_id, cartItem.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-brand font-bold text-lg hover:bg-dark-500 rounded-lg"
            >−</button>
            <span className="text-white font-semibold min-w-[1.5rem] text-center">{cartItem.quantity}</span>
            <button
              onClick={() => updateQuantity(_id, cartItem.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-brand font-bold text-lg hover:bg-dark-500 rounded-lg"
            >+</button>
          </div>
        ) : (
          <button
            onClick={() => addToCart(food)}
            className="btn-primary text-sm py-1.5 px-5 w-full text-center"
          >
            ADD
          </button>
        )}
      </div>
    </div>
  )
}
