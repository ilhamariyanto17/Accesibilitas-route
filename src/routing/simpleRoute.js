// // ========================================
// // simpleRoute.js (REAL GRAPH ROUTING)
// // ========================================

// import jalanJetis from '../data/jalan_jetis.json'
// import jalanSemarang from '../data/jalan_semarang.json'
// import jalanBandung from '../data/jalan_sumur_bandung.json'

// // ========================================
// // REGISTRY
// // ========================================

// const roadsByRegion = {
//   jetis: jalanJetis,
//   semarang: jalanSemarang,
//   'sumur-bandung': jalanBandung,
// }

// // ========================================
// // NORMALIZE REGION
// // ========================================

// function normalizeRegion(region = '') {
//   return String(region)
//     .toLowerCase()
//     .trim()
//     .replaceAll('_', '-')
// }

// // ========================================
// // DISTANCE
// // ========================================

// function distance(a, b) {
//   const dx = a[0] - b[0]
//   const dy = a[1] - b[1]
//   return Math.sqrt(dx * dx + dy * dy)
// }

// // ========================================
// // GRAPH HELPERS
// // ========================================

// function key(node) {
//   return `${node[0]},${node[1]}`
// }

// function parseKey(k) {
//   return k.split(',').map(Number)
// }

// // ========================================
// // BUILD GRAPH FROM GEOJSON
// // ========================================

// function buildGraph(features) {
//   const graph = new Map()

//   function addEdge(a, b, fid) {
//     const ka = key(a)
//     const kb = key(b)

//     const w = distance(a, b)

//     if (!graph.has(ka)) graph.set(ka, [])
//     if (!graph.has(kb)) graph.set(kb, [])

//     graph.get(ka).push({ to: kb, weight: w, fid })
//     graph.get(kb).push({ to: ka, weight: w, fid })
//   }

//   for (const f of features) {
//     const fid = Number(f?.properties?.fid)
//     const geom = f?.geometry
//     if (!geom) continue

//     let coords = []

//     if (geom.type === 'LineString') {
//       coords = geom.coordinates
//     } else if (geom.type === 'MultiLineString') {
//       coords = geom.coordinates.flat()
//     }

//     if (coords.length < 2) continue

//     for (let i = 0; i < coords.length - 1; i++) {
//       addEdge(coords[i], coords[i + 1], fid)
//     }
//   }

//   return graph
// }

// // ========================================
// // SNAP TO NEAREST NODE
// // ========================================

// function snapToNode(point, graph) {
//   let best = null
//   let bestDist = Infinity

//   for (const node of graph.keys()) {
//     const n = parseKey(node)
//     const d = distance(point, n)

//     if (d < bestDist) {
//       bestDist = d
//       best = node
//     }
//   }

//   return best
// }

// // ========================================
// // DIJKSTRA
// // ========================================

// function dijkstra(graph, start, end) {
//   const dist = {}
//   const prev = {}
//   const visited = new Set()

//   const pq = [{ node: start, cost: 0 }]

//   for (const node of graph.keys()) {
//     dist[node] = Infinity
//   }

//   dist[start] = 0

//   while (pq.length) {
//     pq.sort((a, b) => a.cost - b.cost)
//     const { node } = pq.shift()

//     if (visited.has(node)) continue
//     visited.add(node)

//     if (node === end) break

//     const neighbors = graph.get(node) || []

//     for (const n of neighbors) {
//       const newCost = dist[node] + n.weight

//       if (newCost < dist[n.to]) {
//         dist[n.to] = newCost
//         prev[n.to] = node
//         pq.push({ node: n.to, cost: newCost })
//       }
//     }
//   }

//   const path = []
//   let cur = end

//   while (cur) {
//     path.push(cur)
//     cur = prev[cur]
//   }

//   return path.reverse()
// }

// // ========================================
// // EXTRACT FIDS FROM PATH
// // ========================================

// function extractFidsFromPath(path, graph) {
//   const fids = new Set()

