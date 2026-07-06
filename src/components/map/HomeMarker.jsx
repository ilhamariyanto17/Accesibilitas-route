// import { Marker, Popup } from 'react-leaflet'
// import { createHomeIcon } from '../../utils/mapHelpers.js'

// import useHomeStore from '../../store/useHomeStore.js'

// export default function HomeMarker() {
//   const { selectedHome } = useHomeStore()

//   if (!selectedHome) return null

//   const icon = createHomeIcon(true)

//   return (
//     <Marker
//       position={[
//         selectedHome.lat,
//         selectedHome.lng
//       ]}
//       icon={icon}
//     >
//       <Popup className="custom-popup">
//         <div
//           style={{
//             background: '#0d1528',
//             color: '#fff',
//             padding: '10px 14px',
//             borderRadius: 10,
//             minWidth: 180
//           }}
//         >
//           <p
//             style={{
//               fontWeight: 700,
//               fontSize: 13,
//               margin: '0 0 3px',
//               color: '#22d3ee'
//             }}
//           >
//             🏠 Lokasi Asal
//           </p>

//           <p
//             style={{
//               fontSize: 12,
//               margin: '0 0 2px',
//               color: '#e2e8f0'
//             }}
//           >
//             {selectedHome.name}
//           </p>

//           <p
//             style={{
//               fontSize: 11,
//               margin: 0,
//               color: 'rgba(255,255,255,0.45)'
//             }}
//           >
//             {selectedHome.address}
//           </p>
//         </div>
//       </Popup>
//     </Marker>
//   )
// }

// import { Marker, Popup } from 'react-leaflet'
// import { createHomeIcon } from '../../utils/mapHelpers.js'

// import useHomeStore from '../../store/useHomeStore.js'

// export default function HomeMarker() {
//   const { selectedHome } = useHomeStore()

//   if (
//     !selectedHome ||
//     selectedHome.lat == null ||
//     selectedHome.lng == null
//   ) {
//     return null
//   }

//   const icon = createHomeIcon(true)

//   return (
//     <Marker
//       position={[
//         selectedHome.lat,
//         selectedHome.lng
//       ]}
//       icon={icon}
//     >
//       <Popup className="custom-popup">
//         <div
//           style={{
//             background: '#0d1528',
//             color: '#fff',
//             padding: '12px 14px',
//             borderRadius: 12,
//             minWidth: 220
//           }}
//         >
//           {/* HEADER */}
//           <p
//             style={{
//               fontWeight: 700,
//               fontSize: 13,
//               marginBottom: 8,
//               color: '#22d3ee'
//             }}
//           >
//             🏠 Lokasi Rumah
//           </p>

//           {/* NAMA */}
//           <p
//             style={{
//               fontSize: 13,
//               fontWeight: 600,
//               margin: '0 0 8px',
//               color: '#fff'
//             }}
//           >
//             {selectedHome.name}
//           </p>

//           {/* KOORDINAT */}
//           <p
//             style={{
//               fontSize: 11,
//               marginBottom: 10,
//               color: 'rgba(255,255,255,0.5)'
//             }}
//           >
//             {selectedHome.lat.toFixed(6)},
//             {' '}
//             {selectedHome.lng.toFixed(6)}
//           </p>

//           {/* AKSESIBILITAS */}
//           <div
//             style={{
//               display: 'flex',
//               flexDirection: 'column',
//               gap: 6
//             }}
//           >
//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 fontSize: 11
//               }}
//             >
//               <span>Kesehatan</span>

//               <span style={{ color: '#22d3ee' }}>
//                 {selectedHome?.aksesibilitas?.kesehatan ?? 0}
//               </span>
//             </div>

//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 fontSize: 11
//               }}
//             >
//               <span>Pendidikan</span>

//               <span style={{ color: '#22d3ee' }}>
//                 {selectedHome?.aksesibilitas?.pendidikan ?? 0}
//               </span>
//             </div>

