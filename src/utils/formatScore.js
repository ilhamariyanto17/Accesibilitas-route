import { SCORE_COLORS } from '../constants/colors.js'
import { getScoreLevel } from '../constants/accessibilityThresholds.js'

export function formatScore(score) {
  return Math.round(score)
}

export function getScoreColors(score) {
  return SCORE_COLORS[getScoreLevel(score)]
}

export function scoreToPercent(score, max = 100) {
  return (score / max) * 100
}
