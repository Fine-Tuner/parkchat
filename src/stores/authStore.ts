import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'

interface AuthState {
  user: User | null
  tossUserKey: string | null
  isOnboarded: boolean
  setUser: (user: User) => void
  setTossUserKey: (key: string) => void
  setOnboarded: (v: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      tossUserKey: null,
      isOnboarded: false,
      setUser: (user) => set({ user }),
      setTossUserKey: (key) => set({ tossUserKey: key }),
      setOnboarded: (v) => set({ isOnboarded: v }),
      logout: () => set({ user: null, tossUserKey: null, isOnboarded: false }),
    }),
    { name: 'parktalk-auth' },
  ),
)
