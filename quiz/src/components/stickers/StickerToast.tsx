// A sticker unlocked, announced where it happened (docs/stickers.md): the
// sticker slapped down at the top of the screen with its name, for a few
// seconds, one at a time. Tapping it opens the sticker's popup over the page
// the reader is on, without leaving it. Mounted once in App; the popup is a
// lazy chunk, fetched when one is tapped.

import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import type { StickerDef } from '@/data/stickers'
import { useStickers } from '@/hooks/useStickers'
import { trackStickerUnlocked } from '@/lib/analytics'
import { playSound } from '@/lib/soundEngine'
import { STICKER_UNLOCKED_EVENT } from '@/lib/stickerStore'
import { stickerBook } from '@/lib/stickers'
import { Sticker } from './Sticker'

const StickerSheet = lazy(() => import('./StickerSheet'))

/** A popup whose chunk fails to load draws nothing rather than blanking the app. */
class Quiet extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

const SHOWN_MS = 3800

export function StickerToast() {
  const [queue, setQueue] = useState<StickerDef[]>([])
  const [openId, setOpenId] = useState<string | null>(null)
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
    // Peeled off its backing and rubbed down (`stickerPeel`).
    playSound('stickerPeel')
    const t = window.setTimeout(() => setQueue(q => q.slice(1)), SHOWN_MS)
    return () => window.clearTimeout(t)
  }, [current])

  return (
    <>
      {current && <Toast sticker={current} onOpen={() => { setQueue(q => q.slice(1)); setOpenId(current.id) }} />}
      {openId && <OpenSticker id={openId} onClose={() => setOpenId(null)} />}
    </>
  )
}

/** The tapped sticker's popup, read from the reader's record. */
function OpenSticker({ id, onClose }: { id: string; onClose: () => void }) {
  const record = useStickers()
  const view = stickerBook(record).find(v => v.sticker.id === id)
  if (!view) return null
  return (
    <Quiet>
      <Suspense fallback={null}>
        <StickerSheet view={view} onClose={onClose} />
      </Suspense>
    </Quiet>
  )
}

function Toast({ sticker: current, onOpen }: { sticker: StickerDef; onOpen: () => void }) {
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
        onClick={onOpen}
        aria-haspopup="dialog"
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
