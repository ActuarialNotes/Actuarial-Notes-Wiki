// The formula sheet on paper (docs/formula-sheet.md): what its PDF is read
// from (lib/formulaPdf.ts) and the only thing the Formula sheet page prints, black on white in three columns whatever the
// theme. It hangs off the body, so printing can drop the app beside it
// (`.formula-print` in index.css); on screen it is off the page, where the
// formulas too wide for a column are measured and shrunk to fit.

import { useEffect, useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { FormulaLabel, FormulaTex } from '@/components/learn/FormulaTex'
import type { SheetObjective } from '@/lib/formulaSheet'

/** A CSS string literal, for the page's margin boxes. */
const cssString = (text: string) => `"${text.replace(/["\\\n]/g, ' ')}"`

export function FormulaPrintSheet({ title, choice, objectives, leftOff, onReady }: {
  title: string
  /** "Don't know yet · Main formulas" */
  choice: string
  objectives: SheetObjective[]
  leftOff: readonly string[]
  /** Called with the typeset sheet once it is fitted. */
  onReady?: (sheet: HTMLElement) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const ready = useRef(onReady)
  useEffect(() => { ready.current = onReady })

  useLayoutEffect(() => {
    let live = true
    const fit = () => {
      for (const box of ref.current?.querySelectorAll<HTMLElement>('.formula-print-tex') ?? []) {
        const math = box.firstElementChild as HTMLElement | null
        if (!math) continue
        math.style.fontSize = ''
        // A long formula breaks at its operators; only what still runs past the
        // column (a wide fraction) is shrunk, in steps, since a smaller size
        // breaks in other places.
        for (let size = 0.95; size > 0.4 && box.scrollWidth > box.clientWidth; size -= 0.05) {
          math.style.fontSize = `${size}em`
        }
      }
    }
    fit()
    // KaTeX's own faces decide the widths, so it is measured again with them in.
    void document.fonts.ready.then(() => {
      if (!live) return
      fit()
      if (ref.current) ready.current?.(ref.current)
    })
    return () => { live = false }
  }, [objectives])

  const printed = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  return createPortal(
    <div ref={ref} className="formula-print" aria-hidden="true" data-testid="formula-print">
      <style>{`@media print { @page formulas {
        @bottom-left { content: ${cssString(`Actuarial Notes · ${title} · ${choice} · quiz.actuarialnotes.com · ${printed}`)}; font: 7.5pt sans-serif; white-space: nowrap; }
        @bottom-right { content: counter(page) " of " counter(pages); font: 7.5pt sans-serif; }
      } }`}</style>
      <div className="formula-print-title"><b>{title}</b><span>{choice}</span><span className="formula-print-brand"><img src="/actuarialnotes-logo.svg" alt="" />Actuarial Notes</span></div>
      <div className="formula-print-columns">
        {objectives.map(o => (
          <section key={o.name}>
            <h2 data-objective={o.name}>{o.name}{o.weight && <span> {o.weight}</span>}</h2>
            {o.concepts.map(c => (
              <div key={c.name}>
                <h3>{c.name}</h3>
                {c.formulas.map((f, i) => (
                  <div key={i}>
                    {f.section && f.section !== c.formulas[i - 1]?.section && <p><FormulaLabel text={f.section} /></p>}
                    <div className="formula-print-tex"><FormulaTex tex={f.tex} /></div>
                  </div>
                ))}
              </div>
            ))}
          </section>
        ))}
        {leftOff.length > 0 && <p>Left off because their Fact Check has a critical issue open: {leftOff.join(', ')}.</p>}
      </div>
    </div>,
    document.body,
  )
}
