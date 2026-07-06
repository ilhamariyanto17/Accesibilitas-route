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
// DISTANCE
// ========================================

function distance(a, b) {
  const dx =
    a[0] - b[0]

  const dy =
    a[1] - b[1]

  return Math.sqrt(
    dx * dx +
      dy * dy
  )
}

// ========================================
// FLATTEN GEOMETRY
// ========================================

function flattenGeometry(
  geometry
) {
  if (!geometry) {
    return []
  }

  // ======================================
  // LINESTRING
  // ======================================

  if (
    geometry.type ===
    'LineString'
  ) {
    return [
      geometry.coordinates,
    ]
  }

  // ======================================
  // MULTILINESTRING
  // ======================================

  if (
    geometry.type ===
    'MultiLineString'
  ) {
    return (
      geometry.coordinates ||
      []
    )
  }

  return []
}

// ========================================
// BUILD EDGE MAP
// ========================================

export function buildEdgeMap(
  geojson
) {
  if (
    !geojson ||
    !Array.isArray(
      geojson.features
    )
  ) {
    return []
  }

  const edges = []

  geojson.features.forEach(
    (feature) => {
      try {
        const lines =
          flattenGeometry(
            feature.geometry
          )

        if (
          !lines.length
        ) {
          return
        }

        const fid =
          Number(
            feature
              ?.properties
              ?.fid
          )

        edges.push({
          fid,
          lines,
          feature,
        })
      } catch {
        return
      }
    }
  )

  return edges
}

// ========================================
// FIND NEAREST EDGE
// ========================================

function findNearestEdge(
  start,
  end,
  edgeMap
) {
  let nearest = null

  let nearestDist =
    Infinity

  edgeMap.forEach(
    (edge) => {
      edge.lines.forEach(
        (line) => {
          for (
            let i = 0;
            i < line.length - 1;
            i++
          ) {
            const a =
              line[i]

            const b =
              line[i + 1]

            if (
              !isValidPoint(a) ||
              !isValidPoint(b)
            ) {
              continue
            }

            const d1 =
              distance(
                start,
                a
              )

            const d2 =
              distance(
                end,
                b
              )

            const avg =
              (d1 + d2) / 2

            if (
              avg <
              nearestDist
            ) {
              nearestDist =
                avg

              nearest =
                edge
            }
          }
        }
      )
    }
  )

  return nearest
}

// ========================================
// EXTRACT ROUTE FIDS
// ========================================

export function extractRouteFids(
  routeCoords,
  edgeMap
) {
  if (
    !Array.isArray(
      routeCoords
    ) ||
    routeCoords.length < 2
  ) {
    return []
  }

  const used =
    new Set()

  const fids = []

  for (
    let i = 0;
    i <
    routeCoords.length - 1;
    i++
  ) {
    const start =
      routeCoords[i]

    const end =
      routeCoords[i + 1]

    if (
      !isValidPoint(
        start
      ) ||
      !isValidPoint(end)
    ) {
      continue
    }

    const edge =
      findNearestEdge(
        start,
        end,
        edgeMap
      )

    if (!edge) {
      continue
    }

    const fid =
      Number(edge.fid)

    if (
      !Number.isFinite(fid)
    ) {
      continue
    }

    if (
      used.has(fid)
    ) {
      continue
    }

    used.add(fid)

    fids.push(fid)
  }

  return fids
}