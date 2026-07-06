import L from 'leaflet'

/**
 * =========================================
 * PULSE ICON (tetap)
 * =========================================
 */
export function createPulseIcon(color) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="16" fill="${color}" fill-opacity="0.15">
        <animate attributeName="r" values="10;18;10" dur="2s" repeatCount="indefinite" />
        <animate attributeName="fill-opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
      </circle>

      <circle cx="20" cy="20" r="8" fill="${color}" fill-opacity="0.9" />
      <circle cx="20" cy="20" r="4" fill="white" fill-opacity="0.95" />
    </svg>
  `

  return L.divIcon({
    html: svg,
    className: 'custom-pulse-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  })
}

/**
 * =========================================
 * HOME ICON (MODERN FOCUS UI)
 * =========================================
 */
export function createHomeIcon({
  isSelected = false,
  isDimmed = false,
}) {
  const stroke = isSelected ? '#67e8f9' : '#475569'
  const fill = isSelected ? '#67e8f9' : '#64748b'

  const opacity = isDimmed ? 0.15 : 1

  const scale = isSelected
    ? 1.35
    : isDimmed
      ? 0.5
      : 1

  const glowOpacity = isSelected ? '0.35' : '0.01'

  const glowStroke = isSelected
    ? 'rgba(103,232,249,0.8)'
    : 'rgba(148,163,184,0.05)'

  const shadow = isSelected
    ? '0 0 32px rgba(103,232,249,0.9)'
    : 'none'

  const svg = `
    <div
      style="
        opacity: ${opacity};
        transform: scale(${scale});
        transition: all .35s ease;
        filter: drop-shadow(${shadow});
      "
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52">

        <!-- GLOW -->
        <circle
          cx="26"
          cy="26"
          r="22"
          fill="rgba(103,232,249,${glowOpacity})"
          stroke="${glowStroke}"
          stroke-width="1.5"
        >
          <animate attributeName="r" values="19;26;19" dur="3s" repeatCount="indefinite" />
        </circle>

        <!-- BASE -->
        <circle
          cx="26"
          cy="26"
          r="15"
          fill="#0b1220"
          stroke="${stroke}"
          stroke-width="${isSelected ? 2.6 : 1.6}"
        />

        <!-- HOUSE -->
        <path
          d="M26 15l11 10v12h-7v-8h-8v8h-7V25l11-10z"
          fill="${fill}"
          fill-opacity="${isSelected ? '1' : '0.65'}"
        />
      </svg>
    </div>
  `

  return L.divIcon({
    html: svg,
    className: `home-icon ${isSelected ? 'active' : ''}`,
    iconSize: [52, 52],
    iconAnchor: [26, 26],
    popupAnchor: [0, -26],
  })
}

/**
 * =========================================
 * FIT BOUNDS
 * =========================================
 */
export function fitMapToBounds(map, homeCoord, destCoord, padding = [80, 80]) {
  const bounds = L.latLngBounds([homeCoord, destCoord])

  map.fitBounds(bounds, {
    padding,
    animate: true,
    duration: 1.2,
  })
}