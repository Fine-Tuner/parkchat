import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/utils/supabase'
import { useAuthStore } from '@/stores/authStore'
import type { Footprint } from '@/types'

const footprintsKey = (parkId: string) => ['footprints', parkId]

export function useFootprints(parkId: string | null) {
  const user = useAuthStore((s) => s.user)

  return useQuery({
    queryKey: ['footprints', parkId],
    queryFn: async (): Promise<Footprint[]> => {
      if (!parkId) return []

      const { data, error } = await supabase
        .from('footprints_with_counts')
        .select('*')
        .eq('park_id', parkId)
        .order('created_at', { ascending: false })
      if (error) throw error

      if (!user || !data.length) return data.map((f) => ({ ...f, has_cloverd: false }))

      const { data: myClovers } = await supabase
        .from('clovers')
        .select('footprint_id')
        .eq('user_id', user.id)
        .in('footprint_id', data.map((f) => f.id))

      const cloverdSet = new Set(myClovers?.map((c) => c.footprint_id) ?? [])
      return data.map((f) => ({ ...f, has_cloverd: cloverdSet.has(f.id) }))
    },
    enabled: !!parkId,
    refetchInterval: 30_000,
  })
}

export function useAddFootprint() {
  const qc = useQueryClient()
  const user = useAuthStore((s) => s.user)

  return useMutation({
    mutationFn: async ({
      lat, lng, message, photoFile, parkId, parkName,
    }: {
      lat: number; lng: number; message: string
      photoFile: File | null; parkId: string; parkName: string
    }) => {
      if (!user) throw new Error('Not authenticated')

      let photo_url: string | null = null
      if (photoFile) {
        const ext = photoFile.name.split('.').pop()
        const path = `${user.id}/${Date.now()}.${ext}`
        const { error: uploadErr } = await supabase.storage
          .from('footprint-photos')
          .upload(path, photoFile)
        if (uploadErr) throw uploadErr
        photo_url = supabase.storage.from('footprint-photos').getPublicUrl(path).data.publicUrl
      }

      const { error } = await supabase.from('footprints').insert({
        user_id: user.id, park_id: parkId, park_name: parkName,
        lat, lng, message, photo_url,
      })
      if (error) throw error
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: footprintsKey(vars.parkId) })
    },
  })
}

export function useToggleClover(parkId: string) {
  const qc = useQueryClient()
  const user = useAuthStore((s) => s.user)

  return useMutation({
    mutationFn: async ({
      footprintId, hasCloverd,
    }: { footprintId: string; hasCloverd: boolean }) => {
      if (!user) throw new Error('Not authenticated')
      if (hasCloverd) {
        await supabase.from('clovers').delete()
          .eq('footprint_id', footprintId).eq('user_id', user.id)
      } else {
        await supabase.from('clovers').insert({ footprint_id: footprintId, user_id: user.id })
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: footprintsKey(parkId) }),
  })
}
