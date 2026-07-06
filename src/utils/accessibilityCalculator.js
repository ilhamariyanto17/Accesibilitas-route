/**
 * =========================================================
 * ACCESSIBILITY CALCULATOR
 * =========================================================
 * berbasis indikator lingkungan aksesibel
 * =========================================================
 */

const debugLogOnce = new Set()

/**
 * =========================================================
 * HELPERS
 * =========================================================
 */

export function safeNumber(value) {

  const num = Number(value)

  return Number.isFinite(num)
    ? num
    : 0
}

export function clamp(
  value,
  min = 0,
  max = 100
) {

  const num = safeNumber(value)

  return Math.min(
    Math.max(num, min),
    max
  )
}

function logOnce(key, ...args) {

  if (debugLogOnce.has(key)) {
    return
  }

  debugLogOnce.add(key)

  console.log(...args)
}

/**
 * =========================================================
 * SEEDED RANDOM
 * =========================================================
 */

export function seededRandom(seed) {

  const x = Math.sin(seed) * 10000

  return x - Math.floor(x)
}

export function randomRange(
  seed,
  min,
  max
) {

  const rand =
    seededRandom(seed)

  return (
    Math.floor(
      rand * (max - min + 1)
    ) + min
  )
}

/**
 * =========================================================
 * NORMALIZATION
 * =========================================================
 */

/**
 * semakin besar semakin baik
 */
export function normalizePositive(
  value,
  max = 35
) {

  const val =
    safeNumber(value)

  return clamp(
    (val / max) * 100
  )
}

/**
 * semakin kecil semakin baik
 */
export function normalizeInverse(
  value,
  max = 5
) {

  const val =
    safeNumber(value)

  return clamp(
    100 - (val / max) * 100
  )
}

/**
 * =========================================================
 * STATUS
 * =========================================================
 */

export function getAccessibilityStatus(
  score
) {

  const s = safeNumber(score)

  if (s >= 80) {

    return {
      label: 'Baik',
      color: '#22C55E',
      bg:
        'rgba(34,197,94,0.12)',
    }
  }

  if (s >= 60) {

    return {
      label: 'Cukup',
      color: '#F59E0B',
      bg:
        'rgba(245,158,11,0.12)',
    }
  }

  return {
    label: 'Kurang',
    color: '#EF4444',
    bg:
      'rgba(239,68,68,0.12)',
  }
}

/**
 * =========================================================
 * FACILITY NAME HELPER
 * =========================================================
 */

export function getFacilityName(
  facility = {}
) {

  return (
    facility?.name ||
    facility?.nama ||
    facility?.properties?.name ||
    facility?.properties?.Name ||
    facility?.properties?.nama ||
    facility?.properties?.NAMA ||
    facility?.properties
      ?.nama_fasilitas ||
    facility?.properties
      ?.facility_name ||
    facility?.id ||
    'UNKNOWN FACILITY'
  )
}

/**
 * =========================================================
 * ACCESSIBILITY INDEX BUILDER
 * =========================================================
 */

export function buildAccessibilityIndex(
  ...geojsons
) {

  const map = new Map()

  for (const geojson of geojsons) {

    if (!geojson?.features) {
      continue
    }

    for (const feature of geojson.features) {

      const props =
        feature?.properties || {}

      const fid =
        props.fid ??
        props.FID ??
        props.id ??
        props.ID

      if (
        fid === undefined ||
        fid === null
      ) {
        continue
      }

      const key = String(fid)

      const skor =
        Number(
          props.skor_akses ?? 0
        )

      map.set(key, {

        fid: key,

        skor_akses:
          Number.isFinite(skor)
            ? skor
            : 0,

        kls_trtoar:
          props.kls_trtoar || '',

        kls_ramp:
          props.kls_ramp || '',

        kls_obstrk:
          props.kls_obstrk || '',

        kls_paving:
          props.kls_paving || '',

        kls_lebar:
          props.kls_lebar || '',

        kls_kndisi:
          props.kls_kndisi || '',

        kls_polusi:
          props.kls_polusi || '',

        kls_uhi:
          props.kls_uhi || '',

        properties: props,
      })
    }
  }

  logOnce(
    'accessibility-index',

    '\n======================================'
  )

  logOnce(
    'accessibility-index-2',
    '🗂️ ACCESSIBILITY INDEX BUILT'
  )

  logOnce(
    'accessibility-index-3',
    '📊 TOTAL DATA:',
    map.size
  )

  logOnce(
    'accessibility-index-4',
    '======================================\n'
  )

  return map
}

