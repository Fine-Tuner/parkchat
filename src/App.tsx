import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { getAnonymousKey } from '@apps-in-toss/web-framework'

import { useTheme } from '@/hooks/useTheme'
import { useGeolocation } from '@/hooks/useGeolocation'
import { useNearbyParks } from '@/hooks/useNearbyParks'
import { useParkDetection } from '@/hooks/useParkDetection'
import { useFootprints, useAddFootprint } from '@/hooks/useFootprints'
import { useProximity } from '@/hooks/useProximity'
import { useAuthStore } from '@/stores/authStore'
import { supabase } from '@/utils/supabase'

import { LoginScreen } from '@/components/auth/LoginScreen'
import { NicknameSetup } from '@/components/auth/NicknameSetup'
import { NearbyParksScreen } from '@/components/park/NearbyParksScreen'
import { MapContainer } from '@/components/map/MapContainer'
import { FootprintOverlay } from '@/components/map/FootprintOverlay'
import { AddFootprintModal } from '@/components/footprint/AddFootprintModal'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { cn } from '@/utils/cn'
import type { CharacterType } from '@/types'

type Screen = 'login' | 'onboarding' | 'map' | 'nearby'

export default function App() {
  useTheme()

  const { tossUserKey, isOnboarded, setUser, setTossUserKey, setOnboarded } = useAuthStore()
  const [loginLoading, setLoginLoading] = useState(false)
  const [loginError, setLoginError] = useState<string | null>(null)
  const [onboardingLoading, setOnboardingLoading] = useState(false)
  const [showAdd, setShowAdd] = useState(false)

  const { position } = useGeolocation()
  const { data: parks = [], refetch: refetchParks, isLoading: parksLoading } = useNearbyParks(position)
  const currentPark = useParkDetection(position, parks)

  const { data: footprints = [] } = useFootprints(currentPark?.id ?? null)
  const footprintsWithProximity = useProximity(footprints, position)
  const addFootprint = useAddFootprint()

  let screen: Screen
  if (!tossUserKey) screen = 'login'
  else if (!isOnboarded) screen = 'onboarding'
  else if (currentPark) screen = 'map'
  else screen = 'nearby'

  const handleLogin = async () => {
    setLoginLoading(true)
    setLoginError(null)
    try {
      let userKey: string

      if (import.meta.env.VITE_MOCK_TOSS_LOGIN === 'true') {
        const stored = sessionStorage.getItem('mock_toss_key')
        userKey = stored ?? `mock-${Math.random().toString(36).slice(2, 10)}`
        sessionStorage.setItem('mock_toss_key', userKey)
      } else {
        const result = await getAnonymousKey()
        if (!result) {
          setLoginError('토스 앱 버전이 낮아요. 업데이트 후 다시 시도해주세요.')
          return
        }
        if (result === 'ERROR') {
          setLoginError('로그인 중 오류가 발생했어요. 잠시 후 다시 시도해주세요.')
          return
        }
        userKey = result.hash
      }

      setTossUserKey(userKey)

      const { data: existing } = await supabase
        .from('users')
        .select('*')
        .eq('toss_user_key', userKey)
        .single()

      if (existing) {
        setUser(existing)
        setOnboarded(true)
      }
    } catch (err) {
      console.error('Login error', err)
      setLoginError('로그인에 실패했어요. 다시 시도해주세요.')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleOnboardingComplete = async ({
    nickname, tagline, characterType,
  }: { nickname: string; tagline: string; characterType: CharacterType }) => {
    if (!tossUserKey) return
    setOnboardingLoading(true)
    try {
      const { data, error } = await supabase
        .from('users')
        .insert({ toss_user_key: tossUserKey, nickname, tagline, character_type: characterType })
        .select()
        .single()
      if (error) throw error
      setUser(data)
      setOnboarded(true)
    } catch (err) {
      console.error('Onboarding error', err)
    } finally {
      setOnboardingLoading(false)
    }
  }

  const handleAddFootprint = useCallback(async ({
    message, photoFile,
  }: { message: string; photoFile: File | null }) => {
    if (!position || !currentPark) return
    await addFootprint.mutateAsync({
      lat: position.lat,
      lng: position.lng,
      message,
      photoFile,
      parkId: currentPark.id,
      parkName: currentPark.name,
    })
  }, [position, currentPark, addFootprint])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[rgb(var(--color-bg))]">
      <AnimatePresence mode="wait">
        {screen === 'login' && (
          <motion.div key="login" className="absolute inset-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoginScreen onLogin={handleLogin} isLoading={loginLoading} error={loginError} />
          </motion.div>
        )}

        {screen === 'onboarding' && (
          <motion.div key="onboarding" className="absolute inset-0"
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
            <NicknameSetup onComplete={handleOnboardingComplete} isLoading={onboardingLoading} />
          </motion.div>
        )}

        {screen === 'nearby' && (
          <motion.div key="nearby" className="absolute inset-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <NearbyParksScreen
              parks={parks}
              isLoading={parksLoading}
              onRefresh={() => refetchParks()}
            />
          </motion.div>
        )}

        {screen === 'map' && (
          <motion.div key="map" className="absolute inset-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MapContainer>
              {(map) =>
                currentPark && (
                  <FootprintOverlay
                    map={map}
                    footprints={footprintsWithProximity}
                    parkId={currentPark.id}
                  />
                )
              }
            </MapContainer>

            <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
              <div className="glass rounded-2xl px-4 py-2 pointer-events-auto">
                <p className="text-xs font-semibold text-[rgb(var(--color-text))]">
                  📍 {currentPark?.name}
                </p>
              </div>
              <div className="pointer-events-auto">
                <ThemeToggle />
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => setShowAdd(true)}
              whileTap={{ scale: 0.9 }}
              className={cn(
                'absolute bottom-8 right-5 w-14 h-14 rounded-full shadow-xl',
                'bg-park-500 flex items-center justify-center text-white',
                'shadow-park-500/30 active:bg-park-600 transition-colors',
              )}
            >
              <Plus className="w-6 h-6" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AddFootprintModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onSubmit={handleAddFootprint}
      />
    </div>
  )
}