//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 fontSize: 11
//               }}
//             >
//               <span>Perdagangan</span>

//               <span style={{ color: '#22d3ee' }}>
//                 {selectedHome?.aksesibilitas?.perdagangan ?? 0}
//               </span>
//             </div>

//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 fontSize: 11
//               }}
//             >
//               <span>Ibadah</span>

//               <span style={{ color: '#22d3ee' }}>
//                 {selectedHome?.aksesibilitas?.ibadah ?? 0}
//               </span>
//             </div>

//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 fontSize: 11
//               }}
//             >
//               <span>Rekreasi</span>

//               <span style={{ color: '#22d3ee' }}>
//                 {selectedHome?.aksesibilitas?.rekreasi ?? 0}
//               </span>
//             </div>
//           </div>
//         </div>
//       </Popup>
//     </Marker>
//   )
// }
import { Marker, Popup } from 'react-leaflet'
import { useEffect, useRef } from 'react'
import { createHomeIcon } from '../../utils/mapHelpers.js'

export default function HomeMarker({
  home,
  isSelected = false,
  isDimmed = false,
  onClick,
}) {
  const markerRef = useRef(null)

  if (!home || home.lat == null || home.lng == null) return null

  const icon = createHomeIcon({
    isSelected,
    isDimmed,
  })

  useEffect(() => {
    if (!isSelected) return

    const marker = markerRef.current
    if (!marker) return

    setTimeout(() => marker.openPopup(), 200)
  }, [isSelected, home])

  return (
    <Marker
      ref={markerRef}
      position={[home.lat, home.lng]}
      icon={icon}
      eventHandlers={{ click: () => onClick?.() }}
    >
      <Popup className="custom-popup">
        <div
          style={{
  background: 'rgba(13, 21, 40, 0.88)',
  backdropFilter: 'blur(4px)',
  WebkitBackdropFilter: 'blur(4px)',
  border: '1px solid rgba(255,255,255,0.08)',
  boxShadow: '0 12px 45px rgba(0,0,0,0.5)',
  borderRadius: 18,
  padding: '14px 16px',
  minWidth: 240,
  color: '#fff',
  transition: 'all .25s ease',
  opacity: isDimmed ? 0.8 : 1,
  transform: isDimmed ? 'scale(0.99)' : 'scale(1)',
}}
        >
          {/* HEADER */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: isSelected ? '#67e8f9' : 'rgba(148,163,184,0.5)',
                boxShadow: isSelected ? '0 0 14px rgba(103,232,249,0.8)' : 'none',
              }}
            />

            <p
              style={{
                margin: 0,
                fontSize: 13,
                fontWeight: 700,
                color: isSelected ? '#e0faff' : 'rgba(226,232,240,0.75)',
                letterSpacing: 0.4,
              }}
            >
              {isSelected ? 'Lokasi Aktif' : 'Rumah'}
            </p>
          </div>

          {/* NAME */}
          <p style={{ fontSize: 14, fontWeight: 700, margin: '0 0 10px' }}>
            {home.name}
          </p>

          {/* CATEGORY CHIP */}
          {home.category && (
            <div
              style={{
                display: 'inline-block',
                fontSize: 11,
                padding: '5px 10px',
                borderRadius: 999,
                marginBottom: 10,

                background: isSelected
                  ? 'rgba(103,232,249,0.12)'
                  : 'rgba(255,255,255,0.04)',

                border: isSelected
                  ? '1px solid rgba(103,232,249,0.35)'
                  : '1px solid rgba(255,255,255,0.06)',

                color: isSelected ? '#67e8f9' : 'rgba(226,232,240,0.6)',
              }}
            >
              {home.category.replace('-', ' ')}
            </div>
          )}

          {/* COORD */}
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 8 }}>
            {Number(home.lat).toFixed(6)}, {Number(home.lng).toFixed(6)}
          </p>
        </div>
      </Popup>
    </Marker>
  )
}