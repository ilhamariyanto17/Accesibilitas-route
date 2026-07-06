// import rawData from '../data/locations.json'
// import {
//   getDistanceMeters,
//   estimateTimeMinutes
// } from '../utils/distanceUtils'

// const destinations = rawData.destinations || []

// export default function useNearbyFacilities(home) {
//   if (!home) return []

//   return destinations
//     .map((d) => {
//       const distance = getDistanceMeters(
//         home.lat,
//         home.lng,
//         d.lat,
//         d.lng
//       )

//       return {
//         ...d,
//         distance,
//         time: estimateTimeMinutes(distance)
//       }
//     })
//     .sort((a, b) => a.distance - b.distance)
// }

// import fasumGeojson from '../data/fasum.json'

// import {
//   getDistanceMeters,
//   estimateTimeMinutes,
// } from '../utils/distanceUtils'

// import {
//   parseFasumGeoJSON,
// } from '../utils/geojsonParser'

// const facilities =
//   parseFasumGeoJSON(fasumGeojson)

// export default function useNearbyFacilities(
//   home
// ) {
//   if (!home) return []

//   /**
//    * HITUNG DISTANCE
//    */
//   const withDistance =
//     facilities.map((f) => {
//       const distance =
//         getDistanceMeters(
//           home.lat,
//           home.lng,
//           f.lat,
//           f.lng
//         )

//       return {
//         ...f,

//         distance,

//         time:
//           estimateTimeMinutes(
//             distance
//           ),
//       }
//     })

//   /**
//    * GROUP BY CATEGORY
//    */
//   const grouped = {}

//   withDistance.forEach((f) => {
//     const category =
//       normalizeCategory(
//         f.category
//       )

//     /**
//      * SIMPAN YANG PALING DEKAT
//      */
//     if (
//       !grouped[category] ||
//       f.distance <
//         grouped[category].distance
//     ) {
//       grouped[category] = {
//         ...f,

//         category,
//       }
//     }
//   })

//   /**
//    * RETURN ARRAY
//    */
//   return Object.values(grouped).sort(
//     (a, b) =>
//       a.distance - b.distance
//   )
// }

// /**
//  * NORMALIZE CATEGORY
//  */
// function normalizeCategory(category) {
//   const c =
//     category?.toLowerCase() || ''

//   if (
//     c.includes('peribadatan')
//   ) {
//     return 'Peribadatan'
//   }

//   if (
//     c.includes('pendidikan')
//   ) {
//     return 'Pendidikan'
//   }

//   if (
//     c.includes('swalayan') ||
//     c.includes('pasar')
//   ) {
//     return 'Perdagangan'
//   }

//   if (
//     c.includes('kesehatan')
//   ) {
//     return 'Kesehatan'
//   }

//   return category
// }


// import fasumGeojson from '../data/fasum.json'
// import fasumJetisGeojson from '../data/fasum_jetis.json'
// import fasumSemarangGeojson from '../data/fasum_semarang.json'

// import {
//   getDistanceMeters,
//   estimateTimeMinutes,
// } from '../utils/distanceUtils'

// import {
//   parseFasumGeoJSON,
// } from '../utils/geojsonParser'

// // =========================================
// // PARSE + CATEGORY
// // =========================================

// const sumurBandungFacilities =
//   parseFasumGeoJSON(fasumGeojson).map(
//     (f, index) => ({
//       ...f,
//       id: f.id || `fsb-${index}`,
//       region: 'sumur-bandung',
//     })
//   )

// const jetisFacilities =
//   parseFasumGeoJSON(
//     fasumJetisGeojson
//   ).map((f, index) => ({
//     ...f,
//     id: f.id || `fjt-${index}`,
//     region: 'jetis',
//   }))

// const semarangFacilities =
//   parseFasumGeoJSON(
//     fasumSemarangGeojson
//   ).map((f, index) => ({
//     ...f,
//     id: f.id || `fsmg-${index}`,
//     region: 'semarang',
//   }))

// // =========================================
// // MERGE ALL
// // =========================================

// const facilities = [
//   ...sumurBandungFacilities,
//   ...jetisFacilities,
//   ...semarangFacilities,
// ]

// export default function useNearbyFacilities(
//   home
// ) {
//   if (!home) return []

//   // =========================================
//   // FILTER FASILITAS SESUAI REGION RUMAH
//   // =========================================
//   const regionalFacilities =
//     facilities.filter(
//       (f) =>
//         f.region === home.category
//     )

//   // =========================================
//   // HITUNG DISTANCE
//   // =========================================
//   const withDistance =
//     regionalFacilities.map((f) => {
//       const distance =
//         getDistanceMeters(
//           home.lat,
//           home.lng,
//           f.lat,
//           f.lng
//         )

//       return {
//         ...f,

//         distance,

//         time:
//           estimateTimeMinutes(
//             distance
//           ),
//       }
//     })

//   // =========================================
//   // GROUP BY CATEGORY
//   // =========================================
//   const grouped = {}

//   withDistance.forEach((f) => {
//     const category =
//       normalizeCategory(
//         f.category
//       )

