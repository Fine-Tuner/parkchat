import type { Park } from '@/types'
import { haversineDistance } from './haversine'

interface GovParkItem {
  parkNm: string
  parkSe: string
  lnmadr: string
  rdnmadr: string
  latitude: string
  longitude: string
}

/**
 * Fetches parks within radiusMeters around lat/lng from the Korea government Open API.
 * Dev browser: /park-api proxied to api.data.go.kr via Vite proxy.
 * Toss WebView production: calls api.data.go.kr directly (WebView handles CORS).
 */
export async function fetchNearbyParks(
  lat: number,
  lng: number,
  radiusMeters = 3000,
): Promise<Park[]> {
  const apiKey = import.meta.env.VITE_PARK_API_KEY
  if (!apiKey) return []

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
