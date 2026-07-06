import { Polyline } from 'react-leaflet'
import { useMemo } from 'react'
import { interpolatePolyline } from '../../utils/animationHelpers.js'
import { getRouteCoords } from '../../services/routeService.js'
import useRouteStore from '../../store/useRouteStore.js'
import { ROUTE_WEIGHT } from '../../constants/mapConfig.js'

export default function AnimatedRoute({ destination }) {
  const { selectedId, animProgress } = useRouteStore()
  const isActive   = selectedId === destination.id
  const allCoords  = useMemo(() => getRouteCoords(destination.id), [destination.id])

  const visibleCoords = useMemo(() => {
    if (!isActive) return []
    return interpolatePolyline(allCoords, animProgress)
  }, [isActive, animProgress, allCoords])

  if (!isActive || visibleCoords.length < 2) return null

  return (
    <>
      {/* Glow layer */}
      <Polyline
        positions={visibleCoords}
        pathOptions={{
          color: destination.color,
          weight: ROUTE_WEIGHT + 6,
          opacity: 0.2,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />
      {/* Main line */}
      <Polyline
        positions={visibleCoords}
        pathOptions={{
          color: destination.color,
          weight: ROUTE_WEIGHT,
          opacity: 0.95,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />
    </>
  )
}
// import { Polyline } from 'react-leaflet'
// import { useEffect, useMemo } from 'react'

// import useRouteStore from '../../store/useRouteStore.js'
// import useHomeStore from '../../store/useHomeStore.js'
// import useMapStore from '../../store/useMapStore.js'

// import { getRouteCoords } from '../../services/routeService.js'
// import { ROUTE_WEIGHT } from '../../constants/mapConfig.js'

// export default function AnimatedRoute({ destination }) {
//   const { selectedId, animProgress, setProgress } = useRouteStore()
//   const { selectedHome } = useHomeStore()

//   const isActive = selectedId === destination.id

//   const coords = useMemo(
//     () => getRouteCoords(destination.id),
//     [destination.id, selectedHome]
//   )

//   const visible = useMemo(() => {
//     if (!isActive) return []
//     return coords.slice(
//       0,
//       Math.max(2, Math.floor(coords.length * animProgress))
//     )
//   }, [coords, animProgress, isActive])

//   // 🔥 animation engine
//   useEffect(() => {
//     if (!isActive) return

//     let p = 0
//     const id = setInterval(() => {
//       p += 0.04
//       if (p >= 1) {
//         setProgress(1)
//         clearInterval(id)
//       } else {
//         setProgress(p)
//       }
//     }, 30)

//     return () => clearInterval(id)
//   }, [isActive])

//   if (!isActive || visible.length < 2) return null

//   return (
//     <>
//       <Polyline
//         positions={visible}
//         pathOptions={{
//           color: destination.color,
//           weight: ROUTE_WEIGHT + 6,
//           opacity: 0.2,
//         }}
//       />
//       <Polyline
//         positions={visible}
//         pathOptions={{
//           color: destination.color,
//           weight: ROUTE_WEIGHT,
//           opacity: 0.95,
//         }}
//       />
//     </>
//   )
// }