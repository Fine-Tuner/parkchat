import { create } from 'zustand'
import type { Park, GeoPosition } from '@/types'

interface MapState {
  userPosition: GeoPosition | null
  currentPark: Park | null
  nearbyParks: Park[]
  setUserPosition: (pos: GeoPosition) => void
  setCurrentPark: (park: Park | null) => void
  setNearbyParks: (parks: Park[]) => void
}

export const useMapStore = create<MapState>()((set) => ({
  userPosition: null,
  currentPark: null,
  nearbyParks: [],
  setUserPosition: (pos) => set({ userPosition: pos }),
  setCurrentPark: (park) => set({ currentPark: park }),
  setNearbyParks: (parks) => set({ nearbyParks: parks }),
}))
