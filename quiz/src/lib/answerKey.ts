// A question's keyed answer written out for reading: the option's letter with
// its text, each blank's answer, each item's match. Read by the solution a
// reader opens without answering (components/QuestionSolution.tsx), on a
// question's page and under its row in a list of questions. A written part has
// no key: its sample answer is the part's explanation.

import { blankKeys, readMatches, selectionKey, type Part, type Question } from './parser'

type Keyed = Pick<Question | Part, 'type' | 'answer' | 'options' | 'items'>

/** A key longer than a line is a sample answer the bank kept in the key (CAS parts). */
export function isSampleAnswerKey(answer: string): boolean {
  return answer.length > 40 || answer.includes('\n')
}

/**
 * The key as lines of markdown, one a keyed option, blank or item; none for a
 * written part or a key that is a sample answer.
 */
export function answerKeyLines(source: Keyed): string[] {
  const answer = source.answer.trim()
  if (!answer || isSampleAnswerKey(answer)) return []
  const option = (letter: string) => {
    const text = source.options.find(o => o.key.toUpperCase() === letter.toUpperCase())?.text.trim()
    return text ? `${letter}) ${text}` : letter
  }
  switch (source.type) {
    case 'multiple-choice':
      return [option(answer)]
    case 'multiple-select':
      return [...selectionKey(answer)].map(option)
    case 'fill-in': {
      const keys = blankKeys(answer)
      return keys.length === 1 ? keys : keys.map((key, i) => `(${i + 1}) ${key}`)
    }
    case 'matching': {
      const matches = readMatches(answer)
      return Object.keys(matches).map(Number).sort((a, b) => a - b).map(n => `${n}. ${option(matches[n]!)}`)
    }
    default:
      return [answer]
  }
}
