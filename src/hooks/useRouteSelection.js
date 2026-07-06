// import useRouteStore from '../store/useRouteStore.js'
// import useAccessibilityStore from '../store/useAccessibilityStore.js'
// import useMapStore from '../store/useMapStore.js'
// import { fitMapToBounds } from '../utils/mapHelpers.js'
// import locationsData from '../data/locations.json'

// export function useRouteSelection() {
//   const { selectedId, selectRoute, clearRoute } = useRouteStore()
//   const { resetLive }                           = useAccessibilityStore()
//   const { mapRef }                              = useMapStore()

//   function select(id) {
//     if (selectedId === id) {
//       clearRoute()
//       resetLive()
//       return
//     }

//     selectRoute(id)

//     // Pan map
//     if (mapRef) {
//       const dest = locationsData.destinations.find(d => d.id === id)
//       const { selectedHome } = useHomeStore()
//       if (dest) {
//         fitMapToBounds(
//           mapRef,
//           [home.lat, home.lng],
//           [dest.lat, dest.lng],
//         )
//       }
//     }
//   }

//   return { selectedId, select, clear: () => { clearRoute(); resetLive() } }
// }
import useRouteStore from '../store/useRouteStore.js'
import useAccessibilityStore from '../store/useAccessibilityStore.js'

export function useRouteSelection() {
  const { selectedId, selectRoute, clearRoute } = useRouteStore()
  const { resetLive } = useAccessibilityStore()

  function select(id) {
    if (selectedId === id) {
      clearRoute()
      resetLive()
      return
    }

    selectRoute(id)
  }

  return {
    selectedId,
    select,
    clear: () => {
      clearRoute()
      resetLive()
    }
  }
}