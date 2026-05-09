import { useEffect, useRef, useState } from 'react'
import { useMapStore } from '@/stores/mapStore'

let sdkPromise: Promise<void> | null = null

function loadKakaoSDK(appKey: string): Promise<void> {
  if (sdkPromise) return sdkPromise
  sdkPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${appKey}&libraries=services&autoload=false`
    script.onload = () => kakao.maps.load(resolve)
    script.onerror = () => reject(new Error('Kakao Maps SDK load failed'))
    document.head.appendChild(script)
  })
  return sdkPromise
}

interface MapContainerProps {
  children?: (map: kakao.maps.Map) => React.ReactNode
  onMapReady?: (map: kakao.maps.Map) => void
}

export function MapContainer({ children, onMapReady }: MapContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<kakao.maps.Map | null>(null)
  const userPosition = useMapStore((s) => s.userPosition)
  const appKey = import.meta.env.VITE_KAKAO_APP_KEY

  useEffect(() => {
    if (!containerRef.current || !appKey) return
    let mounted = true

    loadKakaoSDK(appKey).then(() => {
      if (!mounted || !containerRef.current) return

      const center = userPosition
        ? new kakao.maps.LatLng(userPosition.lat, userPosition.lng)
        : new kakao.maps.LatLng(37.5665, 126.9780)

      const m = new kakao.maps.Map(containerRef.current, { center, level: 3 })
      m.addControl(new kakao.maps.ZoomControl(), kakao.maps.ControlPosition.TOPRIGHT)
      setMap(m)
      onMapReady?.(m)
    }).catch(console.error)

    return () => { mounted = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appKey])

  useEffect(() => {
    if (!map || !userPosition) return
    map.panTo(new kakao.maps.LatLng(userPosition.lat, userPosition.lng))
  }, [map, userPosition?.lat, userPosition?.lng])

  useEffect(() => {
    if (!map || !userPosition) return
    const circle = new kakao.maps.Circle({
      center: new kakao.maps.LatLng(userPosition.lat, userPosition.lng),
      radius: 8,
      strokeWeight: 2,
      strokeColor: '#3b82f6',
      strokeOpacity: 0.9,
      fillColor: '#3b82f6',
      fillOpacity: 0.35,
      map,
    })
    return () => circle.setMap(null)
  }, [map, userPosition])

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />
      {map && children?.(map)}
    </div>
  )
}
