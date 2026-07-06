// import { motion } from 'framer-motion'
// import {
//   Home,
//   ChevronRight,
// } from 'lucide-react'

// import SearchInput from '../ui/SearchInput.jsx'
// import RouteDetails from '../route/RouteDetails.jsx'

// import useUIStore from '../../store/useUIStore.js'
// import useHomeStore from '../../store/useHomeStore.js'
// import useMapStore from '../../store/useMapStore.js'

// import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'
// import { useRouteSelection } from '../../hooks/useRouteSelection.js'

// import {
//   formatDistance,
//   estimateTimeMinutes,
// } from '../../utils/distanceUtils.js'

// import indicatorsData from '../../data/indicators.json'
// import { getRouteCoords } from '../../services/routeService.js'

// export default function SidebarLeft() {
//   const {
//     searchQuery,
//     setSearchQuery,
//     homeSearchQuery,
//     setHomeSearchQuery,
//     showCriteria,
//     toggleCriteria,
//   } = useUIStore()

//   const {
//     homes,
//     selectedHome,
//     setSelectedHome,
//   } = useHomeStore()

//   const {
//     selectedId,
//     select,
//   } = useRouteSelection()

//   const {
//     flyTo,
//     setRoute,
//     clearRoute,
//   } = useMapStore()

//   const nearbyFacilities =
//     selectedHome ? useNearbyFacilities(selectedHome) : []

//   const filteredHomes = homes.filter((home) =>
//     home.name
//       ?.toLowerCase()
//       .includes(homeSearchQuery.toLowerCase())
//   )

//   // =========================
//   // HANDLE CLICK FACILITY
//   // =========================
//   const handleSelectFacility = async (facility) => {
//     if (!selectedHome) return

//     // 1. set selected route
//     select(facility.id)

//     // 2. move map
//     flyTo(facility.lat, facility.lng, 17)

//     try {
//       // 3. get route coords (OSRM)
//       const coords = await getRouteCoords(
//         facility.id,
//         selectedHome
//       )

//       // 4. send to map store (for AnimatedRoute)
//       setRoute(coords)
//     } catch (err) {
//       console.error('Route error:', err)
//       clearRoute()
//     }
//   }

//   // =========================
//   // HANDLE SELECT HOME
//   // =========================
//   const handleSelectHome = (home) => {
//     setSelectedHome(home)

//     flyTo(home.lat, home.lng, 16)

//     clearRoute()
//   }

//   return (
//     <aside
//       className="
//         hidden lg:flex flex-col gap-4
//         w-64 xl:w-72 h-screen
//         overflow-y-auto pr-2 pb-10 pt-1
//       "
//       style={{
//         scrollbarWidth: 'thin',
//         scrollbarColor:
//           'rgba(255,255,255,0.15) transparent',
//       }}
//     >

//       {/* ========================= HOME ========================= */}
//       <motion.div
//         initial={{ opacity: 0, x: -16 }}
//         animate={{ opacity: 1, x: 0 }}
//         className="rounded-3xl border p-4"
//         style={{
//           background:
//             'linear-gradient(135deg, rgba(15,23,42,0.95), rgba(2,6,23,0.92))',
//           borderColor: 'rgba(34,211,238,0.16)',
//         }}
//       >
//         <div className="mb-3">
//           <p className="text-xs text-cyan-300 uppercase">
//             Lokasi Rumah
//           </p>
//         </div>

//         <input
//           value={homeSearchQuery}
//           onChange={(e) =>
//             setHomeSearchQuery(e.target.value)
//           }
//           placeholder="Cari rumah..."
//           className="
//             w-full p-3 rounded-xl
//             bg-white/5 text-white text-sm
//             outline-none
//           "
//         />

//         {/* LIST RUMAH SCROLLABLE */}
//         <div
//           className="
//             mt-3 space-y-2
//             max-h-[360px]
//             overflow-y-auto
//             pr-1
//           "
//           style={{
//             scrollbarWidth: 'thin',
//             scrollbarColor:
//               'rgba(255,255,255,0.15) transparent',
//           }}
//         >
//           {filteredHomes.map((home) => {
//             const active =
//               selectedHome?.id === home.id

