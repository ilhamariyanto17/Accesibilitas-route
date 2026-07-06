import accessibilityData from '../data/accessibility.json'
import { averageIndicators, getWeakIndicators } from '../utils/accessibilityHelpers.js'

export function getAccessibilityForRoute(id) {
  return accessibilityData[id] ?? null
}

export function getAllScores() {
  return Object.entries(accessibilityData).map(([id, d]) => ({ id, score: d.score, grade: d.grade }))
}

export function getRouteWeakPoints(id) {
  const d = accessibilityData[id]
  if (!d) return []
  return getWeakIndicators(d.indicators)
}
