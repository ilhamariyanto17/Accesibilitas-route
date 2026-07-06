import { useState } from 'react'

import {
  Layers3,
  Map,
  Satellite,
  Mountain,
  Moon,
  Sun,
  X,
  ChevronDown,
} from 'lucide-react'

import useMapStore
  from '../../store/useMapStore.js'

const geoLayers = [
  {
    key: 'semarang',
    label: 'Semarang Tengah',
  },

  {
    key: 'jetis',
    label: 'Jetis',
  },

  {
    key: 'sumurBandung',
    label: 'Sumur Bandung',
  },
]

const baseMaps = [
  {
    mode: 'osm',
    label: 'OpenStreetMap',
    Icon: Map,
  },

  {
    mode: 'satellite',
    label: 'Satelit',
    Icon: Satellite,
  },

  {
    mode: 'terrain',
    label: 'Terrain',
    Icon: Mountain,
  },

  {
    mode: 'dark',
    label: 'Dark',
    Icon: Moon,
  },

  {
    mode: 'light',
    label: 'Light',
    Icon: Sun,
  },
]

export default function LayerSwitcher() {
  const [showBasemap, setShowBasemap] =
    useState(false)

  const [showPedestrian, setShowPedestrian] =
    useState(false)

  const {
    tileMode,
    setTileMode,

    activeLayers,
    toggleLayer,
  } = useMapStore()

  return (
    <>
      {/* ===================================== */}
      {/* BASEMAP */}
      {/* ===================================== */}

      <div
        className="
          absolute
          bottom-6
          left-4
          z-[9999]
        "
      >
        <button
          onClick={() =>
            setShowBasemap(
              !showBasemap
            )
          }
          className="
            flex
            items-center
            gap-2

            px-4
            py-3

            rounded-2xl

            bg-white/95
            backdrop-blur-xl

            border
            border-slate-200

            shadow-xl

            hover:scale-105

            transition-all
            duration-300
          "
        >
          {showBasemap ? (
            <X size={18} />
          ) : (
            <Layers3 size={18} />
          )}

          <span
            className="
              text-sm
              font-medium
              text-slate-700
            "
          >
            Basemap
          </span>
        </button>

        {/* POPUP */}
        <div
          className={`
            absolute
            bottom-16
            left-0

            transition-all
            duration-300

            ${
              showBasemap
                ? 'opacity-100 translate-y-0 pointer-events-auto'
                : 'opacity-0 translate-y-4 pointer-events-none'
            }
          `}
        >
          <div
            className="
              w-[300px]

              bg-white/95
              backdrop-blur-xl

              border
              border-slate-200

              rounded-2xl

              shadow-2xl

              overflow-hidden
            "
          >
            <div
              className="
                px-4
                py-3

                border-b
                border-slate-200
              "
            >
              <h3
                className="
                  text-sm
                  font-semibold
                  text-slate-800
                "
              >
                Pilih Basemap
              </h3>
            </div>

            <div
              className="
                p-3

                grid
                grid-cols-2
                gap-2
              "
            >
              {baseMaps.map(
                ({
                  mode,
                  label,
                  Icon,
                }) => {
                  const active =
                    tileMode === mode

                  return (
                    <button
                      key={mode}
                      onClick={() => {
                        setTileMode(
                          mode
                        )

                        setShowBasemap(
                          false
                        )
                      }}
                      className={`
                        flex
                        flex-col
                        items-center
                        justify-center

                        gap-2

                        p-3

                        rounded-xl

                        border

                        transition-all
                        duration-300

                        ${
                          active
                            ? `
                              border-sky-500
                              bg-sky-50
                              text-sky-700
                              shadow-sm
                            `
                            : `
                              border-slate-200
                              hover:bg-slate-50
                            `
                        }
                      `}
                    >
                      <Icon
                        size={20}
                      />

                      <span
                        className="
                          text-xs
                          font-medium
                          text-center
                        "
                      >
                        {label}
                      </span>
                    </button>
                  )
                }
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ===================================== */}
      {/* JALAN PEDESTRIAN */}
      {/* ===================================== */}

      <div
        className="
          absolute
          top-4
          right-4
          z-[9999]
        "
      >
        <div
          className="
            w-[260px]

            bg-white/90
            backdrop-blur-xl

            border
            border-slate-200/80

            rounded-2xl

            shadow-xl

            overflow-hidden
          "
        >
          {/* HEADER */}
          <button
            onClick={() =>
              setShowPedestrian(
                !showPedestrian
              )
            }
            className="
              w-full

              px-4
              py-3

              flex
              items-center
              justify-between

              hover:bg-slate-50

              transition-all
            "
          >
            <div
              className="
                flex
                items-center
                gap-2
              "
            >
              <Layers3
                size={16}
              />

              <span
                className="
                  text-sm
                  font-semibold
                  text-slate-800
                "
              >
                Jalan Pedestrian
              </span>
            </div>

            <ChevronDown
              size={16}
              className={`
                transition-transform
                duration-300

                ${
                  showPedestrian
                    ? 'rotate-180'
                    : ''
                }
              `}
            />
          </button>

          {/* CONTENT */}
          <div
            className={`
              overflow-hidden
              transition-all
              duration-300

              ${
                showPedestrian
                  ? 'max-h-[400px]'
                  : 'max-h-0'
              }
            `}
          >
            <div
              className="
                border-t
                border-slate-200

                p-2

                space-y-1
              "
            >
              {geoLayers.map(
                (layer) => (
                  <label
                    key={layer.key}
                    className="
                      flex
                      items-center
                      justify-between

                      px-3
                      py-2.5

                      rounded-xl

                      hover:bg-slate-50

                      cursor-pointer

                      transition-all
                    "
                  >
                    <span
                      className="
                        text-sm
                        text-slate-700
                      "
                    >
                      {layer.label}
                    </span>

                    <input
                      type="checkbox"
                      checked={
                        activeLayers[
                          layer.key
                        ]
                      }
                      onChange={() =>
                        toggleLayer(
                          layer.key
                        )
                      }
                      className="
                        w-4
                        h-4

                        accent-sky-500
                      "
                    />
                  </label>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}