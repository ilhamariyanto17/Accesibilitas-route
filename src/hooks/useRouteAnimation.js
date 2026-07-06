import { useEffect, useRef } from 'react'
import useRouteStore from '../store/useRouteStore.js'
import useAccessibilityStore from '../store/useAccessibilityStore.js'
import { lerp, liveIndicatorValue } from '../utils/animationHelpers.js'
import { ANIMATION_DURATION } from '../constants/mapConfig.js'

export function useRouteAnimation() {
  const { isAnimating, selectedId, setProgress, setAnimDone } = useRouteStore()
  const { setLive, data }                                      = useAccessibilityStore()
  const rafRef   = useRef(null)
  const startRef = useRef(null)

  useEffect(() => {
    if (!isAnimating || !selectedId) return

    const dest = data[selectedId]
    startRef.current = null

    function tick(ts) {
      if (!startRef.current) startRef.current = ts
      const elapsed  = ts - startRef.current
      const progress = Math.min(elapsed / ANIMATION_DURATION, 1)
      setProgress(progress)

      // Build live indicators with noise
      if (dest?.indicators) {
        const liveInds = {}
        Object.entries(dest.indicators).forEach(([key, ind], i) => {
          liveInds[key] = { ...ind, value: liveIndicatorValue(ind.value, progress, i * 3) }
        })
        const liveScore = lerp(dest.score * 0.4, dest.score, progress)
        setLive(liveInds, liveScore)
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setAnimDone()
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [isAnimating, selectedId])
}
