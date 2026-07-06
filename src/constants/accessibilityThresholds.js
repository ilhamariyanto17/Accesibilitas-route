export const SCORE_THRESHOLDS = {
  high:   75,  // >= 75 → Baik
  medium: 50,  // 50–74 → Cukup
  // < 50 → Kurang
}

export const getScoreGrade = (score) => {
  if (score >= SCORE_THRESHOLDS.high)   return 'Baik'
  if (score >= SCORE_THRESHOLDS.medium) return 'Cukup'
  return 'Kurang'
}

export const getScoreLevel = (score) => {
  if (score >= SCORE_THRESHOLDS.high)   return 'high'
  if (score >= SCORE_THRESHOLDS.medium) return 'medium'
  return 'low'
}

export const INDICATOR_THRESHOLDS = {
  high:   70,
  medium: 45,
}

export const getIndicatorStatus = (value) => {
  if (value >= INDICATOR_THRESHOLDS.high)   return 'Baik'
  if (value >= INDICATOR_THRESHOLDS.medium) return 'Cukup'
  return 'Kurang'
}

export const REC_TYPES = {
  good:    { icon: '✅', color: '#4ADE80', bg: 'rgba(34,197,94,0.12)',  border: 'rgba(34,197,94,0.25)' },
  warning: { icon: '⚠️', color: '#FCD34D', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)' },
  danger:  { icon: '🚨', color: '#F87171', bg: 'rgba(239,68,68,0.12)',  border: 'rgba(239,68,68,0.25)' },
}
