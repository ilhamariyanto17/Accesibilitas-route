import { WMSTileLayer } from 'react-leaflet'

import useMapStore from '../../store/useMapStore.js'

const layerConfigs = [
  {
    key: 'semarang',
    label: 'Semarang Tengah',
    layer:
      'shp:Aksesibilitas_Jalan_Pedestrian_Semarang_Tengah',
  },

  {
    key: 'jetis',
    label: 'Jetis',
    layer:
      'shp:Aksesibilitas_Jalan_Pedestrian_Jetis',
  },

  {
    key: 'sumurBandung',
    label: 'Sumur Bandung',
    layer:
      'shp:Aksesibilitas_Jalan_Pedestrian_Sumur_Bandung',
  },
]

export default function GeoServerLayer() {
  const { activeLayers } =
    useMapStore()

  return (
    <>
      {layerConfigs.map((item) => {
        if (
          !activeLayers[item.key]
        ) {
          return null
        }

        console.log(
          'LOAD WMS:',
          item.layer
        )

        return (
          <WMSTileLayer
            key={item.key}
            url="http://103.233.103.22:8090/geodilans/wms"
            layers={item.layer}
            format="image/png"
            transparent={true}
            version="1.1.1"
            tiled={true}
            opacity={1}
            attribution="GeoServer"
            params={{
              transparent: true,
            }}
          />
        )
      })}
    </>
  )
}