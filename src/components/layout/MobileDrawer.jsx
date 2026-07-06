// import { motion, AnimatePresence } from 'framer-motion'
// import { X } from 'lucide-react'
// import useUIStore from '../../store/useUIStore.js'
// import RouteList from '../route/RouteList.jsx'
// import RouteDetails from '../route/RouteDetails.jsx'
// import LiveAccessibilityTracker from '../accessibility/LiveAccessibilityTracker.jsx'
// import AccessibilityChart from '../charts/AccessibilityChart.jsx'
// import SearchInput from '../ui/SearchInput.jsx'
// import { Home } from 'lucide-react'
// // import locationsData from '../../data/locations.json'
// import homesGeojson from '../../data/homes.json'
// function Drawer({ open, onClose, side = 'left', title, children }) {
//   return (
//     <AnimatePresence>
//       {open && (
//         <>
//           {/* Backdrop */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             exit={{ opacity: 0 }}
//             className="fixed inset-0 z-[1000]"
//             style={{ background: 'rgba(4,8,16,0.7)', backdropFilter: 'blur(4px)' }}
//             onClick={onClose}
//           />
//           {/* Panel */}
//           <motion.div
//             initial={{ x: side === 'left' ? '-100%' : '100%' }}
//             animate={{ x: 0 }}
//             exit={{ x: side === 'left' ? '-100%' : '100%' }}
//             transition={{ type: 'spring', stiffness: 380, damping: 36 }}
//             className="fixed top-0 bottom-0 z-[1001] w-72 flex flex-col"
//             style={{
//               [side]: 0,
//               background: '#080d1a',
//               borderRight: side === 'left' ? '1px solid rgba(255,255,255,0.08)' : 'none',
//               borderLeft:  side === 'right' ? '1px solid rgba(255,255,255,0.08)' : 'none',
//             }}
//           >
//             <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
//               <p className="font-display font-semibold text-white text-sm">{title}</p>
//               <button onClick={onClose} className="text-white/40 hover:text-white/80 transition-colors">
//                 <X size={16} />
//               </button>
//             </div>
//             <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ scrollbarWidth: 'none' }}>
//               {children}
//             </div>
//           </motion.div>
//         </>
//       )}
//     </AnimatePresence>
//   )
// }

// export default function MobileDrawer() {
//   const { leftDrawerOpen, rightDrawerOpen, toggleLeftDrawer, toggleRightDrawer, searchQuery, setSearchQuery } = useUIStore()
//   // const home = locationsData.homes?.[0] || null
//   const feature = homesGeojson.features?.[0]

// const home = feature
//   ? {
//       id: feature.properties.id,
//       name: feature.properties.Name,
//       lat: feature.geometry.coordinates[1],
//       lng: feature.geometry.coordinates[0],

//       aksesibilitas: {
//         kesehatan: feature.properties.kesehatan,
//         pendidikan: feature.properties.pendidikan,
//         perdagangan: feature.properties.perdaganga,
//         ibadah: feature.properties.peribadata,
//         rekreasi: feature.properties.rekreasi_o,
//       },

//       klasifikasi: {
//         kesehatan: feature.properties.klas_keseh,
//         pendidikan: feature.properties.klas_pendi,
//         perdagangan: feature.properties.klas_perda,
//         ibadah: feature.properties.klas_perib,
//         rekreasi: feature.properties.klas_rekre,
//       }
//     }
//   : null

//   return (
//     <>
//       <Drawer open={leftDrawerOpen} onClose={toggleLeftDrawer} side="left" title="Navigasi Aksesibilitas">
//         <div className="rounded-xl border p-3"
//           style={{ background: 'rgba(34,211,238,0.06)', borderColor: 'rgba(34,211,238,0.2)' }}>
//           <div className="flex items-center gap-2">
//             <Home size={14} style={{ color: '#22d3ee' }} />
//             <div>
//               <p className="text-xs font-display font-semibold text-white">{home?.name}</p>
//               <p className="text-xs font-body mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>{home?.address}</p>
//             </div>
//           </div>
//         </div>
//         <SearchInput value={searchQuery} onChange={setSearchQuery} placeholder="Cari fasilitas..." />
//         <RouteDetails />
//         <RouteList />
//       </Drawer>

