// "On your calculator" at the foot of an unfolded worked example
// (docs/calculator.md): a button that opens the example's keys and a working
// calculator to press them on. The article draws it only while the example is
// unfolded, so folding the example puts the calculator away with it.

import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import calculatorKeys from 'virtual:calculator-keys'
import { KeysOpener } from '@/components/calculator/KeysOpener'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { matchExamples, pageExamples, type ExampleKeys } from '@/lib/calculator/keySequence'
import { conceptExam, findSyllabiForConcept } from '@/lib/conceptMatch'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { examIdFromFile } from '@/lib/wikiRoutes'
import { calculatorShelf, type CalculatorShelf } from '@/stores/calculator'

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
    return calculatorShelf(exam && wikiExamIdToProgressKey(exam.examId))
  }, [syllabi, concept, popupSource, active?.fileName, from])
}

export default function ExampleCalculator({ concept, markdown, offset }: ExampleCalculatorProps) {
  const keys = useMemo(() => keysFor(concept, markdown, offset), [concept, markdown, offset])
  return keys ? <WithKeys concept={concept} keys={keys} /> : null
}

function WithKeys({ concept, keys }: { concept: string; keys: ExampleKeys }) {
  return <KeysOpener keys={keys} shelf={useShelf(concept)} source="example" className="border-t border-border px-5 py-4" />
}
