
// import { AnimatePresence, motion } from 'framer-motion'

// import useHomeStore from '../../store/useHomeStore.js'
// import { useRouteSelection } from '../../hooks/useRouteSelection.js'
// import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

// // ========================================
// // DOMINANT VALUE
// // ========================================
// function getDominantValue(obj = {}) {
//   const entries = Object.entries(obj)
//   if (!entries.length) return '-'

//   entries.sort((a, b) => b[1] - a[1])
//   return entries[0][0]
// }

// // ========================================
// // DOMINANT COUNT
// // ========================================
// function getDominantCount(obj = {}) {
//   const entries = Object.entries(obj)
//   if (!entries.length) return 0

//   entries.sort((a, b) => b[1] - a[1])
//   return entries[0][1]
// }

// // ========================================
// // TOTAL SEGMENTS
// // ========================================
// function getTotalSegments(obj = {}) {
//   return Object.values(obj).reduce(
//     (sum, val) => sum + Number(val || 0),
//     0
//   )
// }

// // ========================================
// // STATUS
// // ========================================
// function createIndicatorStatus(value = '') {
//   const v = String(value).toLowerCase()

//   if (
//     v.includes('baik') ||
//     v.includes('sejuk') ||
//     v.includes('tidak ada') ||
//     v.includes('sedang')
//   ) {
//     return {
//       label: 'Baik',
//       color: '#16a34a',
//       bg: 'rgba(22,163,74,0.10)',
//     }
//   }

//   if (v.includes('cukup') || v.includes('minor')) {
//     return {
//       label: 'Cukup',
//       color: '#f59e0b',
//       bg: 'rgba(245,158,11,0.10)',
//     }
//   }

//   return {
//     label: 'Kurang',
//     color: '#ef4444',
//     bg: 'rgba(239,68,68,0.10)',
//   }
// }

// // ========================================
// // BUILD INDICATORS
// // ========================================
// function buildIndicators(facility) {
//   const classes = facility?.classes || {}

//   return [
//     {
//       key: 'trotoar',
//       icon: '🚶',
//       label: 'Trotoar',
//       data: classes.trotoar || {},
//       color: '#ec4899',
//     },
//     {
//       key: 'ramp',
//       icon: '♿',
//       label: 'Ramp',
//       data: classes.ramp || {},
//       color: '#8b5cf6',
//     },
//     {
//       key: 'obstruksi',
//       icon: '🚧',
//       label: 'Obstruksi',
//       data: classes.obstruksi || {},
//       color: '#f97316',
//     },
//     {
//       key: 'paving',
//       icon: '🟨',
//       label: 'Guiding Block',
//       data: classes.paving || {},
//       color: '#14b8a6',
//     },
//     {
//       key: 'lebar',
//       icon: '📏',
//       label: 'Lebar Jalan',
//       data: classes.lebar || {},
//       color: '#3b82f6',
//     },
//     {
//       key: 'kondisi',
//       icon: '🛣️',
//       label: 'Kondisi Jalan',
//       data: classes.kondisi || {},
//       color: '#10b981',
//     },
//     {
//       key: 'polusi',
//       icon: '🌫️',
//       label: 'Kualitas Udara',
//       data: classes.polusi || {},
//       color: '#06b6d4',
//     },
//     {
//       key: 'uhi',
//       icon: '🌡️',
//       label: 'Suhu Lingkungan',
//       data: classes.uhi || {},
//       color: '#84cc16',
//     },
//   ].map((item) => {
//     const dominantValue = getDominantValue(item.data)
//     const dominantCount = getDominantCount(item.data)
//     const totalSegments = getTotalSegments(item.data)

//     const percentage = totalSegments
//       ? (dominantCount / totalSegments) * 100
//       : 0

//     return {
//       ...item,
//       value: dominantValue,
//       percentage,
//       status: createIndicatorStatus(dominantValue),
//     }
//   })
// }

// // ========================================
// // MAIN COMPONENT
// // ========================================
// export default function AccessibilityIndicators() {
//   const { selectedHome } = useHomeStore()
//   const { selectedId } = useRouteSelection()

