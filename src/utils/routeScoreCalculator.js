// ========================================
// ROAD INDEX BUILDER (FIXED)
// ========================================
export function buildRoadIndex(...geojsons) {
  const map = new Map()

  for (const geojson of geojsons) {
    if (!geojson?.features) continue

    for (const feature of geojson.features) {
      const props = feature?.properties || {}

      const fid =
        props.fid ??
        props.FID ??
        props.id ??
        props.ID

      if (fid === undefined || fid === null) continue

      const key = String(fid)

      const skor =
        Number(
          props.skor_akses ??
          props.skorAkses ??
          0
        )

      map.set(key, {
        fid: key,

        skor_akses:
          Number.isFinite(skor)
            ? skor
            : 0,

        properties: props,

        geometry: feature.geometry,
      })
    }
  }

  return map
}

// ========================================
// SAFE COUNTER
// ========================================
function incrementCounter(obj, value) {
  const key =
    value && String(value).trim()
      ? String(value)
      : 'Tidak Diketahui'

  obj[key] = (obj[key] || 0) + 1
}

// ========================================
// DEBUG ROUTE SCORE (FULL ANALYSIS)
// ========================================
export function debugRouteScore(
  routeFids,
  roadIndex,
  facilityName = ''
) {
  // ====================================
  // VALIDATION
  // ====================================
  if (
    !Array.isArray(routeFids) ||
    routeFids.length === 0
  ) {
    // console.log('❌ NO ROUTE FIDS')

    return {
      average: 0,
      weighted: 0,
      breakdown: [],
      classes: {},
    }
  }

  // console.log('\n======================================')
  // console.log('🔥 ROUTE SCORE DEBUG')
  // console.log('🏷️ FACILITY:', facilityName)
  // console.log('======================================')

  // ====================================
  // SCORE
  // ====================================
  let total = 0
  let count = 0

  let weightedSum = 0
  let weightTotal = 0

  // ====================================
  // CLASS STATISTICS
  // ====================================
  const trotoarStats = {}
  const rampStats = {}
  const obstruksiStats = {}
  const pavingStats = {}
  const lebarStats = {}
  const kondisiStats = {}
  const polusiStats = {}
  const uhiStats = {}

  // ====================================
  // BREAKDOWN
  // ====================================
  const breakdown = routeFids.map((fid) => {
    const key = String(fid)

    const road = roadIndex.get(key)

    const score =
      Number(road?.skor_akses ?? 0)

    // ====================================
    // ROAD NOT FOUND
    // ====================================
    if (!road) {
      // console.log(
      //   `⚠️ FID ${key} NOT FOUND`
      // )

      return {
        fid: key,
        skor_akses: 0,
      }
    }

    // ====================================
    // ROAD PROPERTIES
    // ====================================
    const props =
      road.properties || {}

    // ====================================
    // DEBUG LOG
    // ====================================
    // console.log(
    //   `➡️ FID ${key} | skor_akses: ${score}`
    // )

    // ====================================
    // SCORE CALCULATION
    // ====================================
    if (score > 0) {
      total += score
      count++

      // weighted
      const weight = 101 - score

      weightedSum += score * weight
      weightTotal += weight
    }

    // ====================================
    // CLASS CALCULATION
    // ====================================
    incrementCounter(
      trotoarStats,
      props.kls_trtoar
    )

    incrementCounter(
      rampStats,
      props.kls_ramp
    )

    incrementCounter(
      obstruksiStats,
      props.kls_obstrk
    )

    incrementCounter(
      pavingStats,
      props.kls_paving
    )

    incrementCounter(
      lebarStats,
      props.kls_lebar
    )

    incrementCounter(
      kondisiStats,
      props.kls_kndisi
    )

    incrementCounter(
      polusiStats,
      props.kls_polusi
    )

    incrementCounter(
      uhiStats,
      props.kls_uhi
    )

    // ====================================
    // RETURN ROAD DATA
    // ====================================
    return {
      fid: key,

      skor_akses: score,

      kls_trtoar:
        props.kls_trtoar,

      kls_ramp:
        props.kls_ramp,

      kls_obstrk:
        props.kls_obstrk,

      kls_paving:
        props.kls_paving,

      kls_lebar:
        props.kls_lebar,

      kls_kndisi:
        props.kls_kndisi,

      kls_polusi:
        props.kls_polusi,

      kls_uhi:
        props.kls_uhi,
    }
  })

  // ====================================
  // FINAL SCORE
  // ====================================
  const average =
    count
      ? total / count
      : 0

  const weighted =
    weightTotal
      ? weightedSum / weightTotal
      : 0

  // ====================================
  // DEBUG RESULT
  // ====================================
  // console.log('--------------------------------------')
  // console.log('📊 TOTAL:', total)
  // console.log('📊 COUNT:', count)
  // console.log(
  //   '📊 AVERAGE:',
  //   average.toFixed(2)
  // )

  // console.log(
  //   '📊 WEIGHTED:',
  //   weighted.toFixed(2)
  // )

  // console.log('--------------------------------------')

  // console.log(
  //   '🚶 TROTOAR:',
  //   trotoarStats
  // )

  // console.log(
  //   '♿ RAMP:',
  //   rampStats
  // )

  // console.log(
  //   '🚧 OBSTRUKSI:',
  //   obstruksiStats
  // )

  // console.log(
  //   '🟨 PAVING:',
  //   pavingStats
  // )

  // console.log(
  //   '📏 LEBAR:',
  //   lebarStats
  // )

  // console.log(
  //   '🛣️ KONDISI:',
  //   kondisiStats
  // )

  // console.log(
  //   '🌫️ POLUSI:',
  //   polusiStats
  // )

  // console.log(
  //   '🌡️ UHI:',
  //   uhiStats
  // )

  // console.log('======================================\n')

  // ====================================
  // RETURN RESULT
  // ====================================
  return {
    breakdown,

    total,

    average,

    weighted,

    classes: {
      trotoar: trotoarStats,
      ramp: rampStats,
      obstruksi: obstruksiStats,
      paving: pavingStats,
      lebar: lebarStats,
      kondisi: kondisiStats,
      polusi: polusiStats,
      uhi: uhiStats,
    },
  }
}