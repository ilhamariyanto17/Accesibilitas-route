import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts'
import { getScoreColors } from '../../utils/formatScore.js'

export default function ScoreGauge({ score = 0, size = 120 }) {
  const colors = getScoreColors(score)
  const data = [{ value: score, fill: colors.stroke }]

  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="70%"
          outerRadius="100%"
          startAngle={225}
          endAngle={-45}
          data={data}
          barSize={8}
        >
          <RadialBar
            background={{ fill: 'rgba(255,255,255,0.05)' }}
            dataKey="value"
            cornerRadius={4}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: size * 0.2, fontWeight: 800, color: colors.text, fontFamily: 'Syne, sans-serif', lineHeight: 1 }}>
          {Math.round(score)}
        </span>
        <span style={{ fontSize: size * 0.1, color: 'rgba(255,255,255,0.3)', fontFamily: 'JetBrains Mono, monospace' }}>
          /100
        </span>
      </div>
    </div>
  )
}
