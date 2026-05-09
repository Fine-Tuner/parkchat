import { describe, it, expect } from 'vitest'
import { haversineDistance, getProximityState, ProximityState } from './haversine'

describe('haversineDistance', () => {
  it('returns 0 for identical coordinates', () => {
    expect(haversineDistance(37.5, 127.0, 37.5, 127.0)).toBe(0)
  })

  it('returns ~111km per degree latitude', () => {
    const dist = haversineDistance(37.0, 127.0, 38.0, 127.0)
    expect(dist).toBeGreaterThan(110000)
    expect(dist).toBeLessThan(112000)
  })

  it('returns distance in meters between two Seoul locations', () => {
    // Seoul City Hall to Gyeongbokgung: ~1.3km
    const dist = haversineDistance(37.5665, 126.9780, 37.5796, 126.9770)
    expect(dist).toBeGreaterThan(1000)
    expect(dist).toBeLessThan(2000)
  })
})

describe('getProximityState', () => {
  it('returns Active when distance < 10', () => {
    expect(getProximityState(0)).toBe(ProximityState.Active)
    expect(getProximityState(9.9)).toBe(ProximityState.Active)
  })

  it('returns Peek when 10 <= distance <= 30', () => {
    expect(getProximityState(10)).toBe(ProximityState.Peek)
    expect(getProximityState(20)).toBe(ProximityState.Peek)
    expect(getProximityState(30)).toBe(ProximityState.Peek)
  })

  it('returns Far when distance > 30', () => {
    expect(getProximityState(31)).toBe(ProximityState.Far)
    expect(getProximityState(1000)).toBe(ProximityState.Far)
  })
})
