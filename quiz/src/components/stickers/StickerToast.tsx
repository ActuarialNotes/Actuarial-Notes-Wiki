// A sticker unlocked, announced where it happened (docs/stickers.md): the
// sticker slapped down at the top of the screen with its name, for a few
// seconds, one at a time. Tapping it opens the sticker in the book. Mounted
// once in App.

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { StickerDef } from '@/data/stickers'
import { trackStickerUnlocked } from '@/lib/analytics'
import { playSound } from '@/lib/soundEngine'
import { STICKER_UNLOCKED_EVENT } from '@/lib/stickerStore'
import { stickerPath } from '@/lib/you'
import { Sticker } from './Sticker'

const SHOWN_MS = 3800

export function StickerToast() {
  const navigate = useNavigate()
  const [queue, setQueue] = useState<StickerDef[]>([])
  const current = queue[0] ?? null

  useEffect(() => {
    const onUnlock = (e: Event) => {
      const stickers = (e as CustomEvent<StickerDef[]>).detail ?? []
      for (const s of stickers) trackStickerUnlocked({ sticker: s.id })
      setQueue(q => [...q, ...stickers.filter(s => !q.some(k => k.id === s.id))])
    }
    window.addEventListener(STICKER_UNLOCKED_EVENT, onUnlock)
    return () => window.removeEventListener(STICKER_UNLOCKED_EVENT, onUnlock)
  }, [])

  useEffect(() => {
    if (!current) return
    playSound('collect')
    const t = window.setTimeout(() => setQueue(q => q.slice(1)), SHOWN_MS)
    return () => window.clearTimeout(t)
  }, [current])

  if (!current) return null
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[120] flex justify-center px-4"
      style={{ paddingTop: 'calc(env(safe-area-inset-top, 0px) + 12px)' }}
      role="status"
      aria-live="polite"
    >
      <button
        key={current.id}
        type="button"
        onClick={() => { setQueue(q => q.slice(1)); navigate(stickerPath(current.id)) }}
        className="sticker-toast pointer-events-auto flex max-w-[360px] items-center gap-3.5 rounded-full border-[1.5px] border-foreground bg-ground py-2 pl-2 pr-5 text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid="sticker-toast"
        data-sound="none"
      >
        <span className="sticker-slap">
          <Sticker sticker={current} unlocked size={48} />
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] font-semibold">Sticker unlocked</span>
          <span className="block truncate text-[17px] font-bold">{current.name}</span>
        </span>
      </button>
    </div>
  )
}
