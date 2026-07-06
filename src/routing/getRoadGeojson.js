import jalanJetis from '../data/jalan_jetis.json'
import jalanSumurBandung from '../data/jalan_sumur_bandung.json'
import jalanSemarang from '../data/jalan_semarang.json'

const ROAD_REGISTRY = {
  jetis: jalanJetis,
  'sumur-bandung': jalanSumurBandung,
  semarang: jalanSemarang,
}

export function getRoadGeojson(region) {
  if (!region) return null

  const data = ROAD_REGISTRY[region]

  if (!data) {
    console.error(`ROAD GEOJSON NOT FOUND: ${region}`)
    return null
  }

  return data
}