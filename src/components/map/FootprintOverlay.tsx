import { useEffect, useRef } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/utils/queryClient'
import { FootprintBubble } from '@/components/footprint/FootprintBubble'
import { useToggleClover } from '@/hooks/useFootprints'
import type { FootprintWithProximity } from '@/hooks/useProximity'
import type { ProximityState } from '@/utils/haversine'

interface OverlayEntry {
  overlay: kakao.maps.CustomOverlay
  root: Root
  proximityState: ProximityState
  cloverCount: number
  hasCloverd: boolean
}

function BubbleWithClover({
  footprint,
  parkId,
}: {
  footprint: FootprintWithProximity
  parkId: string
}) {
  const toggle = useToggleClover(parkId)
  return (
    <FootprintBubble
      footprint={footprint}
      onClover={() =>
        toggle.mutate({ footprintId: footprint.id, hasCloverd: !!footprint.has_cloverd })
      }
    />
  )
}

interface FootprintOverlayProps {
  map: kakao.maps.Map
  footprints: FootprintWithProximity[]
  parkId: string
}

export function FootprintOverlay({ map, footprints, parkId }: FootprintOverlayProps) {
  const entries = useRef<Map<string, OverlayEntry>>(new Map())

  useEffect(() => {
    const incoming = new Set(footprints.map((f) => f.id))

    for (const [id, entry] of entries.current) {
      if (!incoming.has(id)) {
        entry.overlay.setMap(null)
        entry.root.unmount()
        entries.current.delete(id)
      }
    }

    for (const fp of footprints) {
      const existing = entries.current.get(fp.id)

      if (!existing) {
        const container = document.createElement('div')
        const root = createRoot(container)
        root.render(
          <QueryClientProvider client={queryClient}>
            <BubbleWithClover footprint={fp} parkId={parkId} />
          </QueryClientProvider>,
        )
        const overlay = new kakao.maps.CustomOverlay({
          position: new kakao.maps.LatLng(fp.lat, fp.lng),
          content: container,
          xAnchor: 0,
          yAnchor: 1,
          zIndex: 3,
        })
        overlay.setMap(map)
        entries.current.set(fp.id, {
          overlay,
          root,
          proximityState: fp.proximityState,
          cloverCount: fp.clover_count,
          hasCloverd: !!fp.has_cloverd,
        })
      } else {
        // Only re-render if visually relevant state changed
        const changed =
          existing.proximityState !== fp.proximityState ||
          existing.cloverCount !== fp.clover_count ||
          existing.hasCloverd !== !!fp.has_cloverd

        if (changed) {
          existing.root.render(
            <QueryClientProvider client={queryClient}>
              <BubbleWithClover footprint={fp} parkId={parkId} />
            </QueryClientProvider>,
          )
          existing.proximityState = fp.proximityState
          existing.cloverCount = fp.clover_count
          existing.hasCloverd = !!fp.has_cloverd
        }
      }
    }
  }, [footprints, map, parkId])

  useEffect(() => {
    return () => {
      for (const entry of entries.current.values()) {
        entry.overlay.setMap(null)
        entry.root.unmount()
      }
      entries.current.clear()
    }
  }, [])

  return null
}
