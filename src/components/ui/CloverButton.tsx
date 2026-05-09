import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface CloverButtonProps {
  count: number
  active: boolean
  onToggle: () => void
}

export function CloverButton({ count, active, onToggle }: CloverButtonProps) {
  const [popping, setPopping] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setPopping(true)
    setTimeout(() => setPopping(false), 350)
    onToggle()
  }

  return (
    <button type="button" onClick={handleClick} className="flex items-center gap-1 relative">
      <div className="relative w-5 h-5">
        <motion.img
          src="/flower.png"
          alt="clover"
          animate={{ scale: active ? [1, 1.3, 1] : 1 }}
          transition={{ duration: 0.2 }}
          className="w-5 h-5 object-contain"
          style={{ imageRendering: 'pixelated', opacity: active ? 1 : 0.4 }}
        />
        <AnimatePresence>
          {popping && (
            <motion.img
              key="pop"
              src="/flower.png"
              initial={{ scale: 0.5, opacity: 1, y: 0 }}
              animate={{ scale: 2, opacity: 0, y: -16 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 w-5 h-5 object-contain pointer-events-none"
              style={{ imageRendering: 'pixelated' }}
            />
          )}
        </AnimatePresence>
      </div>
      <span className="text-[10px] font-medium text-[rgb(var(--color-muted))]">{count}</span>
    </button>
  )
}
