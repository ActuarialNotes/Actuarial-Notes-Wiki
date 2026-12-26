// The sticker book (docs/stickers.md), `/you/stickers`: every sticker the
// reader can earn, grouped by where it is earned, the unlocked ones in colour and the rest
// as dashed outlines. A sticker opens in a popup: what earns it, and how far
// the reader is, or the day it was unlocked. `?sticker=<id>` opens one (the
// unlock announcement's link).

import { Navigate, useSearchParams } from 'react-router-dom'
import { STICKER_SECTIONS } from '@/data/stickers'
import { useOpenStickers } from '@/hooks/useOpenStickers'
import { useStickers } from '@/hooks/useStickers'
import { usePageLabel } from '@/hooks/useBack'
import { STICKERS_ENABLED } from '@/lib/featureFlags'
import { stickerBook } from '@/lib/stickers'
import { YOU_PATH } from '@/lib/you'
import { Sticker } from '@/components/stickers/Sticker'
import { StickerSheet } from '@/components/stickers/StickerSheet'
import { YouScreen } from '@/components/you/rows'

export default function Stickers() {
  usePageLabel('Stickers')
  const record = useStickers()
  const defs = useOpenStickers(record)
  const [params, setParams] = useSearchParams()
  if (!STICKERS_ENABLED) return <Navigate to={YOU_PATH} replace />

  const book = stickerBook(record, defs)
  const have = book.filter(v => v.unlockedOn).length
  const openId = params.get('sticker')
  const open = book.find(v => v.sticker.id === openId) ?? null
  const show = (id: string | null) => {
    const next = new URLSearchParams(params)
    if (id) next.set('sticker', id)
    else next.delete('sticker')
    setParams(next, { replace: true })
  }

  return (
    <YouScreen
      title="Stickers"
      way="back"
      to={YOU_PATH}
      label="You"
      testId="stickers"
      trailing={<span className="shrink-0 text-[15px] font-bold tabular-nums" data-testid="stickers-count">{have} of {book.length}</span>}
    >
      <div className="flex flex-col gap-7 px-5 pb-10 pt-3">
        {STICKER_SECTIONS.map(section => {
          const views = book.filter(v => v.sticker.section === section)
          if (views.length === 0) return null
          return (
            <section key={section} aria-label={section} className="flex flex-col gap-3">
              <h2 className="text-[15px] font-bold">{section}</h2>
              <ul className="grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4">
                {views.map(v => (
                  <li key={v.sticker.id}>
                    <button
                      type="button"
                      onClick={() => show(v.sticker.id)}
                      aria-haspopup="dialog"
                      aria-label={`${v.sticker.name}, ${v.unlockedOn ? 'unlocked' : `${v.count} of ${v.sticker.target}`}`}
                      className="flex w-full flex-col items-center gap-2 rounded-lg py-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Sticker sticker={v.sticker} unlocked={!!v.unlockedOn} size={72} />
                      <span className="text-[13px] font-semibold leading-tight">{v.sticker.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      {open && <StickerSheet view={open} onClose={() => show(null)} />}
    </YouScreen>
  )
}
