import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6" style={{ background: '#040810' }}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center"
      >
        <p className="font-display font-bold text-8xl" style={{ color: 'rgba(255,255,255,0.06)' }}>404</p>
        <p className="font-display font-semibold text-xl text-white mt-2">Halaman tidak ditemukan</p>
        <p className="font-body text-sm mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>
          Rute yang Anda cari tidak ada dalam sistem
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-6 py-2.5 rounded-xl font-body text-sm text-white"
          style={{ background: 'rgba(34,211,238,0.15)', border: '1px solid rgba(34,211,238,0.3)' }}
        >
          ← Kembali ke Dashboard
        </Link>
      </motion.div>
    </div>
  )
}
