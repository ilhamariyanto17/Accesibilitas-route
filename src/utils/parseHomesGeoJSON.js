export function parseHomesGeoJSON(geojson) {
  return geojson.features.map(feature => ({
    id: feature.properties.id,
    name: feature.properties.Name,

    lat: feature.geometry.coordinates[1],
    lng: feature.geometry.coordinates[0],

    aksesibilitas: {
      kesehatan: feature.properties.kesehatan,
      pendidikan: feature.properties.pendidikan,
      perdagangan: feature.properties.perdaganga,
      ibadah: feature.properties.peribadata,
      rekreasi: feature.properties.rekreasi_o,
    },

    klasifikasi: {
      kesehatan: feature.properties.klas_keseh,
      pendidikan: feature.properties.klas_pendi,
      perdagangan: feature.properties.klas_perda,
      ibadah: feature.properties.klas_perib,
      rekreasi: feature.properties.klas_rekre,
    },

    lingkungan: {
      uhi: feature.properties.UHI1,
      polusi: feature.properties.polusi_uda,
      banjir: feature.properties.risiko_ban,
      kenyamanan: feature.properties.kenyamanan,
    }
  }))
}