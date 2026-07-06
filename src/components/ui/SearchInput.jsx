import { Search, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Cari lokasi...',
  className = '',
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      {/* ICON */}
      <Search
        size={14}
        className="absolute left-3 pointer-events-none"
        style={{ color: '#94a3b8' }} // slate-400
      />

      {/* INPUT */}
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full
          bg-white
          border
          border-slate-200
          rounded-xl
          pl-8
          pr-8
          py-2
          text-sm
          font-body
          text-slate-700
          placeholder-slate-400
          focus:outline-none
          focus:border-cyan-400
          focus:ring-2
          focus:ring-cyan-100
          transition-all
          duration-200
        "
      />

      {/* CLEAR BUTTON */}
      <AnimatePresence>
        {value && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => onChange('')}
            className="
              absolute
              right-3
              text-slate-400
              hover:text-slate-600
              transition-colors
            "
          >
            <X size={14} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}