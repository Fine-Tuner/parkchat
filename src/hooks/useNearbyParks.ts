import { useQuery } from '@tanstack/react-query'
import { fetchNearbyParks } from '@/utils/parkApi'
import { useMapStore } from '@/stores/mapStore'
import type { GeoPosition } from '@/types'

export function useNearbyParks(position: GeoPosition | null) {
  const setNearbyParks = useMapStore((s) => s.setNearbyParks)

  return useQuery({
    queryKey: ['nearbyParks', position?.lat.toFixed(2), position?.lng.toFixed(2)],
    queryFn: async () => {
      if (!position) return []
      const parks = await fetchNearbyParks(position.lat, position.lng, 3000)
      setNearbyParks(parks)
      return parks
    },
    enabled: !!position,
    staleTime: 1000 * 60 * 2,
  })
}
