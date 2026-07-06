import { liveIndicatorValue } from '../utils/animationHelpers.js'

/**
 * Returns a snapshot of live indicators with noise applied.
 */
export function simulateLiveIndicators(baseIndicators, progress) {
  const result = {}
  Object.entries(baseIndicators).forEach(([key, ind], i) => {
    result[key] = { ...ind, value: liveIndicatorValue(ind.value, progress, i * 2.7) }
  })
  return result
}

export function simulateTrafficData() {
  return Array.from({ length: 7 }, (_, i) => ({
    hour:  `${6 + i * 2}:00`,
    value: Math.round(30 + Math.random() * 60),
  }))
}

export function simulateScoreHistory(baseScore, points = 8) {
  return Array.from({ length: points }, (_, i) => ({
    seg:   `S${i + 1}`,
    score: Math.round(baseScore * 0.7 + Math.random() * baseScore * 0.35),
  }))
}