//   for (const node of path) {
//     const edges = graph.get(node) || []
//     for (const e of edges) {
//       fids.add(e.fid)
//     }
//   }

//   return Array.from(fids)
// }

// // ========================================
// // GET FEATURES
// // ========================================

// function getRoadSegments(region) {
//   const geojson = roadsByRegion[normalizeRegion(region)]
//   return geojson?.features || []
// }

// // ========================================
// // MAIN ROUTE FUNCTION
// // ========================================

// export function getSimpleRoute(start, end, region) {
//   try {
//     if (!start || !end) return null

//     const features = getRoadSegments(region)
//     if (!features.length) return null

//     const graph = buildGraph(features)

//     const startPoint = [Number(start.lng), Number(start.lat)]
//     const endPoint = [Number(end.lng), Number(end.lat)]

//     if (
//       startPoint.some(Number.isNaN) ||
//       endPoint.some(Number.isNaN)
//     ) {
//       return null
//     }

//     const startNode = snapToNode(startPoint, graph)
//     const endNode = snapToNode(endPoint, graph)

//     if (!startNode || !endNode) return null

//     const path = dijkstra(graph, startNode, endNode)

//     const coords = path.map(parseKey)

//     const fids = extractFidsFromPath(path, graph)

//     return {
//       coords,
//       nodes: path,
//       fids,
//       mode: 'GRAPH_DIJKSTRA_REAL',
//     }
//   } catch (err) {
//     console.error('SIMPLE ROUTE ERROR:', err)
//     return null
//   }
// }



// ========================================
// simpleRoute.js (REAL GRAPH ROUTING FIXED)
// ========================================

import jalanJetis from '../data/jalan_jetis.json'
import jalanSemarang from '../data/jalan_semarang.json'
import jalanBandung from '../data/jalan_sumur_bandung.json'

// ========================================
// REGISTRY
// ========================================

const roadsByRegion = {
  jetis: jalanJetis,

  semarang: jalanSemarang,

  'sumur-bandung':
    jalanBandung,
}

// ========================================
// NORMALIZE REGION
// ========================================

function normalizeRegion(region = '') {
  return String(region)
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
    dx * dx + dy * dy
  )
}

// ========================================
// NODE KEY
// ========================================

function key(node) {
  return `${node[0]},${node[1]}`
}

function parseKey(k) {
  return k
    .split(',')
    .map(Number)
}

// ========================================
// BUILD GRAPH
// ========================================

function buildGraph(features) {
  const graph = new Map()

  function addEdge(a, b, fid) {
    const ka = key(a)
    const kb = key(b)

    const weight =
      distance(a, b)

    if (!graph.has(ka)) {
      graph.set(ka, [])
    }

    if (!graph.has(kb)) {
      graph.set(kb, [])
    }

    graph.get(ka).push({
      to: kb,
      weight,
      fid,
    })

    graph.get(kb).push({
      to: ka,
      weight,
      fid,
    })
  }

  for (const feature of features) {
    const geom =
      feature.geometry

    const props =
      feature.properties || {}

    const fid =
      props.fid ??
      props.FID ??
      props.id ??
      props.ID

    if (!geom) continue

    let coords = []

    // ====================================
    // LINESTRING
    // ====================================
    if (
      geom.type ===
      'LineString'
    ) {
      coords =
        geom.coordinates
    }

    // ====================================
    // MULTILINESTRING
    // ====================================
    else if (
      geom.type ===
      'MultiLineString'
    ) {
      coords =
        geom.coordinates.flat()
    }

    if (
      coords.length < 2
    ) {
      continue
    }

    // ====================================
    // BUILD EDGES
    // ====================================
    for (
      let i = 0;
      i < coords.length - 1;
      i++
    ) {
      addEdge(
        coords[i],
        coords[i + 1],
        fid
      )
    }
  }

  return graph
}

// ========================================
// SNAP NODE
// ========================================

