export function parseHomesGeoJSON(data) {
  return data.features.map((f, index) => ({
    id:
      f.properties.id ||
      `home-${index}`,

    name:
      f.properties.Name ||
      'Tanpa Nama',

    lat:
      f.geometry.coordinates[1],

    lng:
      f.geometry.coordinates[0],

    geometry: f.geometry,

    properties: f.properties,

    klas_akses:
      f.properties.klas_akses,

    total_akses:
      f.properties.total_akse,
  }))
}

export function parseFasumGeoJSON(data) {
  return data.features.map((f, index) => ({
    id: `fasum-${index}`,

    name:
      f.properties.nama ||
      'Tanpa Nama',

    category:
      f.properties.kategori ||
      'Fasilitas',

    keyword:
      f.properties.keyword || '',

    address:
      f.properties.alamat || '',

    rating:
      f.properties.rating || 0,

    userRating:
      f.properties.user_ratin || 0,

    lat:
      f.geometry.coordinates[1],

    lng:
      f.geometry.coordinates[0],

    geometry: f.geometry,

    properties: f.properties,

    color:
      getCategoryColor(
        f.properties.kategori
      ),
  }))
}

function getCategoryColor(category) {
  const c =
    category?.toLowerCase() || ''

  if (c.includes('kesehatan'))
    return '#3B82F6'

  if (
    c.includes('swalayan') ||
    c.includes('pasar')
  )
    return '#F97316'

  if (c.includes('pendidikan'))
    return '#8B5CF6'

  if (c.includes('ibadah'))
    return '#EF4444'

  return '#22D3EE'
}