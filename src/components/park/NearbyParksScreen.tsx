import { motion } from 'framer-motion'
import { TreePine, RefreshCw, MapPin } from 'lucide-react'
import { ParkListItem } from './ParkListItem'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import type { Park } from '@/types'

interface NearbyParksScreenProps {
  parks: Park[]
  isLoading: boolean
  onRefresh: () => void
}

export function NearbyParksScreen({ parks, isLoading, onRefresh }: NearbyParksScreenProps) {
  return (
    <div className="min-h-screen bg-[rgb(var(--color-bg))] flex flex-col">
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <div className="flex items-center gap-2">
          <TreePine className="w-5 h-5 text-park-500" />
          <h1 className="text-lg font-bold text-[rgb(var(--color-text))]">근처 공원</h1>
        </div>
        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={onRefresh}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 flex items-center justify-center rounded-xl"
          >
            <RefreshCw
              className={`w-4 h-4 text-[rgb(var(--color-muted))] ${isLoading ? 'animate-spin' : ''}`}
            />
          </motion.button>
          <ThemeToggle />
        </div>
      </div>

      <p className="px-5 pb-4 text-sm text-[rgb(var(--color-muted))]">
        공원 근처에 가면 발자취를 남기고 읽을 수 있어요
      </p>

      <div className="flex-1 px-5 space-y-3 pb-8 overflow-y-auto">
        {isLoading && parks.length === 0 && (
          <div className="flex justify-center py-16">
            <RefreshCw className="w-6 h-6 text-park-400 animate-spin" />
          </div>
        )}
        {!isLoading && parks.length === 0 && (
          <div className="flex flex-col items-center py-16 gap-3">
            <MapPin className="w-12 h-12 text-park-200" />
            <p className="text-sm text-[rgb(var(--color-muted))]">3km 이내에 공원이 없어요</p>
          </div>
        )}
        {parks.map((park, i) => (
          <ParkListItem key={park.id} park={park} index={i} />
        ))}
      </div>
    </div>
  )
}
