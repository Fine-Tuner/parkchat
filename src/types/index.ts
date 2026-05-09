export type CharacterType = 'male' | 'female' | 'neutral'
export type Theme = 'light' | 'dark'

export interface User {
  id: string
  toss_user_key: string
  nickname: string
  tagline: string
  character_type: CharacterType
  clover_count: number
  created_at: string
}

export interface Park {
  id: string
  name: string
  lat: number
  lng: number
  address: string
  distance: number // meters from user, computed client-side
}

export interface Footprint {
  id: string
  user_id: string
  park_id: string
  park_name: string
  lat: number
  lng: number
  message: string
  photo_url: string | null
  created_at: string
  clover_count: number
  // joined from footprints_with_counts view
  nickname?: string
  tagline?: string
  character_type?: CharacterType
  // client-only
  has_cloverd?: boolean
}

export interface GeoPosition {
  lat: number
  lng: number
  accuracy: number
}
