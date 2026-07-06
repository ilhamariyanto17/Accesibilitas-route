import { motion } from 'framer-motion'
import clsx from 'clsx'

export default function Card({
  children,
  className = '',
  hover = false,
  accentColor = null,
  onClick,
  ...props
}) {
  const style = accentColor
    ? {
        borderColor: accentColor + '30',
        background: accentColor + '08',
      }
    : {}

  return (
    <motion.div
      onClick={onClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        /**
         * LIGHT SURFACE SYSTEM
         */
        'rounded-2xl border bg-white shadow-sm',

        /**
         * BORDER SOFT (match index.css)
         */
        'border-slate-200',

        /**
         * HOVER STATE
         */
        hover &&
          'cursor-pointer transition-all duration-200 hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5',

        className
      )}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  )
}