export function
snapPointToRoad(
  point,
  geojson
) {
  let nearestNode = null

  let minDistance =
    Infinity

  geojson.features.forEach(
    (feature) => {
      const coords =
        feature.geometry
          ?.coordinates || []

      coords.forEach(
        ([lng, lat]) => {
          const dx =
            lng - point.lng

          const dy =
            lat - point.lat

          const dist =
            Math.sqrt(
              dx * dx +
                dy * dy
            )

          if (
            dist <
            minDistance
          ) {
            minDistance =
              dist

            nearestNode = {
              lng,
              lat,
            }
          }
        }
      )
    }
  )

  return nearestNode
}