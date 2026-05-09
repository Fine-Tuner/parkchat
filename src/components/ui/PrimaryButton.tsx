import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface PrimaryButtonProps {
  onClick?: () => void
  disabled?: boolean
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit'
}

export function PrimaryButton({ onClick, disabled, children, className, type = 'button' }: PrimaryButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'w-full py-4 rounded-2xl font-semibold text-white text-sm',
        'bg-park-500 hover:bg-park-600 transition-colors shadow-lg shadow-park-500/25',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className,
      )}
    >
      {children}
    </motion.button>
  )
}
