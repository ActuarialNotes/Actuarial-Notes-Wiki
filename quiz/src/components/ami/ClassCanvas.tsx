import { useEffect, useMemo, useState } from 'react'
import katex from 'katex'
import { MarkdownText } from '@/components/MarkdownText'
import { useTheme } from '@/hooks/useTheme'
import { canvasAt, type CanvasCue } from '@/lib/classCanvas'
import { themedFigureSrc } from '@/lib/figureTheme'
import { vaultMediaUrl } from '@/lib/vaultAssets'
import { cn } from '@/lib/utils'

/**
 * Ami's canvas (docs/classes.md §11.7): the concept's figure drawn in as she
 * defines it, its formulas written up as she reads them, and the worked
 * example's question and working added line by line. What is shown is
 * `canvasAt` at the track's time, read every frame; the newest piece is
 * underlined in ink.
 */
export function ClassCanvas({ cues, time }: { cues: readonly CanvasCue[]; time: () => number }) {
  const [now, setNow] = useState(time)
  useEffect(() => {
    let frame = 0
    const tick = () => { setNow(time()); frame = requestAnimationFrame(tick) }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [time])
  const { theme } = useTheme()
  const { shown, drawn, newest } = canvasAt(cues, now)
  const html = useMemo(() => {
    const out = new Map<string, string>()
    for (const c of cues) {
      if (c.kind === 'formula' || c.kind === 'step') {
        out.set(c.latex, katex.renderToString(c.latex, { displayMode: c.kind === 'formula', throwOnError: false }))
      }
    }
    return out
  }, [cues])
  if (shown.length === 0) return null
  const figure = shown.find(c => c.kind === 'figure')
  const rest = shown.filter(c => c.kind !== 'figure')
  const src = figure && figure.kind === 'figure' ? themedFigureSrc(vaultMediaUrl(figure.path), theme) : undefined
  return (
    <div className="flex flex-col gap-3 rounded-[18px] border border-border p-3" data-testid="class-canvas" aria-hidden>
      {src && (
        <div className="relative mx-auto w-full max-w-[300px]">
          <img
            src={src}
            alt=""
            className="block w-full"
            style={{ clipPath: `inset(0 ${(1 - drawn) * 100}% 0 0)`, transition: 'clip-path 120ms linear' }}
          />
          {drawn < 1 && (
            <span className="absolute inset-y-[8%] w-[2px] bg-foreground" style={{ left: `${drawn * 100}%` }} />
          )}
        </div>
      )}
      {rest.map((c, i) => {
        const isNew = shown.indexOf(c) === newest
        const key = `${c.kind}-${c.at}`
        if (c.kind === 'given') {
          return <MarkdownText key={key} className={cn('class-canvas-in text-[15px] font-semibold', isNew && 'class-canvas-new')}>{c.markdown}</MarkdownText>
        }
        if (c.kind === 'formula') {
          return (
            <div
              key={key}
              className={cn('class-canvas-in overflow-x-auto rounded-[14px] border border-border px-3 py-1', isNew && 'class-canvas-new')}
              dangerouslySetInnerHTML={{ __html: html.get(c.latex) ?? '' }}
            />
          )
        }
        if (c.kind === 'step') {
          return (
            <div key={key} className={cn('class-canvas-in flex items-baseline gap-2 overflow-x-auto text-[17px]', isNew && 'class-canvas-new')}>
              <span className="w-5 shrink-0 text-right text-sm tabular-nums">{rest.slice(0, i + 1).filter(x => x.kind === 'step').length}</span>
              <span dangerouslySetInnerHTML={{ __html: html.get(c.latex) ?? '' }} />
            </div>
          )
        }
        return null
      })}
    </div>
  )
}
