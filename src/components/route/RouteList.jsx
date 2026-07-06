import { motion } from 'framer-motion'

import RouteCard from './RouteCard.jsx'

import useUIStore from '../../store/useUIStore.js'
import useHomeStore from '../../store/useHomeStore.js'

import {
  searchDestinations,
  getAllDestinations,
} from '../../services/routeService.js'

import {
  calculateDistance,
} from '../../utils/distanceHelpers.js'

export default function RouteList() {
  const { searchQuery } = useUIStore()

  const { selectedHome } = useHomeStore()

  /**
   * SEARCH / ALL
   */
  const rawDestinations =
    searchQuery.length > 1
      ? searchDestinations(searchQuery)
      : getAllDestinations()

  /**
   * SORT BERDASARKAN RUMAH AKTIF
   */
  const destinations = [...rawDestinations]
    .map(dest => {
      const distanceKm = calculateDistance(
        selectedHome.lat,
        selectedHome.lng,
        dest.lat,
        dest.lng
      )

      return {
        ...dest,
        distanceKm,
      }
    })
    .sort((a, b) => a.distanceKm - b.distanceKm)

  return (
    <div className="flex flex-col gap-2">
      {/* TITLE */}
      <div className="flex items-center justify-between px-1 mb-1">
        <p
          className="text-xs font-display font-semibold tracking-widest uppercase"
          style={{ color: '#22d3ee' }}
        >
          Fasilitas Terdekat
        </p>

        <span
          className="text-[10px]"
          style={{ color: 'rgba(255,255,255,0.35)' }}
        >
          {destinations.length} lokasi
        </span>
      </div>

      {/* EMPTY */}
      {destinations.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs font-body py-6"
          style={{ color: 'rgba(255,255,255,0.3)' }}
        >
          Tidak ada hasil untuk "{searchQuery}"
        </motion.p>
      ) : (
        destinations.map((dest, i) => (
          <RouteCard
            key={dest.id}
            destination={dest}
            index={i}
          />
        ))
      )}

      {/* FOOTER */}
      <p
        className="text-center text-xs font-body mt-2"
        style={{ color: 'rgba(255,255,255,0.22)' }}
      >
        Klik fasilitas untuk memulai navigasi
      </p>
    </div>
  )
}


// import { motion } from 'framer-motion'

// import useHomeStore from '../../store/useHomeStore.js'

// const ITEMS = [
//   {
//     key: 'kesehatan',
//     label: 'Kesehatan',
//     icon: '🏥'
//   },
//   {
//     key: 'pendidikan',
//     label: 'Pendidikan',
//     icon: '🏫'
//   },
//   {
//     key: 'perdagangan',
//     label: 'Perdagangan',
//     icon: '🛒'
//   },
//   {
//     key: 'ibadah',
//     label: 'Peribadatan',
//     icon: '🕌'
//   },
//   {
//     key: 'rekreasi',
//     label: 'Rekreasi',
//     icon: '🌳'
//   }
// ]

// export default function RouteList() {
//   const { selectedHome } = useHomeStore()

//   if (!selectedHome) return null

//   return (
//     <div className="flex flex-col gap-2">
//       <div className="flex items-center justify-between px-1 mb-1">
//         <p
//           className="text-xs font-display font-semibold tracking-widest uppercase"
//           style={{ color: '#22d3ee' }}
//         >
//           Analisis Aksesibilitas
//         </p>
//       </div>

//       {ITEMS.map((item, i) => (
//         <motion.div
//           key={item.key}
//           initial={{ opacity: 0, y: 8 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: i * 0.05 }}
//           className="rounded-xl p-3 border border-white/10"
//           style={{
//             background: 'rgba(255,255,255,0.04)'
//           }}
//         >
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-white font-semibold">
//                 {item.icon} {item.label}
//               </p>

//               <p
//                 className="text-xs mt-1"
//                 style={{
//                   color: 'rgba(255,255,255,0.45)'
//                 }}
//               >
//                 {
//                   selectedHome.klasifikasi[item.key]
//                 }
//               </p>
//             </div>

//             <div
//               className="text-lg font-bold"
//               style={{ color: '#22d3ee' }}
//             >
//               {
//                 selectedHome.aksesibilitas[item.key]?.toFixed(2)
//               }
//             </div>
//           </div>
//         </motion.div>
//       ))}
//     </div>
//   )
// }