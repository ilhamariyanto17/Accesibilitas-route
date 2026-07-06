import PathFinder from 'geojson-path-finder'

import jalanJetis
  from '../data/jalan_jetis.json'

import jalanSemarang
  from '../data/jalan_semarang.json'

import jalanBandung
  from '../data/jalan_sumur_bandung.json'

// ========================================
// VALID POINT
// ========================================

function isValidPoint(point) {
  return (
    Array.isArray(point) &&
    point.length >= 2 &&
    Number.isFinite(point[0]) &&
    Number.isFinite(point[1])
  )
}

// ========================================
// REMOVE DUPLICATE
// ========================================

function removeDuplicateCoords(
  coords
) {
  const result = []

  for (const coord of coords) {
    if (
      !isValidPoint(coord)
    ) {
      continue
    }

    const last =
      result[
        result.length - 1
      ]

    if (
      !last ||
      last[0] !== coord[0] ||
      last[1] !== coord[1]
    ) {
      result.push(coord)
    }
  }

  return result
}

// ========================================
// CLEAN LINE
// ========================================

function cleanLine(coords) {
  if (
    !Array.isArray(coords)
  ) {
    return null
  }

  const cleaned =
    removeDuplicateCoords(
      coords
    )

  if (
    cleaned.length < 2
  ) {
    return null
  }

  return cleaned
}

// ========================================
// NORMALIZE GEOJSON
// ========================================

function normalizeGeoJSON(
  geojson
) {
  const features = []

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

  // ======================================
  // LOOP
  // ======================================

  for (const feature of geojson.features) {
    try {
      if (
        !feature ||
        !feature.geometry
      ) {
        continue
      }

      const geometry =
        feature.geometry

      // ==================================
      // LINESTRING
      // ==================================

      if (
        geometry.type ===
        'LineString'
      ) {
        const line =
          cleanLine(
            geometry.coordinates
          )

        if (!line) {
          continue
        }

        features.push({
          type: 'Feature',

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

      // ==================================
      // MULTILINESTRING
      // ==================================

      else if (
        geometry.type ===
        'MultiLineString'
      ) {
        if (
          !Array.isArray(
            geometry.coordinates
          )
        ) {
          continue
        }

        for (const rawLine of geometry.coordinates) {
          const line =
            cleanLine(
              rawLine
            )

          if (!line) {
            continue
          }

          features.push({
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
      }
    } catch (err) {
      console.warn(
        'SKIP INVALID FEATURE',
        err
      )
    }
  }

  console.log(
    'VALID FEATURES:',
    features.length
  )

  return {
    type:
      'FeatureCollection',

    features,
  }
}

// ========================================
// DISTANCE
// ========================================

function getDistance(a, b) {
  const dx = a[0] - b[0]

  const dy = a[1] - b[1]

  return Math.sqrt(
    dx * dx +
      dy * dy
  )
}

// ========================================
// CREATE PATHFINDER
// ========================================

function createPathFinder(
  geojson,
  region
) {
  try {
    const cleaned =
      normalizeGeoJSON(
        geojson
      )

    if (
      cleaned.features
        .length < 2
    ) {
      console.warn(
        'EMPTY GRAPH:',
        region
      )

      return null
    }

    return new PathFinder(
      cleaned,
      {
        precision: 1e-5,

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

            const score =
              Number(
                props?.skor_akses
              ) || 50

            const factor =
              1 +
              (100 - score) /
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
  } catch (err) {
    console.error(
      'PATHFINDER ERROR:',
      region,
      err
    )

    return null
  }
}

// ========================================
// REGISTRY
// ========================================

const registry = {
  jetis:
    jalanJetis,

  semarang:
    jalanSemarang,

  'sumur-bandung':
    jalanBandung,
}

// ========================================
// CACHE
// ========================================

const cache = {}

// ========================================
// NORMALIZE REGION
// ========================================

function normalizeRegion(
  region = ''
) {
  return region
    .toString()
    .toLowerCase()
    .trim()
    .replaceAll('_', '-')
}

// ========================================
// GET PATHFINDER
// ========================================

export function getPathFinder(
  region
) {
  const normalized =
    normalizeRegion(
      region
    )

  if (
    cache[normalized]
  ) {
    return cache[
      normalized
    ]
  }

  const geojson =
    registry[normalized]

  if (!geojson) {
    return null
  }

  const finder =
    createPathFinder(
      geojson,
      normalized
    )

  cache[normalized] =
    finder

  return finder
}