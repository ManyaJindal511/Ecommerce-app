import React from 'react'

export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null

  const pages = []
  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)
  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <div className="flex items-center justify-center gap-3 mt-8">

      <button
        onClick={() => setPage(p => Math.max(1, p - 1))}
        disabled={page === 1}
        className="px-4 py-2 rounded-full border bg-white shadow hover:bg-gray-100 disabled:opacity-40 transition"
      >
        Prev
      </button>

      {start > 1 && <span className="px-1 text-gray-500">...</span>}

      {pages.map(pn => (
        <button
          key={pn}
          onClick={() => setPage(pn)}
          className={`px-4 py-2 rounded-full border shadow 
          transition hover:bg-gray-100
          ${pn === page ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white'}`}
        >
          {pn}
        </button>
      ))}

      {end < totalPages && <span className="px-1 text-gray-500">...</span>}

      <button
        onClick={() => setPage(p => Math.min(totalPages, p + 1))}
        disabled={page === totalPages}
        className="px-4 py-2 rounded-full border bg-white shadow hover:bg-gray-100 disabled:opacity-40 transition"
      >
        Next
      </button>

    </div>
  )
}
