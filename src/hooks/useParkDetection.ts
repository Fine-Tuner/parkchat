import { useMemo } from 'react'
import type { Park, GeoPosition } from '@/types'

const PARK_THRESHOLD_METERS = 1000

/** Returns the nearest park within 1km, or null if none. */
export function useParkDetection(
  position: GeoPosition | null,
  parks: Park[],
): Park | null {
  return useMemo(() => {
    if (!position || parks.length === 0) return null
    return parks.find((p) => p.distance <= PARK_THRESHOLD_METERS) ?? null
  }, [position, parks])
}