//       <Drawer open={rightDrawerOpen} onClose={toggleRightDrawer} side="right" title="Analisis Aksesibilitas">
//         <LiveAccessibilityTracker />
//         <AccessibilityChart />
//       </Drawer>
//     </>
//   )
// }
import { motion, AnimatePresence } from 'framer-motion'
import { X, Home } from 'lucide-react'

import useUIStore from '../../store/useUIStore.js'
import useHomeStore from '../../store/useHomeStore.js'

import RouteList from '../route/RouteList.jsx'
import RouteDetails from '../route/RouteDetails.jsx'
import LiveAccessibilityTracker from '../accessibility/LiveAccessibilityTracker.jsx'
import AccessibilityChart from '../charts/AccessibilityChart.jsx'
import SearchInput from '../ui/SearchInput.jsx'

function Drawer({
  open,
  onClose,
  side = 'left',
  title,
  children,
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000]"
            style={{
              background: 'rgba(4,8,16,0.7)',
              backdropFilter: 'blur(4px)',
            }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{
              x: side === 'left' ? '-100%' : '100%',
            }}
            animate={{ x: 0 }}
            exit={{
              x: side === 'left' ? '-100%' : '100%',
            }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 36,
            }}
            className="fixed top-0 bottom-0 z-[1001] w-72 flex flex-col"
            style={{
              [side]: 0,
              background: '#080d1a',

              borderRight:
                side === 'left'
                  ? '1px solid rgba(255,255,255,0.08)'
                  : 'none',

              borderLeft:
                side === 'right'
                  ? '1px solid rgba(255,255,255,0.08)'
                  : 'none',
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/8">
              <p className="font-display font-semibold text-white text-sm">
                {title}
              </p>

              <button
                onClick={onClose}
                className="text-white/40 hover:text-white/80 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3"
              style={{ scrollbarWidth: 'none' }}
            >
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function MobileDrawer() {
  const {
    leftDrawerOpen,
    rightDrawerOpen,
    toggleLeftDrawer,
    toggleRightDrawer,
    searchQuery,
    setSearchQuery,
  } = useUIStore()

  const { selectedHome } = useHomeStore()

  return (
    <>
      {/* LEFT DRAWER */}
      <Drawer
        open={leftDrawerOpen}
        onClose={toggleLeftDrawer}
        side="left"
        title="Navigasi Aksesibilitas"
      >
        {/* HOME CARD */}
        <div
          className="rounded-xl border p-3"
          style={{
            background: 'rgba(34,211,238,0.06)',
            borderColor: 'rgba(34,211,238,0.2)',
          }}
        >
          <div className="flex items-start gap-2">
            <Home
              size={14}
              style={{ color: '#22d3ee' }}
            />

            <div className="flex-1">
              {/* NAME */}
              <p className="text-xs font-display font-semibold text-white">
                {selectedHome?.name}
              </p>

              {/* ACCESS */}
              <p
                className="text-[11px] mt-1"
                style={{
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                Akses Kesehatan:
                {' '}
                {selectedHome?.klasifikasi?.kesehatan}
              </p>

              <p
                className="text-[11px]"
                style={{
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                Akses Pendidikan:
                {' '}
                {selectedHome?.klasifikasi?.pendidikan}
              </p>

              <p
                className="text-[11px]"
                style={{
                  color: 'rgba(255,255,255,0.5)',
                }}
              >
                Akses Perdagangan:
                {' '}
                {selectedHome?.klasifikasi?.perdagangan}
              </p>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Cari fasilitas..."
        />

        {/* ROUTE */}
        <RouteDetails />
        <RouteList />
      </Drawer>

      {/* RIGHT DRAWER */}
      <Drawer
        open={rightDrawerOpen}
        onClose={toggleRightDrawer}
        side="right"
        title="Analisis Aksesibilitas"
      >
        <LiveAccessibilityTracker />
        <AccessibilityChart />
      </Drawer>
    </>
  )
}