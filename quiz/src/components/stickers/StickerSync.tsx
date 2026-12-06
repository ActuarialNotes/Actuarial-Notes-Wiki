// Joins the browser's sticker book to the account's when a reader signs in,
// and points the store at the visitor's book when they sign out
// (lib/stickerStore.ts). Mounted once inside AuthProvider; draws nothing.

import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { STICKERS_ENABLED } from '@/lib/featureFlags'
import { setStickerAccount, STICKERS_METADATA } from '@/lib/stickerStore'

export function StickerSync() {
  const { user, loading } = useAuth()
  const userId = user?.id ?? null
  useEffect(() => {
    if (!STICKERS_ENABLED || loading) return
    setStickerAccount(userId, (user?.user_metadata as Record<string, unknown> | undefined)?.[STICKERS_METADATA])
    // The account's copy is read once a sign-in; this device's writes keep it current after.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, loading])
  return null
}
