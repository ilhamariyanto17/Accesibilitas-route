import { getDistanceMeters } from './distanceUtils'

// ========================================
// HITUNG PANJANG POLYLINE
// ========================================

export function getRouteDistance(coords = []) {
  if (!Array.isArray(coords)) {
    return 0
  }

  if (coords.length < 2) {
    return 0
  }

  let total = 0

  for (let i = 0; i < coords.length - 1; i++) {
    const [lng1, lat1] = coords[i]
    const [lng2, lat2] = coords[i + 1]

    total += getDistanceMeters(
      lat1,
      lng1,
      lat2,
      lng2
    )
  }

  return total
}