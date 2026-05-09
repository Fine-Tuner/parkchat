import { useState, useEffect, useRef } from 'react'
import type { GeoPosition } from '@/types'
import { useMapStore } from '@/stores/mapStore'

interface GeolocationState {
  position: GeoPosition | null
  error: string | null
  isLoading: boolean
}

export function useGeolocation(): GeolocationState {
  const [state, setState] = useState<GeolocationState>({
    position: null,
    error: null,
    isLoading: true,
  })
  const setUserPosition = useMapStore((s) => s.setUserPosition)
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
