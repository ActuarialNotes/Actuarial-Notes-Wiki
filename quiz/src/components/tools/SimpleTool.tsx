// The **simple tool** (`lib/toolSimple.ts`): a tool as its title, one picture
// and its sliders. Nothing else is on the card — no answer tiles, no formula,
// no working, no outline around it. The picture is the answer (its point is
// labelled with the value, and dragging it is one more slider); everything
// else is one tap away, in the sheet the More button opens: the answers in
// full, the formula, the working, any warning, what the tool was tested
// against, and the actions (Read about the method, copy, download, Send to…).
//
// It runs the same engine on the same draft as the full card (`useToolCard`),
// so a tool moved here changes how it looks and nothing it computes.

import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import { AlertTriangle, ArrowRight, BookOpen, Bot, Braces, ChevronDown, Download, Link2, MoreHorizontal, RotateCcw } from 'lucide-react'
import { formatValue, toolSlug, type ChoiceField, type NumberField, type ToolResult, type ToolSpec } from '@/lib/tools'
import { fromDisplay, toDisplay } from '@/lib/tools/format'
import { recordRecent } from '@/lib/toolRecent'
import { noteSticker } from '@/lib/stickerStore'
import { STICKERS_ENABLED } from '@/lib/featureFlags'
import { playSound } from '@/lib/soundEngine'
import { cn } from '@/lib/utils'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { CheckMark } from '@/components/CheckMark'
import { ToolFigure } from './ToolFigure'
import { MenuHeader, Sym } from './ToolCard'
import type { ToolMenuItem } from './ToolMenu'
import { useToolCard } from './useToolCard'
import { SwitchMark } from '@/components/you/rows'
import { readSnap, snapUnit, snapValue, writeSnap } from '@/lib/toolSimple'

const ICONS = { method: BookOpen, link: Link2, ai: Bot, json: Braces, download: Download, next: ArrowRight }

