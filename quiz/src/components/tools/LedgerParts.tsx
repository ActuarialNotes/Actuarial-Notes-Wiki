// Parts of the Ledger template (docs/tool-template-v3.md) that only some tools
// draw: the **source line** over a Data Source, the **capital card** under
// Insurer Return's answer, which sets the capital an insurer filed against the
// minimum it must hold, and the filing's own figure under an answer.

import { Fragment } from 'react'
import { Database, Landmark } from 'lucide-react'
import { datasetsFor, formatValue, periodLabel, type NumberUnit, type ToolResult } from '@/lib/tools'
import { CheckMark } from '@/components/CheckMark'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { cn } from '@/lib/utils'

/** What a Data Source reads, from whom and under which licence: above its question, not in a menu. */
export function DataSourceLine({ toolId }: { toolId: string }) {
  const datasets = datasetsFor(toolId)
  if (!datasets.length) return null
  // One line per publisher, its licence beside it; Life Table reads two.
  const byPublisher = [...new Map(datasets.map(d => [d.publisher, d])).values()]
  return (
    <div className="flex items-start gap-2 px-1 text-[13px] text-foreground" data-testid="tool-data-source">
      <Database className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
      <p className="min-w-0 leading-snug">
        {byPublisher.map((d, k) => (
          <Fragment key={d.id}>
            {k > 0 && ' · '}
            {d.publisher}, <a href={d.licence.url} target="_blank" rel="noreferrer" className="underline underline-offset-2">{d.licence.name}</a>
          </Fragment>
        ))}
      </p>
    </div>
  )
}

/**
 * The capital an insurer filed against the minimum it must hold, two bars on
 * one scale: what the ratio on line 140 is made of, whichever line is asked.
 */
export function CapitalCard({ result }: { result: ToolResult }) {
  if (result.tool !== 'data.insurer_return') return null
  const capital = result.values.capital_available as number | undefined
  const minimum = result.values.minimum_required as number | undefined
  const capitalLine = result.values.capital_line as string | undefined
  if (capital == null || minimum == null || !(minimum > 0) || !(capital >= 0)) return null
  const top = Math.max(capital, minimum)
  const share = minimum / Math.max(capital, 1e-12)
  const money = (v: number) => formatValue(v, 'money')
  const word = result.values.test === 'BAAT' ? 'net assets available' : 'capital available'
  return (
    <section className={cn(OUTLINE_TILE, 'space-y-2.5 px-3.5 py-3')} data-testid="tool-capital">
      <h3 className="text-[15px] font-bold">Capital against the minimum</h3>
      <p className="text-sm leading-snug">
        <b className="tabular-nums">{money(capital)}</b> <span>{word} (line {capitalLine}) over</span>{' '}
        <b className="tabular-nums">{money(minimum)}</b> <span>minimum required (line 130), $000.</span>
      </p>
      <div className="space-y-1" aria-hidden>
        <div className="h-3.5 rounded bg-[var(--exam-accent-vivid,hsl(var(--foreground)/0.7))]" style={{ width: `${(capital / top) * 100}%` }} />
        <div className="h-3.5 rounded bg-[color-mix(in_srgb,var(--exam-accent-vivid,hsl(var(--foreground)))_45%,hsl(var(--card)))]" style={{ width: `${(minimum / top) * 100}%` }} />
      </div>
      <p className="flex justify-between gap-3 text-[13px]">
        <span>{word.charAt(0).toUpperCase() + word.slice(1)}</span>
        <span>{capital >= minimum ? `The minimum is ${Math.round(share * 100)}% of it` : 'Below the minimum'}</span>
      </p>
    </section>
  )
}

/**
 * The filing's own figure under the answer, when every filed input came from
 * one filing (docs/osfi-tools-design.md): it agrees, or the run's warning
 * says how far apart they are.
 */
export function FiledAnswerLine({ result }: { result: ToolResult }) {
  const filed = result.values.filed_answer as { value: number; unit: NumberUnit; agrees: boolean; name: string; period: string; line: string } | undefined
  if (!filed) return null
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-foreground" data-testid="tool-filed-answer">
      <Landmark className="h-3.5 w-3.5 shrink-0" aria-hidden />
      <span className="min-w-0">
        Filed <b className="font-semibold tabular-nums text-foreground">{formatValue(filed.value, filed.unit)}</b> · {filed.name}, {periodLabel(filed.period)}
        {filed.agrees ? '' : ' · differs'}
      </span>
      {filed.agrees && <CheckMark className="h-3.5 w-3.5 shrink-0" />}
    </p>
  )
}