//     // =========================================
//     // AMBIL YANG PALING DEKAT
//     // =========================================
//     if (
//       !grouped[category] ||
//       f.distance <
//         grouped[category].distance
//     ) {
//       grouped[category] = {
//         ...f,
//         category,
//       }
//     }
//   })

//   // =========================================
//   // RETURN SORTED
//   // =========================================
//   return Object.values(grouped).sort(
//     (a, b) =>
//       a.distance - b.distance
//   )
// }

// // =========================================
// // NORMALIZE CATEGORY
// // =========================================
// function normalizeCategory(category) {
//   const c =
//     category?.toLowerCase() || ''

//   if (
//     c.includes('peribadatan')
//   ) {
//     return 'Peribadatan'
//   }

//   if (
//     c.includes('pendidikan')
//   ) {
//     return 'Pendidikan'
//   }

//   if (
//     c.includes('swalayan') ||
//     c.includes('pasar')
//   ) {
//     return 'Perdagangan'
//   }

//   if (
//     c.includes('kesehatan')
//   ) {
//     return 'Kesehatan'
//   }

//   return category
// }

// =========================================
// useNearbyFacilities.js (FINAL COMBINED)
// =========================================

// ========================================
// useNearbyFacilities.js (FINAL FIX)
// ========================================
import fasumGeojson from '../data/fasum.json'
import fasumJetisGeojson from '../data/fasum_jetis.json'
import fasumSemarangGeojson from '../data/fasum_semarang.json'

import jalanJetis from '../data/jalan_jetis.json'
import jalanSemarang from '../data/jalan_semarang.json'
import jalanBandung from '../data/jalan_sumur_bandung.json'

import {
  getDistanceMeters,
  estimateTimeMinutes,
} from '../utils/distanceUtils'

import {
  parseFasumGeoJSON,
} from '../utils/geojsonParser'

import {
  getSimpleRoute,
} from '../routing/simpleRoute'

import {
  getCachedRoute,
} from '../routing/routeCache'

import {
  buildRoadIndex,
  debugRouteScore,
} from '../utils/routeScoreCalculator'

import {
  getRouteDistance,
} from '../utils/routeDistance'

// ========================================
// ROAD INDEX
// ========================================

const roadIndex = buildRoadIndex(
  jalanBandung,
  jalanJetis,
  jalanSemarang
)

// ========================================
// CACHE
// ========================================

const routeScoreCache =
  new Map()

const routeLogOnce =
  new Set()

// ========================================
// FLATTEN FACILITIES
// ========================================

const facilities = [
  ...parseFasumGeoJSON(
    fasumGeojson
  ).map((f, i) => ({
    ...f,
    id:
      f.id ||
      `fsb-${i}`,
    region:
      'sumur-bandung',
  })),

  ...parseFasumGeoJSON(
    fasumJetisGeojson
  ).map((f, i) => ({
    ...f,
    id:
      f.id ||
      `fjt-${i}`,
    region:
      'jetis',
  })),

  ...parseFasumGeoJSON(
    fasumSemarangGeojson
  ).map((f, i) => ({
    ...f,
    id:
      f.id ||
      `fsmg-${i}`,
    region:
      'semarang',
  })),
]

// ========================================
// HELPERS
// ========================================

function normalizeRegion(
  region
) {
  return String(
    region || ''
  )
    .toLowerCase()
    .trim()
    .replaceAll('_', '-')
}

function normalizeCategory(
  category
) {
  const c =
    category?.toLowerCase() ||
    ''

  if (
    c.includes(
      'peribadatan'
    )
  ) {
    return 'Peribadatan'
  }

  if (
    c.includes(
      'pendidikan'
    )
  ) {
    return 'Pendidikan'
  }

  if (
    c.includes(
      'swalayan'
    ) ||
    c.includes('pasar')
  ) {
    return 'Perdagangan'
  }

  if (
    c.includes(
      'kesehatan'
    )
  ) {
    return 'Kesehatan'
  }

  return (
    category ||
    'Lainnya'
  )
}

function getName(f) {
  return (
    f?.nama ||
    f?.name ||
    f?.properties?.nama ||
    f?.properties?.name ||
    f?.id ||
    'Unknown'
  )
}

// ========================================
// MAIN HOOK
// ========================================

