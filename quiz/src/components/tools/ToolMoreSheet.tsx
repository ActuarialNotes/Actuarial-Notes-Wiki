// The **More sheet** of a tool's page (docs/tool-template-v4.md): everything
// that isn't the answer, the picture or an input. Learn the method with the
// reader's level, the working, what the tool reads and was tested against,
// the published figures its answer can be set beside, where it sits in its
// chain and what feeds it, the copy and download actions, and Start again.

import { useState, type ReactNode } from 'react'
import { ArrowRight, BookOpen, Bot, Braces, ChevronRight, Download, Link2, RotateCcw } from 'lucide-react'
import { figuresFitting, formatValue } from '@/lib/tools'
import type { MasteryState } from '@/lib/mastery'
import { playSound } from '@/lib/soundEngine'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { CheckMark } from '@/components/CheckMark'
import { LevelSquare } from '@/components/LevelSquare'
import { FigureDetails, FigureLine } from './FigureNote'
import { ChainStrip } from './LedgerParts'
import { MenuHeader } from './ToolCard'
import { TakesFrom } from './ToolNeighbours'
import type { ToolMenuItem } from './ToolMenu'
import type { ToolCardModel } from './useToolCard'

const ICONS = { method: BookOpen, link: Link2, ai: Bot, json: Braces, download: Download, next: ArrowRight }

/** The words a figure that matches the answer gives for having no Use button. */
const COMPARISON_ONLY = 'For comparison only: no input of this tool takes it.'

const ROW = 'flex min-h-[52px] w-full items-center gap-3 border-b border-border px-4 text-left text-[16px] last:border-0 hover:bg-foreground/5 disabled:opacity-40'

export function ToolMoreSheet({ model: m, notation, onOpenMethod, methodLevel, methodToday = false, onClose }: {
  model: ToolCardModel
  notation: string | null
  onOpenMethod?: () => void
  methodLevel?: MasteryState
  methodToday?: boolean
  onClose: () => void
}) {
  const spec = m.spec
  const result = m.stale ? null : m.result
  const [copied, setCopied] = useState<string | null>(null)
  const [figure, setFigure] = useState<string | null>(null)
  const fitting = figuresFitting(spec.id)
  // The method has its own row, and the next tools are the page's Use in rows.
  const items = m.menu.filter(i => i.key !== 'method' && i.icon !== 'next')
  const choose = async (item: ToolMenuItem) => {
    const text = item.run()
    if (typeof text !== 'string') return onClose()
    try {
      await navigator.clipboard.writeText(text)
      playSound('copy')
      setCopied(item.key)
      window.setTimeout(() => setCopied(null), 1400)
    } catch {
      // Clipboard blocked: nothing to say it was copied.
    }
  }
  return (
    <Popup onClose={onClose} labelledBy="tool-more-title" sound="menu">
      <div className="max-h-[80vh] space-y-4 overflow-y-auto p-4" data-testid="tool-more-sheet">
        <PopupTitle id="tool-more-title">{spec.name}</PopupTitle>

        <Card>
          {onOpenMethod && (
            <button type="button" onClick={() => { onClose(); onOpenMethod() }} className={ROW} data-testid="tool-learn-method">
              <LevelSquare state={methodLevel ?? 'new'} size="sm" today={methodToday} className="h-4 w-4 rounded-[4px]" />
              <span className="min-w-0 flex-1">Learn the method</span>
              <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
            </button>
          )}
          {result && result.trace.length > 0 && (
            <details className="group border-b border-border last:border-0">
              <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-3 px-4 text-[16px] hover:bg-foreground/5 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">Show working</span>
                <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" aria-hidden />
              </summary>
              <div className="space-y-1.5 px-4 pb-3" data-math-scope>
                {notation && <p className="font-mono text-[13px]" data-testid="tool-notation">{notation}</p>}
                <ol className="space-y-1.5">
                  {result.trace.map((step, k) => (
                    <li key={k} className="flex items-baseline justify-between gap-3 border-b border-border pb-1.5 text-sm last:border-0">
                      <span className="min-w-0">
                        <span className="block">{step.label}</span>
                        <span className="block truncate font-mono text-[13px]">{step.formula}</span>
                      </span>
                      <span className="shrink-0 font-semibold tabular-nums">{formatValue(step.result, step.unit)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </details>
          )}
        </Card>

        <div className="px-1 text-sm"><MenuHeader spec={spec} onRead={onClose} /></div>

        {fitting.length > 0 && (
          <Card testId="tool-comparison">
            <div className="px-4 py-1">
              {fitting.map(f => (
                <div key={f.id}>
                  <FigureLine figure={f} open={figure === f.id} onToggle={() => setFigure(o => (o === f.id ? null : f.id))} />
                  {figure === f.id && <FigureDetails figure={f} noUse={COMPARISON_ONLY} />}
                </div>
              ))}
            </div>
          </Card>
        )}

        <ChainStrip toolId={spec.id} />
        <TakesFrom neighbours={m.neighbours.before} linked={m.linkedTool} />

        <Card>
          {items.map(item => {
            const Icon = ICONS[item.icon]
            return (
              <button key={item.key} type="button" disabled={item.disabled} onClick={() => void choose(item)} className={ROW}>
                {copied === item.key ? <CheckMark className="h-5 w-5" /> : <Icon className="h-5 w-5" aria-hidden />}
                {copied === item.key ? 'Copied' : item.label}
              </button>
            )
          })}
          <button type="button" onClick={() => { m.reset(); onClose() }} className={ROW} data-testid="tool-start-again">
            <RotateCcw className="h-5 w-5" aria-hidden /> Start again
          </button>
        </Card>
      </div>
    </Popup>
  )
}

function Card({ children, testId }: { children: ReactNode; testId?: string }) {
  return <div className="overflow-hidden rounded-[14px] border-[1.5px] border-foreground empty:hidden" data-testid={testId}>{children}</div>
}
