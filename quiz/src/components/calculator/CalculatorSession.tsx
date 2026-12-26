// An example's or a solution's keys as steps, and the calculator they are pressed on. The keys
// pressed are the state (lib/calculator/replay.ts); everything on screen is
// read off them.

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { CalculatorDock } from '@/components/calculator/CalculatorDock'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { MarkdownText } from '@/components/MarkdownText'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { BA_READY, BA_RESET } from '@/lib/calculator/ba2plus'
import {
  MODEL_NAMES, countKeys, keyCaps, screenMatches, screenValue, settingProblem, usesTvm,
  type CalculatorModel, type KeyStep, type ModelKeys,
} from '@/lib/calculator/keySequence'
import { choiceOnScreen, isChoice } from '@/lib/calculator/questionKeys'
import { replay, sequenceOf, type Replay } from '@/lib/calculator/replay'
import { cn } from '@/lib/utils'
import { motionAllowed } from '@/lib/viewTransition'
import { useCalculator, type CalculatorShelf } from '@/stores/calculator'

/** A key's pace when they are played: a steady one, quicker for a long sequence so it ends in about 8 seconds. */
const playPace = (keys: number) => Math.max(90, Math.min(240, 8000 / keys))

export type SessionKeys = Record<CalculatorModel, ModelKeys>

/** One of a question's answer choices. */
export interface SessionChoice {
  key: string
  text: string
}

const NO_CHOICES: readonly SessionChoice[] = []

interface CalculatorSessionProps {
  keys: SessionKeys
  shelf: CalculatorShelf
  source: 'example' | 'solution'
  choices?: readonly SessionChoice[]
  onClose: () => void
}

export function CalculatorSession({ keys, shelf, source, choices = NO_CHOICES, onClose }: CalculatorSessionProps) {
  const model = useCalculator(s => s.models[shelf])
  const settings = useCalculator(s => s.settings)
  const { setModel, setSettings } = useCalculator.getState()
  const { steps, text } = keys[model]

  // The settings this run started from: the store's change under it as it goes.
  const [start, setStart] = useState(settings)
  const [pressed, setPressed] = useState<string[]>([])
  const [playing, setPlaying] = useState(false)
  const run = useMemo(() => replay(model, start, steps, pressed), [model, start, steps, pressed])

  const restart = useCallback((from = useCalculator.getState().settings) => {
    setPlaying(false)
    setPressed([])
    setStart(from)
  }, [])

  // The settings are kept once the reader is off the sequence or through it; a
  // run left halfway leaves the calculator as it was.
  const { calculator } = run
  useEffect(() => {
    if (calculator.model === 'ba' && (run.strayed || run.finished)) setSettings({ ...calculator.settings })
  }, [calculator, run.strayed, run.finished, setSettings])

  const press = useCallback((key: string) => {
    setPlaying(false)
    setPressed(p => [...p, key])
  }, [])

  const { next } = run
  const pace = useMemo(() => playPace(countKeys(model, steps)), [model, steps])
  useEffect(() => {
    if (!playing) return
    if (next === null) { setPlaying(false); return }
    const timer = window.setTimeout(() => setPressed(p => [...p, next]), pace)
    return () => window.clearTimeout(timer)
  }, [playing, next, pressed, pace])

  function play() {
    if (playing) { setPlaying(false); return }
    if (motionAllowed()) setPlaying(true)
    else setPressed(sequenceOf(model, steps).map(k => k.key))
  }

  // The step being pressed stays in view, above the calculator on a phone.
  const list = useRef<HTMLOListElement>(null)
  const following = pressed.length > 0
  const showStep = useCallback((step: number) => {
    list.current?.children[step]?.scrollIntoView({ block: 'nearest', behavior: motionAllowed() ? 'smooth' : 'auto' })
  }, [])
  const stepNow = useRef(run.step)
  useEffect(() => {
    stepNow.current = run.step
    if (following) showStep(run.step)
  }, [run.step, run.finished, following, showStep])
  const onDockResize = useCallback(() => showStep(stepNow.current), [showStep])

  // In a popup the calculator is drawn in the popup's own layer, over its panel.
  const section = useRef<HTMLElement>(null)
  const [layer, setLayer] = useState<Element | null>(null)
  useLayoutEffect(() => setLayer(section.current?.closest('.paper-scrim') ?? document.body), [])

  const problem = model === 'ba' ? settingProblem(start, steps) : null

  return (
    <section ref={section} aria-label="Calculator keys" className="text-base text-foreground">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[17px] font-semibold">On your calculator</h3>
        <button type="button" onClick={onClose} aria-label="Close the calculator" className={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), '-mr-2 h-11 w-11 text-foreground')}>
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <SegmentedControl
        label="Calculator"
        className="mt-1"
        value={model}
        onChange={value => { setModel(shelf, value); restart() }}
        options={(['ba', 'xs'] as CalculatorModel[]).map(value => ({ value, label: MODEL_NAMES[value] }))}
        size="lg"
      />

      {problem && (
        <Notice text={problem} action="Set it up" onAction={() => { setSettings(BA_READY); restart(BA_READY) }} />
      )}
      {text && <p className="mt-4">{text}</p>}

      {steps.length > 0 && (
        <>
          <ol ref={list} className="mt-3" data-testid="calculator-steps">
            {steps.map((step, i) => (
              <Step key={`${model}-${i}`} model={model} step={step} index={i} run={run} startsAt={countKeys(model, steps.slice(0, i))} />
            ))}
          </ol>
          {run.strayed && (
            <Notice text="That isn’t the next key." action="Take it back" onAction={() => setPressed(p => p.slice(0, onSequence(p, model, steps)))} />
          )}
          {run.finished && <Result steps={steps} run={run} model={model} source={source} choices={choices} />}
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button type="button" onClick={play} disabled={next === null} className={buttonVariants({ variant: 'edge' })}>
              {playing ? 'Pause' : 'Play the keys'}
            </button>
            <button type="button" data-sound="none" onClick={() => next !== null && press(next)} disabled={next === null} className={buttonVariants({ variant: 'edge' })}>
              Next key
            </button>
            <button type="button" onClick={() => restart()} disabled={pressed.length === 0} className={buttonVariants({ variant: 'edge' })}>
              Start over
            </button>
          </div>
          {model === 'ba' && usesTvm(steps) && (
            <div className="mt-4 flex flex-wrap items-center gap-1.5 text-[15px]">
              <span className="mr-1">On your own, first set P/Y to 1:</span>
              <Caps model="ba" keys="2nd IY 1 ENTER 2nd CPT" />
            </div>
          )}
        </>
      )}
      <p className="mt-4 text-sm">Not made or endorsed by Texas Instruments.</p>

      {layer && createPortal(
        <CalculatorDock
          calculator={calculator}
          wanted={next}
          lastKey={pressed[pressed.length - 1] ?? null}
          presses={pressed.length}
          onPress={press}
          onReset={model === 'ba' ? () => { setSettings(BA_RESET); restart(BA_RESET) } : undefined}
          onClose={onClose}
          onResize={onDockResize}
        />,
        layer,
      )}
    </section>
  )
}

