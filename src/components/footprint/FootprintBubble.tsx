import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProximityState } from '@/utils/haversine'
import { CharacterIcon } from './CharacterIcon'
import { CloverButton } from '@/components/ui/CloverButton'
import { UserProfilePopup } from './UserProfilePopup'
import { cn } from '@/utils/cn'
import type { FootprintWithProximity } from '@/hooks/useProximity'
import type { User } from '@/types'

interface FootprintBubbleProps {
  footprint: FootprintWithProximity
  onClover: () => void
}

function formatDateTime(iso: string): string {
  const d = new Date(iso)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function FootprintBubble({ footprint, onClover }: FootprintBubbleProps) {
  const [shaking, setShaking] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const { proximityState, distance } = footprint

  const isActive = proximityState === ProximityState.Active
  const isPeek = proximityState === ProximityState.Peek
  const isFar = proximityState === ProximityState.Far

  const handleBubbleClick = () => {
    if (isActive) return
    setShaking(true)
    setTimeout(() => setShaking(false), 400)
  }

  const profileUser: User | null = footprint.nickname
    ? {
        id: footprint.user_id,
        toss_user_key: '',
        nickname: footprint.nickname,
        tagline: footprint.tagline ?? '',
        character_type: footprint.character_type ?? 'neutral',
        clover_count: footprint.clover_count,
        created_at: footprint.created_at,
      }
    : null

  return (
    <>
      <div className="flex items-end gap-2">
        {!isFar && (
          <CharacterIcon
            characterType={footprint.character_type ?? 'neutral'}
            size={32}
            blurred
            onClick={profileUser ? () => setShowProfile(true) : undefined}
          />
        )}

        <div className="flex flex-col items-start gap-1">
          {!isFar && (
            <span className="text-[10px] text-white/70 ml-1">{Math.round(distance)}m</span>
          )}

          <img
            src="/footprint.png"
            alt="footprint"
            className="w-7 h-7 object-contain opacity-70"
            style={{ imageRendering: 'pixelated' }}
          />

          <AnimatePresence>
            {!isFar && (
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 4 }}
                animate={{ opacity: isActive ? 1 : 0.5, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ ease: [0.22, 1, 0.36, 1] }}
                onClick={handleBubbleClick}
                className={cn(
                  'glass rounded-2xl rounded-bl-none px-3 py-2 max-w-[180px]',
                  shaking && 'animate-shake',
                  isActive ? 'cursor-default' : 'cursor-not-allowed',
                )}
              >
                <p
                  className={cn(
                    'text-xs italic leading-relaxed text-[rgb(var(--color-text))] break-words',
                    isPeek && 'blur-[3px] select-none',
                  )}
                >
                  {footprint.message}
                </p>

                {footprint.photo_url && isActive && (
                  <img
                    src={footprint.photo_url}
                    alt="footprint photo"
                    className="mt-2 w-full rounded-xl max-h-24 object-cover"
                  />
                )}

                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-[10px] text-[rgb(var(--color-muted))]">
                    {formatDateTime(footprint.created_at)}
                  </span>
                  <CloverButton
                    count={footprint.clover_count}
                    active={!!footprint.has_cloverd}
                    onToggle={onClover}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {showProfile && profileUser && (
          <UserProfilePopup user={profileUser} onClose={() => setShowProfile(false)} />
        )}
      </AnimatePresence>
    </>
  )
}
