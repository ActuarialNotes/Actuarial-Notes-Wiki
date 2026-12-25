// The calculator itself: a drawing of the BA II Plus or the TI-30XS MultiView
// with the real one's keys in the real one's places, held at the bottom right
// of a wide screen and across the foot of a narrow one, where the keypad folds
// away and the screen stays. Our own drawing, with no Texas Instruments marks.

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { X } from 'lucide-react'
import { BA_KEYS } from '@/lib/calculator/ba2plus'
import { MODEL_NAMES, type Calculator, type CalculatorModel } from '@/lib/calculator/keySequence'
import type { KeyFace, ScreenLine, ScreenPart } from '@/lib/calculator/shared'
import { XS_ARROWS, XS_KEYS } from '@/lib/calculator/ti30xs'
import { cn } from '@/lib/utils'

/** Computer keys that press a calculator's, where the names differ. */
const KEYBOARD: Record<CalculatorModel, Record<string, string>> = {
  ba: { Enter: '=', '=': '=', Backspace: 'BS', '^': 'yx', '%': 'pct', ArrowUp: 'UP', ArrowDown: 'DN' },
  xs: { Enter: 'enter', '=': 'enter', Backspace: 'del', '^': '^', ArrowUp: 'UP', ArrowDown: 'DN', ArrowLeft: 'LT', ArrowRight: 'RT' },
}

/** Names for the keys whose label doesn't read aloud. */
const SPOKEN: Record<string, string> = {
  UP: 'Up', DN: 'Down', LT: 'Left', RT: 'Right', BS: 'Backspace', '+/-': 'Change sign', neg: 'Negative', '-': 'Minus', '+': 'Plus',
  '*': 'Times', '/': 'Divide', '=': 'Equals', sq: 'Squared', sqrt: 'Square root', yx: 'To the power', '^': 'To the power', var: 'Variable',
  tog: 'Answer toggle', C: 'CE/C', '.': 'Point', E: 'Times ten to the power', pi: 'Pi',
}

interface CalculatorDockProps {
  calculator: Calculator
  /** The key to press next, ringed. */
  wanted: string | null
  lastKey: string | null
  presses: number
  onPress: (key: string) => void
  /** Clears the BA II Plus's settings to a new one's. */
  onReset?: () => void
  onClose: () => void
  /** It changed height: a phone's keypad was shown or hidden. */
  onResize?: () => void
  /** With no steps beside it: it opens with its keypad out, ready to type on, and changes model itself. */
  alone?: boolean
  onSwitch?: (model: CalculatorModel) => void
}

