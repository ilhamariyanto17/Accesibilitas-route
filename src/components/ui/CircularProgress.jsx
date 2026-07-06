import { motion } from 'framer-motion'
import { getScoreColors } from '../../utils/formatScore.js'

export default function CircularProgress({
  score = 0,
  size = 96,
}) {
  const r = (size - 14) / 2
  const circ = 2 * Math.PI * r
  const dash = (score / 100) * circ

  const { stroke, text } = getScoreColors(score)

  const grade =
    score >= 75
      ? 'Baik'
      : score >= 50
      ? 'Cukup'
      : 'Kurang'

  return (
    <div className="flex items-center gap-4">
      {/* CIRCLE */}
      <div
        className="relative"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          style={{ transform: 'rotate(-90deg)' }}
        >
          {/* BACKGROUND RING (LIGHT MODE) */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke="rgba(15,23,42,0.08)"
            strokeWidth={7}
          />

          {/* PROGRESS */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth={7}
            strokeLinecap="round"
            initial={{ strokeDasharray: `0 ${circ}` }}
            animate={{ strokeDasharray: `${dash} ${circ}` }}
            transition={{
              duration: 1.2,
              ease: [0.4, 0, 0.2, 1],
            }}
          />
        </svg>

        {/* CENTER TEXT */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-display font-bold leading-none text-slate-900"
            style={{ fontSize: size * 0.22 }}
          >
            {Math.round(score)}
          </span>

          <span
            className="font-mono"
            style={{
              fontSize: size * 0.1,
              color: 'rgba(100,116,139,0.7)',
              letterSpacing: '0.05em',
            }}
          >
            /100
          </span>
        </div>
      </div>

      {/* TEXT INFO */}
      <div>
        <p
          className="font-display font-bold text-xl"
          style={{ color: text || '#0f172a' }}
        >
          {grade}
        </p>

        <p className="font-body text-xs mt-0.5 text-slate-500">
          Skor Aksesibilitas
        </p>

        <p className="font-body text-xs mt-0.5 text-slate-400">
          Tingkat kenyamanan rute
        </p>
      </div>
    </div>
  )
}