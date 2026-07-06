export const MAP_CONFIG = {
  defaultCenter: [-6.9175, 107.6191],
  defaultZoom: 15,
  minZoom: 13,
  maxZoom: 18,

  /**
   * =========================================
   * TILE LAYERS
   * =========================================
   */
  tileUrl:
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',

  tileUrlLight:
    'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',

  tileAttribution:
    '&copy; OpenStreetMap contributors &copy; CARTO',
}

/**
 * =========================================
 * ROUTE ANIMATION
 * =========================================
 */
export const ANIMATION_DURATION = 2500
export const INDICATOR_UPDATE_INTERVAL = 60

/**
 * =========================================
 * MAP VISUAL CONFIG
 * =========================================
 */
export const PULSE_RADIUS_MAX = 40

export const ROUTE_WEIGHT = 4
export const ROUTE_WEIGHT_INACTIVE = 2
export const ROUTE_OPACITY_INACTIVE = 0.15

/**
 * =========================================
 * ROUTE CATEGORIES
 * =========================================
 */
export const ROUTE_CATEGORIES = {
  worship: {
    label: 'Peribadatan',
    color: '#EF4444',
    icon: 'Church',
  },

  market: {
    label: 'Market',
    color: '#F97316',
    icon: 'ShoppingCart',
  },

  trade_service: {
    label: 'Perdagangan Jasa',
    color: '#F59E0B',
    icon: 'Store',
  },

  government: {
    label: 'Instansi Pemerintah',
    color: '#64748B',
    icon: 'Building2',
  },

  health: {
    label: 'Kesehatan',
    color: '#38BDF8',
    icon: 'HeartPulse',
  },

  banking: {
    label: 'Perbankan',
    color: '#22C55E',
    icon: 'Landmark',
  },

  education: {
    label: 'Pendidikan',
    color: '#A855F7',
    icon: 'GraduationCap',
  },

  recreation_sport: {
    label: 'Rekreasi & Olahraga',
    color: '#10B981',
    icon: 'Dumbbell',
  },
}

/**
 * =========================================
 * CATEGORY ALIAS
 * =========================================
 */
export const ROUTE_CATEGORY_ALIAS = {
  /**
   * PERIBADATAN
   */
  Peribadatan: 'worship',
  peribadatan: 'worship',
  worship: 'worship',

  /**
   * MARKET
   */
  Market: 'market',
  market: 'market',
  Pasar: 'market',
  pasar: 'market',

  /**
   * PERDAGANGAN JASA
   */
  perdagangan_jasa: 'trade_service',
  perdaganganjasa: 'trade_service',
  perdagangan: 'trade_service',
  'Perdagangan Jasa': 'trade_service',
  'Perdagangan': 'trade_service',

  /**
   * INSTANSI PEMERINTAH
   */
  instansi_pemerintah: 'government',
  pemerintah: 'government',
  government: 'government',
  'Instansi Pemerintah': 'government',

  /**
   * KESEHATAN
   */
  Kesehatan: 'health',
  kesehatan: 'health',
  health: 'health',

  /**
   * PERBANKAN
   */
  Perbankan: 'banking',
  perbankan: 'banking',
  banking: 'banking',
  bank: 'banking',

  /**
   * PENDIDIKAN
   */
  Pendidikan: 'education',
  pendidikan: 'education',
  education: 'education',
  sekolah: 'education',

  /**
   * REKREASI & OLAHRAGA
   */
  rekreasi_olahraga:
    'recreation_sport',

  rekreasi:
    'recreation_sport',

  olahraga:
    'recreation_sport',

  recreation:
    'recreation_sport',

  sport:
    'recreation_sport',

  recreation_sport:
    'recreation_sport',

  'Rekreasi':
    'recreation_sport',

  'Olahraga':
    'recreation_sport',

  'Rekreasi & Olahraga':
    'recreation_sport',

  'Fasum Rekreasi & Olahraga':
    'recreation_sport',
}