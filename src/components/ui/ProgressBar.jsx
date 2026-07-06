import { motion } from 'framer-motion'

export default function ProgressBar({
  value = 0,
  color = '#06b6d4',
  height = 6,
  className = '',
}) {
  return (
    <div
      className={`w-full rounded-full overflow-hidden ${className}`}
      style={{
        height,
        background: '#e2e8f0', // slate-200
      }}
    >
      <motion.div
        className="h-full rounded-full"
        initial={{ width: 0 }}
        animate={{
          width: `${Math.min(100, Math.max(0, value))}%`,
        }}
        transition={{
          duration: 0.6,
          ease: [0.4, 0, 0.2, 1],
        }}
        style={{
          background: color, // solid clean (no neon gradient)
        }}
      />
    </div>
  )
}