/**
 * =========================================================
 * DEBUG ACCESSIBILITY
 * =========================================================
 */

export function debugAccessibilityIndicators(
  routeFids = [],
  accessibilityIndex = null,
  facility = null
) {

  const safeRouteFids =
    Array.isArray(routeFids)
      ? routeFids
      : []

  const safeAccessibilityIndex =
    accessibilityIndex instanceof Map
      ? accessibilityIndex
      : null

  const facilityName =
    getFacilityName(facility)

  /**
   * =====================================
   * VALIDATION
   * =====================================
   */

  if (
    safeRouteFids.length === 0
  ) {

    logOnce(
      `empty-route-${facilityName}`,

      // '⚠️ EMPTY ROUTE FIDS:',
      facilityName
    )

    return {
      breakdown: [],
      total: 0,
      count: 0,
      average: 0,
      weighted: 0,
    }
  }

  if (!safeAccessibilityIndex) {

    logOnce(
      `missing-index-${facilityName}`,

      '⚠️ ACCESSIBILITY INDEX NOT FOUND:',
      facilityName
    )

    return {
      breakdown: [],
      total: 0,
      count: 0,
      average: 0,
      weighted: 0,
    }
  }

  const debugKey =
    `${facilityName}-${safeRouteFids.join('-')}`

  logOnce(
    `route-debug-${debugKey}`,

    '\n======================================'
  )

  logOnce(
    `route-debug-2-${debugKey}`,
    '🔥 ROUTE ACCESSIBILITY DEBUG'
  )

  logOnce(
    `route-debug-3-${debugKey}`,
    '🏷️ FACILITY:',
    facilityName
  )

  logOnce(
    `route-debug-4-${debugKey}`,
    // '➡️ ROUTE FIDS:',
    safeRouteFids
  )

  logOnce(
    `route-debug-5-${debugKey}`,
    '======================================'
  )

  /**
   * =====================================
   * PROCESS
   * =====================================
   */

  let total = 0
  let count = 0

  const breakdown =
    safeRouteFids.map((fid) => {

      const key = String(fid)

      const data =
        safeAccessibilityIndex.get(key)

      if (!data) {

        logOnce(
          `missing-fid-${debugKey}-${key}`,

          `⚠️ FID ${key} NOT FOUND`
        )

        return {
          fid: key,
          skor_akses: 0,
        }
      }

      const score =
        safeNumber(
          data?.skor_akses
        )

      total += score
      count++

      logOnce(
        `fid-score-${debugKey}-${key}`,

        `➡️ FID ${key} | skor_akses: ${score}`
      )

      return {

        fid: key,

        skor_akses: score,

        kls_trtoar:
          data?.kls_trtoar,

        kls_ramp:
          data?.kls_ramp,

        kls_obstrk:
          data?.kls_obstrk,

        kls_paving:
          data?.kls_paving,

        kls_lebar:
          data?.kls_lebar,

        kls_kndisi:
          data?.kls_kndisi,

        kls_polusi:
          data?.kls_polusi,

        kls_uhi:
          data?.kls_uhi,
      }
    })

  /**
   * =====================================
   * RESULT
   * =====================================
   */

  const average =
    count > 0
      ? total / count
      : 0

  let weightedSum = 0
  let totalWeight = 0

  for (const item of breakdown) {

    const score =
      safeNumber(
        item.skor_akses
      )

    const weight =
      101 - score

    weightedSum +=
      score * weight

    totalWeight += weight
  }

  const weighted =
    totalWeight > 0
      ? weightedSum / totalWeight
      : 0

  logOnce(
    `summary-${debugKey}`,

    '📊 AVERAGE:',
    average.toFixed(2)
  )

  logOnce(
    `summary-2-${debugKey}`,

    '📊 WEIGHTED:',
    weighted.toFixed(2)
  )

  logOnce(
    `summary-3-${debugKey}`,

    '======================================\n'
  )

  return {
    breakdown,
    total,
    count,
    average,
    weighted,
  }
}