export default function useNearbyFacilities(
  home,
  selectedFacilityId = null
) {
  // ====================================
  // VALIDATION
  // ====================================

  if (!home) {
    return []
  }

  const finalRegion =
    normalizeRegion(
      home.region
    ) ||
    normalizeRegion(
      home.category
    )

  if (!finalRegion) {
    // console.log(
    //   '❌ NO REGION'
    // )

    return []
  }

  // ====================================
  // FILTER REGION
  // ====================================

  const regionalFacilities =
    facilities.filter(
      (f) =>
        normalizeRegion(
          f.region
        ) === finalRegion
    )

  // ====================================
  // DISTANCE
  // ====================================
//02/06/2026
// const withDistance =
//   regionalFacilities.map((f) => {
//     const route =
//       getCachedRoute(
//         getSimpleRoute,
//         home,
//         f,
//         finalRegion
//       )

//     const routeCoords =
//       route?.coords || []

//     const routeDistance =
//       getRouteDistance(
//         routeCoords
//       )

//     const straightDistance =
//       getDistanceMeters(
//         Number(home.lat),
//         Number(home.lng),
//         Number(f.lat),
//         Number(f.lng)
//       )

//     const distance =
//       routeDistance > 0
//         ? routeDistance
//         : straightDistance

//     return {
//       ...f,

//       name: getName(f),

//       category:
//         normalizeCategory(
//           f.category
//         ),

//       distance,

//       routeDistance,

//       time:
//         estimateTimeMinutes(
//           distance
//         ),
//     }
//   })


const withDistance =
  regionalFacilities
    .map((f) => {
      const route =
        getCachedRoute(
          getSimpleRoute,
          home,
          f,
          finalRegion
        )

      // tidak ada route
      if (
        !route ||
        !route.coords ||
        route.coords.length < 2
      ) {
        return null
      }

      const routeCoords =
        route.coords

      const routeDistance =
        getRouteDistance(
          routeCoords
        )

      return {
        ...f,

        route,

        name:
          getName(f),

        category:
          normalizeCategory(
            f.category
          ),

        distance:
          routeDistance,

        routeDistance,

        time:
          estimateTimeMinutes(
            routeDistance
          ),
      }
    })
    .filter(Boolean)
  // ====================================
// SELECTED FACILITY ONLY
// ====================================

let nearest = []

// ====================================
// JIKA ADA FASILITAS DIPILIH
// ====================================

if (selectedFacilityId) {
  const selectedFacility =
    withDistance.find(
      (f) =>
        f.id ===
        selectedFacilityId
    )

  if (selectedFacility) {
    nearest = [
      selectedFacility,
    ]
  }
}

// ====================================
// DEFAULT MODE
// ====================================

else {
  const grouped = {}

  for (const f of withDistance) {
    const cat =
      f.category

    if (
      !grouped[cat] ||
      f.distance <
        grouped[cat]
          .distance
    ) {
      grouped[cat] = f
    }
  }

  nearest =
    Object.values(
      grouped
    ).sort(
      (a, b) =>
        a.distance -
        b.distance
    )
}
  // ====================================
  // ROUTE + SCORE
  // ====================================

  return nearest.map(
    (facility) => {
      // ================================
      // BUILD ROUTE
      // ================================

      const route =
        getCachedRoute(
          getSimpleRoute,
          home,
          facility,
          finalRegion
        )

      const routeFids =
        route?.fids || []

      const routeCoords =
        route?.coords || []

        const routeDistance =
  getRouteDistance(
    routeCoords
  )

const finalDistance =
  routeDistance > 0
    ? routeDistance
    : facility.distance

const finalTime =
  estimateTimeMinutes(
    finalDistance
  )

      // ================================
      // DEBUG
      // ================================

      // console.log(
      //   '🏷️ FACILITY:',
      //   facility.name
      // )

      // console.log(
      //   '➡️ ROUTE FIDS:',
      //   routeFids
      // )

      // ================================
      // NO ROUTE
      // ================================

      if (
        !routeFids.length
      ) {
        // console.log(
        //   '❌ NO ROUTE FIDS'
        // )
      }

      // ================================
      // CACHE KEY
      // ================================

      const cacheKey =
        `${facility.id}-${routeFids.join(
          '-'
        )}`

      // ================================
      // SCORE
      // ================================

      let score

      if (
        routeScoreCache.has(
          cacheKey
        )
      ) {
        score =
          routeScoreCache.get(
            cacheKey
          )
      } else {
        score =
          debugRouteScore(
            routeFids,
            roadIndex,
            facility.name
          )

        routeScoreCache.set(
          cacheKey,
          score
        )
      }

      // ================================
      // LOG ONCE
      // ================================

      if (
        !routeLogOnce.has(
          cacheKey
        )
      ) {
        // console.log(
        //   '🔥 ROUTE RESULT:',
        //   {
        //     facility:
        //       facility.name,

        //     average:
        //       score.average,

        //     weighted:
        //       score.weighted,

        //     classes:
        //       score.classes,
        //   }
        // )

        routeLogOnce.add(
          cacheKey
        )
      }

      // ================================
      // RETURN
      // ================================

return {
  ...facility,

  // ============================
  // DISTANCE BERDASARKAN ROUTE
  // ============================

  distance:
    finalDistance,

  routeDistance,

  time:
    finalTime,

  // ============================
  // ROUTE
  // ============================

  route,

  routeFids,

  routeCoords,

  hasRoute:
    routeCoords.length > 1,

  focused:
    selectedFacilityId ===
    facility.id,

  // ============================
  // SCORE
  // ============================

  routeScore:
    score.average,

  routeScoreWeighted:
    score.weighted,

  routeTotal:
    score.total,

  // ============================
  // ANALYSIS
  // ============================

  routeBreakdown:
    score.breakdown,

  classes:
    score.classes,
}
    }
  )
  
}