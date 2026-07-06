import { motion } from 'framer-motion'
import ProgressBar from '../ui/ProgressBar.jsx'
import { getStatusColor } from '../../utils/accessibilityHelpers.js'
import { STATUS_COLORS } from '../../constants/colors.js'
import indicatorsData from '../../data/indicators.json'

export default function IndicatorItem({ indicatorKey, data, index = 0 }) {
  const meta       = indicatorsData.criteria.find(c => c.key === indicatorKey)
  const statusInfo = STATUS_COLORS[data.status] ?? STATUS_COLORS['Cukup']
  const color      = meta?.color ?? '#22C55E'

  return (
    <motion.div
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      className="mb-3 last:mb-0"
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-body" style={{ color: 'rgba(255,255,255,0.65)' }}>
          {data.label}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.35)' }}>
            {data.unit}
          </span>
          <span
            className="text-xs font-body font-semibold px-2 py-0.5 rounded-full"
            style={{
              color:      statusInfo.text,
              background: statusInfo.bg,
              border:     `1px solid ${statusInfo.border}`,
            }}
          >
            {data.status}
          </span>
        </div>
      </div>

      <ProgressBar value={data.value} color={color} height={4} />

      {data.detail && (
        <p className="text-xs font-body mt-1" style={{ color: 'rgba(255,255,255,0.25)' }}>
          {data.detail}
        </p>
      )}
    </motion.div>
  )
}
