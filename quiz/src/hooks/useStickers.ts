import { useSyncExternalStore } from 'react'
import { readStickers, subscribeStickers } from '@/lib/stickerStore'
import type { StickerState } from '@/lib/stickers'

/** The reader's sticker record (lib/stickerStore.ts), kept current. */
export function useStickers(): StickerState {
  return useSyncExternalStore(subscribeStickers, readStickers, readStickers)
}
