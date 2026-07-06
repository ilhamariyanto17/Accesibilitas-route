import AccessibilityScore from './AccessibilityScore.jsx'
import AccessibilityIndicators from './AccessibilityIndicators.jsx'
import AccessibilityStatus from './AccessibilityStatus.jsx'
import AccessibilityTips from './AccessibilityTips.jsx'
import RouteAnimation from '../route/RouteAnimation.jsx'
import RouteStatus from '../route/RouteStatus.jsx'

export default function LiveAccessibilityTracker() {
  return (
    <div className="flex flex-col gap-3 h-full overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
      <AccessibilityScore />
      <RouteAnimation />
      <RouteStatus />
      <AccessibilityStatus />
      <AccessibilityIndicators />
      <AccessibilityTips />
    </div>
  )
}