//             return (
//               <button
//                 key={home.id}
//                 onClick={() =>
//                   handleSelectHome(home)
//                 }
//                 className="
//                   w-full text-left
//                   p-3 rounded-xl
//                   transition-all duration-200
//                 "
//                 style={{
//                   background: active
//                     ? 'rgba(34,211,238,0.15)'
//                     : 'rgba(255,255,255,0.03)',
//                   border: active
//                     ? '1px solid rgba(34,211,238,0.4)'
//                     : '1px solid rgba(255,255,255,0.05)',
//                 }}
//               >
//                 <div className="flex gap-2">
//                   <Home size={16} />

//                   <div className="min-w-0">
//                     <p className="text-sm text-white truncate">
//                       {home.name}
//                     </p>

//                     <p className="text-xs text-white/40 truncate">
//                       {home.klas_akses}
//                     </p>
//                   </div>
//                 </div>
//               </button>
//             )
//           })}
//         </div>
//       </motion.div>

//       {/* ========================= SEARCH ========================= */}
//       <SearchInput
//         value={searchQuery}
//         onChange={setSearchQuery}
//         placeholder="Cari fasilitas..."
//       />

//       {/* ========================= ROUTE DETAILS ========================= */}
//       <RouteDetails />

//       {/* ========================= FACILITIES ========================= */}
//       <motion.div
//         className="rounded-3xl border p-3"
//         style={{
//           background:
//             'rgba(2,6,23,0.92)',
//           borderColor:
//             'rgba(255,255,255,0.08)',
//         }}
//       >
//         <div className="mb-3">
//           <p className="text-xs text-cyan-300 uppercase">
//             Fasilitas Terdekat
//           </p>
//         </div>

//         {!selectedHome ? (
//           <p className="text-xs text-white/40">
//             Pilih rumah terlebih dahulu
//           </p>
//         ) : (
//           nearbyFacilities.slice(0, 6).map((f) => {
//             const active = selectedId === f.id

//             const duration =
//               estimateTimeMinutes(f.distance || 0)

//             return (
//               <button
//                 key={f.id}
//                 onClick={() =>
//                   handleSelectFacility(f)
//                 }
//                 className="
//                   w-full text-left
//                   p-3 rounded-xl mb-2
//                   transition-all duration-200
//                 "
//                 style={{
//                   background: active
//                     ? 'rgba(34,211,238,0.15)'
//                     : 'rgba(255,255,255,0.03)',
//                   border: active
//                     ? '1px solid rgba(34,211,238,0.4)'
//                     : '1px solid rgba(255,255,255,0.05)',
//                 }}
//               >
//                 <div className="flex justify-between gap-2">
//                   <div className="min-w-0">
//                     <p className="text-white text-sm truncate">
//                       {f.name}
//                     </p>

//                     <p className="text-xs text-white/40 truncate">
//                       {f.category}
//                     </p>

//                     <p className="text-xs text-cyan-300 mt-1">
//                       {formatDistance(f.distance)} •{' '}
//                       {duration} menit
//                     </p>
//                   </div>

//                   <ChevronRight
//                     size={16}
//                     className={
//                       active
//                         ? 'text-cyan-300 flex-shrink-0'
//                         : 'text-white/20 flex-shrink-0'
//                     }
//                   />
//                 </div>
//               </button>
//             )
//           })
//         )}
//       </motion.div>

//       {/* ========================= CRITERIA ========================= */}
//       <motion.div
//         className="rounded-3xl border p-3"
//         style={{
//           background:
//             'rgba(2,6,23,0.92)',
//           borderColor:
//             'rgba(255,255,255,0.08)',
//         }}
//       >
//         <button
//           onClick={toggleCriteria}
//           className="w-full flex justify-between items-center"
//         >
//           <span className="text-cyan-300 text-xs uppercase">
//             Kriteria
//           </span>

//           <ChevronRight
//             className={`transition-transform ${
//               showCriteria ? 'rotate-90' : ''
//             }`}
//             size={16}
//           />
//         </button>

