import { motion } from 'framer-motion'

export default function ToggleSwitch({
  checked,
  onChange,
  label,
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer select-none">
      {/* SWITCH */}
      <div
        onClick={() => onChange(!checked)}
        className="relative w-10 h-5 rounded-full transition-colors duration-200"
        style={{
          background: checked ? '#06b6d4' : '#e2e8f0', // cyan / slate-200
        }}
      >
        <motion.div
          animate={{ x: checked ? 20 : 2 }}
          transition={{
            type: 'spring',
            stiffness: 500,
            damping: 30,
          }}
          className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
        />
      </div>

      {/* LABEL */}
      {label && (
        <span className="text-xs font-body text-slate-600">
          {label}
        </span>
      )}
    </label>
  )
}