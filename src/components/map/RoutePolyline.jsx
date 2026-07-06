import { Polyline } from 'react-leaflet'

import {
  useEffect,
  useState,
  useMemo,
} from 'react'

import useRouteStore from '../../store/useRouteStore.js'
import useHomeStore from '../../store/useHomeStore.js'

import { getRoute } from '../../routing/getRoute.js'

import {
  ROUTE_WEIGHT,
  ROUTE_WEIGHT_INACTIVE,
  ROUTE_OPACITY_INACTIVE,
  ROUTE_CATEGORIES,
  ROUTE_CATEGORY_ALIAS,
} from '../../constants/mapConfig.js'

function getRouteColor(destination) {
  const raw = destination?.category

  const normalized =
    ROUTE_CATEGORY_ALIAS?.[raw] || raw

  return (
    ROUTE_CATEGORIES?.[normalized]?.color ||
    '#3b82f6'
  )
}

function normalizeCoords(route) {
  const coords = route?.coords || []

  if (!Array.isArray(coords)) {
    return []
  }

  return coords
    .filter(
      (coord) =>
        Array.isArray(coord) &&
        coord.length >= 2 &&
        Number.isFinite(coord[0]) &&
        Number.isFinite(coord[1])
    )
    .map(([lng, lat]) => [
      lat,
      lng,
    ])
}

export default function RoutePolyline({
  destination,
}) {
  const {
    selectedId,
    animProgress,
  } = useRouteStore()

  const {
    selectedHome,
  } = useHomeStore()

  const [coords, setCoords] =
    useState([])

  const [ready, setReady] =
    useState(false)

  const isActive =
    selectedId === destination?.id

  const hasSelection =
    !!selectedId

  useEffect(() => {
    let ignore = false

    function loadRoute() {
      if (
        !selectedHome ||
        !destination
      ) {
        setCoords([])
        setReady(false)
        return
      }

      setReady(false)

      try {
        const region =
          destination?.region ||
          selectedHome?.region

        const start = {
          lat:
            selectedHome?.lat ??
            selectedHome?.latitude,

          lng:
            selectedHome?.lng ??
            selectedHome?.longitude,
        }

        const end = {
          lat:
            destination?.lat ??
            destination?.latitude,

          lng:
            destination?.lng ??
            destination?.longitude,
        }

        const result =
          getRoute(
            start,
            end,
            region
          )

        if (ignore) return

        if (!result?.coords) {
          setCoords([])
          return
        }

        setCoords(
          normalizeCoords(result)
        )
      } catch (err) {
        console.error(
          'GRAPH ROUTE ERROR:',
          err
        )

        if (!ignore) {
          setCoords([])
        }
      } finally {
        if (!ignore) {
          setReady(true)
        }
      }
    }

    loadRoute()

    return () => {
      ignore = true
    }
  }, [
    destination,
    selectedHome,
  ])

  const safeProgress =
    useMemo(() => {
      if (
        typeof animProgress !==
        'number'
      ) {
        return 1
      }

      return Math.min(
        1,
        Math.max(
          0,
          animProgress
        )
      )
    }, [animProgress])

  if (!ready) return null

  if (coords.length < 2) {
    return null
  }

  const color =
    getRouteColor(destination)

  /**
   * =====================================
   * BELUM ADA YANG DIPILIH
   * =====================================
   */
if (!hasSelection) {
  return (
    <>
      {/* Glow */}
      <Polyline
        positions={coords}
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT_INACTIVE + 6,
          opacity: 0.35,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />

      {/* Route */}
      <Polyline
        positions={coords}
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT_INACTIVE + 1,
          opacity: 0.85,
          lineCap: 'round',
          lineJoin: 'round',
          dashArray: '8 12',
        }}
      />
    </>
  )
}

  /**
   * =====================================
   * ROUTE TIDAK AKTIF
   * =====================================
   */
  if (!isActive) {
  return (
    <>
      <Polyline
        positions={coords}
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT_INACTIVE + 4,
          opacity: 0.2,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />

      <Polyline
        positions={coords}
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT_INACTIVE,
          opacity: 0.45,
          lineCap: 'round',
          lineJoin: 'round',
          dashArray: '8 12',
        }}
      />
    </>
  )
}
  /**
   * =====================================
   * ROUTE AKTIF
   * =====================================
   */
  const cutIndex =
    Math.max(
      2,
      Math.floor(
        coords.length *
          safeProgress
      )
    )

  const animatedCoords =
    coords.slice(
      0,
      cutIndex
    )

  if (
    animatedCoords.length < 2
  ) {
    return null
  }

  return (
    <>
      {/* Outer Glow */}
      <Polyline
        positions={
          animatedCoords
        }
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT + 10,
          opacity: 0.15,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />

      {/* Inner Glow */}
      <Polyline
        positions={
          animatedCoords
        }
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT + 5,
          opacity: 0.3,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />

      {/* Main Route - FULL LINE */}
      <Polyline
        positions={
          animatedCoords
        }
        pathOptions={{
          color,
          weight:
            ROUTE_WEIGHT,
          opacity: 1,
          lineCap: 'round',
          lineJoin: 'round',
        }}
      />
    </>
  )
  
}