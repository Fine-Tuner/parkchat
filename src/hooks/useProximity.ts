import { useMemo } from 'react'
import { haversineDistance, getProximityState, ProximityState } from '@/utils/haversine'
import type { Footprint, GeoPosition } from '@/types'

export interface FootprintWithProximity extends Footprint {
  distance: number
  proximityState: ProximityState
}

export function useProximity(
  footprints: Footprint[],
  userPosition: GeoPosition | null,
): FootprintWithProximity[] {
  return useMemo(() => {
    return footprints.map((f) => {
      const distance = userPosition
        ? haversineDistance(userPosition.lat, userPosition.lng, f.lat, f.lng)
        : Infinity
      return { ...f, distance, proximityState: getProximityState(distance) }
    })
  }, [footprints, userPosition])
}
