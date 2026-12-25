import { create } from 'zustand'
import { BA_READY, type BaSettings } from '@/lib/calculator/ba2plus'
import type { CalculatorModel } from '@/lib/calculator/keySequence'

// The calculator (docs/calculator.md): which worked example, solution or quiz
// has it open (one at a time), which calculator the reader uses, and how their
// BA II Plus is set, which a real one keeps between problems. The last two are
// kept in this browser.

const STORAGE_KEY = 'actuarial_calculator'

/** Exam FM opens on the BA II Plus and everything else on the TI-30XS; each remembers its own change. */
export type CalculatorShelf = 'fm' | 'other'

/** The shelf an exam (by its progress key) opens on. */
export function calculatorShelf(examKey: string | null | undefined): CalculatorShelf {
  return examKey === 'FM' ? 'fm' : 'other'
}

/** `openFor` when it is the blank one opened from a quiz's More menu. */
export const QUIZ_CALCULATOR = 'quiz'

interface Kept {
  models: Record<CalculatorShelf, CalculatorModel>
  settings: BaSettings
}

interface CalculatorState extends Kept {
  openFor: string | null
  open: (id: string) => void
  /** Closes it, if this is the one that has it. */
  close: (id: string) => void
  setModel: (shelf: CalculatorShelf, model: CalculatorModel) => void
  setSettings: (settings: BaSettings) => void
}

const FIRST: Kept = { models: { fm: 'ba', other: 'xs' }, settings: BA_READY }

function isModel(v: unknown): v is CalculatorModel {
  return v === 'ba' || v === 'xs'
}

/** What was kept, with anything unreadable left at its first value. */
export function parseKept(raw: string | null): Kept {
  try {
    const v = JSON.parse(raw ?? '{}') as { models?: Record<string, unknown>; settings?: Record<string, unknown> }
    const s = v?.settings ?? {}
    const count = (n: unknown, otherwise: number) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? n : otherwise)
    return {
      models: {
        fm: isModel(v?.models?.fm) ? v.models.fm : FIRST.models.fm,
        other: isModel(v?.models?.other) ? v.models.other : FIRST.models.other,
      },
      settings: {
        py: count(s.py, BA_READY.py),
        cy: count(s.cy, BA_READY.cy),
        bgn: s.bgn === true,
        dec: typeof s.dec === 'number' && Number.isInteger(s.dec) && s.dec >= 0 && s.dec <= 9 ? s.dec : BA_READY.dec,
        aos: s.aos === true,
      },
    }
  } catch {
    return FIRST
  }
}

function load(): Kept {
  try {
    return parseKept(localStorage.getItem(STORAGE_KEY))
  } catch {
    return FIRST
  }
}

export const useCalculator = create<CalculatorState>((set, get) => {
  const keep = (change: Partial<Kept>) => {
    set(change)
    try {
      const { models, settings } = get()
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ models, settings }))
    } catch {
      // Storage is full or off: the choice lasts until the page is left.
    }
  }
  return {
    ...load(),
    openFor: null,
    open: id => set({ openFor: id }),
    close: id => { if (get().openFor === id) set({ openFor: null }) },
    setModel: (shelf, model) => keep({ models: { ...get().models, [shelf]: model } }),
    setSettings: settings => keep({ settings }),
  }
})
