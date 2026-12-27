// The clipping tool's two screens (docs/actuarial-tools.md §20), lazy: the box
// the reader drags over the page, then the clip it took, in a popup, to save.

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { bigEnough, clipTable, clipText, rectFrom, type ClipRect } from '@/lib/clip'
import { captureBox, CLIP_IGNORE } from '@/lib/clipExtract'
import type { Clip } from '@/lib/clipStore'
import { useClips } from '@/stores/clips'
import { useToast } from '@/hooks/useToast'
import { playSound } from '@/lib/soundEngine'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { ClipView } from './ClipView'

export default function ClipLayer() {
  const mode = useClips(s => s.mode)
  const draft = useClips(s => s.draft)
  if (mode === 'drawing') return <ClipBox />
  if (mode === 'taken' && draft) return <TakenClip clip={draft} />
  return null
}

const newId = () => `clip-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`

/**
 * The box: the whole screen dimmed, a crosshair, and a hole cut where the
 * reader drags. Let go and what is under the hole is read; Escape or a tap
 * that drew no box lets go of the clip.
 */
function ClipBox() {
  const cancel = useClips(s => s.cancel)
  const take = useClips(s => s.take)
  const [from, setFrom] = useState<{ x: number; y: number } | null>(null)
  const [box, setBox] = useState<ClipRect | null>(null)
  const [reading, setReading] = useState(false)
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.stopPropagation()
      e.preventDefault()
      cancel()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [cancel])

  const finish = async (r: ClipRect) => {
    setReading(true)
    const capture = await captureBox(r)
    const text = clipText(capture.words)
    const clip: Clip = {
      id: newId(),
      at: Date.now(),
      name: capture.source.page ? `${capture.source.title}, page ${capture.source.page}` : capture.source.title,
      source: capture.source,
      text,
      table: clipTable(capture.words),
      image: capture.image,
    }
    take(clip)
  }

  return createPortal(
    <div
      ref={layerRef}
      {...{ [CLIP_IGNORE]: '' }}
      className="fixed inset-0 z-[300] touch-none select-none"
      style={{ cursor: 'crosshair' }}
      role="application"
      aria-label="Drag over what you want to clip. Escape to stop."
      // Heard as the loupe set down and lifted off (OverlaySound); Cancel is that leaving.
      data-overlay-sound="lens"
      data-testid="clip-layer"
      onPointerDown={e => {
        if (reading) return
        e.currentTarget.setPointerCapture(e.pointerId)
        setFrom({ x: e.clientX, y: e.clientY })
        setBox(null)
      }}
      onPointerMove={e => {
        if (from) setBox(rectFrom(from, { x: e.clientX, y: e.clientY }))
      }}
      onPointerUp={e => {
        if (!from) return
        const r = rectFrom(from, { x: e.clientX, y: e.clientY })
        setFrom(null)
        if (bigEnough(r)) {
          playSound('snip') // the scissors closing on what the box holds
          void finish(r)
        }
        else setBox(null)
      }}
    >
      {box ? (
        // The hole: the page shows through it, the rest is dimmed by its shadow.
        <div
          className="pointer-events-none absolute rounded-[6px] border-2 border-dashed border-foreground"
          style={{ left: box.x, top: box.y, width: box.w, height: box.h, boxShadow: '0 0 0 200vmax rgb(0 0 0 / 0.45)' }}
          data-testid="clip-box"
        />
      ) : (
        <div className="pointer-events-none absolute inset-0 bg-black/45" />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-[max(1rem,env(safe-area-inset-top))] flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border-[1.5px] border-foreground bg-ground py-1.5 pl-4 pr-1.5 text-[15px] font-semibold text-foreground">
          <span>{reading ? 'Reading the clip…' : 'Drag over what you want to clip'}</span>
          <button
            type="button"
            onPointerDown={e => e.stopPropagation()}
            onClick={cancel}
            data-sound="none"
            className="h-9 rounded-full px-3.5 text-[15px] font-bold hover:bg-foreground/10"
            data-testid="clip-cancel"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

/** The clip just taken: what it read, to save or to take again. */
function TakenClip({ clip }: { clip: Clip }) {
  const cancel = useClips(s => s.cancel)
  const save = useClips(s => s.save)
  const start = useClips(s => s.start)
  const [name, setName] = useState(clip.name)
  return (
    <Popup onClose={cancel} labelledBy="clip-title" layer="z-[300]">
      <div className="space-y-4" data-testid="clip-taken">
        <PopupTitle id="clip-title">New clip</PopupTitle>
        <label className="block space-y-1">
          <span className="text-[15px] font-semibold">Name</span>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            className="h-11 w-full rounded-[14px] border-[1.5px] border-foreground bg-ground px-3 text-[15px] outline-none focus:ring-2 focus:ring-ring"
            data-testid="clip-name"
          />
        </label>
        <ClipView clip={clip} />
      </div>
      <PopupFoot>
        <Button
          size="main"
          className="w-full"
          onClick={() => {
            save({ ...clip, name: name.trim() || clip.name })
            useToast.getState().showToast('Clip saved', '/tools/clips')
          }}
          data-testid="clip-save"
        >
          Save clip
        </Button>
        <Button variant="edge" size="main" className="w-full" onClick={start} data-testid="clip-again">
          Clip again
        </Button>
      </PopupFoot>
    </Popup>
  )
}
