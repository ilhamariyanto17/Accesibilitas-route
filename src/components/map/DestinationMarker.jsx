import {
  Marker,
  Popup,
  Tooltip,
} from 'react-leaflet'

import { useMemo } from 'react'

import { createCategoryIcon }
  from './icons/categoryIcons'

import {
  useRouteSelection,
} from '../../hooks/useRouteSelection.js'

import useHomeStore
  from '../../store/useHomeStore.js'

// import {
//   calculateDistance,
//   formatDistance,
//   estimateTime,
// } from '../../utils/distanceHelpers.js'
import {
  formatDistance,
  estimateTimeMinutes,
} from '../../utils/distanceUtils.js'
import {
  ROUTE_CATEGORIES,
  ROUTE_CATEGORY_ALIAS,
} from '../../constants/mapConfig.js'

export default function DestinationMarker({
  destination,
}) {
  const {
    selectedId,
    select,
  } = useRouteSelection()

  const {
    selectedHome,
  } = useHomeStore()

  const isActive =
    selectedId === destination?.id

  const hasSelection =
    Boolean(selectedId)

  /**
   * =====================================
   * CATEGORY NORMALIZATION
   * =====================================
   */
  const rawCategory =
    String(
      destination?.category || ''
    )
      .trim()
      .toLowerCase()

  const normalizedCategory =
    ROUTE_CATEGORY_ALIAS[
      destination?.category
    ] ||
    ROUTE_CATEGORY_ALIAS[
      rawCategory
    ] ||
    rawCategory

  /**
   * =====================================
   * COLOR
   * =====================================
   */
  let markerColor =
    ROUTE_CATEGORIES[
      normalizedCategory
    ]?.color || '#64748b'

  /**
   * Jika ada fasum dipilih,
   * marker lain dibuat abu-abu
   */
  if (
    hasSelection &&
    !isActive
  ) {
    markerColor = '#64748b'
  }

  /**
   * =====================================
   * ICON
   * =====================================
   */
  const icon = useMemo(
    () =>
      createCategoryIcon(
        normalizedCategory,
        markerColor
      ),
    [
      normalizedCategory,
      markerColor,
      isActive,
    ]
  )

  /**
   * =====================================
   * DISTANCE
   * =====================================
   */
  // const distanceKm =
  //   selectedHome
  //     ? calculateDistance(
  //         selectedHome.lat,
  //         selectedHome.lng,
  //         destination.lat,
  //         destination.lng
  //       )
  //     : 0

  const distanceValue =
  destination.routeDistance ||
  destination.distance ||
  0

const distanceLabel =
  formatDistance(distanceValue)

const timeLabel =
  estimateTimeMinutes(distanceValue)

  // const distanceLabel =
  //   formatDistance(distanceKm)

  // const timeLabel =
  //   estimateTime(distanceKm)

  return (
    <Marker
      key={`${destination.id}-${markerColor}`}
      position={[
        destination.lat,
        destination.lng,
      ]}
      icon={icon}
      eventHandlers={{
        click: () =>
          select(destination.id),
      }}
    >
      {/* ========================= */}
      {/* TOOLTIP HOVER */}
      {/* ========================= */}

      {!isActive && (
        <Tooltip
          direction="top"
          offset={[0, -18]}
          opacity={1}
          className="smart-tooltip"
        >
          <div className="smart-tooltip-content">
            <p className="smart-tooltip-title">
              {destination.shortName ||
                destination.name}
            </p>

            <div className="smart-tooltip-meta">
              <span>
                {distanceLabel}
              </span>

              <span>•</span>

              <span>
                {timeLabel}
              </span>
            </div>
          </div>
        </Tooltip>
      )}

      {/* ========================= */}
      {/* ACTIVE TOOLTIP */}
      {/* ========================= */}

      {isActive && (
        <Tooltip
          permanent
          direction="top"
          offset={[0, -24]}
          opacity={1}
          className="smart-tooltip-active"
        >
          <div
            className="smart-tooltip-content"
            style={{
              borderColor:
                markerColor,
            }}
          >
            <p className="smart-tooltip-title">
              {destination.name}
            </p>

            <div className="smart-tooltip-meta">
              <span>
                {distanceLabel}
              </span>

              <span>•</span>

              <span>
                {timeLabel}
              </span>
            </div>
          </div>
        </Tooltip>
      )}

      {/* ========================= */}
      {/* POPUP */}
      {/* ========================= */}

      <Popup className="custom-popup">
        <div
          style={{
            background: '#0d1528',
            color: '#fff',
            padding: '10px 14px',
            borderRadius: 10,
            minWidth: 220,
          }}
        >
          <p
            style={{
              fontWeight: 700,
              fontSize: 12,
              margin: '0 0 4px',
              color: markerColor,
            }}
          >
            {destination.category}
          </p>

          <p
            style={{
              fontSize: 13,
              fontWeight: 600,
              marginBottom: 4,
            }}
          >
            {destination.name}
          </p>

          <p
            style={{
              fontSize: 11,
              opacity: 0.5,
            }}
          >
            {destination.address}
          </p>

          <div
            style={{
              marginTop: 10,
              paddingTop: 10,
              borderTop:
                '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              gap: 10,
              fontSize: 11,
              color:
                'rgba(255,255,255,0.7)',
            }}
          >
            <span>
              📍 {distanceLabel}
            </span>

            <span>
              ⏱ {timeLabel}
            </span>
          </div>
        </div>
      </Popup>
    </Marker>
  )
}