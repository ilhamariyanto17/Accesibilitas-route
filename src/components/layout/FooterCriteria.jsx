import useHomeStore from '../../store/useHomeStore.js'
import { useRouteSelection } from '../../hooks/useRouteSelection.js'
import useNearbyFacilities from '../../hooks/useNearbyFacilities.js'

import {
  Navigation,
  Accessibility,
  ShieldCheck,
  Ruler,
  Route,
  Wind,
  Thermometer,
  Square,
} from 'lucide-react'

// ========================================
// HELPERS
// ========================================

function getDominantValue(obj = {}) {
  const entries = Object.entries(obj)

  if (!entries.length) {
    return '-'
  }

  entries.sort((a, b) => b[1] - a[1])

  return entries[0][0]
}

// ========================================
// BUILD INDICATORS
// ========================================

function buildIndicators(facility) {
  const classes =
    facility?.classes || {}

  return [
    {
      key: 'trotoar',
      label: 'Trotoar',
      icon: Navigation,
      value: getDominantValue(
        classes.trotoar
      ),
    },

    {
      key: 'ramp',
      label: 'Ramp',
      icon: Accessibility,
      value: getDominantValue(
        classes.ramp
      ),
    },

    {
      key: 'obstruksi',
      label: 'Obstruksi',
      icon: ShieldCheck,
      value: getDominantValue(
        classes.obstruksi
      ),
    },

    {
      key: 'paving',
      label: 'Guiding Block',
      icon: Square,
      value: getDominantValue(
        classes.paving
      ),
    },

    {
      key: 'lebar',
      label: 'Lebar Jalan',
      icon: Ruler,
      value: getDominantValue(
        classes.lebar
      ),
    },

    {
      key: 'kondisi',
      label: 'Kondisi Jalan',
      icon: Route,
      value: getDominantValue(
        classes.kondisi
      ),
    },

    {
      key: 'polusi',
      label: 'Kualitas Udara',
      icon: Wind,
      value: getDominantValue(
        classes.polusi
      ),
    },

    {
      key: 'uhi',
      label: 'Suhu Lingkungan',
      icon: Thermometer,
      value: getDominantValue(
        classes.uhi
      ),
    },
  ]
}

// ========================================
// COMPONENT
// ========================================

export default function FooterCriteria() {
  const { selectedHome } =
    useHomeStore()

  const { selectedId } =
    useRouteSelection()

  if (!selectedHome) {
    return null
  }

  const facilities =
    useNearbyFacilities(
      selectedHome,
      selectedId
    )

  const facility =
    facilities.find(
      (f) => f.id === selectedId
    )

  if (!facility) {
    return null
  }

  const indicators =
    buildIndicators(
      facility
    )

  return (
    <footer className="px-3 pb-3 mt-[10px]">
      <div
        className="
          rounded-b-[24px]
          border border-t-0
          overflow-hidden
        "
        style={{
          background:
            'rgba(255,255,255,0.74)',

          borderColor:
            'rgba(226,232,240,0.8)',

          backdropFilter:
            'blur(18px)',

          boxShadow:
            '0 10px 30px rgba(15,23,42,0.06)',
        }}
      >
        {/* HEADER */}
        <div className="px-4 pt-3 pb-2">
          <p className="text-sm font-semibold text-slate-700">
            Kriteria Jalur
          </p>

          <p className="text-xs text-slate-400 mt-0.5">
            {facility.name}
          </p>
        </div>

        {/* ITEMS */}
        <div className="overflow-x-auto pb-3">
          <div className="flex items-center gap-3 px-4 w-max">
            {indicators.map(
              (item) => {
                const Icon =
                  item.icon

                return (
                  <div
                    key={item.key}
                    className="
                      w-[220px]
                      flex-shrink-0
                      rounded-xl
                      border
                      px-3 py-3
                    "
                    style={{
                      background:
                        'rgba(255,255,255,0.78)',

                      borderColor:
                        'rgba(226,232,240,0.8)',
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="
                          w-9 h-9
                          rounded-lg
                          flex items-center
                          justify-center
                          flex-shrink-0
                        "
                        style={{
                          background:
                            'rgba(14,165,233,0.08)',
                        }}
                      >
                        <Icon
                          size={16}
                          className="text-sky-500"
                        />
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          {item.label}
                        </p>

                        <p className="text-[11px] text-slate-400">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              }
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}