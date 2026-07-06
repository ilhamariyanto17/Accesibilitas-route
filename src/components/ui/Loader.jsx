import { motion } from 'framer-motion'

export default function Loader({
  size = 24,
  color = '#06b6d4',
}) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: `2px solid #e2e8f0`,
        borderTopColor: color,
      }}
    />
  )
}