//         {showCriteria && (
//           <div className="mt-3 space-y-2">
//             {indicatorsData.criteria.map((c) => (
//               <div
//                 key={c.key}
//                 className="
//                   rounded-xl p-2
//                   bg-white/[0.03]
//                   border border-white/[0.04]
//                 "
//               >
//                 <p className="text-white text-xs">
//                   {c.label}
//                 </p>

//                 <p className="text-white/40 text-xs mt-1">
//                   {c.ideal}
//                 </p>
//               </div>
//             ))}
//           </div>
//         )}
//       </motion.div>

//     </aside>
//   )
// }
import { motion } from 'framer-motion'

import {
  Home,
  ChevronRight,
  MapPin,
  Hospital,
  GraduationCap,
  Landmark,
  Building2,
  LandmarkIcon,
  Store,
  Dumbbell,
} from 'lucide-react'

import {
  useMemo,
  useRef,
  useEffect,
} from 'react'

import {
  useNavigate,
  useParams,
} from 'react-router-dom'

import useHomeStore from '../../store/useHomeStore.js'
import useMapStore from '../../store/useMapStore.js'

import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'

import {
  formatDistance,
  estimateTimeMinutes,
} from '../../utils/distanceUtils.js'

import {
  getRouteCoords,
} from '../../services/routeService.js'

/**
 * =========================================
 * FACILITY ICONS
 * =========================================
 */
const FACILITY_ICONS = {
  kesehatan: Hospital,
  'fasilitas kesehatan': Hospital,

  pendidikan: GraduationCap,

  peribadatan: LandmarkIcon,

  market: Store,
  perdagangan: Store,

  perbankan: Landmark,

  olahraga: Dumbbell,
  rekreasi: Dumbbell,

  default: Building2,
}

/**
 * =========================================
 * FACILITY LABELS
 * =========================================
 */
const FACILITY_LABELS = {
  kesehatan: 'Fasilitas Kesehatan',
  'fasilitas kesehatan':
    'Fasilitas Kesehatan',

  pendidikan: 'Pendidikan',

  peribadatan: 'Peribadatan',

  perdagangan: 'Market',
  market: 'Market',

  perbankan: 'Bank',

  olahraga:
    'Fasum Rekreasi & Olahraga',

  rekreasi:
    'Fasum Rekreasi & Olahraga',
}

/**
 * =========================================
 * CATEGORY CENTER
 * =========================================
 */
const CATEGORY_CENTER = {
  'sumur-bandung': [
    -6.914744,
    107.60981,
  ],

  jetis: [
    -7.782889,
    110.367083,
  ],

  semarang: [
    -6.966667,
    110.416664,
  ],
}

const URL_TO_CATEGORY = {
  jetis: 'jetis',
  semarang: 'semarang',
  sumurbandung: 'sumur-bandung',
}

const CATEGORY_TO_URL = {
  jetis: 'jetis',
  semarang: 'semarang',
  'sumur-bandung': 'sumurbandung',
}

