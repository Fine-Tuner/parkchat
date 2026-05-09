import { useState } from 'react'
import { CharacterPicker } from './CharacterPicker'
import { PrimaryButton } from '@/components/ui/PrimaryButton'
import { generateRandomNickname } from '@/utils/randomNickname'
import { cn } from '@/utils/cn'
import type { CharacterType } from '@/types'

interface NicknameSetupProps {
  onComplete: (data: { nickname: string; tagline: string; characterType: CharacterType }) => void
  isLoading?: boolean
}

export function NicknameSetup({ onComplete, isLoading }: NicknameSetupProps) {
  const [nickname, setNickname] = useState(generateRandomNickname)
  const [tagline, setTagline] = useState('')
  const [character, setCharacter] = useState<CharacterType>('neutral')

  const inputClass = cn(
    'w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all',
    'bg-[rgb(var(--color-card))] border-[rgb(var(--color-border))]',
    'focus:border-park-500 text-[rgb(var(--color-text))]',
  )

  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--color-bg))] px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-6 w-full max-w-xs mx-auto"
      >
        <div>
          <h2 className="text-xl font-bold text-[rgb(var(--color-text))]">프로필 설정</h2>
          <p className="text-sm text-[rgb(var(--color-muted))] mt-1">
            공원에서 사용할 캐릭터와 닉네임이에요
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[rgb(var(--color-text))]">캐릭터 선택</label>
          <CharacterPicker value={character} onChange={setCharacter} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[rgb(var(--color-text))]">닉네임</label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={20}
            placeholder="닉네임을 입력해주세요"
            className={inputClass}
          />
          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={() => setNickname(generateRandomNickname())}
              className="text-xs text-park-500 font-medium"
            >
              🎲 랜덤으로 바꾸기
            </button>
            <span className="text-xs text-[rgb(var(--color-muted))]">{nickname.length}/20</span>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-[rgb(var(--color-text))]">
            한마디{' '}
            <span className="text-[rgb(var(--color-muted))] font-normal">(선택)</span>
          </label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            maxLength={50}
            placeholder="공원에서 느끼는 여유로움을 좋아해요"
            className={cn(inputClass, 'italic placeholder:not-italic')}
          />
        </div>

        <PrimaryButton
          onClick={() => onComplete({ nickname: nickname.trim(), tagline: tagline.trim(), characterType: character })}
          disabled={!nickname.trim() || isLoading}
          className="mt-2"
        >
          {isLoading ? '저장 중...' : '공원톡 시작하기'}
        </PrimaryButton>
      </motion.div>
    </div>
  )
}
