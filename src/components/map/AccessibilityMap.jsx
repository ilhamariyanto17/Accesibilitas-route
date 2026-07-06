// // import { MapContainer, TileLayer } from 'react-leaflet'
// // import { useEffect } from 'react'
// // import { motion } from 'framer-motion'
// // import useMapStore from '../../store/useMapStore.js'
// // import useMapStore2 from '../../store/useMapStore.js'
// // import { MAP_CONFIG } from '../../constants/mapConfig.js'
// // import { getTileUrl, getTileAttribution } from '../../services/mapService.js'
// // import HomeMarker from './HomeMarker.jsx'
// // import DestinationMarker from './DestinationMarker.jsx'
// // import RoutePolyline from './RoutePolyline.jsx'
// // import AnimatedRoute from './AnimatedRoute.jsx'
// // import RouteLegend from './RouteLegend.jsx'
// // import LayerSwitcher from './LayerSwitcher.jsx'
// // import MapSearch from './MapSearch.jsx'
// // import MapControls from './MapControls.jsx'
// // import locationsData from '../../data/locations.json'
// // import homesGeojson from '../../data/homes.json'
// // function MapEventHandler() {
// //   const { setMapRef, setMapReady, tileMode } = useMapStore()
// //   // We use a ref-forwarding pattern via the whenReady callback
// //   return null
// // }

// // export default function AccessibilityMap() {
// //   const { tileMode, setMapRef, setMapReady } = useMapStore()

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0 }}
// //       animate={{ opacity: 1 }}
// //       transition={{ duration: 0.6 }}
// //       className="relative w-full h-full rounded-2xl overflow-hidden"
// //       style={{ minHeight: 400 }}
// //     >
// //       <MapContainer
// //   center={MAP_CONFIG.defaultCenter}
// //   zoom={MAP_CONFIG.defaultZoom}
// //   minZoom={MAP_CONFIG.minZoom}
// //   maxZoom={MAP_CONFIG.maxZoom}
// //   zoomControl={false}
// //   scrollWheelZoom
// //   className="w-full h-full"
// //   whenReady={(e) => {
// //     const map = e.target
// //     setMapRef(map)
// //     setMapReady(true)
// //   }}
// //   style={{ background: '#080d1a' }}
// // >
// //         <TileLayer
// //           key={tileMode}
// //           url={getTileUrl(tileMode)}
// //           attribution={getTileAttribution()}
// //         />

// //         {/* Static dashed routes for all destinations */}
// //         {locationsData.destinations.map(dest => (
// //           <RoutePolyline key={dest.id} destination={dest} />
// //         ))}

// //         {/* Animated active route */}
// //         {locationsData.destinations.map(dest => (
// //           <AnimatedRoute key={dest.id} destination={dest} />
// //         ))}

// //         {/* Markers */}
// //         <HomeMarker />
// //         {locationsData.destinations.map(dest => (
// //           <DestinationMarker key={dest.id} destination={dest} />
// //         ))}

// //         <MapControls />
// //       </MapContainer>

// //       {/* Overlays outside Leaflet DOM */}
// //       <LayerSwitcher />
// //       <MapSearch />
// //       <RouteLegend />

// //       {/* Scanline overlay for cyberpunk feel */}
// //       <div
// //         className="absolute inset-0 pointer-events-none z-[700]"
// //         style={{
// //           background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
// //         }}
// //       />
// //     </motion.div>
// //   )
// // }

// import {
//   MapContainer,
//   TileLayer,
// } from 'react-leaflet'

// import { motion } from 'framer-motion'

// import useMapStore from '../../store/useMapStore.js'
// import useHomeStore from '../../store/useHomeStore.js'

// import {
//   MAP_CONFIG,
// } from '../../constants/mapConfig.js'

// import {
//   getTileUrl,
//   getTileAttribution,
// } from '../../services/mapService.js'

// import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

// import HomeMarker from './HomeMarker.jsx'
// import DestinationMarker from './DestinationMarker.jsx'
// import RoutePolyline from './RoutePolyline.jsx'
// import AnimatedRoute from './AnimatedRoute.jsx'
// import RouteLegend from './RouteLegend.jsx'
// import LayerSwitcher from './LayerSwitcher.jsx'
// import MapSearch from './MapSearch.jsx'
// import MapControls from './MapControls.jsx'

// export default function AccessibilityMap() {
//   const {
//     tileMode,
//     setMapRef,
//     setMapReady,
//   } = useMapStore()

//   /**
//    * ACTIVE HOME
//    */
//   const { selectedHome } =
//     useHomeStore()

