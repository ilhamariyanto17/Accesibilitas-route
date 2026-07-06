import { motion } from 'framer-motion'

import LiveAccessibilityTracker
  from '../accessibility/LiveAccessibilityTracker.jsx'

import AccessibilityChart
  from '../charts/AccessibilityChart.jsx'

import TrafficChart
  from '../charts/TrafficChart.jsx'

import GreeneryChart
  from '../charts/GreeneryChart.jsx'

import RouteDetails
  from '../route/RouteDetails.jsx'

import {
  useRouteSelection,
} from '../../hooks/useRouteSelection.js'

export default function SidebarRight() {
  const { selectedId } =
    useRouteSelection()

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
        flex-shrink-0
      "
    >
      <div
        className="
          flex-1
          min-h-0
          overflow-y-auto
          pr-1
        "
        style={{
          scrollbarWidth: 'none',
        }}
      >
        <motion.div
          initial={{
            opacity: 0,
            x: 16,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.4,
          }}
          className="
            flex
            flex-col
            gap-3
            pb-4
          "
        >

          {/* =====================================
              ROUTE DETAILS
          ===================================== */}
          {selectedId && (
            <RouteDetails />
          )}

          {/* =====================================
              LIVE TRACKER
          ===================================== */}
          <LiveAccessibilityTracker />

          {/* =====================================
              CHARTS
          ===================================== */}
          {selectedId && (
            <>
              <AccessibilityChart />

              <TrafficChart />

              <GreeneryChart />
            </>
          )}

          {/* =====================================
              EMPTY STATE
          ===================================== */}
          {!selectedId && (
            <div
              className="
                rounded-3xl
                border
                p-6
                flex
                flex-col
                items-center
                justify-center
                text-center
                gap-3
                backdrop-blur-md
              "
              style={{
                background:
                  `
                    linear-gradient(
                      180deg,
                      rgba(255,255,255,0.75),
                      rgba(245,248,252,0.6)
                    )
                  `,

                borderColor:
                  'rgba(15,23,42,0.08)',

                minHeight: 220,

                boxShadow:
                  '0 10px 30px rgba(15,23,42,0.06)',
              }}
            >
              <span
                className="text-4xl"
                style={{
                  opacity: 0.25,
                }}
              >
                ♿
              </span>

              <p
                className="
                  text-xs
                  leading-relaxed
                "
                style={{
                  color:
                    'rgba(15,23,42,0.45)',
                }}
              >
                Pilih rute di peta
                atau daftar kiri
                untuk memulai
                analisis aksesibilitas
                secara real-time
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </aside>
  )
}