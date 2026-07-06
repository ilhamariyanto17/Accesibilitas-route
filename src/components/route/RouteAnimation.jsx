import { motion, AnimatePresence } from 'framer-motion'
import useRouteStore from '../../store/useRouteStore.js'
import { getDestination } from '../../services/routeService.js'

export default function RouteAnimation() {
  const { selectedId, isAnimating, animProgress } = useRouteStore()
  const dest = selectedId ? getDestination(selectedId) : null

  return (
    <AnimatePresence>
      {dest && isAnimating && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0 }}
          className="rounded-xl border p-3"
          style={{
            background:  'rgba(255,255,255,0.03)',
            borderColor: dest.color + '35',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ background: dest.color }}
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
              <span className="text-xs font-body font-medium" style={{ color: 'rgba(255,255,255,0.6)' }}>
                Menganalisis rute...
              </span>
            </div>
            <span className="text-xs font-mono" style={{ color: dest.color }}>
              {Math.round(animProgress * 100)}%
            </span>
          </div>

          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: dest.color + '20' }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${dest.color}80, ${dest.color})` }}
              animate={{ width: `${animProgress * 100}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>

          <p className="text-xs font-body mt-1.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
            {animProgress < 0.33 ? 'Memetakan jalur pedestrian...'
              : animProgress < 0.66 ? 'Mengevaluasi kondisi aksesibilitas...'
              : 'Menghitung skor akhir...'}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
