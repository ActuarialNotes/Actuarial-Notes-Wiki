// Start's quiz, over the real banks: everything answered right always finishes
// what the session named, whatever was answered before (docs/redesign-spec.md §4.3).
import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { creditedLinks, withCreditedLinks } from './masteryCredit'
import { parseAllQuestions } from './questionParser'
import { linkedConcept } from './quizBuilder'
import { drawSessionQuiz, rightToday } from './sessionDraw'

const ROOT = resolve(__dirname, '../../../questions')

function bank(folder: string) {
  const files = readdirSync(join(ROOT, folder))
    .filter(f => f.endsWith('.md'))
    .map(f => readFileSync(join(ROOT, folder, f), 'utf8'))
  return withCreditedLinks(parseAllQuestions(files)).filter(q => !q.off_syllabus)
}

/** A small seeded generator, so a failure can be run again. */
function seeded(seed: number) {
  let s = seed
  return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648 }
}

describe.each(['exam-5', 'exam-p'])('a session on %s', folder => {
  it('is finished by answering every question of its quiz right', () => {
    const questions = bank(folder)
    const concepts = [...new Set(questions.flatMap(q => q.wiki_link.map(linkedConcept)))]
    expect(concepts.length).toBeGreaterThan(20)
    const rand = seeded(7)
    const pick = <T,>(xs: readonly T[], n: number) => Array.from({ length: n }, () => xs[Math.floor(rand() * xs.length)])
    for (let run = 0; run < 60; run++) {
      const named = [...new Set(pick(concepts, 6))]
      const learn = named.slice(0, 2)
      const review = named.slice(2)
      const fix = [...new Set(pick(questions, 3).map(q => q.id))]
      const seen = pick(questions, run % 3 === 0 ? 0 : questions.length / 2).map(q => q.id)
      const draw = drawSessionQuiz({
        questions, learn, review, count: run % 2 ? 8 : 0, fill: run % 2 === 1,
        fix: fix.map(id => ({ id, concept: null })),
        seenIds: new Set(seen),
        standings: concepts.map((name, i) => ({ name, state: learn.includes(name) || i % 3 === 0 ? 'new' as const : 'level1' as const })),
      })
      expect(fix.filter(id => !draw.ids.includes(id))).toEqual([])
      // Missed first, every one of them, then the whole quiz put right.
      const done = rightToday(questions, [
        ...draw.ids.map(id => [id, false] as const),
        ...draw.ids.map(id => [id, true] as const),
      ])
      expect(named.filter(n => !done.has(n)), `run ${run}`).toEqual([])
    }
  })

  it('has a question crediting every concept it is tagged with', () => {
    const questions = bank(folder)
    const credited = new Set(questions.flatMap(q => creditedLinks(q).map(linkedConcept)))
    expect([...new Set(questions.flatMap(q => q.wiki_link.map(linkedConcept)))].filter(c => !credited.has(c))).toEqual([])
  })
})
