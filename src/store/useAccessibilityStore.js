import { create } from 'zustand'
import accessibilityData from '../data/accessibility.json'

const useAccessibilityStore = create((set) => ({
  data:          accessibilityData,
  liveIndicators: null,
  liveScore:     0,

  setLive: (indicators, score) => set({ liveIndicators: indicators, liveScore: score }),
  resetLive: () => set({ liveIndicators: null, liveScore: 0 }),

  getForRoute: (id) => accessibilityData[id] ?? null,
}))

export default useAccessibilityStore