/**
 * =========================================================
 * PEDESTRIAN INDICATORS
 * =========================================================
 */

export function generatePedestrianIndicators(
  selectedId = 1
) {

  const seed =
    safeNumber(
      String(selectedId)
        .replace(/\D/g, '')
    ) || 1

  const pedestrian =
    randomRange(
      seed * 11,
      65,
      95
    )

  const surface =
    randomRange(
      seed * 17,
      45,
      90
    )

  const facility =
    randomRange(
      seed * 23,
      40,
      95
    )

  const indicators = [

    {
      key:
        'pedestrian_width',

      label:
        'Lebar Jalur Pedestrian',

      value: pedestrian,

      percent: pedestrian,

      color: '#22D3EE',

      unit: '%',
    },

    {
      key:
        'surface_quality',

      label:
        'Kualitas Permukaan',

      value: surface,

      percent: surface,

      color: '#8B5CF6',

      unit: '%',
    },

    {
      key:
        'accessibility_facility',

      label:
        'Fasilitas Aksesibilitas',

      value: facility,

      percent: facility,

      color: '#EC4899',

      unit: '%',
    },
  ]

  return indicators.map(
    (item) => ({
      ...item,

      status:
        getAccessibilityStatus(
          item.percent
        ),
    })
  )
}

/**
 * =========================================================
 * MAIN INDICATORS
 * =========================================================
 */

