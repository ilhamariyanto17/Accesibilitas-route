import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import {
  Navigation,
  Clock,
  MapPin,
  X,
} from 'lucide-react'

import {
  useRouteSelection,
} from '../../hooks/useRouteSelection.js'

import {
  getDestination,
} from '../../services/routeService.js'

export default function RouteDetails() {
  const {
    selectedId,
    clear,
  } = useRouteSelection()

  const dest =
    selectedId
      ? getDestination(
          selectedId
        )
      : null

  return (
    <AnimatePresence>
      {dest && (
        <motion.div
          key={dest.id}
          initial={{
            opacity: 0,
            y: -10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -10,
          }}
          transition={{
            duration: 0.25,
          }}
          className="
            relative
            overflow-hidden

            rounded-3xl
            border

            p-4

            backdrop-blur-xl

            shadow-[0_10px_30px_rgba(15,23,42,0.06)]
          "
          style={{
            background:
              'rgba(255,255,255,0.78)',

            border:
              '1px solid rgba(226,232,240,0.8)',
          }}
        >

          {/* TOP ACCENT */}
          <div
            className="
              absolute
              top-0
              left-0
              right-0
              h-[3px]
            "
            style={{
              background:
                dest.color,
            }}
          />

          {/* GLOW */}
          <div
            className="
              absolute
              -top-10
              -right-10
              w-28
              h-28
              rounded-full
              blur-3xl
              pointer-events-none
            "
            style={{
              background:
                `${dest.color}20`,
            }}
          />

          <div
            className="
              relative
              z-10

              flex
              items-start
              justify-between
              gap-3
            "
          >

            {/* LEFT */}
            <div
              className="
                flex-1
                min-w-0
              "
            >

              {/* CATEGORY */}
              <p
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.18em]
                  font-medium
                  mb-1
                "
                style={{
                  color:
                    dest.color,
                }}
              >
                {dest.category}
              </p>

              {/* TITLE */}
              <p
                className="
                  text-sm
                  font-semibold
                  text-slate-700
                  leading-snug
                  truncate
                "
              >
                {dest.name}
              </p>

              {/* META */}
              <div
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-2
                  mt-3
                "
              >

                {/* DISTANCE */}
                <div
                  className="
                    flex
                    items-center
                    gap-1.5

                    px-2.5
                    py-1.5

                    rounded-xl
                    border

                    bg-white/70
                  "
                  style={{
                    border:
                      '1px solid rgba(226,232,240,0.7)',
                  }}
                >
                  <Navigation
                    size={12}
                    style={{
                      color:
                        dest.color,
                    }}
                  />

                  <span
                    className="
                      text-[11px]
                      text-slate-600
                      font-medium
                    "
                  >
                    {dest.distanceLabel}
                  </span>
                </div>

                {/* TIME */}
                <div
                  className="
                    flex
                    items-center
                    gap-1.5

                    px-2.5
                    py-1.5

                    rounded-xl
                    border

                    bg-white/70
                  "
                  style={{
                    border:
                      '1px solid rgba(226,232,240,0.7)',
                  }}
                >
                  <Clock
                    size={12}
                    style={{
                      color:
                        dest.color,
                    }}
                  />

                  <span
                    className="
                      text-[11px]
                      text-slate-600
                      font-medium
                    "
                  >
                    {dest.timeLabel}
                  </span>
                </div>

                {/* ROUTE */}
                <div
                  className="
                    flex
                    items-center
                    gap-1.5

                    px-2.5
                    py-1.5

                    rounded-xl
                    border

                    bg-white/70

                    min-w-0
                    flex-1
                  "
                  style={{
                    border:
                      '1px solid rgba(226,232,240,0.7)',
                  }}
                >
                  <MapPin
                    size={12}
                    className="
                      text-slate-400
                      flex-shrink-0
                    "
                  />

                  <span
                    className="
                      text-[11px]
                      text-slate-500
                      truncate
                    "
                  >
                    {dest.routeVia}
                  </span>
                </div>
              </div>
            </div>

            {/* CLOSE */}
            <button
              onClick={clear}
              className="
                flex-shrink-0

                w-8
                h-8

                rounded-xl

                border

                flex
                items-center
                justify-center

                transition-all
                duration-200

                hover:scale-105
              "
              style={{
                background:
                  'rgba(255,255,255,0.72)',

                border:
                  '1px solid rgba(226,232,240,0.8)',

                color:
                  'rgb(100 116 139)',
              }}
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}