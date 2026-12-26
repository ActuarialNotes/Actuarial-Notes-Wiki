// One clip, read back (docs/actuarial-tools.md §20): where it was taken, its
// picture, and what was read off it as text, a table and figures. A table
// opens in any tool that takes one; the figures are offered on every tool's
// value sheet, under "From your clips". Drawn by the clip just taken and by
// the Clips page.

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { clipFigures, tableCsvText, tableToCsv } from '@/lib/clip'
import type { Clip } from '@/lib/clipStore'
import { runPath, toolSlug, TOOLS, type ToolSpec } from '@/lib/tools'
import { csvInput, guessMapping, triangleShaped } from '@/lib/workflowCsv'
import { Chevron } from '@/components/apply/ApplyParts'
import { OUTLINE_ROW_RULE, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { inkChip } from '@/components/ui/ink'
import { useToast } from '@/hooks/useToast'
import { useClips } from '@/stores/clips'
import { cn } from '@/lib/utils'

type Tab = 'text' | 'table' | 'figures'

/**
 * The tools a clipped table opens in, with the input it gives each. A clip
 * shaped like a triangle (origins down the side, ages across the top) is
 * offered to the tools that take one triangle; any other table to the tools
 * whose table it fills, by its headers or its columns' kinds (`guessMapping`).
 */
export function toolsForTable(table: string[][] | null): { spec: ToolSpec; input: Record<string, unknown> }[] {
  if (!table || table.length < 2) return []
  const csv = tableToCsv(table)
  const triangle = triangleShaped(csv)
  return TOOLS.flatMap(spec => {
    const mapping = guessMapping(csv, spec)
    const mapped = spec.fields.filter(f => mapping[f.key])
    if (triangle) {
      // A tool with two triangles (paid and incurred, a ratio's two) takes the clip as its first.
      const first = mapped.find(f => f.kind === 'triangle')
      if (!first || mapped.some(f => f.kind !== 'triangle')) return []
      return [{ spec, input: csvInput(csv, spec, { [first.key]: mapping[first.key] }) as Record<string, unknown> }]
    }
    if (!mapped.some(f => f.kind === 'table')) return []
    return [{ spec, input: csvInput(csv, spec, mapping) as Record<string, unknown> }]
  })
}

async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text)
    useToast.getState().showToast(`${what} copied`)
  } catch {
    useToast.getState().showToast('Copying isn’t allowed here')
  }
}

export function ClipView({ clip }: { clip: Clip }) {
  const figures = useMemo(() => clipFigures(clip.text, clip.table), [clip.text, clip.table])
  const tabs = ([
    ['text', 'Text', clip.text ? 1 : 0],
    ['table', 'Table', clip.table ? clip.table.length : 0],
    ['figures', 'Figures', figures.length],
  ] as const).filter(([, , n]) => n > 0)
  const [tab, setTab] = useState<Tab>(clip.table ? 'table' : 'text')
  const shown = tabs.some(([t]) => t === tab) ? tab : tabs[0]?.[0]
  const tools = useMemo(() => toolsForTable(clip.table), [clip.table])
  const saved = useClips(s => s.clips.some(c => c.id === clip.id))
  const where = clip.source.page ? `${clip.source.title}, page ${clip.source.page}` : clip.source.title

  return (
    <div className="space-y-4" data-testid="clip-view">
      <p className="text-[15px]">
        From{' '}
        {clip.source.document ? <span className="font-semibold">{where}</span> : <Link to={clip.source.path} className="font-semibold underline underline-offset-2">{where}</Link>}
      </p>

      {clip.image && (
        <img
          src={clip.image}
          alt={`The clip from ${where}`}
          className="max-h-72 w-full rounded-[14px] border border-border bg-white object-contain"
          data-zoomable
          data-testid="clip-image"
        />
      )}

      {tabs.length === 0 ? (
        <p className="text-[15px]" data-testid="clip-no-text">
          No text was read from this clip{clip.image ? ', only its picture' : ''}. A scanned page is a picture with no text in it.
        </p>
      ) : (
        <>
          {tabs.length > 1 && (
            <div role="tablist" aria-label="Show" className="flex gap-2">
              {tabs.map(([t, label, n]) => (
                <button key={t} type="button" role="tab" aria-selected={shown === t} onClick={() => setTab(t)} className={inkChip(shown === t)} data-testid={`clip-tab-${t}`}>
                  {label}
                  {t !== 'text' && <span className="ml-1.5 font-medium tabular-nums">{n}</span>}
                </button>
              ))}
            </div>
          )}

          {shown === 'text' && (
            <div className="space-y-2">
              <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-[14px] border border-border p-3 font-sans text-[15px] leading-relaxed" data-testid="clip-text">{clip.text}</pre>
              <button type="button" onClick={() => void copy(clip.text, 'Text')} className="text-[15px] font-semibold underline underline-offset-2">Copy text</button>
            </div>
          )}

          {shown === 'table' && clip.table && (
            <div className="space-y-3">
              <div className="max-h-64 overflow-auto rounded-[14px] border border-border">
                <table className="w-full border-collapse text-[14px] tabular-nums" data-testid="clip-table">
                  <tbody>
                    {clip.table.map((row, i) => (
                      <tr key={i} className={cn('border-b border-border last:border-b-0', i === 0 && 'font-semibold')}>
                        {row.map((cell, j) => (
                          <td key={j} className="whitespace-nowrap px-2.5 py-1.5">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <button type="button" onClick={() => void copy(tableCsvText(clip.table!), 'Table')} className="text-[15px] font-semibold underline underline-offset-2">Copy as CSV</button>
              {tools.length > 0 ? (
                <section className="space-y-1.5">
                  <h3 className="text-[15px] font-bold">Open in a tool</h3>
                  <div className={cn(OUTLINE_TILE, 'flex flex-col px-4')} data-testid="clip-tools">
                    {tools.map(({ spec, input }) => (
                      <Link
                        key={spec.id}
                        to={runPath(toolSlug(spec), input, spec.area)}
                        // A clip opened in a tool before it was saved is saved on the way.
                        onClick={() => { if (!saved) useClips.getState().save(clip) }}
                        className={cn(OUTLINE_ROW_RULE, 'flex min-h-[52px] items-center gap-3 py-2 text-[16px] font-medium')}>
                        <span className="min-w-0 flex-1 truncate">{spec.name}</span>
                        <Chevron />
                      </Link>
                    ))}
                  </div>
                </section>
              ) : (
                <p className="text-[15px]">No tool takes a table of this shape. Its figures can still be used one at a time.</p>
              )}
            </div>
          )}

          {shown === 'figures' && (
            <div className="space-y-2">
              <div className={cn(OUTLINE_TILE, 'flex max-h-64 flex-col overflow-auto px-4')} data-testid="clip-figures">
                {figures.map((f, i) => (
                  <div key={i} className={cn(OUTLINE_ROW_RULE, 'flex items-baseline gap-3 py-2')}>
                    <span className="min-w-0 flex-1 truncate text-[15px]">{f.label || 'No label'}</span>
                    <span className="shrink-0 text-[15px] font-semibold tabular-nums">{f.shown}</span>
                  </div>
                ))}
              </div>
              <p className="text-[15px]">{saved ? 'Tap a value on any tool to use one of these.' : 'Save the clip, then tap a value on any tool to use one of these.'}</p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
