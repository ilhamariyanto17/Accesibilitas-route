import L from 'leaflet'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

import {
  HeartPulse,
  Landmark,
  ShoppingCart,
  GraduationCap,
  Church,
  MapPin,
  Dumbbell,
  Building2,
  Store,
} from 'lucide-react'

/**
 * =========================================
 * SMART NORMALIZER
 * =========================================
 */
function normalizeCategory(category) {
  const c = (category || '')
    .toLowerCase()
    .trim()

  /**
   * KESEHATAN
   */
  if (
    c.includes('health') ||
    c.includes('kesehatan') ||
    c.includes('rs') ||
    c.includes('hospital')
  ) {
    return 'health'
  }

  /**
   * PERBANKAN
   */
  if (
    c.includes('bank') ||
    c.includes('atm') ||
    c.includes('finance') ||
    c.includes('perbankan')
  ) {
    return 'banking'
  }

  /**
   * MARKET
   */
  if (
    c.includes('market') ||
    c.includes('pasar') ||
    c.includes('shop') ||
    c.includes('toko')
  ) {
    return 'market'
  }

  /**
   * PERDAGANGAN JASA
   */
  if (
    c.includes('trade_service') ||
    c.includes('perdagangan') ||
    c.includes('jasa')
  ) {
    return 'trade_service'
  }

  /**
   * INSTANSI PEMERINTAH
   */
  if (
    c.includes('government') ||
    c.includes('pemerintah') ||
    c.includes('instansi')
  ) {
    return 'government'
  }

  /**
   * PENDIDIKAN
   */
  if (
    c.includes('educ') ||
    c.includes('sekolah') ||
    c.includes('school') ||
    c.includes('pendidikan') ||
    c.includes('kampus') ||
    c.includes('university')
  ) {
    return 'education'
  }

  /**
   * PERIBADATAN
   */
  if (
    c.includes('worship') ||
    c.includes('ibadah') ||
    c.includes('relig') ||
    c.includes('masjid') ||
    c.includes('gereja') ||
    c.includes('church') ||
    c.includes('temple') ||
    c.includes('peribadatan')
  ) {
    return 'worship'
  }

  /**
   * REKREASI & OLAHRAGA
   */
  if (
    c.includes('rekreasi') ||
    c.includes('olahraga') ||
    c.includes('sport') ||
    c.includes('recreation')
  ) {
    return 'recreation_sport'
  }

  return 'unknown'
}

/**
 * =========================================
 * ICON MAP
 * =========================================
 */
const iconMap = {
  health: HeartPulse,
  banking: Landmark,
  market: ShoppingCart,
  trade_service: Store,
  government: Building2,
  education: GraduationCap,
  worship: Church,
  recreation_sport: Dumbbell,
  unknown: MapPin,
}

/**
 * =========================================
 * CATEGORY ICON
 * =========================================
 */
export function createCategoryIcon(
  category,
  color = '#22C55E'
) {
  const safeCategory =
    normalizeCategory(category)

  const Icon =
    iconMap[safeCategory] ||
    MapPin

  const html =
    renderToStaticMarkup(
      React.createElement(
        'div',
        {
          style: {
            width: 44,
            height: 44,

            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',

            borderRadius: '50%',

            background: color,

            border:
              '2px solid #ffffff',

            boxShadow:
              '0 6px 16px rgba(0,0,0,0.25)',

            color: '#ffffff',
          },
        },

        React.createElement(
          Icon,
          {
            size: 18,
            strokeWidth: 2,
            color: 'currentColor',
          }
        )
      )
    )

  return L.divIcon({
    html,
    className:
      'custom-category-icon',
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  })
}