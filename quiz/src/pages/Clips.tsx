// The Clips page (`/tools/clips`, docs/actuarial-tools.md §20): what the
// clipping tool saved, newest first, kept in this browser. A clip opens in a
// popup with its text, table and figures, the tools its table opens in, and
// Delete. **New clip** draws a box over the page the reader came from.

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Scissors } from 'lucide-react'
import { clipFigures } from '@/lib/clip'
import type { Clip } from '@/lib/clipStore'
import { useClips } from '@/stores/clips'
import { ClipView } from '@/components/clip/ClipView'
import { Chevron } from '@/components/apply/ApplyParts'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { GROUND, OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { backLabel, useBack, usePageLabel } from '@/hooks/useBack'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { cn } from '@/lib/utils'

/** "Table · 14 figures · Dec 19": what a clip holds and when it was taken. */
export function clipSummary(clip: Clip): string {
  const parts: string[] = []
  if (clip.table) parts.push(`Table of ${clip.table.length} rows`)
  const n = clipFigures(clip.text, clip.table).length
  if (n) parts.push(`${n} ${n === 1 ? 'figure' : 'figures'}`)
  if (!clip.text && clip.image) parts.push('Picture')
  parts.push(new Date(clip.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
  return parts.join(' · ')
}

export default function ClipsPage() {
  usePageLabel('Clips')
  const back = useBack({ to: '/tools', label: 'Tools' })
  const clips = useClips(s => s.clips)
  const remove = useClips(s => s.remove)
  const start = useClips(s => s.start)
  const navigate = useNavigate()
  const [open, setOpen] = useState<string | null>(null)
  const opened = clips.find(c => c.id === open) ?? null

  // A new clip is taken of the page before this one: that is what was being read.
  const newClip = () => {
    if (back.fromTrail) {
      navigate(-1)
      window.setTimeout(start, 350)
    } else start()
  }

  return (
    <div className={cn(GROUND, 'flex min-h-dvh flex-col')}>
      <div className="mx-auto w-full max-w-xl flex-1 px-5 pb-8 pt-3 sm:px-6">
        <header className="-ml-3 flex items-center gap-1">
          <Link
            to={back.to}
            state={RESTORE_SCROLL}
            onClick={back.onLinkClick}
            aria-label={backLabel(back)}
            title={backLabel(back)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden />
          </Link>
          <h1 className="text-[22px] font-bold">Clips</h1>
        </header>

        {clips.length === 0 ? (
          <div className="space-y-3 pt-6" data-testid="clips-empty">
            <p className="text-[17px]">
              Clip a table off a PDF page, a figure off a concept page or a picture, and use it in a tool.
            </p>
            <p className="text-[15px]">
              Start a clip from the scissors in the PDF reader, Clip in the profile menu, or Ctrl Shift X (⌘ Shift X on a Mac), then drag over what you want.
            </p>
          </div>
        ) : (
          <div className={cn(OUTLINE_TILE, 'mt-5 flex flex-col px-4')} data-testid="clips-list">
            {clips.map(c => (
              <button
                key={c.id}
                type="button"
                onClick={() => setOpen(c.id)}
                className={cn(OUTLINE_ROW_RULE, 'flex min-h-[64px] w-full items-center gap-3 py-2 text-left')}
                data-testid="clip-row"
              >
                {c.image ? (
                  <img src={c.image} alt="" className="h-11 w-11 shrink-0 rounded-[8px] border border-border bg-white object-cover" />
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-border" aria-hidden>
                    <Scissors className="h-5 w-5" />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[17px] font-medium">{c.name}</span>
                  <span className="block truncate text-sm">{clipSummary(c)}</span>
                </span>
                <Chevron />
              </button>
            ))}
          </div>
        )}
      </div>

      <StickyFoot className="bg-background px-4 [--material:var(--background)]" innerClassName="max-w-xl">
        <Button size="main" className="w-full" onClick={newClip} data-testid="clips-new">
          New clip
        </Button>
      </StickyFoot>

      {opened && (
        <Popup onClose={() => setOpen(null)} labelledBy="clip-open-title">
          <div className="space-y-4">
            <PopupTitle id="clip-open-title">{opened.name}</PopupTitle>
            <ClipView clip={opened} />
          </div>
          <PopupFoot>
            <Button
              variant="edge"
              size="main"
              className="w-full text-destructive"
              onClick={() => { remove(opened.id); setOpen(null) }}
              data-testid="clip-delete"
            >
              Delete clip
            </Button>
          </PopupFoot>
        </Popup>
      )}
    </div>
  )
}
