// Corpus test: the numeric answer check over the real question bank.
//
// Two things the unit tests can't see. Every part the check reads a figure for
// must accept its own figure back — a part whose key, typed in exactly, came
// out as a miss would suggest "No credit" to a reader who had it right. And the
// check must keep reaching the parts it was built for: if a change to the
// number reader quietly stops finding keys, coverage falls and this says so.

import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { type Part } from './parser'
import { parseQuestion } from './questionParser'
import { answerTargets, checkNumericAnswer, isCalculationPart } from './numericCheck'

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..')
const QUESTIONS_DIR = path.join(REPO_ROOT, 'questions')

/** An FSA course's question: from the SOA's curated set, or from a sitting since November 2025. */
const CURATED_ID = /^[a-z]+\d{3}[a-z]?-[a-z]+-\d{4}[sf]-q\d/
const SITTING_ID = /^[a-z]+\d{3}[a-z]?-\d{4}(?:mar|jul|nov)-q\d/

function freeEntryParts(): { id: string; part: Part }[] {
  const out: { id: string; part: Part }[] = []
  for (const dir of readdirSync(QUESTIONS_DIR, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue
    for (const file of readdirSync(path.join(QUESTIONS_DIR, dir.name))) {
      if (!file.endsWith('.md')) continue
      const q = parseQuestion(readFileSync(path.join(QUESTIONS_DIR, dir.name, file), 'utf8'))
      // A question with no answer yet has no figure to read.
      if (q?.type !== 'multi-part' || q.no_solution) continue
      for (const part of q.parts ?? []) {
        // A question with no lettered parts asks its question in its own
        // stem, which the app hands the check in place of the part's.
        if (part.type === 'free-entry') out.push({ id: `${q.id}${part.label}`, part: part.stem ? part : { ...part, stem: q.stem } })
      }
    }
  }
  return out
}

describe('the numeric answer check, over the question bank', () => {
  const parts = freeEntryParts()

  it('accepts every figure it reads as an answer', () => {
    const misses: string[] = []
    for (const { id, part } of parts) {
      const found = answerTargets(part)
      if (!found) continue
      for (const target of found.targets) {
        const check = checkNumericAnswer(target.text, part)
        if (check?.verdict !== 'match') misses.push(`${id}: ${target.text} → ${check?.verdict ?? 'nothing'}`)
      }
    }
    expect(misses).toEqual([])
  })

  it('reads a figure for most keyed parts and most unkeyed calculations', () => {
    const keyed = parts.filter(p => p.part.answer !== '')
    const keyedChecked = keyed.filter(p => answerTargets(p.part)?.source === 'answer')
    const all = parts.filter(p => p.part.answer === '' && isCalculationPart(p.part))
    // The FSA courses' questions: the SOA often answers one with a whole
    // table, a picture of its algebra or a workbook, which has no last figure to read.
    const curated = all.filter(p => CURATED_ID.test(p.id))
    const sittings = all.filter(p => SITTING_ID.test(p.id))
    const calculations = all.filter(p => !CURATED_ID.test(p.id) && !SITTING_ID.test(p.id))
    const calculationsChecked = calculations.filter(p => answerTargets(p.part)?.source === 'sample')
    // 196 of 277 and 1,251 of 1,318 when this was written (2026-11-08). The
    // keyed parts left are prose answers ("Use the BF method") and tables.
    expect(keyedChecked.length / keyed.length).toBeGreaterThan(0.6)
    expect(calculationsChecked.length / calculations.length).toBeGreaterThan(0.85)
    // 801 of 1,223 when they were converted (2026-12-22).
    expect(curated.filter(p => answerTargets(p.part)?.source === 'sample').length / curated.length).toBeGreaterThan(0.6)
    // 193 of 431: more of a sitting's answers are the cells of its workbook.
    expect(sittings.filter(p => answerTargets(p.part)?.source === 'sample').length / sittings.length).toBeGreaterThan(0.4)
  })
})
