import { MAP_CONFIG } from '../constants/mapConfig.js'

export const TILE_LAYERS = {
  osm: {
    label: 'OpenStreetMap',
    url:
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  },

  satellite: {
    label: 'Satellite',
    url:
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  },

  terrain: {
    label: 'Terrain',
    url:
      'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
  },

  light: {
    label: 'Carto Light',
    url:
      'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  },

  dark: {
    label: 'Carto Dark',
    url:
      'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  },
}

export function getTileUrl(
  mode = 'osm'
) {
  return (
    TILE_LAYERS[mode]?.url ||
    TILE_LAYERS.osm.url
  )
}

export function getTileAttribution() {
  return `
    &copy; OpenStreetMap contributors
    &copy; CARTO
    &copy; Esri
  `
}

export function getTileLayers() {
  return TILE_LAYERS
}