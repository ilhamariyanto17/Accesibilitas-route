export async function getRoute(start, end) {
  const url =
    `https://router.project-osrm.org/route/v1/foot/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`

  const res = await fetch(url)
  const data = await res.json()

  if (!data.routes || !data.routes.length) {
    return []
  }

  return data.routes[0].geometry.coordinates.map(([lng, lat]) => [
    lat,
    lng,
  ])
}