function snapToNode(
  point,
  graph
) {
  let best = null
  let bestDist = Infinity

  for (const node of graph.keys()) {
    const coord =
      parseKey(node)

    const d =
      distance(
        point,
        coord
      )

    if (d < bestDist) {
      bestDist = d
      best = node
    }
  }

  return best
}

// ========================================
// DIJKSTRA
// ========================================

function dijkstra(
  graph,
  start,
  end
) {
  const dist = {}
  const prev = {}

  const visited =
    new Set()

  const pq = [
    {
      node: start,
      cost: 0,
    },
  ]

  for (const node of graph.keys()) {
    dist[node] = Infinity
  }

  dist[start] = 0

  while (pq.length) {
    pq.sort(
      (a, b) =>
        a.cost - b.cost
    )

    const current =
      pq.shift()

    if (!current) break

    const node =
      current.node

    if (
      visited.has(node)
    ) {
      continue
    }

    visited.add(node)

    if (node === end) {
      break
    }

    const neighbors =
      graph.get(node) || []

    for (const n of neighbors) {
      const newCost =
        dist[node] +
        n.weight

      if (
        newCost <
        dist[n.to]
      ) {
        dist[n.to] =
          newCost

        prev[n.to] = {
          node,
          fid: n.fid,
        }

        pq.push({
          node: n.to,
          cost: newCost,
        })
      }
    }
  }

  // ====================================
  // REBUILD PATH
  // ====================================
  const path = []
  const fids = []

  let cur = end

  while (cur) {
    path.push(cur)

    const prevData =
      prev[cur]

    if (prevData?.fid) {
      fids.push(
        prevData.fid
      )
    }

    cur =
      prevData?.node
  }

  return {
    path:
      path.reverse(),

    fids:
      [...new Set(fids.reverse())],
  }
}

// ========================================
// GET FEATURES
// ========================================

function getRoadSegments(
  region
) {
  const geojson =
    roadsByRegion[
      normalizeRegion(
        region
      )
    ]

  return (
    geojson?.features ||
    []
  )
}

// ========================================
// MAIN ROUTE
// ========================================

export function getSimpleRoute(
  start,
  end,
  region
) {
  try {
    if (!start || !end) {
      return null
    }

    const features =
      getRoadSegments(
        region
      )

    if (!features.length) {
      console.log(
        '❌ NO FEATURES'
      )

      return null
    }

    // ====================================
    // GRAPH
    // ====================================
    const graph =
      buildGraph(
        features
      )

    // ====================================
    // START END POINT
    // ====================================
    const startPoint = [
      Number(start.lng),
      Number(start.lat),
    ]

    const endPoint = [
      Number(end.lng),
      Number(end.lat),
    ]

    // ====================================
    // VALIDATION
    // ====================================
    if (
      startPoint.some(
        Number.isNaN
      ) ||
      endPoint.some(
        Number.isNaN
      )
    ) {
      console.log(
        '❌ INVALID COORD'
      )

      return null
    }

    // ====================================
    // SNAP
    // ====================================
    const startNode =
      snapToNode(
        startPoint,
        graph
      )

    const endNode =
      snapToNode(
        endPoint,
        graph
      )

    if (
      !startNode ||
      !endNode
    ) {
      console.log(
        '❌ NODE NOT FOUND'
      )

      return null
    }

    // ====================================
    // PATH
    // ====================================
    const result =
      dijkstra(
        graph,
        startNode,
        endNode
      )

    const coords =
      result.path.map(
        parseKey
      )

    // console.log(
    //   '🛣️ ROUTE FIDS:',
    //   result.fids
    // )

    // ====================================
    // RETURN
    // ====================================
    return {
      coords,

      nodes:
        result.path,

      fids:
        result.fids,

      mode:
        'GRAPH_DIJKSTRA_REAL',
    }
  } catch (err) {
    console.error(
      'SIMPLE ROUTE ERROR:',
      err
    )

    return null
  }
}