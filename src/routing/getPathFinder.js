
import PathFinder from 'geojson-path-finder'

import jalanJetis
  from '../data/jalan_jetis.json'

import jalanSumurBandung
  from '../data/jalan_sumur_bandung.json'

import jalanSemarang
  from '../data/jalan_semarang.json'

// =========================================
// VALID POINT
// =========================================

function isValidPoint(
  point
) {
  return (
    Array.isArray(point) &&
    point.length >= 2 &&
    Number.isFinite(
      point[0]
    ) &&
    Number.isFinite(
      point[1]
    )
  )
}

// =========================================
// CLEAN LINE
// =========================================

function cleanLine(
  coords
) {
  if (
    !Array.isArray(coords)
  ) {
    return null
  }

  // buang titik invalid
  const cleaned =
    coords.filter(
      isValidPoint
    )

  // minimal 2 titik
  if (
    cleaned.length < 2
  ) {
    return null
  }

  // buang duplicate coordinate
  const unique =
    cleaned.filter(
      (
        coord,
        index,
        arr
      ) => {
        if (index === 0) {
          return true
        }

        const prev =
          arr[index - 1]

        return !(
          prev[0] ===
            coord[0] &&
          prev[1] ===
            coord[1]
        )
      }
    )

  if (
    unique.length < 2
  ) {
    return null
  }

  return unique
}

// =========================================
// NORMALIZE GEOJSON
// =========================================

function normalizeGeoJSON(
  geojson
) {
  const cleaned = []

  // =======================================
  // INVALID GEOJSON
  // =======================================

  if (
    !geojson ||
    !Array.isArray(
      geojson.features
    )
  ) {
    return {
      type:
        'FeatureCollection',

      features: [],
    }
  }

  // =======================================
  // LOOP FEATURES
  // =======================================

  geojson.features.forEach(
    (feature) => {
      try {
        if (!feature) {
          return
        }

        const geometry =
          feature.geometry

        if (!geometry) {
          return
        }

        // =================================
        // LINESTRING
        // =================================

        if (
          geometry.type ===
          'LineString'
        ) {
          const line =
            cleanLine(
              geometry.coordinates
            )

          if (!line) {
            return
          }

          cleaned.push({
            type:
              'Feature',

            properties:
              feature.properties ||
              {},

            geometry: {
              type:
                'LineString',

              coordinates:
                line,
            },
          })
        }

        // =================================
        // MULTILINESTRING
        // =================================

        if (
          geometry.type ===
          'MultiLineString'
        ) {
          if (
            !Array.isArray(
              geometry.coordinates
            )
          ) {
            return
          }

          geometry.coordinates.forEach(
            (rawLine) => {
              const line =
                cleanLine(
                  rawLine
                )

              if (!line) {
                return
              }

              cleaned.push({
                type:
                  'Feature',

                properties:
                  feature.properties ||
                  {},

                geometry: {
                  type:
                    'LineString',

                  coordinates:
                    line,
                },
              })
            }
          )
        }
      } catch {
        return
      }
    }
  )

  return {
    type:
      'FeatureCollection',

    features: cleaned,
  }
}

// =========================================
// DISTANCE
// =========================================

function getDistance(
  a,
  b
) {
  if (
    !isValidPoint(a) ||
    !isValidPoint(b)
  ) {
    return Infinity
  }

  const dx =
    a[0] - b[0]

  const dy =
    a[1] - b[1]

  return Math.sqrt(
    dx * dx +
      dy * dy
  )
}

// =========================================
// CREATE PATHFINDER
// =========================================

function createPathFinder(
  geojson
) {
  const normalized =
    normalizeGeoJSON(
      geojson
    )

  return new PathFinder(
    normalized,
    {
      // lebih stabil
      precision: 1e-4,

      // ===================================
      // WEIGHT
      // ===================================

      weightFn: (
        a,
        b,
        props
      ) => {
        try {
          const dist =
            getDistance(
              a,
              b
            )

          if (
            !Number.isFinite(
              dist
            )
          ) {
            return Infinity
          }

          // ===============================
          // SKOR AKSES
          // ===============================

          const rawScore =
            Number(
              props?.skor_akses
            )

          const score =
            Number.isFinite(
              rawScore
            ) &&
            rawScore > 0
              ? rawScore
              : 50

          // ===============================
          // FAKTOR
          // ===============================

          const factor =
            1 +
            (100 -
              score) /
              100

          return (
            dist *
            factor
          )
        } catch {
          return Infinity
        }
      },
    }
  )
}

// =========================================
// REGISTRY
// =========================================

const PATHFINDER_REGISTRY =
  {
    jetis:
      jalanJetis,

    'sumur-bandung':
      jalanSumurBandung,

    semarang:
      jalanSemarang,
  }

// =========================================
// CACHE
// =========================================

const cache = {}

// =========================================
// NORMALIZE REGION
// =========================================

function normalizeRegion(
  region = ''
) {
  return region
    .toString()
    .toLowerCase()
    .trim()
    .replaceAll('_', '-')
}

// =========================================
// GET PATHFINDER
// =========================================

export function getPathFinder(
  region
) {
  const normalized =
    normalizeRegion(
      region
    )

  if (!normalized) {
    return null
  }

  // cache
  if (
    cache[normalized]
  ) {
    return cache[
      normalized
    ]
  }

  const geojson =
    PATHFINDER_REGISTRY[
      normalized
    ]

  if (!geojson) {
    console.error(
      `PATHFINDER NOT FOUND: ${normalized}`
    )

    return null
  }

  try {
    const finder =
      createPathFinder(
        geojson
      )

    cache[normalized] =
      finder

    return finder
  } catch (err) {
    console.error(
      'CREATE PATHFINDER ERROR:',
      err
    )

    return null
  }
}