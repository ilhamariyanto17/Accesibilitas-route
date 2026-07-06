// export function getDistanceMeters(lat1, lon1, lat2, lon2) {
//   const R = 6371e3
//   const toRad = (d) => (d * Math.PI) / 180

//   const dLat = toRad(lat2 - lat1)
//   const dLon = toRad(lon2 - lon1)

//   const a =
//     Math.sin(dLat / 2) ** 2 +
//     Math.cos(toRad(lat1)) *
//       Math.cos(toRad(lat2)) *
//       Math.sin(dLon / 2) ** 2

//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
//   return R * c
// }

// export function formatDistance(m) {
//   return m < 1000 ? `${m.toFixed(0)} m` : `${(m / 1000).toFixed(2)} km`
// }

// export function estimateTimeMinutes(distanceMeters, speedKmh = 5) {
//   const km = distanceMeters / 1000
//   const hours = km / speedKmh
//   return Math.round(hours * 60)
// }


export function getDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371e3
  const toRad = (d) => (d * Math.PI) / 180

  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// =================================================
// SAFE FORMAT DISTANCE (FIX UTAMA KAMU)
// =================================================
export function formatDistance(m) {
  const value = Number(m)

  if (!Number.isFinite(value) || value < 0) {
    return '-'
  }

  if (value < 1000) {
    return `${Math.round(value)} m`
  }

  return `${(value / 1000).toFixed(2)} km`
}

// =================================================
// SAFE TIME ESTIMATION
// =================================================
export function estimateTimeMinutes(distanceMeters, speedKmh = 5) {
  const dist = Number(distanceMeters)
  
  if (!Number.isFinite(dist) || dist <= 0) {
    return null
  }

  const km = dist / 1000
  const hours = km / speedKmh

return `${Math.round(hours * 60)} menit`
}