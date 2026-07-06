// import { create } from 'zustand'
// import { MAP_CONFIG } from '../constants/mapConfig.js'

// const useMapStore = create((set) => ({
//   mapRef:       null,
//   center:       MAP_CONFIG.defaultCenter,
//   zoom:         MAP_CONFIG.defaultZoom,
//   tileMode:     'dark',   // 'dark' | 'light'
//   isMapReady:   false,

//  setMapRef: (ref) =>
//   set((state) => {
//     if (state.mapRef === ref) return state
//     return { mapRef: ref }
//   }),
//   setCenter:    (c)    => set({ center: c }),
//   setZoom:      (z)    => set({ zoom: z }),
//   toggleTile:   ()     => set(s => ({ tileMode: s.tileMode === 'dark' ? 'light' : 'dark' })),
//   setMapReady:  (v)    => set({ isMapReady: v }),
// }))

// export default useMapStore
// store/useMapStore.js
// import { create } from 'zustand'
// import { MAP_CONFIG } from '../constants/mapConfig.js'

// const useMapStore = create((set, get) => ({
//   mapRef: null,
//   center: MAP_CONFIG.defaultCenter,
//   zoom: MAP_CONFIG.defaultZoom,
//   tileMode: 'dark',
//   isMapReady: false,

//   setMapRef: (ref) => set({ mapRef: ref }),
//   setMapReady: (v) => set({ isMapReady: v }),

//   flyTo: (lat, lng, zoom = 16) => {
//     const map = get().mapRef
//     if (!map) return

//     map.flyTo([lat, lng], zoom, {
//       duration: 1.2,
//     })
//   },

//   setCenter: (c) => set({ center: c }),
//   setZoom: (z) => set({ zoom: z }),
//   toggleTile: () =>
//     set((s) => ({
//       tileMode: s.tileMode === 'dark' ? 'light' : 'dark',
//     })),
// }))

// export default useMapStore


import { create } from 'zustand'

import {
  MAP_CONFIG,
} from '../constants/mapConfig.js'

const useMapStore = create((set, get) => ({
  /**
   * =========================================
   * MAP
   * =========================================
   */
  mapRef: null,

  center:
    MAP_CONFIG.defaultCenter,

  zoom:
    MAP_CONFIG.defaultZoom,

  // tileMode: 'dark',
tileMode: 'osm',
  isMapReady: false,

  /**
   * =========================================
   * GEOSERVER LAYERS
   * =========================================
   */
  activeLayers: {
    semarang: false,
    jetis: false,
    sumurBandung: false,
  },

  /**
   * =========================================
   * ROUTE
   * =========================================
   */
  routeCoords: [],

  routeDistance: 0,

  routeDuration: 0,

  routeSteps: [],

  /**
   * =========================================
   * MAP REF
   * =========================================
   */
  setMapRef: (ref) =>
    set((state) => {
      if (
        state.mapRef === ref
      ) {
        return state
      }

      return {
        mapRef: ref,
      }
    }),

  /**
   * =========================================
   * MAP STATE
   * =========================================
   */
  setCenter: (center) => {
    set({
      center,
    })

    const map =
      get().mapRef

    if (
      map &&
      Array.isArray(center)
    ) {
      map.setView(
        center,
        get().zoom,
        {
          animate: true,
          duration: 1.2,
        }
      )
    }
  },

  setZoom: (zoom) => {
    set({
      zoom,
    })

    const map =
      get().mapRef

    if (map) {
      map.setZoom(zoom, {
        animate: true,
      })
    }
  },

  // toggleTile: () =>
  //   set((state) => ({
  //     tileMode:
  //       state.tileMode ===
  //       'dark'
  //         ? 'light'
  //         : 'dark',
  //   })),
// setTileMode: (tileMode) =>
//   set({
//     tileMode,
//   }),

setZoom: (zoom) => {
  set({
    zoom,
  })

  const map =
    get().mapRef

  if (map) {
    map.setZoom(zoom, {
      animate: true,
    })
  }
},

setTileMode: (
  tileMode
) =>
  set({
    tileMode,
  }),

/**
 * =========================================
 * TOGGLE GEOSERVER LAYER
 * =========================================
 */
toggleLayer: (layerKey) =>
  set((state) => ({
    activeLayers: {
      ...state.activeLayers,
      [layerKey]:
        !state.activeLayers[layerKey],
    },
  })),
  /**
   * =========================================
   * TOGGLE GEOSERVER LAYER
   * =========================================
   */
  // toggleLayer: (layerKey) =>
  //   set((state) => ({
  //     activeLayers: {
  //       ...state.activeLayers,
  //       [layerKey]:
  //         !state.activeLayers[layerKey],
  //     },
  //   })),

  setMapReady: (
    isMapReady
  ) =>
    set({
      isMapReady,
    }),

  /**
   * =========================================
   * ROUTE STATE
   * =========================================
   */
  setRoute: (data) =>
    set({
      routeCoords:
        data?.coords || [],

      routeDistance:
        data?.distance || 0,

      routeDuration:
        data?.duration || 0,

      routeSteps:
        data?.steps || [],
    }),

  clearRoute: () =>
    set({
      routeCoords: [],

      routeDistance: 0,

      routeDuration: 0,

      routeSteps: [],
    }),
}))

export default useMapStore