export function CalculatorDock({ calculator, wanted, lastKey, presses, onPress, onReset, onClose, onResize, alone = false, onSwitch }: CalculatorDockProps) {
  const { model } = calculator
  const dock = useRef<HTMLDivElement>(null)
  const [keypad, setKeypad] = useState(alone)

  // The page and the reader keep clear of it (`.calculator-host`, calculator.css).
  useLayoutEffect(() => {
    const el = dock.current
    const root = document.documentElement
    if (!el) return
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--calculator-height', `${el.offsetHeight}px`)
      onResize?.()
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      delete root.dataset.calculator
      root.style.removeProperty('--calculator-height')
    }
  }, [onResize])
  useLayoutEffect(() => { document.documentElement.dataset.calculator = keypad ? 'open' : 'folded' }, [keypad])
  useEffect(() => { if (alone) dock.current?.focus({ preventScroll: true }) }, [alone, model])

  // A key pressed for the reader is seen going down.
  const [hit, setHit] = useState<string | null>(null)
  useEffect(() => {
    if (!lastKey || presses === 0) return
    setHit(lastKey)
    const timer = window.setTimeout(() => setHit(null), 130)
    return () => window.clearTimeout(timer)
  }, [lastKey, presses])

  function onKeyDown(e: KeyboardEvent) {
    // The reader behind has arrows and Escape of its own.
    e.stopPropagation()
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (e.key === 'Escape') { onClose(); return }
    const onButton = (e.target as HTMLElement).closest('button') !== null
    if (onButton && (e.key === 'Enter' || e.key === ' ')) return
    const key = KEYBOARD[model][e.key] ?? (/^[\d.+\-*/()]$/.test(e.key) ? e.key : null)
    if (!key) return
    e.preventDefault()
    onPress(key)
  }

  const keyProps = { wanted, hit, onPress }
  const keys = model === 'ba' ? BA_KEYS : XS_KEYS
  const other = model === 'ba' ? 'xs' : 'ba'
  const { flags, lines } = calculator.screen()

  return (
    <div
      ref={dock}
      tabIndex={-1}
      role="region"
      aria-label={`${MODEL_NAMES[model]} calculator`}
      data-own-keys
      data-keypad={keypad ? '' : undefined}
      data-no-swipe
      data-testid="calculator"
      className={cn('calculator', `calculator-${model}`)}
      onKeyDown={onKeyDown}
      // A key clicked leaves the focus on the calculator, so Enter is the
      // calculator's Enter and not the same key again.
      onMouseDown={e => { e.preventDefault(); dock.current?.focus({ preventScroll: true }) }}
    >
      <div className="calculator-head">
        <span>{MODEL_NAMES[model]}</span>
        <span className="flex items-center gap-1">
          <button type="button" className="calculator-toggle" aria-expanded={keypad} onClick={() => setKeypad(v => !v)}>
            {keypad ? 'Hide keypad' : 'Show keypad'}
          </button>
          <button type="button" className="calculator-close" aria-label="Close" onClick={onClose}><X className="h-5 w-5" aria-hidden="true" /></button>
        </span>
      </div>
      <div className="calculator-screen" role="status" data-testid="calculator-screen">
        <div className="calculator-flags">{flags.join('  ') || '\u00a0'}</div>
        {lines.map((line, i) => <Line key={i} line={line} />)}
      </div>
      <div className="calculator-keys">
        {keys.map(face => face.id === 'PAD' ? (
          <div key={face.id} className="calculator-arrows">
            {XS_ARROWS.map(arrow => <KeyButton key={arrow.id} face={arrow} {...keyProps} />)}
          </div>
        ) : (
          <div key={face.id} className="calculator-key">
            <span aria-hidden="true">{face.second}</span>
            <KeyButton face={face} {...keyProps} />
          </div>
        ))}
      </div>
      {calculator.note && <p className="calculator-note" role="status">{calculator.note}</p>}
      {(onReset || onSwitch) && (
        <div className="calculator-foot">
          {onReset && <button type="button" onClick={onReset}>Reset, as at the exam door</button>}
          {onSwitch && <button type="button" onClick={() => onSwitch(other)}>Use the {MODEL_NAMES[other]}</button>}
        </div>
      )}
    </div>
  )
}

function KeyButton({ face, wanted, hit, onPress }: { face: KeyFace; wanted: string | null; hit: string | null; onPress: (key: string) => void }) {
  const name = SPOKEN[face.id] ?? face.label.replace('|', '/')
  const kind = /^[\d.]$/.test(face.id) ? 'digit' : face.id === '2nd' ? 'second' : /^(N|IY|PV|PMT|FV)$/.test(face.id) ? 'tvm' : undefined
  return (
    <button
      type="button"
      data-key={face.id}
      data-kind={kind}
      data-hit={hit === face.id ? '' : undefined}
      data-wanted={wanted === face.id ? '' : undefined}
      aria-label={wanted === face.id ? `${name}, the next key` : name}
      onClick={() => onPress(face.id)}
    >
      {face.label.replace('|', '/')}
    </button>
  )
}

function Part({ part }: { part: ScreenPart }) {
  if (part.caret) return part.sup ? <sup><i /></sup> : <i />
  if (part.inverted) return <b>{part.text}</b>
  return part.sup ? <sup>{part.text}</sup> : <>{part.text}</>
}

function Line({ line }: { line: ScreenLine }) {
  if ('cells' in line) {
    return <div className="calculator-cells">{line.cells.map((part, i) => <span key={i}><Part part={part} /></span>)}</div>
  }
  return <div data-align={line.align}>{line.parts.map((part, i) => <Part key={i} part={part} />)}</div>
}
