// The calculator opened from a quiz's More menu (docs/calculator.md §1): blank,
// with no keys to follow. As on a real one, its memory and what is on its
// screen are kept from question to question, and when it is put away.

import { useReducer, useState } from 'react'
import { createPortal } from 'react-dom'
import { CalculatorDock } from '@/components/calculator/CalculatorDock'
import { BA_RESET, type BaSettings } from '@/lib/calculator/ba2plus'
import { createCalculator, type Calculator, type CalculatorModel } from '@/lib/calculator/keySequence'
import { useCalculator, type CalculatorShelf } from '@/stores/calculator'
import './calculator.css'

const kept: Partial<Record<CalculatorModel, Calculator>> = {}

/** The calculator as it was left, unless its settings have been changed elsewhere since. */
function take(model: CalculatorModel, settings: BaSettings): Calculator {
  const last = kept[model]
  if (last && (last.model === 'xs' || JSON.stringify(last.settings) === JSON.stringify(settings))) return last
  return (kept[model] = createCalculator(model, settings))
}

export default function QuizCalculator({ shelf, onClose }: { shelf: CalculatorShelf; onClose: () => void }) {
  const model = useCalculator(s => s.models[shelf])
  const { setModel, setSettings } = useCalculator.getState()
  const [keys, setKeys] = useState<{ last: string | null; count: number }>({ last: null, count: 0 })
  const [, redraw] = useReducer((n: number) => n + 1, 0)
  const calculator = take(model, useCalculator.getState().settings)

  function press(key: string) {
    calculator.press(key)
    if (calculator.model === 'ba') setSettings({ ...calculator.settings })
    setKeys(k => ({ last: key, count: k.count + 1 }))
  }

  return createPortal(
    <CalculatorDock
      calculator={calculator}
      wanted={null}
      lastKey={keys.last}
      presses={keys.count}
      alone
      onPress={press}
      onSwitch={other => { setModel(shelf, other); setKeys({ last: null, count: 0 }) }}
      onReset={model === 'ba' ? () => {
        setSettings(BA_RESET)
        kept.ba = createCalculator('ba', BA_RESET)
        redraw()
      } : undefined}
      onClose={onClose}
    />,
    document.body,
  )
}
