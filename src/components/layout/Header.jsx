import { motion } from 'framer-motion'
import { Accessibility, Menu, Bell, Wifi } from 'lucide-react'
import useUIStore from '../../store/useUIStore.js'
import useRouteStore from '../../store/useRouteStore.js'

export default function Header() {
  const { toggleLeftDrawer, toggleRightDrawer } = useUIStore()
  const { isAnimating } = useRouteStore()

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b glass"
      style={{
        borderColor: 'rgba(226,232,240,0.8)',
      }}
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleLeftDrawer}
          className="lg:hidden transition-colors mr-1"
          style={{ color: 'rgba(15,23,42,0.55)' }}
        >
          <Menu size={18} />
        </button>

        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #60a5fa, #34d399)',
            boxShadow: '0 8px 24px rgba(34,197,94,0.15)',
          }}
        >
          <Accessibility size={17} className="text-white" />
        </div>

        <div>
          <h1 className="font-display font-bold text-sm leading-none tracking-tight text-slate-900">
            AccessRoute
          </h1>

          <p className="font-body text-xs mt-0.5 text-slate-500">
            Smart City Disability Navigation
          </p>
        </div>
      </div>

      {/* Center */}
      <div className="hidden md:flex items-center gap-2">
        <motion.div
          animate={{ opacity: isAnimating ? [1, 0.6, 1] : 1 }}
          transition={{ duration: 0.8, repeat: isAnimating ? Infinity : 0 }}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full glass soft-border"
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: isAnimating ? '#22c55e' : '#94a3b8',
            }}
          />

          <span
            className="text-xs font-body"
            style={{
              color: isAnimating ? '#16a34a' : 'rgba(15,23,42,0.55)',
            }}
          >
            {isAnimating ? 'Menganalisis Rute' : 'Siap'}
          </span>
        </motion.div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full glass soft-border">
          <Wifi size={10} style={{ color: '#16a34a' }} />

          <span className="text-xs font-body text-slate-500">
            Live Data
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg glass soft-border">
          <span className="text-xs font-body text-slate-500">
            Sukamaju, Bandung
          </span>
        </div>

        <button className="w-8 h-8 flex items-center justify-center rounded-xl glass soft-border text-slate-500 hover:text-slate-700 transition-all">
          <Bell size={14} />
        </button>

        <button
          onClick={toggleRightDrawer}
          className="lg:hidden transition-colors text-slate-500"
        >
          <Menu size={18} />
        </button>
      </div>
    </motion.header>
  )
}