/** How many of the keys pressed are the example's, from the first. */
function onSequence(pressed: readonly string[], model: CalculatorModel, steps: readonly KeyStep[]): number {
  const wrong = sequenceOf(model, steps).findIndex((k, i) => pressed[i] !== k.key)
  return wrong === -1 ? pressed.length : wrong
}

function Notice({ text, action, onAction }: { text: string; action: string; onAction: () => void }) {
  return (
    <div role="status" className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-xl border-[1.5px] border-foreground px-4 py-3">
      <p className="min-w-0 flex-1 basis-48">{text}</p>
      <button type="button" onClick={onAction} className={cn(buttonVariants({ variant: 'edge', size: 'sm' }), 'h-11')}>{action}</button>
    </div>
  )
}

/** A sequence as key caps, a number as its digits. `done` is how many of its keys have been pressed. */
function Caps({ model, keys, done = 0, current = false }: { model: CalculatorModel; keys: string; done?: number; current?: boolean }) {
  let at = 0
  return (
    <span className="flex flex-wrap items-center gap-1.5">
      {keyCaps(model, keys).map((cap, i) => {
        const from = at
        at += cap.presses.length
        const isNext = current && done >= from && done < at
        return (
          <kbd
            key={i}
            className={cn('calculator-cap', cap.isNumber && 'calculator-cap-number', isNext && 'calculator-cap-next')}
          >
            {cap.label.replace('|', '/') || cap.presses[0]}
          </kbd>
        )
      })}
    </span>
  )
}

function Step({ model, step, index, run, startsAt }: { model: CalculatorModel; step: KeyStep; index: number; run: Replay; startsAt: number }) {
  const isCurrent = !run.finished && !run.strayed && run.step === index
  const shown = run.screens[index]
  return (
    <li
      aria-current={isCurrent ? 'step' : undefined}
      className={cn('calculator-step -mx-3 rounded-xl border-[1.5px] px-3 py-3', isCurrent ? 'border-foreground' : 'border-transparent')}
    >
      <p className="font-semibold">{step.label}</p>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <Caps model={model} keys={step.keys} done={run.matched - startsAt} current={isCurrent} />
        {shown !== null && step.expect && <output className="font-mono text-[15px] font-semibold tabular-nums">{shown}</output>}
      </div>
      {step.note && <p className="mt-1.5 text-[15px]">{step.note}.</p>}
    </li>
  )
}

/** Whether the screens reached the printed figures, said once every key is pressed. */
function Result({ steps, run, model, source, choices }: {
  steps: readonly KeyStep[]
  run: Replay
  model: CalculatorModel
  source: 'example' | 'solution'
  choices: readonly SessionChoice[]
}) {
  const checked = steps.flatMap((s, i) => (s.expect ? [{ expect: s.expect, screen: run.screens[i] ?? '' }] : []))
  const last = checked[checked.length - 1]
  const texts = choices.map(c => c.text)
  const matches = checked.every(({ expect, screen }) => (
    isChoice(expect) ? choices[choiceOnScreen(screen, texts) ?? -1]?.key === expect : screenMatches(screen, expect)
  ))
  const negative = model === 'ba' && checked.some(c => screenValue(c.screen) < 0)
  const choice = isChoice(last.expect) ? choices.find(c => c.key === last.expect) : undefined
  const answer = choice
    ? <strong className="[&_p]:inline">{choice.key}) <MarkdownText inline>{choice.text}</MarkdownText></strong>
    : <strong>{last.expect}</strong>
  return (
    <p role="status" className="mt-4 rounded-xl border-[1.5px] border-foreground px-4 py-3" data-testid="calculator-result">
      {matches
        ? <>{answer}, as in the {source}.{negative && ' The minus sign shows which way the money goes.'}</>
        : <>The screen reads {last.screen}. The {source}’s answer is {answer}, so check the settings.</>}
    </p>
  )
}
