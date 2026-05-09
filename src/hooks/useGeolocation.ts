import { useState, useEffect, useRef } from 'react'
import type { GeoPosition } from '@/types'
import { useMapStore } from '@/stores/mapStore'
import { haversineDistance } from '@/utils/haversine'

interface GeolocationState {
  position: GeoPosition | null
  error: string | null
  isLoading: boolean
}

// Suppress GPS updates smaller than this to avoid cascading re-renders from jitter
const MIN_UPDATE_DISTANCE_METERS = 5

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>({
    position: null,
    error: null,
    isLoading: true,
  })
  const setUserPosition = useMapStore((s) => s.setUserPosition)
  const lastPositionRef = useRef<GeoPosition | null>(null)
  const watchIdRef = useRef<number | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({ position: null, error: 'GPS를 지원하지 않아요.', isLoading: false })
      return
    }

    const onSuccess = (pos: GeolocationPosition) => {
      const geoPos: GeoPosition = {
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
      }

      const last = lastPositionRef.current
      if (last) {
        const delta = haversineDistance(last.lat, last.lng, geoPos.lat, geoPos.lng)
        if (delta < MIN_UPDATE_DISTANCE_METERS) return
      }

      lastPositionRef.current = geoPos
      setState({ position: geoPos, error: null, isLoading: false })
      setUserPosition(geoPos)
    }

    const onError = (err: GeolocationPositionError) => {
      setState((prev) => ({ ...prev, error: err.message, isLoading: false }))
    }

    watchIdRef.current = navigator.geolocation.watchPosition(onSuccess, onError, {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 10000,
    })

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current)
      }
    }
  }, [setUserPosition])

  return state
}
