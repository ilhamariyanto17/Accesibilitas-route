import { motion, AnimatePresence } from 'framer-motion'
import { useRealtimeIndicators } from '../../hooks/useRealtimeIndicators.js'
import { getStatusColor } from '../../utils/accessibilityHelpers.js'
import { STATUS_COLORS } from '../../constants/colors.js'

export default function AccessibilityStatus() {
  const { grade, score } = useRealtimeIndicators()
  if (!grade) return null

  const statusInfo = STATUS_COLORS[grade] ?? STATUS_COLORS['Cukup']

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scaleY: 0.8 }}
        animate={{ opacity: 1, scaleY: 1 }}
        exit={{ opacity: 0 }}
        className="flex items-center justify-between px-4 py-2.5 rounded-xl border"
        style={{ background: statusInfo.bg, borderColor: statusInfo.border }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: statusInfo.text }} />
          <span className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Status Keseluruhan:
          </span>
        </div>
        <span className="text-xs font-display font-bold" style={{ color: statusInfo.text }}>
          {grade}
        </span>
      </motion.div>
    </AnimatePresence>
  )
}
