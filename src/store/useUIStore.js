import { create } from 'zustand'

const useUIStore = create((set) => ({
  leftDrawerOpen: false,
  rightDrawerOpen: false,

  searchQuery: '',
  homeSearchQuery: '',

  showCriteria: false,

  toggleLeftDrawer: () =>
    set(s => ({
      leftDrawerOpen: !s.leftDrawerOpen
    })),

  toggleRightDrawer: () =>
    set(s => ({
      rightDrawerOpen: !s.rightDrawerOpen
    })),

  closeAllDrawers: () =>
    set({
      leftDrawerOpen: false,
      rightDrawerOpen: false
    }),

  setSearchQuery: q =>
    set({
      searchQuery: q
    }),

  setHomeSearchQuery: q =>
    set({
      homeSearchQuery: q
    }),

  toggleCriteria: () =>
    set(s => ({
      showCriteria: !s.showCriteria
    })),
}))

export default useUIStore