//   if (!selectedHome) return null

//   if (!selectedId) {
//     return (
//       <div className="rounded-3xl border p-5"
//         style={{
//           background:
//             'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(248,250,252,0.96))',
//           borderColor: 'rgba(15,23,42,0.08)',
//         }}
//       >
//         <div className="text-center py-10">
//           <div className="text-5xl mb-4">🌍</div>
//           <p className="text-sm font-semibold text-slate-700">
//             Belum Ada Fasum Dipilih
//           </p>
//           <p className="text-xs text-slate-400 mt-2">
//             Klik fasilitas umum pada peta untuk melihat indikator aksesibilitas jalur.
//           </p>
//         </div>
//       </div>
//     )
//   }

//   const facilities = useNearbyFacilities(selectedHome, selectedId)
//   const facility = facilities.find((f) => f.id === selectedId)

//   if (!facility) return null

//   const indicators = buildIndicators(facility)

//   return (
//     <div
//       className="rounded-3xl border p-5"
//       style={{
//         background:
//           'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(248,250,252,0.96))',
//         borderColor: 'rgba(15,23,42,0.08)',
//       }}
//     >
//       {/* HEADER */}
//       <div className="mb-5">
//         <p className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-500">
//           Indikator Aksesibilitas
//         </p>

//         <p className="text-sm font-semibold text-slate-800 mt-2">
//           {facility.name}
//         </p>

//         <p className="text-xs text-slate-400 mt-1">
//           Analisis berdasarkan kondisi jalur yang dilalui menuju fasilitas umum
//         </p>
//       </div>

//       {/* LIST */}
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={`${selectedHome.id}-${selectedId}`}
//           initial={{ opacity: 0, y: 10 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0 }}
//           className="space-y-4"
//         >
//           {indicators.map((item, index) => (
//             <motion.div
//               key={item.key}
//               initial={{ opacity: 0, x: -10 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: index * 0.05 }}
//               className="rounded-2xl border p-4"
//               style={{
//                 borderColor: `${item.color}20`,
//                 background: `${item.color}08`,
//               }}
//             >
//               {/* TOP */}
//               <div className="flex items-start justify-between">
//                 <div className="flex gap-3">
//                   <div
//                     className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl"
//                     style={{ background: `${item.color}15` }}
//                   >
//                     {item.icon}
//                   </div>

//                   <div>
//                     <p className="text-sm font-semibold text-slate-800">
//                       {item.label}
//                     </p>

//                     <p className="text-xs text-slate-500 mt-1">
//                       {item.value}
//                     </p>
//                   </div>
//                 </div>

//                 {/* STATUS */}
//                 <div
//                   className="px-2 py-1 rounded-full text-[10px] font-bold border"
//                   style={{
//                     color: item.status.color,
//                     background: item.status.bg,
//                     borderColor: `${item.status.color}25`,
//                   }}
//                 >
//                   {item.status.label}
//                 </div>
//               </div>

//               {/* BAR + PERCENT BELOW RIGHT */}
//               <div className="mt-4">
//                 {/* BAR */}
//                 <div className="h-2 rounded-full bg-white overflow-hidden">
//                   <motion.div
//                     initial={{ width: 0 }}
//                     animate={{ width: `${item.percentage}%` }}
//                     transition={{ duration: 0.8 }}
//                     className="h-full rounded-full"
//                     style={{
//                       background: item.color,
//                       boxShadow: `0 0 12px ${item.color}50`,
//                     }}
//                   />
//                 </div>

//                 {/* PERCENTAGE (BOTTOM RIGHT) */}
//                 <div className="flex justify-end mt-1">
//                   <p className="text-[10px] font-semibold text-slate-500">
//                     {item.percentage.toFixed(1)}%
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   )
// }
import { AnimatePresence, motion } from 'framer-motion'

import useHomeStore from '../../store/useHomeStore.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

