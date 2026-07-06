const routeCache = new Map()

function buildRouteKey(home, facility, region) {
  return [
    region,
    home?.lat,
    home?.lng,
    facility?.id,
    facility?.lat,
    facility?.lng,
  ].join('|')
}

export function getCachedRoute(getRouteFn, home, facility, region) {
  const key = buildRouteKey(home, facility, region)

  if (routeCache.has(key)) {
    return routeCache.get(key)
  }

  const route = getRouteFn(home, facility, region)

  routeCache.set(key, route)

  return route
}