export function SimpleTool({
  spec,
  initialInput,
  onOpenMethod,
  onResult,
  embedded = false,
  linked,
  persist = false,
  sender = null,
}: {
  spec: ToolSpec
  initialInput?: unknown
  onOpenMethod?: () => void
  onResult?: (result: ToolResult | null) => void
  embedded?: boolean
  /** Fields another workflow step fills: their values wear the primary colour. */
  linked?: ReadonlySet<string>
  persist?: boolean
  sender?: string | null
}) {
  const m = useToolCard({ spec, initialInput, onOpenMethod, onResult, embedded, persist, sender })
  const [more, setMore] = useState(false)
  // Snapping (lib/toolSimple.ts): sliders and the dragged point land on round values.
  const [snap, setSnapState] = useState(readSnap)
  const setSnap = (on: boolean) => { setSnapState(on); writeSnap(on) }
  const unitOf = (f: NumberField) => snapUnit(spec.id, f)
  const dragTo = (key: string, value: number) => {
    const f = spec.fields.find((x): x is NumberField => x.key === key && x.kind === 'number')
    if (snap && f) m.set(key, snapValue(value, unitOf(f), f))
    else m.dragTo(key, value)
  }
  const choices = m.scalars.filter((f): f is ChoiceField => f.kind === 'choice')
  const sliders = m.scalars.filter((f): f is NumberField => f.kind === 'number')
  const warned = !m.stale && (m.result?.warnings.length ?? 0) > 0

  // A tool's page counts for its sticker and remembers its answer for the catalogue.
  useEffect(() => { if (persist && STICKERS_ENABLED) noteSticker('tools') }, [persist, spec.id])
  const lead = m.result?.tiles[0]
  const leadText = lead && !m.stale ? formatValue(lead.value, lead.unit) : null
  useEffect(() => { if (persist && leadText) recordRecent(toolSlug(spec), leadText) }, [persist, leadText, spec])

  return (
    <div className="space-y-4" data-testid="tool-card" data-simple>
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h2 className="text-[22px] font-bold leading-tight">{spec.name}</h2>
          {choices.map(f => (
            <ChoiceLine key={f.key} field={f} value={String(m.valueOf(f))} linked={linked?.has(f.key)} onChange={v => m.set(f.key, v)} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setMore(true)}
          aria-label="More"
          aria-haspopup="dialog"
          className="relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground text-foreground hover:bg-foreground/5"
          data-testid="tool-more"
        >
          <MoreHorizontal className="h-6 w-6" aria-hidden />
          {/* A warning is in the sheet; the dot says there is one to read. */}
          {warned && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 border-2 border-ground rounded-full bg-foreground" aria-label="has a warning" />}
        </button>
      </header>

      {m.figure && (
        <div className={cn('-mx-1', m.stale && 'opacity-50')} data-testid="tool-answer">
          <ToolFigure figure={m.figure} onDrag={dragTo} height={200} />
        </div>
      )}

      <div className="space-y-2">
        {sliders.map(f => (
          <Slider
            key={f.key}
            field={f}
            value={m.numberOf(f)}
            linked={linked?.has(f.key)}
            error={m.errorAt(f.key)}
            snapTo={snap ? unitOf(f) : null}
            onChange={v => m.set(f.key, v)}
          />
        ))}
        {m.looseError && <p role="alert" className="text-sm text-destructive">{m.looseError}</p>}
      </div>

      {more && (
        <MoreSheet
          spec={spec}
          result={m.stale ? null : m.result}
          notation={m.result ? spec.notation(m.result.input) : null}
          items={m.menu}
          snap={snap}
          onSnap={setSnap}
          snapUnits={sliders.map(f => ({ symbol: f.symbol ?? f.label, unit: `${toDisplay(unitOf(f), f.unit).toLocaleString('en-US', { maximumFractionDigits: 4 })}${f.unit === 'percent' ? '%' : ''}` }))}
          onReset={m.reset}
          onClose={() => setMore(false)}
        />
      )}
    </div>
  )
}

/**
 * A choice that changes what the picture is (the loss distribution), as one
 * line of text under the title: the value and a chevron, a native select laid
 * over it so a phone opens its own picker.
 */
function ChoiceLine({ field, value, linked = false, onChange }: { field: ChoiceField; value: string; linked?: boolean; onChange: (v: string) => void }) {
  const shown = field.options.find(o => o.value === value)?.label ?? value
  return (
    <label
      className={cn(
        'relative mr-2 mt-2 inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-4 text-[16px] font-medium hover:bg-foreground/5',
        linked && 'bg-pick text-pick-foreground',
      )}
      data-field={field.key}
    >
      <span className="sr-only">{field.label}</span>
      <span aria-hidden>{shown}</span>
      <ChevronDown className="h-5 w-5" aria-hidden />
      <select value={value} onChange={e => onChange(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label={field.label}>
        {field.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  )
}

/** One input: its name and value on one line, the slider under them. The value can be typed. */
function Slider({ field, value, linked = false, error, snapTo, onChange }: { field: NumberField; value: number; linked?: boolean; error: string | null; /** The unit the slider snaps to, or null for the field's own step. */ snapTo: number | null; onChange: (v: number) => void }) {
  const [text, setText] = useState<string | null>(null)
  const shown = toDisplay(value, field.unit)
  const id = `simple-${field.key}`
  const sliderMax = Math.max(field.sliderMax ?? field.max, Math.min(value, field.max))
  const rawMin = Math.min(field.sliderMin ?? field.min, Math.max(value, field.min))
  // Snapping, the slider's stops are the unit's multiples, counted from a multiple.
  const sliderMin = snapTo ? Math.floor(rawMin / snapTo) * snapTo : rawMin
  const fill = sliderMax > sliderMin ? Math.min(100, Math.max(0, ((value - sliderMin) / (sliderMax - sliderMin)) * 100)) : 0
  const printed = field.zeroLabel && value === 0 ? field.zeroLabel : formatValue(value, field.unit)
  return (
    <div data-field={field.key} data-linked={linked || undefined}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="py-2 text-[16px]">
          <Sym className="font-semibold">{field.symbol ?? ''}</Sym>
          {field.symbol ? ' ' : ''}{field.label}
        </label>
        <input
          aria-label={`${field.label} value`}
          inputMode="decimal"
          value={text ?? printed}
          onFocus={() => setText(String(shown))}
          onChange={e => {
            setText(e.target.value)
            const n = Number(e.target.value.replace(/[,$%\s]/g, ''))
            if (e.target.value.trim() !== '' && Number.isFinite(n)) onChange(fromDisplay(n, field.unit))
          }}
          onBlur={() => setText(null)}
          className={cn(
            'h-11 w-32 rounded-full border-[1.5px] border-transparent bg-transparent px-3 text-right text-[18px] font-semibold tabular-nums outline-none hover:border-border focus:border-foreground',
            linked && 'bg-pick text-pick-foreground',
          )}
        />
      </div>
      <input
        id={id}
        type="range"
        min={sliderMin}
        max={sliderMax}
        step={snapTo ?? field.step}
        value={value}
        onChange={e => onChange(snapTo ? snapValue(Number(e.target.value), snapTo, field) : Number(e.target.value))}
        className="sim-slider sim-slider-thick"
        style={{ '--sim-fill': `${fill}%` } as CSSProperties}
      />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  )
}

/** Everything that isn't the picture or a slider, in one sheet. */
function MoreSheet({
  spec,
  result,
  notation,
  items,
  snap,
  onSnap,
  snapUnits,
  onReset,
  onClose,
}: {
  spec: ToolSpec
  result: ToolResult | null
  notation: string | null
  items: ToolMenuItem[]
  snap: boolean
  onSnap: (on: boolean) => void
  /** Each slider and the unit it snaps to, said under the switch. */
  snapUnits: { symbol: string; unit: string }[]
  onReset: () => void
  onClose: () => void
}) {
  const [copied, setCopied] = useState<string | null>(null)
  const choose = async (item: ToolMenuItem) => {
    const text = item.run()
    if (typeof text === 'string') {
      try {
        await navigator.clipboard.writeText(text)
        playSound('copy')
        setCopied(item.key)
        window.setTimeout(() => setCopied(null), 1400)
      } catch {
        // Clipboard blocked: nothing to say it was copied.
      }
      return
    }
    onClose()
  }
  return (
    <Popup onClose={onClose} labelledBy="simple-tool-more" sound="menu">
      <div className="max-h-[80vh] space-y-5 overflow-y-auto p-4" data-testid="tool-more-sheet">
        <PopupTitle id="simple-tool-more">{spec.name}</PopupTitle>

        {result && result.tiles.length > 0 && (
          <Section title="Answer">
            {result.tiles.map(t => (
              <Row key={t.symbol + t.label}>
                <span><Sym className="font-semibold">{t.symbol}</Sym> {t.label}</span>
                <b className="font-semibold tabular-nums" data-testid="tool-tile">{formatValue(t.value, t.unit)}</b>
              </Row>
            ))}
          </Section>
        )}

        {result?.warnings.map(w => (
          <p key={w} className="flex items-start gap-1.5 text-sm font-medium">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span className="min-w-0">{w}</span>
          </p>
        ))}

        {notation && (
          <Section title="Formula">
            <p className="py-2 font-mono text-[13px] leading-relaxed">{notation}</p>
          </Section>
        )}

        {result && result.trace.length > 0 && (
          <Section title="Working">
            {result.trace.map((step, k) => (
              <Row key={k}>
                <span className="min-w-0">
                  <span className="block">{step.label}</span>
                  <span className="block truncate font-mono text-[13px]">{step.formula}</span>
                </span>
                <b className="shrink-0 font-semibold tabular-nums">{formatValue(step.result, step.unit)}</b>
              </Row>
            ))}
          </Section>
        )}

        <Section title="Sliders">
          <button
            type="button"
            role="switch"
            aria-checked={snap}
            onClick={() => onSnap(!snap)}
            className="flex min-h-[60px] w-full items-center gap-3 py-2 text-left"
            data-testid="tool-snap"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-medium">Snap to round values</span>
              <span className="block text-[13px]">
                {snapUnits.map((s, k) => (
                  <span key={s.symbol}>{k ? ' · ' : ''}<Sym>{s.symbol}</Sym> by {s.unit}</span>
                ))}
              </span>
            </span>
            <SwitchMark on={snap} />
          </button>
        </Section>

        <div className="text-sm"><MenuHeader spec={spec} onRead={onClose} /></div>

        <Section title="Actions">
          {items.map(item => {
            const Icon = ICONS[item.icon]
            return (
              <button
                key={item.key}
                type="button"
                disabled={item.disabled}
                onClick={() => void choose(item)}
                className="flex min-h-[52px] w-full items-center gap-3 border-b border-border text-left text-[16px] last:border-0 disabled:opacity-40"
              >
                {copied === item.key ? <CheckMark className="h-5 w-5" /> : <Icon className="h-5 w-5" aria-hidden />}
                {copied === item.key ? 'Copied' : item.label}
              </button>
            )
          })}
          <button
            type="button"
            onClick={() => { onReset(); onClose() }}
            className="flex min-h-[52px] w-full items-center gap-3 text-left text-[16px]"
          >
            <RotateCcw className="h-5 w-5" aria-hidden /> Reset to the example
          </button>
        </Section>
      </div>
    </Popup>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h3 className="mb-1 text-[13px] font-bold">{title}</h3>
      <div className="rounded-[14px] border-[1.5px] border-foreground px-3.5">{children}</div>
    </section>
  )
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex items-baseline justify-between gap-3 border-b border-border py-2 text-[15px] last:border-0">{children}</div>
}
