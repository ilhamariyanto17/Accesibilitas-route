import { useMap } from 'react-leaflet'
import { useEffect } from 'react'

export function useMapFocus(center, zoom) {
  const map = useMap()
  useEffect(() => {
    if (center) map.flyTo(center, zoom ?? map.getZoom(), { duration: 1.2 })
  }, [center, zoom])
}
