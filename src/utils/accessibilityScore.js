export const SCORE_MAP = {

  trotoar: {
    "Non-Trotoar": 0,
    "Trotoar": 100
  },

  ramp: {
    "Tidak Ada Ramp": 0,
    "Ramp Rusak": 50,
    "Ramp Baik": 100
  },

  obstruksi: {
    "Banyak Obstruksi": 0,
    "Sedikit Obstruksi": 50,
    "Tidak Ada Obstruksi": 100
  },

  paving: {
    "Tidak Ada Guiding Block": 0,
    "Guiding Block Rusak": 50,
    "Guiding Block Baik": 100
  },

//   lebar: {
//     "Sempit": 0,
//     "Sedang": 50,
//     "Lebar": 100
//   },

 lebar: {
    "Sempit (< 1.5 meter)": 0,
    "Sedang (1.5 - 3 meter)": 50,
    "Lebar (> 3 meter)": 100
  },


  kondisi: {
    "Kondisi Rusak": 0,
    "Kondisi Sedang": 50,
    "Kondisi Baik": 100
  },

  polusi: {
    "Kualitas Udara Sangat Buruk": 0,
    "Kualitas Udara Buruk": 25,
    "Kualitas Udara Sedang": 50,
    "Kualitas Udara Baik": 75,
    "Kualitas Udara Sangat Baik": 100
  },

  uhi: {
    "Panas": 0,
    "Cukup Panas": 25,
    "Sedang": 50,
    "Cukup Sejuk": 75,
    "Sejuk": 100
  }
}


export function calculateAttributeScore(
  attribute,
  data = {}
) {

  const mapping =
    SCORE_MAP[attribute]

  if (!mapping)
    return 0

  let totalWeight = 0
  let totalCount = 0

  Object.entries(data)
    .forEach(([label, count]) => {

      const score =
        mapping[label] ?? 0

      totalWeight +=
        score * count

      totalCount += count
    })

  return totalCount
    ? totalWeight / totalCount
    : 0
}

// 3. MENGUBAH SCORE MENJADI LABEL
export function getAttributeLabel(
  attribute,
  score
) {

  const labelMap = {

    trotoar: [
      "Non-Trotoar",
      "Non-Trotoar",
      "Trotoar",
      "Trotoar",
      "Trotoar"
    ],

    ramp: [
      "Tidak Ada Ramp",
      "Tidak Ada Ramp",
      "Ramp Rusak",
      "Ramp Baik",
      "Ramp Baik"
    ],

    obstruksi: [
      "Banyak Obstruksi",
      "Banyak Obstruksi",
      "Sedikit Obstruksi",
      "Sedikit Obstruksi",
      "Tidak Ada Obstruksi"
    ],

    paving: [
      "Tidak Ada Guiding Block",
      "Tidak Ada Guiding Block",
      "Guiding Block Rusak",
      "Guiding Block Baik",
      "Guiding Block Baik"
    ],

lebar: [
  "Sempit",
  "Sempit",

  "Sedang",

  "Lebar",
  "Lebar"
],

    kondisi: [
      "Kondisi Rusak",
      "Kondisi Rusak",
      "Kondisi Sedang",
      "Kondisi Baik",
      "Kondisi Baik"
    ],

    polusi: [
      "Kualitas Udara Sangat Buruk",
      "Kualitas Udara Buruk",
      "Kualitas Udara Sedang",
      "Kualitas Udara Baik",
      "Kualitas Udara Sangat Baik"
    ],

    uhi: [
      "Panas",
      "Cukup Panas",
      "Sedang",
      "Cukup Sejuk",
      "Sejuk"
    ]
  }

  let index = 0

  if (score >= 80)
    index = 4
  else if (score >= 60)
    index = 3
  else if (score >= 40)
    index = 2
  else if (score >= 20)
    index = 1

  return labelMap[attribute][index]
}