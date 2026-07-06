import { Polyline } from 'react-leaflet'
import { useMemo } from 'react'
import useRouteStore from '../../store/useRouteStore.js'
import { interpolatePolyline } from '../../utils/animationHelpers.js'
import { ROUTE_WEIGHT } from '../../constants/mapConfig.js'

export default function AnimatedFacilityLine({
  home,
  facility
}) {
  const { selectedId, animProgress } = useRouteStore()

  const isActive = selectedId === facility.id

  // garis rumah -> fasilitas
  const baseCoords = useMemo(() => {
    if (!home || !facility) return []

    return [
      [home.lat, home.lng],
      [facility.lat, facility.lng]
    ]
  }, [home, facility])

  // animasi progres garis
  const visibleCoords = useMemo(() => {
    if (!isActive) return []

    return interpolatePolyline(
      baseCoords,
      animProgress
    )
  }, [isActive, animProgress, baseCoords])

  if (!isActive || visibleCoords.length < 2) return null

  return (
    <>
      {/* glow */}
      <Polyline
        positions={visibleCoords}
        pathOptions={{
          color: facility.color,
          weight: ROUTE_WEIGHT + 6,
          opacity: 0.2,
          lineCap: 'round',
          lineJoin: 'round'
        }}
      />

      {/* main line */}
      <Polyline
        positions={visibleCoords}
        pathOptions={{
          color: facility.color,
          weight: ROUTE_WEIGHT,
          opacity: 0.95,
          lineCap: 'round',
          lineJoin: 'round'
        }}
      />
    </>
  )
}