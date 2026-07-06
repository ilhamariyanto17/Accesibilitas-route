// ========================================
// getRoute.js
// ========================================

import { getPathFinder } from './pathfinders'

import {
  buildEdgeMap,
  extractRouteFids,
} from './extractRouteFids'

import jalanJetis
  from '../data/jalan_jetis.json'

import jalanSemarang
  from '../data/jalan_semarang.json'

import jalanBandung
  from '../data/jalan_sumur_bandung.json'

// ========================================
// ROAD REGISTRY
// ========================================

export const roadDataByRegion = {
  jetis: jalanJetis,
  semarang: jalanSemarang,
  'sumur-bandung': jalanBandung,
}

// ========================================
// EDGE MAPS
// ========================================

const edgeMaps = {
  jetis: buildEdgeMap(jalanJetis),

  semarang:
    buildEdgeMap(jalanSemarang),

  'sumur-bandung':
    buildEdgeMap(jalanBandung),
}

// ========================================
// VALID COORD
// ========================================

function isValidCoord(coord) {
  return (
    Array.isArray(coord) &&
    coord.length >= 2 &&
    Number.isFinite(coord[0]) &&
    Number.isFinite(coord[1])
  )
}

// ========================================
// NORMALIZE REGION
// ========================================

function normalizeRegion(region = '') {
  return region
    .toString()
    .toLowerCase()
    .trim()
    .replaceAll('_', '-')
}

// ========================================
// DISTANCE
// ========================================

function distance(a, b) {
  const dx = a[0] - b[0]
  const dy = a[1] - b[1]

  return Math.sqrt(
    dx * dx +
    dy * dy
  )
}

// ========================================
// GET ALL GRAPH NODES
// ========================================

function getAllGraphNodes(
  geojson
) {
  const nodes = []

  if (!geojson?.features) {
    return nodes
  }

  for (const feature of geojson.features) {
    const geometry =
      feature?.geometry

    if (!geometry) {
      continue
    }

    if (
      geometry.type ===
      'LineString'
    ) {
      for (const coord of geometry.coordinates || []) {
        if (isValidCoord(coord)) {
          nodes.push(coord)
        }
      }
    }

    if (
      geometry.type ===
      'MultiLineString'
    ) {
      for (const line of geometry.coordinates || []) {
        for (const coord of line || []) {
          if (isValidCoord(coord)) {
            nodes.push(coord)
          }
        }
      }
    }
  }

  return nodes
}

// ========================================
// NODE CACHE
// ========================================

const nodeCache = {}

// ========================================
// GET NEAREST GRAPH NODE
// ========================================

function getNearestGraphNode(
  point,
  region
) {
  const normalized =
    normalizeRegion(region)

  if (
    !nodeCache[normalized]
  ) {
    nodeCache[normalized] =
      getAllGraphNodes(
        roadDataByRegion[
          normalized
        ]
      )
  }

  const nodes =
    nodeCache[normalized]

  let nearest = null
  let minDistance =
    Infinity

  for (const node of nodes) {
    const d =
      distance(
        point,
        node
      )

    if (d < minDistance) {
      minDistance = d
      nearest = node
    }
  }

  return nearest
}

// ========================================
// GET ROUTE
// ========================================

export function getRoute(
  start,
  end,
  region
) {
  try {
    const normalizedRegion =
      normalizeRegion(region)

    const roadData =
      roadDataByRegion[
        normalizedRegion
      ]

    if (!roadData) {
      console.warn(
        'ROAD DATA NOT FOUND:',
        normalizedRegion
      )

      return null
    }

    const pathFinder =
      getPathFinder(
        normalizedRegion
      )

    if (!pathFinder) {
      console.warn(
        'PATHFINDER NOT FOUND:',
        normalizedRegion
      )

      return null
    }

    // ====================================
    // SUPPORT MULTIPLE FIELD NAMES
    // ====================================

    const rawStart = [
      Number(
        start?.lng ??
        start?.longitude
      ),

      Number(
        start?.lat ??
        start?.latitude
      ),
    ]

    const rawEnd = [
      Number(
        end?.lng ??
        end?.longitude
      ),

      Number(
        end?.lat ??
        end?.latitude
      ),
    ]

    if (
      !isValidCoord(rawStart) ||
      !isValidCoord(rawEnd)
    ) {
      console.warn(
        'INVALID COORDS',
        {
          rawStart,
          rawEnd,
        }
      )

      return null
    }

    // ====================================
    // SNAP TO GRAPH
    // ====================================

    const snappedStart =
      getNearestGraphNode(
        rawStart,
        normalizedRegion
      )

    const snappedEnd =
      getNearestGraphNode(
        rawEnd,
        normalizedRegion
      )

    if (
      !snappedStart ||
      !snappedEnd
    ) {
      console.warn(
        'GRAPH SNAP FAILED'
      )

      return null
    }

    // ====================================
    // GEOJSON POINT
    // ====================================

    const startPoint = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Point',
        coordinates:
          snappedStart,
      },
    }

    const endPoint = {
      type: 'Feature',
      properties: {},
      geometry: {
        type: 'Point',
        coordinates:
          snappedEnd,
      },
    }

    // console.log(
    //   'START:',
    //   startPoint
    // )

    // console.log(
    //   'END:',
    //   endPoint
    // )

    // ====================================
    // FIND PATH
    // ====================================

    const route =
      pathFinder.findPath(
        startPoint,
        endPoint
      )

    // console.log(
    //   'ROUTE:',
    //   route
    // )

    if (
      !route ||
      !Array.isArray(
        route.path
      ) ||
      route.path.length < 2
    ) {
      console.warn(
        'PATH NOT FOUND'
      )

      return null
    }

    // ====================================
    // FIDS
    // ====================================

    const fids =
      extractRouteFids(
        route.path,
        edgeMaps[
          normalizedRegion
        ]
      )

    // console.log(
    //   'ROUTE FIDS:',
    //   fids
    // )

    return {
      coords:
        route.path,

      weight:
        Number(
          route.weight
        ) || 0,

      fids,
    }
  } catch (err) {
    console.error(
      'ROUTE ERROR:',
      err
    )

    return null
  }
}