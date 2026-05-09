import { motion } from 'framer-motion'
import { MapPin, ChevronRight } from 'lucide-react'
import type { Park } from '@/types'

interface ParkListItemProps {
  park: Park
  index: number
}

function formatDistance(meters: number): string {
  return meters < 1000 ? `${Math.round(meters)}m` : `${(meters / 1000).toFixed(1)}km`
}

export function ParkListItem({ park, index }: ParkListItemProps) {
  const naverUrl = `https://map.naver.com/v5/search/${encodeURIComponent(park.name)}`

  return (
    <motion.a
      href={naverUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-3 p-4 rounded-2xl glass active:scale-[0.98] transition-transform"
    >
      <div className="w-9 h-9 rounded-xl bg-park-500/10 flex items-center justify-center shrink-0">
        <MapPin className="w-4 h-4 text-park-500" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-[rgb(var(--color-text))] truncate">{park.name}</p>
        <p className="text-xs text-[rgb(var(--color-muted))] mt-0.5 truncate">{park.address}</p>
      </div>
      <div className="flex items-center gap-1 shrink-0">
        <span className="text-sm font-medium text-park-500">{formatDistance(park.distance)}</span>
        <ChevronRight className="w-3.5 h-3.5 text-[rgb(var(--color-muted))]" />
      </div>
    </motion.a>
  )
}
