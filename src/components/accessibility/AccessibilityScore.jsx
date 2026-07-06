import { motion, AnimatePresence } from 'framer-motion'

import CircularProgress from '../ui/CircularProgress.jsx'

import { useRealtimeIndicators } from '../../hooks/useRealtimeIndicators.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import useHomeStore from '../../store/useHomeStore.js'

import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

export default function AccessibilityScore() {
  const { isLive } = useRealtimeIndicators()
  const { selectedId } = useRouteSelection()
  const { selectedHome } = useHomeStore()

  if (!selectedHome) return null

  // =========================================
  // ROUTE DATA
  // =========================================
  const nearby = useNearbyFacilities(selectedHome, selectedId)

  // =========================================
  // PURE ROAD SCORE (ONLY skor_akses)
  // =========================================
  const routeScoreAverage =
    nearby?.length > 0
      ? nearby.reduce((acc, f) => {
          const score = f.routeScore || 0
          const weight = f.routeFids?.length || 1

          return acc + score * weight
        }, 0) /
        nearby.reduce((acc, f) => acc + (f.routeFids?.length || 1), 0)
      : 0

  const finalScore = Math.round(routeScoreAverage)

  return (
    <div
      className="rounded-2xl border p-4 backdrop-blur-xl"
      style={{
        background: 'linear-gradient(180deg, #ffffff, #f8fafc)',
        borderColor: 'rgba(15, 23, 42, 0.08)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
      }}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold tracking-widest uppercase text-slate-500">
          Skor Akses Jalan
        </p>

        {isLive && (
          <motion.div
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            className="flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
            <span className="text-xs font-mono text-cyan-600">
              LIVE
            </span>
          </motion.div>
        )}
      </div>

      {/* MAIN */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedId || 'overall'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center"
        >
          <CircularProgress score={finalScore} size={96} />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}