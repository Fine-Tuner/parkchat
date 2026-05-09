import { motion } from 'framer-motion'
import { CharacterIcon } from './CharacterIcon'
import type { User } from '@/types'

interface UserProfilePopupProps {
  user: User
  onClose: () => void
}

export function UserProfilePopup({ user, onClose }: UserProfilePopupProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/20"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass rounded-3xl p-6 w-full max-w-xs"
      >
        <div className="flex items-center gap-3 mb-4">
          <CharacterIcon characterType={user.character_type} size={52} />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-[rgb(var(--color-text))] truncate">{user.nickname}</p>
            {user.tagline && (
              <p className="text-xs text-[rgb(var(--color-muted))] mt-0.5 italic truncate">
                {user.tagline}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-park-500/10">
          <img
            src="/flower.png"
            alt="clover"
            className="w-5 h-5 object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
          <span className="text-sm font-medium text-park-600 dark:text-park-400">
            {user.clover_count.toLocaleString()}개의 네잎클로버
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full text-sm text-[rgb(var(--color-muted))] py-2"
        >
          닫기
        </button>
      </motion.div>
    </motion.div>
  )
}
