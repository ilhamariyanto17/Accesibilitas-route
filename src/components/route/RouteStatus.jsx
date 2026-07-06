import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import useRouteStore from '../../store/useRouteStore.js'
import { getDestination } from '../../services/routeService.js'

export default function RouteStatus() {
  const { selectedId, animDone, isAnimating } = useRouteStore()
  const dest = selectedId ? getDestination(selectedId) : null

  return (
    <AnimatePresence>
      {dest && animDone && !isAnimating && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border"
          style={{
            background: `${dest.color}10`,
            borderColor: `${dest.color}25`,
            backdropFilter: 'blur(10px)',
          }}
        >
          <CheckCircle2
            size={13}
            style={{
              color: dest.color,
              flexShrink: 0,
              filter: 'drop-shadow(0 0 6px rgba(0,0,0,0.08))',
            }}
          />

          <p
            className="text-xs font-body"
            style={{
              color: 'rgba(15, 23, 42, 0.65)',
            }}
          >
            Analisis rute selesai ·{' '}
            <span
              style={{
                color: dest.color,
                fontWeight: 600,
              }}
            >
              Siap digunakan
            </span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}