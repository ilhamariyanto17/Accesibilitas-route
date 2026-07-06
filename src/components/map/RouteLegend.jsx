// import { motion } from 'framer-motion'
// // import locationsData from '../../data/locations.json'
// import { useRouteSelection } from '../../hooks/useRouteSelection.js'
// import homesGeojson from '../../data/homes.json'
// export default function RouteLegend() {
//   const { selectedId, select } = useRouteSelection()
//   return (
//     <motion.div
//       initial={{ y: 20, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[800]"
//     >
//       <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border border-white/10 backdrop-blur-md flex-wrap justify-center"
//         style={{ background: 'rgba(8,13,26,0.82)' }}>
//         <span className="text-xs font-body text-white/40 mr-1">Legenda:</span>
//         {locationsData.destinations.map(d => (
//           <button
//             key={d.id}
//             onClick={() => select(d.id)}
//             className="flex items-center gap-2 transition-opacity"
//             style={{ opacity: selectedId && selectedId !== d.id ? 0.35 : 1 }}
//           >
//             <span className="block w-5 h-0.5 rounded-full" style={{ background: d.color }} />
//             <span className="text-xs font-body" style={{ color: selectedId === d.id ? d.color : 'rgba(255,255,255,0.55)' }}>
//               {d.category}
//             </span>
//           </button>
//         ))}
//       </div>
//     </motion.div>
//   )
// }
import { useState } from 'react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import {
  Home,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'

import useHomeStore from '../../store/useHomeStore.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

import {
  ROUTE_CATEGORIES,
  ROUTE_CATEGORY_ALIAS,
} from '../../constants/mapConfig.js'

function resolveCategory(raw) {
  return ROUTE_CATEGORY_ALIAS?.[raw] || raw
}

export default function RouteLegend() {
  const [minimized, setMinimized] =
    useState(false)

  const {
    selectedHome,
    showHomes,
    toggleHomes,
  } = useHomeStore()

  const {
    selectedId,
    select,
  } = useRouteSelection()

  const destinations = selectedHome
    ? useNearbyFacilities(selectedHome)
    : []

  return (
    <motion.div
      initial={{
        x: -20,
        opacity: 0,
      }}
      animate={{
        x: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.35,
      }}
      className="
        absolute
        top-4
        left-4
        z-[9999]
      "
    >
      <div
        className="
          bg-white/90
          backdrop-blur-xl

          border
          border-slate-200/60

          shadow-xl
          rounded-2xl

          min-w-[250px]
          max-w-[290px]

          overflow-hidden
        "
      >
        {/* HEADER */}
        <div
          className="
            flex
            items-center
            justify-between

            px-4
            py-3
          "
        >
          <div>
            <h3
              className="
                text-sm
                font-semibold
                text-slate-800
              "
            >
              Legenda Peta
            </h3>

            <p
              className="
                text-xs
                text-slate-500
                mt-1
              "
            >
              Kontrol layer dan rute fasilitas.
            </p>
          </div>

          <button
            onClick={() =>
              setMinimized(
                (prev) => !prev
              )
            }
            className="
              p-2
              rounded-lg

              hover:bg-slate-100

              transition-all
            "
          >
            {minimized ? (
              <ChevronDown
                size={18}
                className="text-slate-500"
              />
            ) : (
              <ChevronUp
                size={18}
                className="text-slate-500"
              />
            )}
          </button>
        </div>

        {/* CONTENT */}
        <AnimatePresence
          initial={false}
        >
          {!minimized && (
            <motion.div
              initial={{
                height: 0,
                opacity: 0,
                scaleY: 0.95,
              }}
              animate={{
                height: 'auto',
                opacity: 1,
                scaleY: 1,
              }}
              exit={{
                height: 0,
                opacity: 0,
                scaleY: 0.95,
              }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 28,
              }}
              className="
                overflow-hidden
              "
            >
              <div
                className="
                  px-4
                  pb-4

                  max-h-[60vh]
                  overflow-y-auto
                "
              >
                {/* HOME LAYER */}
                <div
                  className="
                    mb-4
                    pb-4

                    border-b
                    border-slate-200/70
                  "
                >
                  <button
                    onClick={
                      toggleHomes
                    }
                    className="
                      w-full

                      flex
                      items-center
                      justify-between

                      px-3
                      py-2.5

                      rounded-xl

                      bg-slate-50
                      hover:bg-slate-100

                      transition-all
                    "
                  >
                    <div
                      className="
                        flex
                        items-center
                        gap-3
                      "
                    >
                      <Home
                        size={18}
                        className="
                          text-cyan-700
                        "
                      />

                      <span
                        className="
                          text-sm
                          font-medium
                          text-slate-700
                        "
                      >
                        Layer Rumah
                      </span>
                    </div>

                    <span
                      className={`
                        text-xs
                        font-semibold

                        ${
                          showHomes
                            ? 'text-emerald-600'
                            : 'text-slate-400'
                        }
                      `}
                    >
                      {showHomes
                        ? 'ON'
                        : 'OFF'}
                    </span>
                  </button>
                </div>

                {/* ROUTE LEGEND */}
                {selectedHome &&
                  destinations.length >
                    0 && (
                    <div className="flex flex-col gap-2">
                      {destinations
                        .slice(0, 8)
                        .map(
                          (dest) => {
                            const active =
                              selectedId ===
                              dest.id

                            const categoryKey =
                              resolveCategory(
                                dest.category
                              )

                            const categoryMeta =
                              ROUTE_CATEGORIES?.[
                                categoryKey
                              ]

                            const color =
                              categoryMeta?.color ||
                              '#0ea5e9'

                            const label =
                              categoryMeta?.label ||
                              dest.category

                            return (
                              <button
                                key={
                                  dest.id
                                }
                                onClick={() =>
                                  select(
                                    dest.id
                                  )
                                }
                                className={`
                                  flex
                                  items-center
                                  gap-3

                                  w-full

                                  px-3
                                  py-2.5

                                  rounded-xl

                                  transition-all
                                  duration-300

                                  ${
                                    active
                                      ? 'bg-slate-100 shadow-sm'
                                      : 'hover:bg-slate-50'
                                  }
                                `}
                                style={{
                                  opacity:
                                    selectedId &&
                                    !active
                                      ? 0.4
                                      : 1,
                                }}
                              >
                                <span
                                  className="
                                    block
                                    w-8
                                    h-[4px]

                                    rounded-full
                                    flex-shrink-0
                                  "
                                  style={{
                                    background:
                                      color,

                                    boxShadow:
                                      active
                                        ? `0 0 10px ${color}`
                                        : 'none',
                                  }}
                                />

                                <span
                                  className="
                                    text-sm
                                    truncate
                                  "
                                  style={{
                                    color:
                                      active
                                        ? '#0f172a'
                                        : '#64748b',

                                    fontWeight:
                                      active
                                        ? 600
                                        : 400,
                                  }}
                                >
                                  {label}
                                </span>
                              </button>
                            )
                          }
                        )}
                    </div>
                  )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}