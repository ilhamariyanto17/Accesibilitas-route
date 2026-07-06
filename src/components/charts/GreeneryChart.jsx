import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useMemo } from 'react'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import { getDestination } from '../../services/routeService.js'
import { useRealtimeIndicators } from '../../hooks/useRealtimeIndicators.js'
import { AnimatePresence, motion } from 'framer-motion'

export default function GreeneryChart() {
  const { selectedId } = useRouteSelection()
  const dest  = selectedId ? getDestination(selectedId) : null
  const { indicators } = useRealtimeIndicators()

  const data = useMemo(() => {
    if (!indicators) return []
    const base = indicators.greenery?.value ?? 50
    return Array.from({ length: 6 }, (_, i) => ({
      seg:   `S${i + 1}`,
      green: Math.round(base * 0.6 + Math.random() * base * 0.5),
    }))
  }, [indicators?.greenery?.value])

  if (!dest || !indicators) return null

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
          Peneduh (Greenery) per Segmen
        </p>
        <ResponsiveContainer width="100%" height={90}>
          <AreaChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: -24 }}>
            <defs>
              <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"   stopColor="#22C55E" stopOpacity={0.3} />
                <stop offset="95%"  stopColor="#22C55E" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis dataKey="seg" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip
              contentStyle={{ background: '#0d1528', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, fontSize: 11 }}
              labelStyle={{ color: 'rgba(255,255,255,0.5)' }}
              itemStyle={{ color: '#22C55E' }}
            />
            <Area type="monotone" dataKey="green" stroke="#22C55E" strokeWidth={1.5} fill="url(#greenGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </AnimatePresence>
  )
}
