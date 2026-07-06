import { motion, AnimatePresence } from 'framer-motion'
import { Lightbulb } from 'lucide-react'
import { useRealtimeIndicators } from '../../hooks/useRealtimeIndicators.js'
import { REC_TYPES } from '../../constants/accessibilityThresholds.js'

export default function AccessibilityTips() {
  const { tips, recommendation, recType } = useRealtimeIndicators()
  const rec = REC_TYPES[recType] ?? REC_TYPES.good

  if (!tips || tips.length === 0) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border p-4 space-y-3"
        style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <p
          className="text-xs font-display font-semibold tracking-widest uppercase"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          Tips Rute
        </p>

        {/* Recommendation badge */}
        {recommendation && (
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl border"
            style={{ background: rec.bg, borderColor: rec.border }}
          >
            <span className="text-sm">{rec.icon}</span>
            <span className="text-xs font-display font-semibold" style={{ color: rec.color }}>
              {recommendation}
            </span>
          </div>
        )}

        {/* Tip bullets */}
        <div className="space-y-2">
          {tips.map((tip, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-2"
            >
              <Lightbulb size={11} className="flex-shrink-0 mt-0.5" style={{ color: '#F59E0B' }} />
              <p className="text-xs font-body leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {tip}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
