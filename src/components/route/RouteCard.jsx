import { motion } from 'framer-motion'
import { ChevronRight, HeartPulse, Landmark, ShoppingCart, GraduationCap, Church, Navigation } from 'lucide-react'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import useRouteStore from '../../store/useRouteStore.js'

const ICONS = {
  health:    HeartPulse,
  banking:   Landmark,
  market:    ShoppingCart,
  education: GraduationCap,
  worship:   Church,
}

export default function RouteCard({ destination, index }) {
  const { selectedId, select } = useRouteSelection()
  const { animProgress, isAnimating } = useRouteStore()
  const isActive = selectedId === destination.id
  const Icon = ICONS[destination.categoryKey] ?? Navigation

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      onClick={() => select(destination.id)}
      className="group relative cursor-pointer rounded-xl border transition-all duration-250 overflow-hidden"
      style={{
        borderColor:  isActive ? destination.color + '55' : 'rgba(255,255,255,0.07)',
        background:   isActive ? destination.color + '12' : 'rgba(255,255,255,0.025)',
      }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Active shimmer */}
      {isActive && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ background: `linear-gradient(90deg, transparent, ${destination.color}10, transparent)` }}
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
      )}

      <div className="relative flex items-center gap-3 p-3">
        {/* Icon */}
        <div
          className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
          style={{
            background:  isActive ? destination.color + '30' : 'rgba(255,255,255,0.06)',
            boxShadow:   isActive ? `0 0 14px ${destination.color}40` : 'none',
          }}
        >
          <Icon size={15} style={{ color: isActive ? destination.color : 'rgba(255,255,255,0.45)' }} />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p
            className="text-xs font-display font-semibold truncate transition-colors duration-200"
            style={{ color: isActive ? destination.color : '#CBD5E1' }}
          >
            {destination.category}
          </p>
          <p className="text-xs font-body truncate mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {destination.name.split(' ').slice(0, 3).join(' ')}
          </p>
          <p className="text-xs font-mono mt-1" style={{ color: 'rgba(255,255,255,0.28)' }}>
            {destination.distanceLabel} · {destination.timeLabel}
          </p>
        </div>

        {/* Arrow / Progress */}
        <div className="flex-shrink-0">
          {isActive && isAnimating ? (
            <div className="w-5 h-5 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="8" fill="none" stroke={destination.color + '30'} strokeWidth="2" />
                <motion.circle
                  cx="10" cy="10" r="8"
                  fill="none" stroke={destination.color} strokeWidth="2"
                  strokeLinecap="round"
                  style={{ rotate: -90, originX: '10px', originY: '10px' }}
                  strokeDasharray={`${animProgress * 50.3} 50.3`}
                />
              </svg>
            </div>
          ) : (
            <ChevronRight
              size={14}
              style={{ color: isActive ? destination.color : 'rgba(255,255,255,0.2)' }}
              className="transition-colors duration-200"
            />
          )}
        </div>
      </div>

      {/* Bottom progress bar when animating */}
      {isActive && (
        <motion.div
          className="h-0.5 w-full"
          style={{ background: destination.color + '30' }}
        >
          <motion.div
            className="h-full"
            style={{ background: destination.color }}
            animate={{ width: `${animProgress * 100}%` }}
            transition={{ duration: 0.1 }}
          />
        </motion.div>
      )}
    </motion.div>
  )
}
