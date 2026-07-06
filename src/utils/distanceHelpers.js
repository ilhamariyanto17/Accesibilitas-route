export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371

  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)

  const c =
    2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

function toRad(v) {
  return (v * Math.PI) / 180
}

export function formatDistance(km) {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`
  }

  return `${km
    .toFixed(1)
    .replace('.', ',')} km`
}

export function estimateTime(km) {
  // rata-rata kendaraan kota
  const avgSpeed = 25

  const minutes = Math.max(
    1,
    Math.round((km / avgSpeed) * 60)
  )

  return `${minutes} menit`
}