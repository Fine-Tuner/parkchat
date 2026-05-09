import type { Park } from '@/types'
import { haversineDistance } from './haversine'

const MOCK_PARKS = [
  { id: 'mock-1', name: '올림픽공원', lat: 37.5205, lng: 127.1238, address: '서울 송파구 올림픽로 424' },
  { id: 'mock-2', name: '한강공원 뚝섬지구', lat: 37.5302, lng: 127.0650, address: '서울 광진구 강변북로 139' },
  { id: 'mock-3', name: '남산공원', lat: 37.5512, lng: 126.9882, address: '서울 중구 삼일대로 231' },
  { id: 'mock-4', name: '북한산국립공원', lat: 37.6597, lng: 126.9787, address: '서울 강북구 삼양로173길 470' },
  { id: 'mock-5', name: '서울숲', lat: 37.5445, lng: 127.0374, address: '서울 성동구 뚝섬로 273' },
]

interface GovParkItem {
  parkNm: string
  parkSe: string
  lnmadr: string
  rdnmadr: string
  latitude: string
  longitude: string
}

/**
 * Fetches parks within radiusMeters around lat/lng.
 * - No VITE_PARK_API_KEY: returns mock data (dev mode)
 * - Dev browser: /park-api proxied to api.data.go.kr via Vite proxy
 * - Toss WebView production: calls api.data.go.kr directly (WebView handles CORS)
 */
export async function fetchNearbyParks(
  lat: number,
  lng: number,
  radiusMeters = 3000,
): Promise<Park[]> {
  const apiKey = import.meta.env.VITE_PARK_API_KEY

  if (!apiKey) {
    return MOCK_PARKS
      .map((p) => ({ ...p, distance: haversineDistance(lat, lng, p.lat, p.lng) }))
      .filter((p) => p.distance <= radiusMeters)
      .sort((a, b) => a.distance - b.distance)
  }

  const base = import.meta.env.DEV ? '/park-api' : 'https://api.data.go.kr'
  const url = new URL(`${base}/openapi/tn_pubr_public_park_info_api`)
  url.searchParams.set('serviceKey', apiKey)
  url.searchParams.set('pageNo', '1')
  url.searchParams.set('numOfRows', '100')
  url.searchParams.set('type', 'json')

  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`Government park API error: ${res.status}`)

  const data = await res.json()
  const items: GovParkItem[] = data?.response?.body?.items?.item ?? []

  return items
    .filter((item) => item.latitude && item.longitude)
    .map((item) => {
      const parkLat = parseFloat(item.latitude)
      const parkLng = parseFloat(item.longitude)
      return {
        id: `${item.parkNm}_${item.parkSe}`,
        name: item.parkNm,
        lat: parkLat,
        lng: parkLng,
        address: item.lnmadr || item.rdnmadr || '',
        distance: haversineDistance(lat, lng, parkLat, parkLng),
      }
    })
    .filter((p) => p.distance <= radiusMeters)
    .sort((a, b) => a.distance - b.distance)
}
