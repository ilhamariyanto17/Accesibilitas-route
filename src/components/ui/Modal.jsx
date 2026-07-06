import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            style={{
              background: 'rgba(15, 23, 42, 0.35)', // slate overlay soft
              backdropFilter: 'blur(6px)',
            }}
            onClick={onClose}
          />

          {/* MODAL */}
          <motion.div
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 28,
            }}
            className="fixed z-[10000] w-full max-w-lg rounded-2xl border shadow-xl p-6"
            style={{
              background: '#ffffff',
              borderColor: '#e2e8f0',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-semibold text-slate-800 text-lg">
                {title}
              </h2>

              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-all"
              >
                <X size={18} />
              </button>
            </div>

            {/* CONTENT */}
            <div className="text-slate-600">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}