export default function SidebarLeft() {
  const {
    homes,

    selectedHome,
    setSelectedHome,

    selectedCategory,
    setSelectedCategory,
  } = useHomeStore()

  const {
    mapRef,
    clearRoute,
  } = useMapStore()

  const {
    selectedId,
    select,
  } = useRouteSelection()


  const navigate = useNavigate()

  const { category: routeCategory } =
  useParams()


  const activeFacilityRef =
    useRef(null)

  /**
   * =========================================
   * CATEGORY
   * =========================================
   */
  const categories = useMemo(() => {
    return [
      ...new Set(
        homes
          .map((h) => h.category)
          .filter(Boolean)
      ),
    ]
  }, [homes])

  /**
   * =========================================
   * FACILITIES
   * =========================================
   */
  const nearbyFacilities =
    selectedHome
      ? useNearbyFacilities(
          selectedHome
        )
      : []

  /**
   * =========================================
   * AUTO SCROLL
   * =========================================
   */
  useEffect(() => {
    if (
      selectedId &&
      activeFacilityRef.current
    ) {
      activeFacilityRef.current.scrollIntoView(
        {
          behavior: 'smooth',
          block: 'center',
        }
      )
    }
  }, [selectedId])

useEffect(() => {
  if (!routeCategory) return

  const category =
    URL_TO_CATEGORY[routeCategory]

  if (category) {
    setSelectedCategory(category)
  }
}, [routeCategory])
  /**
   * =========================================
   * SELECT FACILITY
   * =========================================
   */
  const handleSelectFacility =
    async (facility) => {
      if (!selectedHome) return

      select(facility.id)

      try {
        const result =
          await getRouteCoords(
            facility.id,
            selectedHome
          )

        if (!result) return
      } catch (err) {
        console.error(
          'Route error:',
          err
        )

        clearRoute?.()
      }
    }

  /**
   * =========================================
   * SELECT CATEGORY
   * =========================================
   */
const handleSelectCategory = (
  category
) => {
  const urlCategory =
    CATEGORY_TO_URL[category]

  if (urlCategory) {
    navigate(`/${urlCategory}`)
  }

  setSelectedHome(null)

  clearRoute?.()

  select(null)

  const center =
    CATEGORY_CENTER[category]

  if (
    mapRef &&
    center
  ) {
    mapRef.setView(
      center,
      14,
      {
        animate: true,
        duration: 1.2,
      }
    )
  }
}

  /**
   * =========================================
   * LABEL CATEGORY
   * =========================================
   */
  const getCategoryLabel = (
    category
  ) => {
    switch (category) {
      case 'sumur-bandung':
        return 'Sumur Bandung'

      case 'jetis':
        return 'Jetis'

      case 'semarang':
        return 'Semarang'

      default:
        return category
    }
  }

  /**
   * =========================================
   * FACILITY LABEL
   * =========================================
   */
  const getFacilityLabel = (
    category
  ) => {
    return (
      FACILITY_LABELS[
        category?.toLowerCase()
      ] || category
    )
  }

  return (
    <aside
      className="
        hidden
        lg:flex
        flex-col
        w-64
        xl:w-72
        h-full
        min-h-0
        overflow-hidden
      "
    >
      <div
        className="
          flex-1
          min-h-0
          overflow-y-auto
          pr-2
          pb-4
          pt-1
          space-y-4
        "
      >
        {/* =====================================
            HOME
        ===================================== */}
        <motion.div
          initial={{
            opacity: 0,
            x: -16,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="
            rounded-3xl
            p-4
            glass
            soft-border
          "
        >
          {/* HEADER */}
          <div>
            <p
              className="
                text-xs
                uppercase
                tracking-wide
                text-sky-600
                font-medium
              "
            >
              Lokasi Rumah
            </p>

            <p
              className="
                text-slate-400
                text-xs
                mt-1
              "
            >
              Pilih kategori area
              untuk memindahkan peta
            </p>
          </div>

          {/* CATEGORY */}
          <div
            className="
              flex
              flex-wrap
              gap-2
              mt-4
            "
          >
            {categories.map(
              (category) => {
                const active =
                  selectedCategory ===
                  category

                return (
                  <button
                    key={category}
                    onClick={() =>
                      handleSelectCategory(
                        category
                      )
                    }
                    className="
                      px-3
                      py-2
                      rounded-xl
                      text-xs
                      transition-all
                      duration-300
                    "
                    style={{
                      background:
                        active
                          ? 'rgba(56,189,248,0.12)'
                          : 'rgba(255,255,255,0.72)',

                      border:
                        active
                          ? '1px solid rgba(56,189,248,0.25)'
                          : '1px solid rgba(226,232,240,0.8)',

                      color:
                        active
                          ? '#0284c7'
                          : '#64748b',
                    }}
                  >
                    {getCategoryLabel(
                      category
                    )}
                  </button>
                )
              }
            )}
          </div>

          {/* ACTIVE HOME */}
          {selectedHome ? (
            <div
              className="
                mt-4
                rounded-2xl
                border
                p-3
              "
              style={{
                background:
                  'rgba(56,189,248,0.06)',

                border:
                  '1px solid rgba(56,189,248,0.18)',
              }}
            >
              <div className="flex gap-3">
                <div
                  className="
                    w-11
                    h-11
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    flex-shrink-0
                  "
                  style={{
                    background:
                      'rgba(56,189,248,0.12)',
                  }}
                >
                  <Home
                    size={18}
                    className="text-sky-500"
                  />
                </div>

                <div className="min-w-0">
                  <p
                    className="
                      text-sm
                      font-medium
                      text-sky-700
                      truncate
                    "
                  >
                    {selectedHome.name}
                  </p>

                  <div
                    className="
                      flex
                      items-center
                      gap-1
                      mt-1
                    "
                  >
                    <MapPin
                      size={11}
                      className="text-slate-400"
                    />

                    <p
                      className="
                        text-xs
                        text-slate-500
                      "
                    >
                      {
                        selectedHome.klas_akses
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div
              className="
                mt-4
                rounded-2xl
                border
                p-4
              "
              style={{
                background:
                  'rgba(255,255,255,0.7)',

                border:
                  '1px solid rgba(226,232,240,0.8)',
              }}
            >
              <p
                className="
                  text-xs
                  text-slate-400
                  text-center
                "
              >
                Pilih marker rumah
                pada peta
              </p>
            </div>
          )}
        </motion.div>

        {/* =====================================
            FACILITIES
        ===================================== */}
        {selectedHome && (
          <motion.div
            className="
              rounded-3xl
              p-4
              overflow-hidden
              glass
              soft-border
            "
          >
            {/* HEADER */}
            <div className="mb-3">
              <p
                className="
                  text-xs
                  uppercase
                  tracking-wide
                  text-sky-600
                  font-medium
                "
              >
                Fasilitas Terdekat
              </p>
            </div>

            {/* LIST */}
            <div
              className="
                max-h-[420px]
                overflow-y-auto
                px-1
                pb-2
              "
            >
              {nearbyFacilities.map(
                (f) => {
                  const active =
                    selectedId ===
                    f.id

                  const duration =
                    estimateTimeMinutes(
                      f.distance || 0
                    )

                  const FacilityIcon =
                    FACILITY_ICONS[
                      f.category?.toLowerCase()
                    ] ||
                    FACILITY_ICONS.default

                  return (
                    <button
                      key={f.id}
                      ref={
                        active
                          ? activeFacilityRef
                          : null
                      }
                      onClick={() =>
                        handleSelectFacility(
                          f
                        )
                      }
                      className="
                        w-full
                        flex
                        items-start
                        gap-3
                        px-3
                        py-3
                        rounded-2xl
                        transition-all
                        duration-300
                        my-[5px]
                      "
                      style={{
                        background:
                          active
                            ? 'rgba(56,189,248,0.08)'
                            : 'rgba(255,255,255,0.72)',

                        border:
                          active
                            ? '1px solid rgba(56,189,248,0.18)'
                            : '1px solid rgba(226,232,240,0.7)',

                        opacity:
                          selectedId &&
                          !active
                            ? 0.72
                            : 1,
                      }}
                    >
                      {/* ICON */}
                      <div
                        className="
                          w-10
                          h-10
                          rounded-xl
                          flex
                          items-center
                          justify-center
                          flex-shrink-0
                        "
                        style={{
                          background:
                            active
                              ? 'rgba(56,189,248,0.12)'
                              : 'rgba(248,250,252,0.9)',
                        }}
                      >
                        <FacilityIcon
                          size={16}
                          className={
                            active
                              ? 'text-sky-500'
                              : 'text-slate-400'
                          }
                        />
                      </div>

                      {/* CONTENT */}
                      <div className="min-w-0 flex-1">
                        <p
                          className="
                            text-sm
                            text-slate-700
                            truncate
                          "
                        >
                          {f.name}
                        </p>

                        <p
                          className="
                            text-xs
                            text-slate-400
                            mt-0.5
                          "
                        >
                          {getFacilityLabel(
                            f.category
                          )}
                        </p>

                        <p
                          className="
                            text-xs
                            text-sky-500
                            mt-1
                          "
                        >
                          {formatDistance(
                            f.distance
                          )}{' '}
                          • {duration}
                        </p>
                      </div>

                      {/* ARROW */}
                      <ChevronRight
                        size={15}
                        className={
                          active
                            ? 'text-sky-500 flex-shrink-0'
                            : 'text-slate-300 flex-shrink-0'
                        }
                      />
                    </button>
                  )
                }
              )}
            </div>
          </motion.div>
        )}
      </div>
    </aside>
  )
}