import {
  calculateAttributeScore,
  getAttributeLabel
}
from '../../utils/accessibilityScore'



// ========================================
// DOMINANT VALUE
// ========================================
function getDominantValue(obj = {}) {
  const entries = Object.entries(obj)
  if (!entries.length) return '-'

  entries.sort((a, b) => b[1] - a[1])
  return entries[0][0]
}

// ========================================
// DOMINANT COUNT
// ========================================
function getDominantCount(obj = {}) {
  const entries = Object.entries(obj)
  if (!entries.length) return 0

  entries.sort((a, b) => b[1] - a[1])
  return entries[0][1]
}

// ========================================
// TOTAL SEGMENTS
// ========================================
function getTotalSegments(obj = {}) {
  return Object.values(obj).reduce(
    (sum, val) => sum + Number(val || 0),
    0
  )
}

// ========================================
// STATUS
// ========================================
// function createIndicatorStatus(value = '') {
//   const v = String(value).toLowerCase()

//   if (
//     v.includes('baik') ||
//     v.includes('sejuk') ||
//     v.includes('tidak ada') ||
//     v.includes('sedang')
//   ) {
//     return {
//       label: 'Baik',
//       color: '#16a34a',
//       bg: 'rgba(22,163,74,0.10)',
//     }
//   }

//   if (v.includes('cukup') || v.includes('minor')) {
//     return {
//       label: 'Cukup',
//       color: '#f59e0b',
//       bg: 'rgba(245,158,11,0.10)',
//     }
//   }

//   return {
//     label: 'Kurang',
//     color: '#ef4444',
//     bg: 'rgba(239,68,68,0.10)',
//   }
// }

function createIndicatorStatus(score = 0) {

  if (score >= 80) {
    return {
      label: 'Baik',
      color: '#16a34a',
      bg: 'rgba(22,163,74,0.10)',
    }
  }

  if (score >= 40) {
    return {
      label: 'Cukup',
      color: '#f59e0b',
      bg: 'rgba(245,158,11,0.10)',
    }
  }

  return {
    label: 'Kurang',
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.10)',
  }
}

