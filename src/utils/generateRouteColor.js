import { ROUTE_COLORS } from '../constants/colors.js'

export function getRouteColor(categoryKey) {
  return ROUTE_COLORS[categoryKey] ?? ROUTE_COLORS.health
}
