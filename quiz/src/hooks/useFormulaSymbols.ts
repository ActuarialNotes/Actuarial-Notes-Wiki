import { useEffect, useState } from 'react'
import sharedPages from 'virtual:formula-pages'
import { formulaSymbols, texKey, type SymbolNote } from '@/lib/formulaSymbols'
import { fetchWikiFile } from '@/lib/github'

/** How many other pages with the same formula are read for what the first leaves out. */
const OTHER_PAGES = 3

/** The LaTeX KaTeX drew an equation from, which it keeps in the MathML beside it. */
function equationTex(equation: HTMLElement): string {
  return equation.querySelector('annotation[encoding="application/x-tex"]')?.textContent ?? ''
}

/**
 * What each symbol of a magnified equation means, read off the concept page it
 * is on (`concept`, the surface's title) and any other page with the same
 * formula. Empty while it loads, and for an equation no concept page writes.
 */
export function useFormulaSymbols(equation: HTMLElement | undefined, concept: string): SymbolNote[] {
  const [found, setFound] = useState<{ equation: HTMLElement; notes: SymbolNote[] } | null>(null)

  useEffect(() => {
    if (!equation) return
    const tex = equationTex(equation)
    const others = Object.hasOwn(sharedPages, texKey(tex)) ? sharedPages[texKey(tex)]! : []
    const names = [...(concept ? [concept] : []), ...others.filter(n => n !== concept).slice(0, OTHER_PAGES)]
    if (!tex || names.length === 0) return
    let live = true
    // A title that isn't a concept's (an exam's) has no such page: it reads as none.
    void Promise.all(names.map(n => fetchWikiFile(`Concepts/${n}.md`).catch(() => '')))
      .then(pages => { if (live) setFound({ equation, notes: formulaSymbols(tex, pages) }) })
    return () => { live = false }
  }, [equation, concept])

  return found && found.equation === equation ? found.notes : []
}
