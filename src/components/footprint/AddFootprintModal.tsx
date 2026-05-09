import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ImagePlus, X } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import { cn } from '@/utils/cn'

interface AddFootprintModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: { message: string; photoFile: File | null }) => Promise<void>
}

export function AddFootprintModal({ isOpen, onClose, onSubmit }: AddFootprintModalProps) {
  const [message, setMessage] = useState('')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    setPhotoFile(file)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(file ? URL.createObjectURL(file) : null)
  }

  const removePhoto = () => {
    setPhotoFile(null)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(null)
  }

  const handleSubmit = async () => {
    if (!message.trim() || isSubmitting) return
    setIsSubmitting(true)
    try {
      await onSubmit({ message: message.trim(), photoFile })
      setMessage('')
      removePhoto()
      onClose()
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="발자취 남기기">
      <div className="space-y-4">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={200}
          rows={4}
          placeholder="이 순간을 기록해보세요..."
          className={cn(
            'w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none',
            'bg-[rgb(var(--color-card))] border-[rgb(var(--color-border))]',
            'focus:border-park-500 text-[rgb(var(--color-text))] italic',
            'placeholder:not-italic placeholder:text-[rgb(var(--color-muted))]',
          )}
        />
        <div className="flex justify-end">
          <span className="text-xs text-[rgb(var(--color-muted))]">{message.length}/200</span>
        </div>

        {previewUrl ? (
          <div className="relative rounded-xl overflow-hidden">
            <img src={previewUrl} alt="preview" className="w-full max-h-40 object-cover" />
            <button
              type="button"
              onClick={removePhoto}
              className="absolute top-2 right-2 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center"
            >
              <X className="w-3 h-3 text-white" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              'w-full py-3 rounded-xl border-2 border-dashed',
              'border-[rgb(var(--color-border))] text-[rgb(var(--color-muted))]',
              'flex items-center justify-center gap-2 text-sm transition-colors',
              'hover:border-park-400 hover:text-park-500',
            )}
          >
            <ImagePlus className="w-4 h-4" />
            사진 추가 <span className="text-xs opacity-60">(선택)</span>
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhoto}
          className="hidden"
        />

        <motion.button
          type="button"
          onClick={handleSubmit}
          disabled={!message.trim() || isSubmitting}
          whileTap={{ scale: 0.96 }}
          className={cn(
            'w-full py-4 rounded-2xl font-semibold text-white text-sm',
            'bg-park-500 hover:bg-park-600 transition-colors shadow-lg shadow-park-500/20',
            'disabled:opacity-50 disabled:cursor-not-allowed',
          )}
        >
          {isSubmitting ? '남기는 중...' : '발자취 남기기 👣'}
        </motion.button>
      </div>
    </Modal>
  )
}
