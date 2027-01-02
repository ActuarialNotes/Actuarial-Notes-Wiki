// An exam's formula sheet (docs/formula-sheet.md): `/wiki/formulas/<exam
// page>`, a button in the header of the exam's study guide. Free, and open to a
// visitor. What is on it is `lib/formulaSheet.ts`, read off the bundled
// concept pages; its PDF is made here (`lib/formulaPdf.ts`) and read in the
// app's own viewer.

import { useEffect, useMemo, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useParams } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import wikiBundle from 'virtual:wiki-content'
import { FormulaPrintSheet } from '@/components/learn/FormulaPrintSheet'
import { FormulaLabel, FormulaTex } from '@/components/learn/FormulaTex'
import { LevelSquare } from '@/components/LevelSquare'
import { HeaderBack, Wordmark } from '@/components/nav/Places'
import { Button } from '@/components/ui/button'
import { GROUND, OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { useBack, usePageLabel } from '@/hooks/useBack'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { openConceptOverlay, useConceptPopup } from '@/hooks/useConceptPopup'
import { useCopyCountry } from '@/hooks/useCopyCountry'
import { openPdfReader } from '@/hooks/usePdfReader'
import { useWikiPageHead } from '@/hooks/useWikiPageHead'
import { trackFormulaSheetPdfOpened } from '@/lib/analytics'
import { examProgressKeyFromFile } from '@/lib/examMenu'
import { parseExamPage } from '@/lib/examPage'
import {
  buildFormulaSheet, countFormulas, formulaSheetRoute, loadSheetChoice, pickSheet, saveSheetChoice,
  type SheetChoice, type SheetLength, type SheetShow,
} from '@/lib/formulaSheet'
import { absoluteUrl } from '@/lib/seoHead'
import { cn } from '@/lib/utils'
import { installWikiBundle } from '@/lib/wikiBundle'
import { fromSlug, shortExamName, wikiRoute } from '@/lib/wikiRoutes'

installWikiBundle(wikiBundle)

const SHOW_LABEL: Record<SheetShow, string> = { all: 'All', know: 'Know', learn: "Don't know yet" }
const LENGTH_LABEL: Record<SheetLength, string> = { main: 'Main formulas', all: 'All formulas' }
/** Which concepts a filter holds, in the levels' own names. */
const SHOW_NOTE: Record<SheetShow, string | null> = {
  all: null,
  know: 'Concepts at Level 2 or Level 3.',
  learn: 'Concepts that are New, Level 1 or Forgotten.',
}
const EMPTY: Record<SheetShow, string> = {
  all: 'No formulas on this exam yet.',
  know: 'No concepts at Level 2 yet.',
  learn: 'You know every formula on this sheet.',
}
const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring'

/** The PDF made last: dropped when the next one is made, since the reader outlives this page. */
let lastPdf: string | null = null

export default function FormulaSheet() {
  const { slug = '' } = useParams()
  const file = fromSlug(slug)
  const exam = shortExamName(file)
  const back = useBack({ to: wikiRoute({ kind: 'exam', name: file }), label: exam })
  usePageLabel('Formula sheet')

  const markdown = wikiBundle.files[`${file}.md`]
  const sheet = useMemo(
    () => (markdown ? buildFormulaSheet(parseExamPage(markdown).objectives, n => wikiBundle.files[`Concepts/${n}.md`]) : null),
    [markdown],
  )
  // A search result of its own, or a 404 for an exam with no sheet (docs/seo.md).
  useWikiPageHead('formulas', file, !sheet || sheet.objectives.length === 0)
  const { levelOf } = useConceptLevels()
  const [choice, setChoice] = useState<SheetChoice>(() => loadSheetChoice(window.localStorage))
  const choose = (next: Partial<SheetChoice>) => {
    const to = { ...choice, ...next }
    setChoice(to)
    saveSheetChoice(window.localStorage, to)
  }
  const picked = useMemo(
    () => (sheet ? pickSheet(sheet, choice.show, choice.length, levelOf) : []),
    [sheet, choice, levelOf],
  )
  const counts = useMemo(() => {
    const of = (show: SheetShow) => (sheet ? countFormulas(pickSheet(sheet, show, choice.length, levelOf)) : 0)
    return { all: of('all'), know: of('know'), learn: of('learn') }
  }, [sheet, choice.length, levelOf])
  const pages = useMemo(() => picked.flatMap(o => o.concepts), [picked])
  const checked = pages.filter(c => c.checked).length
  const names = useMemo(() => pages.map(c => c.name), [pages])

  // One objective open at a time, the first until the reader picks; none when
  // they fold the open one.
  const [openName, setOpenName] = useState<string | null | undefined>(undefined)
  const showing = openName === null ? null : picked.find(o => o.name === openName)?.name ?? picked[0]?.name

  // The paper is typeset when it is first asked for: by the button, whose PDF
  // is read from it, or by the browser's own Print.
  const [paper, setPaper] = useState<HTMLElement | 'none' | 'typesetting'>('none')
  const [opening, setOpening] = useState(false)
  const [country] = useCopyCountry()
  useEffect(() => {
    document.body.classList.add('prints-formula-sheet')
    const before = () => flushSync(() => setPaper(p => (p === 'none' ? 'typesetting' : p)))
    window.addEventListener('beforeprint', before)
    return () => {
      document.body.classList.remove('prints-formula-sheet')
      window.removeEventListener('beforeprint', before)
    }
  }, [])
  const title = `${exam} formula sheet`
  const chosen = choice.show === 'all' ? LENGTH_LABEL[choice.length] : `${SHOW_LABEL[choice.show]} · ${LENGTH_LABEL[choice.length]}`
  const makePdf = async (sheet: HTMLElement) => {
    try {
      const { makeFormulaPdf, paperFor } = await import('@/lib/formulaPdf')
      const pdf = await makeFormulaPdf({ sheet, title, choice: chosen, url: absoluteUrl(formulaSheetRoute(file)), paper: paperFor(country) })
      if (lastPdf) URL.revokeObjectURL(lastPdf)
      lastPdf = URL.createObjectURL(pdf)
      openPdfReader({ url: lastPdf, title: 'Formula sheet', subtitle: `${exam} · ${chosen}`, fileName: `${title}.pdf` })
    } catch (err) {
      // A font or the PDF code didn't load: the browser can still print it.
      console.error('Formula sheet PDF failed', err)
      window.print()
    } finally {
      setOpening(false)
    }
  }
  const openPdf = () => {
    trackFormulaSheetPdfOpened({ exam: examProgressKeyFromFile(file), show: choice.show, length: choice.length, formulas: countFormulas(picked) })
    setOpening(true)
    if (paper instanceof HTMLElement && paper.isConnected) void makePdf(paper)
    else setPaper('typesetting')
  }
  const popupOpen = useConceptPopup(s => s.open)

  return (
    <div className={cn(GROUND, 'flex min-h-full flex-1 flex-col')} data-testid="formula-sheet">
      <div
        className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-5 pb-8 pt-3 lg:pt-8"
        style={popupOpen ? { paddingBottom: 'calc(var(--concept-split-height, 50vh) + 1.5rem)' } : undefined}
      >
        <div className="flex items-center justify-between gap-3">
          <HeaderBack back={back} testId="formula-back" />
          {/* A reader can land here from a search result. The rail names the app on a wide screen. */}
          <Wordmark className="lg:hidden" />
        </div>
        <h1 className="mb-5 mt-2 text-[30px] font-bold leading-tight tracking-tight">{exam} formula sheet</h1>
        {!sheet || sheet.objectives.length === 0 ? (
          <p>{sheet ? EMPTY.all : `Couldn't load ${exam}.`}</p>
        ) : (
          <>
            <SegmentedControl<SheetShow>
              label="Which formulas"
              size="xl"
              value={choice.show}
              onChange={show => choose({ show })}
              options={(['all', 'know', 'learn'] as const).map(value => ({
                value,
                flex: value === 'learn' ? 1.5 : 1,
                ariaLabel: `${SHOW_LABEL[value]}, ${counts[value]} formulas`,
                label: <span className="flex flex-col leading-tight"><span>{SHOW_LABEL[value]}</span><span className="tabular-nums">{counts[value]}</span></span>,
              }))}
            />
            <SegmentedControl<SheetLength>
              className="mt-2"
              label="Length"
              size="lg"
              value={choice.length}
              onChange={length => choose({ length })}
              options={(['main', 'all'] as const).map(value => ({ value, label: LENGTH_LABEL[value] }))}
            />
            {SHOW_NOTE[choice.show] && picked.length > 0 && <p className="mt-3 px-1 text-sm">{SHOW_NOTE[choice.show]}</p>}
            {picked.length === 0 && <p className="mt-6 px-1">{EMPTY[choice.show]}</p>}

            <div className="mt-4 flex flex-col gap-2.5">
              {picked.map(o => {
                const open = o.name === showing
                const Chevron = open ? ChevronUp : ChevronDown
                return (
                  <section key={o.name} className={cn(OUTLINE_CARD, 'overflow-hidden')} data-formula-objective={o.name}>
                    <button type="button" onClick={() => setOpenName(open ? null : o.name)} aria-expanded={open} className={cn('flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left text-[17px] font-bold', FOCUS)}>
                      <span className="min-w-0 flex-1">
                        {o.name}
                        {o.weight && <span className="block text-subhead font-normal">{o.weight} of the exam</span>}
                      </span>
                      <span className="tabular-nums font-medium">{countFormulas([o])}</span>
                      <Chevron className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                    </button>
                    {/* A folded objective still names its concepts to a search engine, which never unfolds one. */}
                    {!open && <ul hidden>{o.concepts.map(c => <li key={c.name}><Link to={wikiRoute({ kind: 'concept', name: c.name })}>{c.name}</Link></li>)}</ul>}
                    {open && <div className="flex flex-col gap-2.5 px-2.5 pb-2.5">{o.concepts.map(c => (
                      <div key={c.name} className="rounded-[14px] bg-ground px-4 pb-3 pt-1.5" data-formula-concept={c.name} data-focus-title={c.name} data-math-scope>
                        <button
                          type="button"
                          onClick={() => openConceptOverlay(names, names.indexOf(c.name))}
                          className={cn('flex min-h-11 w-full items-center gap-2.5 text-left font-semibold', FOCUS)}
                        >
                          <LevelSquare state={levelOf(c.name)} size="sm" />
                          {c.name}
                        </button>
                        {c.formulas.map((f, i) => (
                          <div key={i}>
                            {f.section && f.section !== c.formulas[i - 1]?.section && <p className="mt-3 text-subhead"><FormulaLabel text={f.section} /></p>}
                            <div className="overflow-x-auto overflow-y-hidden py-1.5" data-math-block><FormulaTex tex={f.tex} /></div>
                          </div>
                        ))}
                      </div>
                    ))}</div>}
                  </section>
                )
              })}
            </div>
            <p className="mt-5 px-1 text-sm" data-testid="formula-checked">
              {pages.length > 0 && (checked === pages.length
                ? 'Every concept page on this sheet is fact checked.'
                : `${checked} of the ${pages.length} concept pages on this sheet are fact checked. The rest have changed since their check or haven't been checked.`)}
              {sheet.leftOff.length > 0 && ` Left off because their Fact Check has a critical issue open: ${sheet.leftOff.join(', ')}.`}
            </p>
          </>
        )}
      </div>
      {sheet && sheet.objectives.length > 0 && (
        <StickyFoot innerClassName="max-w-2xl" testId="formula-foot">
          <Button size="main" onClick={openPdf} disabled={picked.length === 0 || opening} aria-busy={opening} data-testid="formula-pdf-button">{opening ? 'Opening PDF…' : 'Open PDF'}</Button>
        </StickyFoot>
      )}
      {paper !== 'none' && picked.length > 0 && (
        <FormulaPrintSheet
          title={title}
          choice={chosen}
          objectives={picked}
          leftOff={sheet?.leftOff ?? []}
          onReady={el => {
            setPaper(el)
            if (opening && paper === 'typesetting') void makePdf(el)
          }}
        />
      )}
    </div>
  )
}
