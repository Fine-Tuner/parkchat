export enum ProximityState {
  Active = 'active', // < 10m: full reveal
  Peek = 'peek',     // 10–30m: blurred reveal
  Far = 'far',       // > 30m: icon only
}

/** Returns distance in meters between two GPS coordinates using the Haversine formula. */
export function haversineDistance(
  lat1: number, lng1: number,
  lat2: number, lng2: number,
): number {
  const R = 6371000
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

/** Maps a distance in meters to a footprint proximity state. */
export function getProximityState(distanceMeters: number): ProximityState {
  if (distanceMeters < 10) return ProximityState.Active
  if (distanceMeters <= 30) return ProximityState.Peek
  return ProximityState.Far
}
