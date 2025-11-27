import React from 'react'

export default function ProductCard({ p }) {
  // Use placeholder if image is missing
  const imageSrc = p.image || '/images/placeholder.jpg'

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex flex-col border border-gray-100 
      transition-all hover:shadow-xl hover:-translate-y-1">

      <div className="overflow-hidden rounded-xl">
        <img
          src={imageSrc}
          alt={p.title}
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>

      <h3 className="mt-4 font-semibold text-lg text-gray-800 line-clamp-2">
        {p.title}
      </h3>

      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
        {p.description}
      </p>

      <div className="mt-auto flex items-center justify-between pt-4">
        <div className="text-xl font-bold text-blue-600">₹{p.price}</div>
        <div className="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-600 capitalize">
          {p.category}
        </div>
      </div>
    </div>
  )
}
