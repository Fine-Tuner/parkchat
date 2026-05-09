import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'
import type { CharacterType } from '@/types'

interface CharacterPickerProps {
  value: CharacterType
  onChange: (type: CharacterType) => void
}

const CHARACTERS: { type: CharacterType; label: string; src: string }[] = [
  { type: 'male', label: '남성', src: '/man-1.png' },
  { type: 'female', label: '여성', src: '/girl-1.png' },
  { type: 'neutral', label: '미선택', src: '/footprint.png' },
]

export function CharacterPicker({ value, onChange }: CharacterPickerProps) {
  return (
    <div className="flex gap-3 justify-center">
      {CHARACTERS.map((char) => (
        <motion.button
          key={char.type}
          type="button"
          onClick={() => onChange(char.type)}
          whileTap={{ scale: 0.92 }}
          className={cn(
            'flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all w-24',
            value === char.type
              ? 'border-park-500 bg-park-500/10'
              : 'border-[rgb(var(--color-border))] bg-transparent',
          )}
        >
          <img
            src={char.src}
            alt={char.label}
            className="w-14 h-14 object-contain"
            style={{ imageRendering: 'pixelated' }}
          />
          <span className="text-xs font-medium text-[rgb(var(--color-muted))]">
            {char.label}
          </span>
        </motion.button>
      ))}
    </div>
  )
}
