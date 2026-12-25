// "On your calculator" at the foot of an unfolded worked example
// (docs/calculator.md): a button that opens the example's keys and a working
// calculator to press them on. The article draws it only while the example is
// unfolded, so folding the example puts the calculator away with it.

import { useEffect, useId, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Calculator as CalculatorIcon } from 'lucide-react'
import calculatorKeys from 'virtual:calculator-keys'
import { CalculatorSession } from '@/components/calculator/CalculatorSession'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { matchExamples, pageExamples, type ExampleKeys } from '@/lib/calculator/keySequence'
import { conceptExam, findSyllabiForConcept } from '@/lib/conceptMatch'
import { cn } from '@/lib/utils'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { examIdFromFile } from '@/lib/wikiRoutes'
import { useCalculator, type CalculatorShelf } from '@/stores/calculator'
import './calculator.css'

interface ExampleCalculatorProps {
  concept: string
  /** The markdown the article parses, and where this example starts in it. */
  markdown: string
  offset: number
}

function keysFor(concept: string, markdown: string, offset: number): ExampleKeys | null {
  const keys = calculatorKeys[concept]
  if (!keys) return null
  const examples = pageExamples(markdown)
  const at = examples.findIndex(e => e.offset === offset)
  return at === -1 ? null : matchExamples(examples, keys)[at]
}

/** Exam FM's calculator is the BA II Plus; a concept on several exams goes by the one it is read for. */
function useShelf(concept: string): CalculatorShelf {
  const { syllabi } = useWikiSyllabus()
  const { active } = useExamInFocus()
  const popupSource = useConceptPopup(s => (s.open ? s.sourcePath : null))
  const from = useSearchParams()[0].get('from')
  return useMemo(() => {
    const named = from && findSyllabiForConcept(syllabi, concept).find(s => s.fileName && examIdFromFile(s.fileName) === from)
    const exam = named || conceptExam(syllabi, concept, [popupSource, active?.fileName])
    return exam && wikiExamIdToProgressKey(exam.examId) === 'FM' ? 'fm' : 'other'
  }, [syllabi, concept, popupSource, active?.fileName, from])
}

export default function ExampleCalculator({ concept, markdown, offset }: ExampleCalculatorProps) {
  const keys = useMemo(() => keysFor(concept, markdown, offset), [concept, markdown, offset])
  return keys ? <WithKeys concept={concept} keys={keys} /> : null
}

function WithKeys({ concept, keys }: { concept: string; keys: ExampleKeys }) {
  const id = useId()
  const isOpen = useCalculator(s => s.openFor === id)
  const { open, close } = useCalculator.getState()
  const shelf = useShelf(concept)
  useEffect(() => () => close(id), [id, close])

  return (
    <div className="border-t border-border px-5 py-4" data-testid="example-calculator">
      {isOpen ? (
        <CalculatorSession keys={keys} shelf={shelf} onClose={() => close(id)} />
      ) : (
        <button type="button" onClick={() => open(id)} className={cn(buttonVariants({ variant: 'edge' }), 'gap-2')}>
          <CalculatorIcon className="h-5 w-5" aria-hidden="true" />
          On your calculator
        </button>
      )}
    </div>
  )
}
