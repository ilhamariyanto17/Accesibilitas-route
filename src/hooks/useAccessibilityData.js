import useAccessibilityStore from '../store/useAccessibilityStore.js'
import useRouteStore from '../store/useRouteStore.js'

export function useAccessibilityData() {
  const { liveIndicators, liveScore, data } = useAccessibilityStore()
  const { selectedId, animDone, isAnimating } = useRouteStore()

  const base = selectedId ? data[selectedId] : null

  return {
    base,
    indicators:  (isAnimating || animDone) && liveIndicators ? liveIndicators : base?.indicators,
    score:       (isAnimating || animDone) && liveScore      ? liveScore      : base?.score ?? 0,
    isLive:      isAnimating,
    selectedId,
  }
}
