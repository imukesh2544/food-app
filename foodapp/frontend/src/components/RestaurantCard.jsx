// components/RestaurantCard.jsx - Single restaurant card
import { Link } from 'react-router-dom'

export default function RestaurantCard({ restaurant }) {
  const { _id, name, cuisine, rating, deliveryTime, minOrder, deliveryFee, image, tags, isOpen } = restaurant

  return (
    <Link to={`/menu/${_id}`} className="card group block hover:-translate-y-1 transition-transform duration-300">

      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400'}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' }}
        />
        {/* Overlay tags */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {tags?.map((tag) => (
            <span key={tag} className="badge bg-brand/90 text-white">{tag}</span>
          ))}
        </div>
        {/* Closed overlay */}
        {!isOpen && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
            <span className="text-gray-300 font-semibold text-lg">Closed</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-lg text-white leading-tight">{name}</h3>
          {/* Star rating badge */}
          <span className="flex items-center gap-1 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-lg shrink-0">
            ★ {rating}
          </span>
        </div>
        <p className="text-gray-400 text-sm mb-3">{cuisine}</p>

        {/* Bottom meta row */}
        <div className="flex items-center gap-3 text-xs text-gray-500 border-t border-dark-500 pt-3">
          <span className="flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {deliveryTime}
          </span>
          <span>·</span>
          <span>₹{minOrder} min order</span>
          <span>·</span>
          <span>{deliveryFee === 0 ? '🆓 Free delivery' : `₹${deliveryFee} delivery`}</span>
        </div>
      </div>
    </Link>
  )
}
