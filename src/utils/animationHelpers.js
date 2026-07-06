export const lerp = (a, b, t) => a + (b - a) * t

export const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

export const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2

export const easeOutQuart = (t) => 1 - (1 - t) ** 4

/**
 * Given a 0–1 progress value, interpolate through an array of [lat,lng] points
 * and return the subset of points visible so far plus the partial last segment.
 */
export function interpolatePolyline(points, progress) {
  if (!points?.length) return []
  if (progress <= 0) return [points[0]]
  if (progress >= 1) return points

  const totalSegs = points.length - 1
  const totalProg = progress * totalSegs
  const segIdx    = Math.floor(totalProg)
  const segFrac   = easeOutQuart(totalProg - segIdx)

  const visible = points.slice(0, segIdx + 1)

  if (segIdx < totalSegs) {
    const a = points[segIdx]
    const b = points[segIdx + 1]
    visible.push([
      lerp(a[0], b[0], segFrac),
      lerp(a[1], b[1], segFrac),
    ])
  }
  return visible
}

/**
 * Animate an indicator value with noise, stabilising towards target as
 * progress approaches 1.
 */
export function liveIndicatorValue(baseValue, progress, seed) {
  const noise = Math.sin(Date.now() * 0.004 + seed) * 10 * (1 - progress)
  return clamp(Math.round(baseValue + noise), 5, 100)
}