export function getAccessibilityIndicators(
  properties = {},
  selectedId = 1,
  routeFids = [],
  accessibilityIndex = null,
  facility = null
) {

  const safeRouteFids =
    Array.isArray(routeFids)
      ? routeFids
      : []

  const safeAccessibilityIndex =
    accessibilityIndex instanceof Map
      ? accessibilityIndex
      : null

  const facilityName =
    getFacilityName(facility)

  const debugKey =
    `${facilityName}-${safeRouteFids.join('-')}`

  logOnce(
    `indicator-log-${debugKey}`,

    '\n======================================'
  )

  logOnce(
    `indicator-log-2-${debugKey}`,
    '🔥 getAccessibilityIndicators'
  )

  logOnce(
    `indicator-log-3-${debugKey}`,
    '🏷️ FACILITY:',
    facilityName
  )

  logOnce(
    `indicator-log-4-${debugKey}`,
    '➡️ routeFids:',
    safeRouteFids
  )

  logOnce(
    `indicator-log-5-${debugKey}`,
    '🗂️ accessibilityIndex:',
    !!safeAccessibilityIndex
  )

  logOnce(
    `indicator-log-6-${debugKey}`,
    '======================================'
  )

  /**
   * =====================================
   * ROUTE SCORE
   * =====================================
   */

  let routeAccessibility = 0
  let weightedAccessibility = 0

  if (
    safeRouteFids.length > 0 &&
    safeAccessibilityIndex
  ) {

    const routeData =
      debugAccessibilityIndicators(
        safeRouteFids,
        safeAccessibilityIndex,
        facility
      )

    routeAccessibility =
      safeNumber(
        routeData.average
      )

    weightedAccessibility =
      safeNumber(
        routeData.weighted
      )

  } else {

    logOnce(
      `route-skip-${debugKey}`,

      '⚠️ ROUTE ACCESSIBILITY SKIPPED',
      {
        facility:
          facilityName,

        hasRoute:
          safeRouteFids.length > 0,

        hasAccessibilityIndex:
          !!safeAccessibilityIndex,
      }
    )
  }

  /**
   * =====================================
   * MAIN INDICATORS
   * =====================================
   */

  const indicators = [

    {
      key: 'aksesibilitas',

      label:
        'Aksesibilitas Kawasan',

      value:
        safeNumber(
          properties.total_akse
        ),

      percent:
        normalizePositive(
          properties.total_akse,
          35
        ),

      color: '#22D3EE',

      unit: '%',
    },

    {
      key: 'kenyamanan',

      label:
        'Kenyamanan Lingkungan',

      value:
        safeNumber(
          properties.kenyamanan
        ),

      percent:
        normalizePositive(
          properties.kenyamanan,
          1
        ),

      color: '#14B8A6',

      unit: '%',
    },

    {
      key: 'udara',

      label:
        'Kualitas Udara',

      value:
        safeNumber(
          properties.polusi_uda
        ),

      percent:
        normalizeInverse(
          properties.polusi_uda,
          0.001
        ),

      color: '#64748B',

      unit: '%',
    },

    {
      key: 'banjir',

      label:
        'Risiko Banjir',

      value:
        safeNumber(
          properties.risiko_ban
        ),

      percent:
        normalizeInverse(
          properties.risiko_ban,
          5
        ),

      color: '#0EA5E9',

      unit: '%',
    },

    {
      key: 'uhi',

      label:
        'Urban Heat Island',

      value:
        safeNumber(
          properties.UHI1
        ),

      percent:
        normalizeInverse(
          properties.UHI1,
          2
        ),

      color: '#F59E0B',

      unit: '%',
    },

    {
      key: 'rth',

      label:
        'Akses RTH',

      value:
        safeNumber(
          properties.akses_rth
        ),

      percent:
        clamp(
          safeNumber(
            properties.akses_rth
          ) * 10
        ),

      color: '#22C55E',

      unit: '%',
    },

    /**
     * ROUTE
     */

    {
      key:
        'route_accessibility',

      label:
        'Aksesibilitas Jalur',

      value:
        routeAccessibility,

      percent:
        clamp(
          routeAccessibility
        ),

      color: '#3B82F6',

      unit: '%',
    },

    {
      key:
        'route_accessibility_weighted',

      label:
        'Kualitas Jalur Berbobot',

      value:
        weightedAccessibility,

      percent:
        clamp(
          weightedAccessibility
        ),

      color: '#8B5CF6',

      unit: '%',
    },

    /**
     * PEDESTRIAN
     */

    ...generatePedestrianIndicators(
      selectedId
    ),
  ]

  return indicators.map(
    (item) => ({
      ...item,

      status:
        getAccessibilityStatus(
          item.percent
        ),
    })
  )
}

/**
 * =========================================================
 * TOTAL ACCESSIBILITY SCORE
 * =========================================================
 */

export function calculateAccessibilityScore(
  indicators = []
) {

  if (!indicators.length) {
    return 0
  }

  const weights = {

    aksesibilitas: 1.5,
    kenyamanan: 1.2,
    udara: 1,
    banjir: 1,
    uhi: 1,
    rth: 1.1,

    route_accessibility: 1.5,
    route_accessibility_weighted: 1.3,

    pedestrian_width: 1,
    surface_quality: 1,

    accessibility_facility:
      1.2,
  }

  let totalScore = 0
  let totalWeight = 0

  indicators.forEach((item) => {

    const weight =
      weights[item.key] || 1

    const percent =
      safeNumber(item.percent)

    totalScore +=
      percent * weight

    totalWeight += weight
  })

  return totalWeight > 0
    ? Math.round(
        totalScore / totalWeight
      )
    : 0
}

/**
 * =========================================================
 * GRADE
 * =========================================================
 */

export function getAccessibilityGrade(
  score
) {

  const s =
    safeNumber(score)

  if (s >= 85) {
    return 'Sangat Baik'
  }

  if (s >= 70) {
    return 'Baik'
  }

  if (s >= 55) {
    return 'Cukup'
  }

  if (s >= 40) {
    return 'Kurang'
  }

  return 'Buruk'
}