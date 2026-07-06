// // import locationsData from '../data/locations.json'
// import useHomeStore from '../store/useHomeStore.js'

// export function getAllDestinations() {
//   return locationsData.destinations
// }

// export function getDestination(id) {
//   return locationsData.destinations.find(d => d.id === id) ?? null
// }

// export function getHome() {
//   const { selectedHome } = useHomeStore.getState()
//   return selectedHome
// }

// export async function getRouteCoords(destinationId, customHome = null) {
//   const home = customHome || getHome()
//   const dest = getDestination(destinationId)

//   if (!home || !dest) return []

//   const url =
//     `https://router.project-osrm.org/route/v1/driving/` +
//     `${home.lng},${home.lat};${dest.lng},${dest.lat}` +
//     `?overview=full&geometries=geojson`

//   try {
//     const res = await fetch(url)
//     const data = await res.json()

//     if (!data.routes?.length) return []

//     return data.routes[0].geometry.coordinates.map(
//       ([lng, lat]) => [lat, lng]
//     )
//   } catch (err) {
//     console.error('Route error:', err)
//     return []
//   }
// }

// export function searchDestinations(query) {
//   const q = query.toLowerCase()

//   return locationsData.destinations.filter(
//     d =>
//       d.name.toLowerCase().includes(q) ||
//       d.category.toLowerCase().includes(q) ||
//       d.address.toLowerCase().includes(q)
//   )
// }

import useHomeStore from '../store/useHomeStore.js'
import useNearbyFacilities from '../hooks/useNearbyFacilities.js'

/**
 * =========================================
 * GET HOME ACTIVE
 * =========================================
 */
export function getHome() {
  const { selectedHome } =
    useHomeStore.getState()

  return selectedHome
}

/**
 * =========================================
 * GET ALL DESTINATIONS
 * =========================================
 */
export function getAllDestinations(
  customHome = null
) {
  const home =
    customHome || getHome()

  if (!home) return []

  return useNearbyFacilities(home)
}

/**
 * =========================================
 * GET DESTINATION BY ID
 * =========================================
 */
export function getDestination(
  id,
  customHome = null
) {
  const home =
    customHome || getHome()

  if (!home) return null

  const destinations =
    useNearbyFacilities(home)

  return (
    destinations.find(
      (d) => d.id === id
    ) ?? null
  )
}

/**
 * =========================================
 * SEARCH DESTINATIONS
 * =========================================
 */
export function searchDestinations(
  query,
  customHome = null
) {
  const home =
    customHome || getHome()

  if (!home) return []

  const q =
    query.toLowerCase()

  const destinations =
    useNearbyFacilities(home)

  return destinations.filter(
    (d) =>
      d.name
        ?.toLowerCase()
        .includes(q) ||
      d.category
        ?.toLowerCase()
        .includes(q) ||
      d.address
        ?.toLowerCase()
        .includes(q)
  )
}

/**
 * =========================================
 * GET ROUTE COORDS
 * =========================================
 */
export async function getRouteCoords(
  destination,
  customHome = null
) {
  const home =
    customHome || getHome()

  /**
   * DESTINATION OBJECT
   */
  const dest =
    typeof destination ===
    'object'
      ? destination
      : getDestination(
          destination,
          home
        )

  if (!home || !dest) {
    return null
  }

  /**
   * COORDINATE
   */
  const homeLat =
    home.lat || home.latitude

  const homeLng =
    home.lng || home.longitude

  const destLat =
    dest.lat || dest.latitude

  const destLng =
    dest.lng || dest.longitude

  /**
   * URL OSRM
   */
  const url =
  `https://router.project-osrm.org/route/v1/foot/` +
  `${homeLng},${homeLat};${destLng},${destLat}` +
  `?overview=full` +
  `&geometries=geojson` +
  `&steps=true`

  try {
    const res =
      await fetch(url)

    const data =
      await res.json()

    if (
      !data.routes?.length
    ) {
      return null
    }

    const route =
      data.routes[0]

    /**
     * COORDS
     */
    const coords =
      route.geometry.coordinates.map(
        ([lng, lat]) => [
          lat,
          lng,
        ]
      )

    /**
     * DISTANCE
     */
    const distance =
      Math.round(
        route.distance || 0
      )

    /**
     * DURATION
     */
    const duration =
      Math.round(
        (route.duration || 0) /
          60
      )

    /**
     * STEPS
     */
    const steps =
      route.legs?.[0]?.steps
        ?.map((step) => {
          return (
            step.maneuver
              ?.instruction ||
            step.name
          )
        })
        ?.filter(Boolean)
        ?.slice(0, 3) || []

    return {
      coords,
      distance,
      duration,
      steps,
    }
  } catch (err) {
    console.error(
      'Route error:',
      err
    )

    /**
     * FALLBACK
     */
    return {
      coords: [
        [homeLat, homeLng],
        [destLat, destLng],
      ],

      distance:
        dest.distance || 0,

      duration:
        Math.max(
          1,
          Math.round(
            (dest.distance ||
              0) / 300
          )
        ),

      steps: [
        'Rute tersedia',
      ],
    }
  }
}