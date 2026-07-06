import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip
} from 'recharts'
import { useRealtimeIndicators } from '../../hooks/useRealtimeIndicators.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import { getDestination } from '../../services/routeService.js'
import { AnimatePresence, motion } from 'framer-motion'

const SHORT_LABELS = {
  sidewalk:   'Trotoar',
  surface:    'Permukaan',
  greenery:   'Peneduh',
  lighting:   'Cahaya',
  air:        'Udara',
  noise:      'Kebisingan',
  traffic:    'Lalin',
  safety:     'Keamanan',
  facilities: 'Fasilitas',
}

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.[0]) {
    const d = payload[0].payload
    return (
      <div style={{ background: '#0d1528', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, padding: '8px 12px' }}>
        <p style={{ color: '#fff', fontSize: 12, fontWeight: 600, margin: 0 }}>{d.fullLabel}</p>
        <p style={{ color: '#22d3ee', fontSize: 11, margin: '2px 0 0', fontFamily: 'JetBrains Mono' }}>{d.value}/100</p>
      </div>
    )
  }
  return null
}

export default function AccessibilityChart() {
  const { indicators } = useRealtimeIndicators()
  const { selectedId } = useRouteSelection()
  const dest           = selectedId ? getDestination(selectedId) : null

  if (!indicators || !dest) return null

  const data = Object.entries(indicators).map(([key, ind]) => ({
    subject:   SHORT_LABELS[key] ?? key,
    fullLabel: ind.label,
    value:     ind.value,
  }))

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border p-4"
        style={{ background: 'rgba(255,255,255,0.03)', borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <p className="text-xs font-display font-semibold tracking-widest uppercase mb-3"
          style={{ color: 'rgba(255,255,255,0.4)' }}>
          Radar Aksesibilitas
        </p>
        <ResponsiveContainer width="100%" height={180}>
          <RadarChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 16 }}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 9, fontFamily: 'DM Sans' }}
            />
            <Radar
              dataKey="value"
              stroke={dest.color}
              fill={dest.color}
              fillOpacity={0.15}
              strokeWidth={1.5}
            />
            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>
    </AnimatePresence>
  )
}