//   /**
//    * DYNAMIC DESTINATIONS
//    */
//   const destinations =
//     useNearbyFacilities(selectedHome)

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       transition={{
//         duration: 0.6,
//       }}
//       className="
//         relative
//         w-full
//         h-full
//         rounded-2xl
//         overflow-hidden
//       "
//       style={{
//         minHeight: 400,
//       }}
//     >
//       <MapContainer
//         center={
//           MAP_CONFIG.defaultCenter
//         }
//         zoom={
//           MAP_CONFIG.defaultZoom
//         }
//         minZoom={
//           MAP_CONFIG.minZoom
//         }
//         maxZoom={
//           MAP_CONFIG.maxZoom
//         }
//         zoomControl={false}
//         scrollWheelZoom
//         className="w-full h-full"
//         whenReady={(e) => {
//           const map = e.target

//           setMapRef(map)

//           setMapReady(true)
//         }}
//         style={{
//           background: '#080d1a',
//         }}
//       >
//         {/* BASEMAP */}
//         <TileLayer
//           key={tileMode}
//           url={getTileUrl(tileMode)}
//           attribution={
//             getTileAttribution()
//           }
//         />

//         {/* STATIC DASHED ROUTES */}
//         {destinations.map((dest) => (
//           <RoutePolyline
//             key={dest.id}
//             destination={dest}
//           />
//         ))}

//         {/* ACTIVE ANIMATED ROUTE */}
//         {destinations.map((dest) => (
//           <AnimatedRoute
//             key={dest.id}
//             destination={dest}
//           />
//         ))}

//         {/* HOME MARKER */}
//         <HomeMarker />

//         {/* DESTINATION MARKERS */}
//         {destinations.map((dest) => (
//           <DestinationMarker
//             key={dest.id}
//             destination={dest}
//           />
//         ))}

//         {/* MAP CONTROLS */}
//         <MapControls />
//       </MapContainer>

//       {/* UI OVERLAY */}
//       <LayerSwitcher />

//       <MapSearch />

//       <RouteLegend />

//       {/* CYBER SCANLINE EFFECT */}
//       <div
//         className="
//           absolute
//           inset-0
//           pointer-events-none
//           z-[700]
//         "
//         style={{
//           background:
//             'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
//         }}
//       />
//     </motion.div>
//   )
// }
import {
  MapContainer,
  TileLayer,
   ScaleControl,
  useMap,
} from 'react-leaflet'

import { motion } from 'framer-motion'

import {
  useEffect,
  useMemo,
} from 'react'

import useMapStore from '../../store/useMapStore.js'
import useHomeStore from '../../store/useHomeStore.js'

import {
  MAP_CONFIG,
} from '../../constants/mapConfig.js'

import {
  getTileUrl,
  getTileAttribution,
} from '../../services/mapService.js'

import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

import HomeMarker from './HomeMarker.jsx'
import DestinationMarker from './DestinationMarker.jsx'
import RoutePolyline from './RoutePolyline.jsx'
import AnimatedRoute from './AnimatedRoute.jsx'
import RouteLegend from './RouteLegend.jsx'
import LayerSwitcher from './LayerSwitcher.jsx'
import MapSearch from './MapSearch.jsx'
import MapControls from './MapControls.jsx'
import GeoServerLayer from './GeoServerLayer.jsx'

/**
 * =========================================
 * MOVE TO HOME
 * =========================================
 */
function MoveToHome({ home }) {
  const map = useMap()

  useEffect(() => {
    if (!home) return

    const lat = Number(home.lat)
    const lng = Number(home.lng)

    if (
      !Number.isFinite(lat) ||
      !Number.isFinite(lng)
    ) {
      return
    }

    map.setView(
      [lat, lng],
      17,
      {
        animate: true,
      }
    )
  }, [home, map])

  return null
}

/**
 * =========================================
 * MOVE TO CATEGORY
 * =========================================
 */
function MoveToCategory({
  homes,
  selectedHome,
}) {
  const map = useMap()

  useEffect(() => {
    if (selectedHome) return
    if (!homes?.length) return

    const validHomes =
      homes.filter(
        (h) =>
          Number.isFinite(
            Number(h.lat)
          ) &&
          Number.isFinite(
            Number(h.lng)
          )
      )

    if (!validHomes.length) return

    const avgLat =
      validHomes.reduce(
        (sum, h) =>
          sum +
          Number(h.lat),
        0
      ) / validHomes.length

    const avgLng =
      validHomes.reduce(
        (sum, h) =>
          sum +
          Number(h.lng),
        0
      ) / validHomes.length

    map.setView(
      [avgLat, avgLng],
      15,
      {
        animate: true,
      }
    )
  }, [
    homes,
    selectedHome,
    map,
  ])

  return null
}

/**
 * =========================================
 * MAIN MAP
 * =========================================
 */
export default function AccessibilityMap() {
  const {
    tileMode,
    setMapRef,
    setMapReady,
  } = useMapStore()

  const {
    homes,
    selectedHome,
    selectedCategory,
    setSelectedHome,
    showHomes,
  } = useHomeStore()

  /**
   * =========================================
   * FILTER HOMES
   * =========================================
   */
  const filteredHomes =
    useMemo(() => {
      if (
        !Array.isArray(homes)
      ) {
        return []
      }

      return homes
        .map((h) => ({
          ...h,
          lat: Number(h.lat),
          lng: Number(h.lng),
          category: String(
            h.category || ''
          )
            .trim()
            .toLowerCase(),
        }))
        .filter((h) => {
          const valid =
            Number.isFinite(
              h.lat
            ) &&
            Number.isFinite(
              h.lng
            )

          if (!valid) {
            return false
          }

          if (
            !selectedCategory
          ) {
            return true
          }

          return (
            h.category ===
            String(
              selectedCategory
            )
              .trim()
              .toLowerCase()
          )
        })
    }, [
      homes,
      selectedCategory,
    ])

  /**
   * =========================================
   * DESTINATIONS
   * =========================================
   */
  const destinations =
    useNearbyFacilities(
      selectedHome
    ) || []

  /**
   * =========================================
   * CENTER MAP
   * =========================================
   */
  const mapCenter =
    useMemo(() => {
      if (
        selectedHome &&
        Number.isFinite(
          Number(
            selectedHome.lat
          )
        ) &&
        Number.isFinite(
          Number(
            selectedHome.lng
          )
        )
      ) {
        return [
          Number(
            selectedHome.lat
          ),
          Number(
            selectedHome.lng
          ),
        ]
      }

      if (
        filteredHomes.length >
        0
      ) {
        return [
          filteredHomes[0].lat,
          filteredHomes[0].lng,
        ]
      }

      return MAP_CONFIG.defaultCenter
    }, [
      selectedHome,
      filteredHomes,
    ])

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 0.4,
      }}
      className="
        relative
        w-full
        h-full
        min-h-[400px]
        overflow-hidden
        rounded-[28px]
        glass
        soft-border
        floating-shadow
      "
    >
      <MapContainer
        center={mapCenter}
        zoom={
          MAP_CONFIG.defaultZoom
        }
        minZoom={
          MAP_CONFIG.minZoom
        }
        maxZoom={
          MAP_CONFIG.maxZoom
        }
        zoomControl={false}
        scrollWheelZoom
        preferCanvas
        className="w-full h-full"
        whenReady={(e) => {
          setMapRef(
            e.target
          )
          setMapReady(true)
        }}
      >
        <MoveToCategory
          homes={
            filteredHomes
          }
          selectedHome={
            selectedHome
          }
        />

        <MoveToHome
          home={
            selectedHome
          }
        />

        <TileLayer
          key={tileMode}
          url={getTileUrl(
            tileMode
          )}
          attribution={getTileAttribution()}
        />

        <GeoServerLayer />

        {/* ROUTE */}
        {selectedHome &&
          destinations.map(
            (dest) => (
              <RoutePolyline
                key={`route-${dest.id}`}
                destination={
                  dest
                }
              />
            )
          )}

        {/* ANIMATED ROUTE */}
        {selectedHome &&
          destinations.map(
            (dest) => (
              <AnimatedRoute
                key={`anim-${dest.id}`}
                destination={
                  dest
                }
              />
            )
          )}

        {/* HOME MARKERS */}
        {showHomes &&
          filteredHomes.map(
            (home) => (
              <HomeMarker
                key={home.id}
                home={home}
                isSelected={
                  selectedHome?.id ===
                  home.id
                }
                isDimmed={
                  selectedHome &&
                  selectedHome.id !==
                    home.id
                }
                onClick={() =>
                  setSelectedHome(
                    home
                  )
                }
              />
            )
          )}

        {/* DESTINATION */}
       {/* DESTINATION */}
{selectedHome &&
  destinations.map(
    (dest) => (
      <DestinationMarker
        key={`marker-${dest.id}`}
        destination={dest}
      />
    )
  )}

{/* SCALE BAR */}
<ScaleControl
  position="bottomright"
  metric
  imperial={false}
/>

<MapControls />
      </MapContainer>

      {/* UI */}
      <LayerSwitcher />

      <MapSearch />

      <RouteLegend />

      {/* OVERLAY */}
      <div
        className="
          absolute
          inset-0
          pointer-events-none
          z-[500]
        "
        style={{
          background:
            'linear-gradient(to bottom, rgba(255,255,255,0.03), rgba(15,23,42,0.03))',
        }}
      />

      <div
        className="
          absolute
          inset-0
          pointer-events-none
          z-[700]
        "
        style={{
          background:
            'repeating-linear-gradient(0deg, transparent, transparent 6px, rgba(15,23,42,0.015) 6px, rgba(15,23,42,0.015) 7px)',
        }}
      />
    </motion.div>
  )
}