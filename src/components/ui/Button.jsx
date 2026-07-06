import { motion } from 'framer-motion'
import clsx from 'clsx'

export default function Button({
  children,
  onClick,
  variant = 'ghost',
  size = 'md',
  className = '',
  disabled = false,
  ...props
}) {
  const base =
    'inline-flex items-center gap-2 font-body font-medium rounded-xl transition-all duration-200 select-none'

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    icon: 'p-2',
  }

  /**
   * LIGHT DESIGN SYSTEM
   * mengikuti index.css kamu
   */
  const variants = {
    primary:
      'bg-blue-500 text-white hover:bg-blue-600 shadow-sm',

    ghost:
      'bg-white/70 backdrop-blur border border-slate-200 text-slate-700 hover:bg-white hover:text-slate-900 hover:border-slate-300',

    soft:
      'bg-slate-100 text-slate-700 hover:bg-slate-200',

    danger:
      'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100',

    active:
      'bg-blue-50 text-blue-600 border border-blue-200',
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        base,
        sizes[size],
        variants[variant],
        disabled && 'opacity-40 cursor-not-allowed',
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}