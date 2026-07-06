import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'

import { searchDestinations } from '../../services/routeService.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'

export default function MapSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])

  const { select } = useRouteSelection()

  function handleChange(e) {
    const q = e.target.value

    setQuery(q)
    setResults(q.length > 1 ? searchDestinations(q) : [])
  }

  function handleSelect(id) {
    select(id)
    setQuery('')
    setResults([])
  }

  return (
    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[800] w-72">
      <div className="relative flex items-center rounded-2xl glass soft-border floating-shadow overflow-hidden">
        <Search size={14} className="absolute left-3 text-slate-400" />

        <input
          value={query}
          onChange={handleChange}
          placeholder="Cari lokasi..."
          className="w-full bg-transparent pl-10 pr-4 py-3 text-sm font-body text-slate-700 placeholder:text-slate-400 focus:outline-none"
        />
      </div>

      <AnimatePresence>
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-2 rounded-2xl glass soft-border floating-shadow overflow-hidden"
          >
            {results.map((r) => (
              <button
                key={r.id}
                onClick={() => handleSelect(r.id)}
                className="w-full text-left px-4 py-3 border-b border-slate-100 last:border-b-0 hover:bg-white/70 transition-colors"
              >
                <p className="text-sm font-medium text-slate-700">
                  {r.name}
                </p>

                <p className="text-xs text-slate-400 mt-0.5">
                  {r.category}
                </p>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}