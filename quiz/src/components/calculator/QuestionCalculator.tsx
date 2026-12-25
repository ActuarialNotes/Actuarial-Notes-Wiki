// "On your calculator" under a practice question's solution (docs/calculator.md
// §1). Drawn only where the solution is, so a question's keys never show before
// its answer does. Nothing for a question with no keys.

import { useEffect, useState } from 'react'
import keyBanks from 'virtual:calculator-question-keys'
import { KeysOpener } from '@/components/calculator/KeysOpener'
import type { SessionKeys } from '@/components/calculator/CalculatorSession'
import { EXAM_LABEL_TO_ID } from '@/lib/examIds'
import { loadChunk } from '@/lib/lazyRoute'
import type { Question } from '@/lib/parser'
import { calculatorShelf } from '@/stores/calculator'

export default function QuestionCalculator({ question }: { question: Question }) {
  // A question another exam borrows carries that exam's suffix (lib/sharedQuestions.ts).
  const id = question.id.split('@')[0]
  const [found, setFound] = useState<{ id: string; keys: SessionKeys } | null>(null)
  useEffect(() => {
    const bank = keyBanks.find(b => b.ids.includes(id))
    if (!bank) return
    let cancelled = false
    loadChunk(bank.load).then(
      m => { if (!cancelled) setFound({ id, keys: m.default[id] }) },
      () => { /* A solution whose keys can't be fetched is a solution without the button. */ },
    )
    return () => { cancelled = true }
  }, [id])

  if (found?.id !== id) return null
  return (
    <KeysOpener
      keys={found.keys}
      shelf={calculatorShelf(EXAM_LABEL_TO_ID[question.exam])}
      source="solution"
      choices={question.options}
      className="rounded-2xl border border-border p-4 has-[>button]:border-0 has-[>button]:p-0"
    />
  )
}
