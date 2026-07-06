import { create } from 'zustand'

const useRouteStore = create((set) => ({
  selectedId:    null,
  animProgress:  0,       // 0–1
  isAnimating:   false,
  animDone:      false,

  selectRoute:   (id) => set({ selectedId: id, animProgress: 0, isAnimating: true, animDone: false }),
  clearRoute:    ()   => set({ selectedId: null, animProgress: 0, isAnimating: false, animDone: false }),
  setProgress:   (v)  => set({ animProgress: v }),
  setAnimating:  (v)  => set({ isAnimating: v }),
  setAnimDone:   ()   => set({ isAnimating: false, animDone: true, animProgress: 1 }),
}))

export default useRouteStore
// import { create } from 'zustand'

// const useRouteStore = create((set) => ({
//   selectedId: null,
//   animProgress: 0,

//   setSelectedId: (id) =>
//     set({
//       selectedId: id,
//       animProgress: 0,
//     }),

//   setAnimProgress: (p) =>
//     set({ animProgress: p }),
// }))

// export default useRouteStore