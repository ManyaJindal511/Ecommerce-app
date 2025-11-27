import React, { useEffect, useState } from 'react'
import { fetchCategories } from '../services/api'

export default function Filters({ filters, setFilters }) {
  const [categories, setCategories] = useState(['all'])

  useEffect(() => {
    let mounted = true
    fetchCategories().then(list => {
      if (mounted && list) setCategories(['all', ...list])
    }).catch(()=>{})
    return () => (mounted = false)
  }, [])

  return (
    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100 mb-6 transition-all hover:shadow-lg">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <select
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
          value={filters.category}
          onChange={e =>
            setFilters(f => ({ ...f, category: e.target.value, page: 1 }))
          }
        >
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min price"
          value={filters.priceMin ?? ''}
          onChange={e =>
            setFilters(f => ({
              ...f,
              priceMin: e.target.value ? Number(e.target.value) : undefined,
              page: 1
            }))
          }
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
        />

        <input
          type="number"
          placeholder="Max price"
          value={filters.priceMax ?? ''}
          onChange={e =>
            setFilters(f => ({
              ...f,
              priceMax: e.target.value ? Number(e.target.value) : undefined,
              page: 1
            }))
          }
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
        />

        <input
          type="text"
          placeholder="Search products..."
          value={filters.q ?? ''}
          onChange={e =>
            setFilters(f => ({
              ...f,
              q: e.target.value,
              page: 1
            }))
          }
          className="p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:border-blue-400 outline-none transition"
        />

      </div>
    </div>
  )
}
