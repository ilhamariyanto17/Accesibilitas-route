import { STATUS_COLORS } from '../constants/colors.js'

export function getStatusColor(status) {
  return STATUS_COLORS[status] ?? STATUS_COLORS['Cukup']
}

export function averageIndicators(indicators) {
  const vals = Object.values(indicators).map(i => i.value)
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
}

export function getWeakIndicators(indicators, threshold = 55) {
  return Object.entries(indicators)
    .filter(([, v]) => v.value < threshold)
    .map(([k, v]) => ({ key: k, ...v }))
}

export function getStrongIndicators(indicators, threshold = 75) {
  return Object.entries(indicators)
    .filter(([, v]) => v.value >= threshold)
    .map(([k, v]) => ({ key: k, ...v }))
}
