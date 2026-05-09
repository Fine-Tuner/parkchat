import { cn } from '@/utils/cn'
import type { CharacterType } from '@/types'

const IMAGES: Record<CharacterType, string> = {
  male: '/man-1.png',
  female: '/girl-1.png',
  neutral: '/footprint.png',
}

interface CharacterIconProps {
  characterType: CharacterType
  size?: number
  blurred?: boolean
  className?: string
  onClick?: () => void
}

export function CharacterIcon({
  characterType, size = 36, blurred, className, onClick,
}: CharacterIconProps) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn(
        'rounded-full overflow-hidden shrink-0 transition-all duration-300',
        blurred && 'blur-sm',
        onClick && 'cursor-pointer active:scale-95',
        className,
      )}
      style={{ width: size, height: size }}
    >
      <img
        src={IMAGES[characterType]}
        alt={characterType}
        className="w-full h-full object-contain"
        style={{ imageRendering: 'pixelated' }}
      />
    </Tag>
  )
}
