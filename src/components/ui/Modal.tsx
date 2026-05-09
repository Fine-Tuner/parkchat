import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { cn } from '@/utils/cn'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  className?: string
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 48, scale: 0.96 }}
            transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.35 }}
            className={cn(
              'fixed bottom-0 inset-x-0 z-50 glass rounded-t-3xl px-5 pb-8 pt-5',
              className,
            )}
          >
            <div className="flex items-center justify-between mb-4">
              {title && (
                <h3 className="font-semibold text-[rgb(var(--color-text))]">{title}</h3>
              )}
              <button
                type="button"
                onClick={onClose}
                className="ml-auto w-7 h-7 flex items-center justify-center rounded-full bg-[rgb(var(--color-border)/50)]"
              >
                <X className="w-3.5 h-3.5 text-[rgb(var(--color-muted))]" />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
