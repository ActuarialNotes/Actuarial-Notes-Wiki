// One sticker in a popup: what earns it, and how far the reader is or the day
// it was unlocked. Opened from the sticker book (pages/Stickers.tsx) and from
// the unlock announcement (StickerToast), which opens it over the page the
// reader is on.

import { useId } from 'react'
import type { StickerView } from '@/lib/stickers'
import { Sticker } from './Sticker'
import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Meter } from '@/components/you/rows'

/** "Dec 6, 2026" for a 'YYYY-MM-DD' day. */
function dayLabel(day: string): string {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export function StickerSheet({ view, onClose }: { view: StickerView; onClose: () => void }) {
  const titleId = useId()
  const { sticker, count, ratio, unlockedOn } = view
  return (
    <Popup onClose={onClose} labelledBy={titleId}>
      <div className="flex justify-center py-2">
        <Sticker sticker={sticker} unlocked={!!unlockedOn} size={132} />
      </div>
      <PopupTitle id={titleId}>{sticker.name}</PopupTitle>
      <p className="text-[17px] leading-normal">{sticker.how}.</p>
      {unlockedOn ? (
        <p className="text-[17px]">Unlocked <strong>{dayLabel(unlockedOn)}</strong></p>
      ) : sticker.target > 1 ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3.5">
          <Meter ratio={ratio} label={`${count} of ${sticker.target}`} />
          <span className="text-[15px] font-bold tabular-nums" aria-hidden="true">{count}/{sticker.target}</span>
        </div>
      ) : null}
      <Button variant="edge" size="lg" className="w-full" onClick={onClose}>Close</Button>
    </Popup>
  )
}

export default StickerSheet
