import { motion } from 'framer-motion'
import { Footprints } from 'lucide-react'
import { cn } from '@/utils/cn'

interface LoginScreenProps {
  onLogin: () => void
  isLoading?: boolean
}

export function LoginScreen({ onLogin, isLoading }: LoginScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[rgb(var(--color-bg))] px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center gap-8 w-full max-w-xs"
      >
        <div className="flex flex-col items-center gap-3">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-3xl bg-park-500/10 flex items-center justify-center"
          >
            <Footprints className="w-10 h-10 text-park-500" />
          </motion.div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[rgb(var(--color-text))]">공원톡</h1>
            <p className="text-sm text-[rgb(var(--color-muted))] mt-1 leading-relaxed">
              공원에서만 읽을 수 있는<br />발자취를 남겨보세요
            </p>
          </div>
        </div>

        <div className="glass rounded-2xl p-4 w-full space-y-2">
          {[
            '🌿 공원에 가야만 메시지를 확인해요',
            '🍀 네잎클로버로 마음을 전해요',
            '👣 내 발자취를 지도에 남겨요',
          ].map((text) => (
            <p key={text} className="text-xs text-[rgb(var(--color-muted))]">{text}</p>
          ))}
        </div>

        <motion.button
          type="button"
          onClick={onLogin}
          disabled={isLoading}
          whileTap={{ scale: 0.96 }}
          className={cn(
            'w-full py-4 rounded-2xl font-semibold text-white text-sm',
            'bg-park-500 hover:bg-park-600 transition-colors shadow-lg shadow-park-500/25',
            'disabled:opacity-50 disabled:cursor-not-allowed',
          )}
        >
          {isLoading ? '확인 중...' : '토스로 시작하기'}
        </motion.button>
      </motion.div>
    </div>
  )
}
