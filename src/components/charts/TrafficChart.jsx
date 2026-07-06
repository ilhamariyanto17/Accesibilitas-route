import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
  Tooltip,
} from 'recharts'

import { useMemo } from 'react'
import { simulateTrafficData } from '../../services/simulationService.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import { getDestination } from '../../services/routeService.js'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * ==============================
 * LIGHT TOOLTIP
 * ==============================
 */
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null

  return (
    <div
      className="rounded-xl px-3 py-2 shadow-md border"
      style={{
        background: 'rgba(255,255,255,0.95)',
        borderColor: 'rgba(15,23,42,0.08)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-slate-800">
        {payload[0].value}% padat
      </p>
    </div>
  )
}

/**
 * ==============================
 * MAIN COMPONENT
 * ==============================
 */
export default function TrafficChart() {
  const { selectedId } = useRouteSelection()
  const dest = selectedId ? getDestination(selectedId) : null

  const data = useMemo(() => simulateTrafficData(), [selectedId])

  if (!dest) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="rounded-2xl border p-4 shadow-sm"
        style={{
          background: 'linear-gradient(180deg, #ffffff, #f8fafc)',
          borderColor: 'rgba(15,23,42,0.10)',
        }}
      >
        {/* HEADER */}
        <p className="text-xs font-semibold tracking-widest uppercase text-slate-500 mb-3">
          Kepadatan Lalu Lintas / Jam
        </p>

        {/* CHART */}
        <ResponsiveContainer width="100%" height={120}>
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, bottom: 0, left: -20 }}
            barSize={14}
          >
            {/* X AXIS */}
            <XAxis
              dataKey="hour"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: 'rgba(71,85,105,0.8)',
                fontSize: 10,
              }}
            />

            {/* Y AXIS */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: 'rgba(71,85,105,0.5)',
                fontSize: 10,
              }}
            />

            {/* TOOLTIP */}
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(148,163,184,0.15)' }} />

            {/* BAR */}
            <Bar dataKey="value" radius={[6, 6, 0, 0]}>
              {data.map((entry, i) => {
                const color =
                  entry.value > 70
                    ? '#ef4444'
                    : entry.value > 45
                    ? '#f59e0b'
                    : '#0ea5e9'

                return (
                  <Cell
                    key={i}
                    fill={color}
                    fillOpacity={0.85}
                  />
                )
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </AnimatePresence>
  )
}