// ========================================
// BUILD INDICATORS
// ========================================
function buildIndicators(facility) {
  const classes = facility?.classes || {}

  return [
    {
      key: 'trotoar',
      icon: '🚶',
      label: 'Trotoar',
      data: classes.trotoar || {},
      color: '#ec4899',
    },
    {
      key: 'ramp',
      icon: '♿',
      label: 'Ramp',
      data: classes.ramp || {},
      color: '#8b5cf6',
    },
    {
      key: 'obstruksi',
      icon: '🚧',
      label: 'Obstruksi',
      data: classes.obstruksi || {},
      color: '#f97316',
    },
    {
      key: 'paving',
      icon: '🟨',
      label: 'Guiding Block',
      data: classes.paving || {},
      color: '#14b8a6',
    },
    {
      key: 'lebar',
      icon: '📏',
      label: 'Lebar Jalan',
      data: classes.lebar || {},
      color: '#3b82f6',
    },
    {
      key: 'kondisi',
      icon: '🛣️',
      label: 'Kondisi Jalan',
      data: classes.kondisi || {},
      color: '#10b981',
    },
    {
      key: 'polusi',
      icon: '🌫️',
      label: 'Kualitas Udara',
      data: classes.polusi || {},
      color: '#06b6d4',
    },
    {
      key: 'uhi',
      icon: '🌡️',
      label: 'Suhu Lingkungan',
      data: classes.uhi || {},
      color: '#84cc16',
    },
  ].map((item) => {
    // const dominantValue = getDominantValue(item.data)
    // const dominantCount = getDominantCount(item.data)
    // const totalSegments = getTotalSegments(item.data)

    // const percentage = totalSegments
    //   ? (dominantCount / totalSegments) * 100
    //   : 0

    const score =
  calculateAttributeScore(
    item.key,
    item.data
  )

const label =
  getAttributeLabel(
    item.key,
    score
  )

    // return {
    //   ...item,
    //   value: dominantValue,
    //   percentage,
    //   status: createIndicatorStatus(dominantValue),
    // }

    return {

  ...item,

  value: label,

  percentage: score,

status:
    createIndicatorStatus(
      score
    )
}
  })
}
// ========================================
// BUILD GLOBAL INDICATORS
// ========================================
function buildGlobalIndicators(
  facilities = []
) {
  const merged = {
    trotoar: {},
    ramp: {},
    obstruksi: {},
    paving: {},
    lebar: {},
    kondisi: {},
    polusi: {},
    uhi: {},
  }

  facilities.forEach((facility) => {
    const classes =
      facility?.classes || {}

    Object.keys(merged).forEach(
      (key) => {
        const source =
          classes[key] || {}

        Object.entries(source).forEach(
          ([label, count]) => {
            merged[key][label] =
              (merged[key][label] || 0) +
              Number(count || 0)
          }
        )
      }
    )
  })

  return buildIndicators({
    classes: merged,
  })
}
// ========================================
// MAIN COMPONENT
// ========================================
export default function AccessibilityIndicators() {
  const { selectedHome } =
    useHomeStore()

  const { selectedId } =
    useRouteSelection()

  if (!selectedHome) return null

  const facilities =
    useNearbyFacilities(selectedHome)

  const selectedFacility =
    facilities.find(
      (f) => f.id === selectedId
    )

  const indicators = selectedFacility
    ? buildIndicators(
        selectedFacility
      )
    : buildGlobalIndicators(
        facilities
      )

  const title = selectedFacility
    ? selectedFacility.name
    : 'Seluruh Fasilitas Terdekat'

  const description =
    selectedFacility
      ? 'Analisis berdasarkan kondisi jalur menuju fasilitas yang dipilih'
      : `Ringkasan aksesibilitas dari ${facilities.length} fasilitas umum terdekat`

  return (
    <div
      className="rounded-3xl border p-5"
      style={{
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(248,250,252,0.96))',
        borderColor:
          'rgba(15,23,42,0.08)',
      }}
    >
      {/* HEADER */}
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-500">
          {selectedFacility
            ? 'Indikator Aksesibilitas'
            : 'Ringkasan Aksesibilitas'}
        </p>

        <p className="text-sm font-semibold text-slate-800 mt-2">
          {title}
        </p>

        <p className="text-xs text-slate-400 mt-1">
          {description}
        </p>
      </div>

      {/* LIST */}
      <AnimatePresence mode="wait">
        <motion.div
          key={
            selectedId ||
            'all-facilities'
          }
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
          className="space-y-4"
        >
          {indicators.map(
            (item, index) => (
              <motion.div
                key={item.key}
                initial={{
                  opacity: 0,
                  x: -10,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay:
                    index * 0.05,
                }}
                className="rounded-2xl border p-4"
                style={{
                  borderColor:
                    `${item.color}20`,
                  background:
                    `${item.color}08`,
                }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div
                      className="
                        w-11
                        h-11
                        rounded-2xl
                        flex
                        items-center
                        justify-center
                        text-xl
                      "
                      style={{
                        background:
                          `${item.color}15`,
                      }}
                    >
                      {item.icon}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        {item.label}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <div
                    className="
                      px-2
                      py-1
                      rounded-full
                      text-[10px]
                      font-bold
                      border
                    "
                    style={{
                      color:
                        item.status.color,
                      background:
                        item.status.bg,
                      borderColor:
                        `${item.status.color}25`,
                    }}
                  >
                    {item.status.label}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="h-2 rounded-full bg-white overflow-hidden">
                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width:
                          `${item.percentage}%`,
                      }}
                      transition={{
                        duration: 0.8,
                      }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          item.color,
                        boxShadow:
                          `0 0 12px ${item.color}50`,
                      }}
                    />
                  </div>

                  <div className="flex justify-end mt-1">
                    <p className="text-[10px] font-semibold text-slate-500">
                      {item.percentage.toFixed(
                        1
                      )}
                      %
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}