import { MarkdownText } from '@/components/MarkdownText'
import type { SymbolNote } from '@/lib/formulaSymbols'

/** What each symbol of the magnified formula means, a row each, in the order it writes them. */
export function FormulaSymbols({ notes }: { notes: SymbolNote[] }) {
  return (
    <section
      aria-label="Symbols"
      tabIndex={0}
      className="max-h-[42dvh] shrink-0 overflow-y-auto overscroll-contain border-y border-border px-4 py-1 sm:px-6"
    >
      <dl className="mx-auto max-w-2xl divide-y divide-border">
        {notes.map(note => (
          // A name too long to sit beside its meaning takes the line above it.
          <div key={note.symbols.join()} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-2.5">
            <dt className="min-w-16 max-w-full overflow-x-auto overflow-y-hidden text-lg">
              <MarkdownText inline>{note.symbols.map(s => `$${s}$`).join(', ')}</MarkdownText>
            </dt>
            <dd className="min-w-0 flex-1 basis-48 text-base leading-snug">
              <MarkdownText inline>{note.text}</MarkdownText>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
