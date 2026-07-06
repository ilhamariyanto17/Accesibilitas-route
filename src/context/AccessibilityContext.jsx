import { createContext, useContext } from 'react'
import { useAccessibilityData } from '../hooks/useAccessibilityData.js'
import { useRouteSelection } from '../hooks/useRouteSelection.js'

const AccessibilityContext = createContext(null)

export function AccessibilityProvider({ children }) {
  const accessibilityData = useAccessibilityData()
  const routeSelection    = useRouteSelection()

  return (
    <AccessibilityContext.Provider value={{ ...accessibilityData, ...routeSelection }}>
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibilityContext() {
  const ctx = useContext(AccessibilityContext)
  if (!ctx) throw new Error('useAccessibilityContext must be inside AccessibilityProvider')
  return ctx
}
