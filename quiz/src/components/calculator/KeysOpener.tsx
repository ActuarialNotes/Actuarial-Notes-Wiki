// The button that opens a list of calculator keys and the calculator they are
// pressed on, at the foot of a worked example and of a question's solution.

import { useEffect, useId } from 'react'
import { Calculator as CalculatorIcon } from 'lucide-react'
import { CalculatorSession, type SessionKeys, type SessionChoice } from '@/components/calculator/CalculatorSession'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { cn } from '@/lib/utils'
import { useCalculator, type CalculatorShelf } from '@/stores/calculator'
import './calculator.css'

export function KeysOpener({ keys, shelf, source, choices, className }: {
  keys: SessionKeys
  shelf: CalculatorShelf
  /** What printed the figures the screens are compared with. */
  source: 'example' | 'solution'
  /** A question's answer choices, one of which its last step can end on. */
  choices?: readonly SessionChoice[]
  className?: string
}) {
  const id = useId()
  const isOpen = useCalculator(s => s.openFor === id)
  const { open, close } = useCalculator.getState()
  useEffect(() => () => close(id), [id, close])

  return (
    <div className={className} data-testid={`${source}-calculator`}>
      {isOpen ? (
        <CalculatorSession keys={keys} shelf={shelf} source={source} choices={choices} onClose={() => close(id)} />
      ) : (
        <button type="button" onClick={() => open(id)} className={cn(buttonVariants({ variant: 'edge' }), 'gap-2')}>
          <CalculatorIcon className="h-5 w-5" aria-hidden="true" />
          On your calculator
        </button>
      )}
    </div>
  )
}
