import { useAccessibilityData } from './useAccessibilityData.js'

export function useRealtimeIndicators() {
  const { indicators, score, isLive, base } = useAccessibilityData()
  return {
    indicators,
    score,
    isLive,
    grade:          base?.grade ?? '',
    recommendation: base?.recommendation ?? '',
    recType:        base?.recType ?? 'good',
    tips:           base?.tips ?? [],
  }
}
