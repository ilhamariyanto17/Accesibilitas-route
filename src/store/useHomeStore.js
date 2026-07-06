// import { create } from 'zustand'
// import locationsData from '../data/locations.json'

// const useHomeStore = create(set => ({
//   homes: locationsData.homes || [],

//   selectedHome: locationsData.homes?.[0] || null,

//   setSelectedHome: home =>
//     set({ selectedHome: home }),
// }))

// export default useHomeStore

// import { create } from 'zustand'

// import homesGeojson from '../data/homes.json'

// import {
//   parseHomesGeoJSON
// } from '../utils/geojsonParser.js'

// const homes =
//   parseHomesGeoJSON(homesGeojson)

// const useHomeStore = create((set) => ({
//   homes,

//   selectedHome: homes[0] || null,

//   setSelectedHome: (home) =>
//     set({
//       selectedHome: home
//     }),
// }))

// export default useHomeStore
// import { create } from 'zustand'

// import useRouteStore from './useRouteStore'

// import homesGeojson from '../data/homes.json'
// import jetisGeojson from '../data/jetis.json'
// import semarangGeojson from '../data/semarang.json'

// import {
//   parseHomesGeoJSON,
// } from '../utils/geojsonParser.js'

// // =========================================
// // PARSE + CATEGORY
// // =========================================

// const sumurBandungHomes =
//   parseHomesGeoJSON(homesGeojson).map(
//     (home, index) => ({
//       ...home,
//       id: home.id || `sb-${index}`,
//       category: 'sumur-bandung',
//     })
//   )

// const jetisHomes =
//   parseHomesGeoJSON(jetisGeojson).map(
//     (home, index) => ({
//       ...home,
//       id: home.id || `jt-${index}`,
//       category: 'jetis',
//     })
//   )

// const semarangHomes =
//   parseHomesGeoJSON(semarangGeojson).map(
//     (home, index) => ({
//       ...home,
//       id: home.id || `smg-${index}`,
//       category: 'semarang',
//     })
//   )

// const homes = [
//   ...sumurBandungHomes,
//   ...jetisHomes,
//   ...semarangHomes,
// ]

// const useHomeStore = create(
//   (set, get) => ({
//     homes,

//     selectedCategory:
//       'sumur-bandung',

//     selectedHome: null,

//     setSelectedCategory: (
//       category
//     ) => {
//       useRouteStore
//         .getState()
//         .clearRoute()

//       set({
//         selectedCategory:
//           category,

//         selectedHome: null,
//       })
//     },

//     setSelectedHome: (
//       home
//     ) => {
//       useRouteStore
//         .getState()
//         .clearRoute()

//       set({
//         selectedHome: home,
//       })
//     },

//     getFilteredHomes: () => {
//       const {
//         homes,
//         selectedCategory,
//       } = get()

//       return homes.filter(
//         (home) =>
//           home.category ===
//           selectedCategory
//       )
//     },
//   })
// )

// export default useHomeStore


import { create } from 'zustand'

import useRouteStore from './useRouteStore'

import homesGeojson from '../data/homes.json'
import jetisGeojson from '../data/jetis.json'
import semarangGeojson from '../data/semarang.json'

import {
  parseHomesGeoJSON,
} from '../utils/geojsonParser.js'

// =========================================
// PARSE + CATEGORY
// =========================================

const sumurBandungHomes =
  parseHomesGeoJSON(homesGeojson).map(
    (home, index) => ({
      ...home,
      id: home.id || `sb-${index}`,
      category: 'sumur-bandung',
    })
  )

const jetisHomes =
  parseHomesGeoJSON(jetisGeojson).map(
    (home, index) => ({
      ...home,
      id: home.id || `jt-${index}`,
      category: 'jetis',
    })
  )

const semarangHomes =
  parseHomesGeoJSON(semarangGeojson).map(
    (home, index) => ({
      ...home,
      id: home.id || `smg-${index}`,
      category: 'semarang',
    })
  )

const homes = [
  ...sumurBandungHomes,
  ...jetisHomes,
  ...semarangHomes,
]

const useHomeStore = create(
  (set, get) => ({
    // =========================================
    // DATA
    // =========================================

    homes,

    // =========================================
    // STATE
    // =========================================

    selectedCategory:
      'sumur-bandung',

    selectedHome: null,

    // =========================================
    // LAYER VISIBILITY
    // =========================================

    showHomes: true,

    toggleHomes: () =>
      set((state) => ({
        showHomes:
          !state.showHomes,
      })),

    setShowHomes: (
      value
    ) =>
      set({
        showHomes: Boolean(
          value
        ),
      }),

    // =========================================
    // CATEGORY
    // =========================================

    setSelectedCategory: (
      category
    ) => {
      useRouteStore
        .getState()
        .clearRoute()

      set({
        selectedCategory:
          category,
        selectedHome: null,
      })
    },

    // =========================================
    // HOME
    // =========================================

    setSelectedHome: (
      home
    ) => {
      useRouteStore
        .getState()
        .clearRoute()

      set({
        selectedHome: home,
      })
    },

    clearSelectedHome: () =>
      set({
        selectedHome: null,
      }),

    // =========================================
    // HELPERS
    // =========================================

    getFilteredHomes: () => {
      const {
        homes,
        selectedCategory,
      } = get()

      return homes.filter(
        (home) =>
          home.category ===
          selectedCategory
      )
    },
  })
)

export default useHomeStore