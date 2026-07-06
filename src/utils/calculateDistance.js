/**
 * Haversine formula – returns distance in metres between two lat/lng points.
 */
export function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLng = ((lng2 - lng1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export function formatDistance(metres) {
  return metres >= 1000
    ? `${(metres / 1000).toFixed(1).replace('.', ',')} km`
    : `${Math.round(metres)} m`
}

export function estimateWalkTime(metres, speedMs = 0.9) {
  const mins = Math.ceil(metres / speedMs / 60)
  return `${mins} menit`
}
