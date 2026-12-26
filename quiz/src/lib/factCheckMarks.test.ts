import { describe, expect, it } from 'vitest'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkMath from 'remark-math'
import remarkRehype from 'remark-rehype'
import {
  changedRanges,
  factCheckMarks,
  findingSentences,
  locusQuotes,
  markExplanation,
  remarkFactCheckMarks,
  sentenceRanges,
  splitText,
  type FactCheckMarks,
} from './factCheckMarks'
import type { LogEntry, Verification } from './verification'

const VERIFIED: Verification = {
  status: 'verified',
  confidence: 'medium',
  lastChecked: '2026-10-31',
  lastCheckedBy: 'agent:validate-v1',
  contentHash: '',
  sources: ['a', 'b'],
  openFindings: 0,
  openCritical: 0,
  log: '.verify/Concepts/X.md',
}
const STALE: Verification = { ...VERIFIED, status: 'stale', confidence: null }

function finding(fields: Record<string, string>): LogEntry {
  return {
    id: 'F-001',
    title: 'A wrong figure',
    entryType: 'finding',
    author: 'agent:validate-v1',
    date: '2026-11-01',
    severity: 'major',
    status: 'open',
    resolves: '',
    applied: false,
    fields: Object.entries(fields).map(([key, value]) => ({ key, value })),
  }
}

const text = (s: string, r: { start: number; end: number }) => s.slice(r.start, r.end)

describe('changedRanges', () => {
  const before = 'ERM replaces the silo approach of managing each risk separately with a comprehensive view of the enterprise.'

  it('marks nothing when the text is unchanged', () => {
    expect(changedRanges(before, before)).toEqual([])
  })

  it('marks only an inserted word', () => {
    const after = before.replace('each risk', 'each and every risk')
    expect(changedRanges(before, after).map(r => text(after, r))).toEqual(['and every'])
  })

  it('marks a changed figure, not the words around it', () => {
    const a = 'The NAIC exempts an insurer writing less than 500 million dollars of direct premium in a year.'
    const b = a.replace('500', '600')
    expect(changedRanges(a, b).map(r => text(b, r))).toEqual(['600'])
  })

  it('keeps a sentence moved to another paragraph checked', () => {
    const moved = 'It covers all categories and all material risk factors.'
    const a = `First paragraph says one thing. ${moved}\n\nSecond paragraph says another thing entirely here.`
    const b = `First paragraph says one thing.\n\nSecond paragraph says another thing entirely here. ${moved}`
    expect(changedRanges(a, b)).toEqual([])
  })

  it('marks a new sentence as one range', () => {
    const added = 'Correlations are the hardest parameter to estimate.'
    const after = `${before} ${added}`
    expect(changedRanges(before, after).map(r => text(after, r))).toEqual(['Correlations are the hardest parameter to estimate'])
  })

  it('ignores case, punctuation and markdown syntax', () => {
    const after = before.replace('ERM', '**ERM**').replace('enterprise.', 'Enterprise!')
    expect(changedRanges(before, after)).toEqual([])
  })
})

describe('sentenceRanges', () => {
  it('cuts at full stops and line breaks', () => {
    const s = 'One two. Three four.\n- Five six'
    expect(sentenceRanges(s).map(r => text(s, r))).toEqual(['One two.', 'Three four.', '- Five six'])
  })
})

describe('findingSentences', () => {
  const page = 'ERM has four phases: Diagnose, Analyze, Implement and Monitor. It is a continuing cycle.\n\nThe treat step avoids, retains, reduces or transfers risk.'

  it('reads the fragments a locus quotes', () => {
    expect(locusQuotes("opening sentence; 'The four phases' bullet")).toEqual(['The four phases'])
  })

  it('places a finding on the sentence its locus quotes', () => {
    const f = finding({ locus: "'continuing cycle' line", claim: 'irrelevant' })
    expect(findingSentences(page, f).map(r => text(page, r))).toEqual(['It is a continuing cycle.'])
  })

  it('places a finding on the sentence its claim states', () => {
    const f = finding({ locus: 'opening', claim: 'ERM is run as four phases Diagnose, Analyze, Implement and Monitor.' })
    expect(findingSentences(page, f).map(r => text(page, r))).toEqual(['ERM has four phases: Diagnose, Analyze, Implement and Monitor.'])
  })

  it('never places an answerability gap, which is about what the page lacks', () => {
    const f = finding({ locus: 'answerability record', claim: 'ERM has four phases: Diagnose, Analyze, Implement and Monitor.' })
    expect(findingSentences(page, f)).toEqual([])
  })

  it('does not place a claim on a short line of working', () => {
    const working = 'The accumulated value is $800 \\times 1.05^3$.'
    const f = finding({ locus: 'example', claim: 'The accumulated value is taught only as PV times the accumulation factor.' })
    expect(findingSentences(working, f)).toEqual([])
  })

  it('places nothing when no sentence matches', () => {
    const f = finding({ locus: 'Example 3', claim: 'The capital need is 120 million at full correlation.' })
    expect(findingSentences(page, f)).toEqual([])
  })
})

describe('factCheckMarks', () => {
  const current = 'ERM replaces the silo approach of managing each risk separately with a comprehensive view of the enterprise.'

  it('reads a verified page as checked throughout', () => {
    const m = factCheckMarks({ verification: VERIFIED, current })
    expect(m.base).toBe('checked')
    expect(m.ranges).toEqual([])
  })

  it('reads a page never checked as not checked throughout', () => {
    expect(factCheckMarks({ verification: null, current }).base).toBe('changed')
    expect(factCheckMarks({ verification: { ...VERIFIED, status: 'in_review' }, current }).base).toBe('changed')
  })

  it('reads a stale page as checked but for its edits', () => {
    const checked = current.replace('each and every', 'each')
    const now = current.replace('each risk', 'each and every risk')
    const m = factCheckMarks({ verification: STALE, current: now, checked })
    expect(m.base).toBe('checked')
    expect(m.ranges.map(r => [r.kind, text(now, r)])).toEqual([['changed', 'and every']])
    expect(m.changedWords).toBe(2)
  })

  it('reads a stale page whose earlier version is unknown as not checked', () => {
    expect(factCheckMarks({ verification: STALE, current, checked: null }).base).toBe('changed')
  })

  it('lays an open finding over the edits and counts one it cannot place', () => {
    const now = `${current} The NAIC threshold is 500 million.`
    const m = factCheckMarks({
      verification: STALE,
      current: now,
      checked: current,
      findings: [
        finding({ locus: "'NAIC threshold' sentence", claim: '' }),
        { ...finding({ locus: 'Example 9', claim: 'Something the page does not say at all.' }), id: 'F-002' },
      ],
    })
    expect(m.ranges.map(r => [r.kind, text(now, r)])).toEqual([['issue', 'The NAIC threshold is 500 million.']])
    expect(m.issues.map(i => i.placed)).toEqual([true, false])
  })
})

describe('splitText', () => {
  const marks: FactCheckMarks = {
    base: 'checked',
    ranges: [{ start: 10, end: 15, kind: 'changed' }],
    issues: [],
    changedWords: 1,
  }

  it('cuts a node at the ranges', () => {
    const value = 'abcdefghijklmnopqrst'
    expect(splitText(marks, value, 5, value)).toEqual([
      { from: 0, to: 5, kind: 'checked' },
      { from: 5, to: 10, kind: 'changed' },
      { from: 10, to: 20, kind: 'checked' },
    ])
  })

  it('gives a node whose source differs its worst kind whole', () => {
    expect(splitText(marks, 'a&b', 8, 'a&amp;b')).toEqual([{ from: 0, to: 3, kind: 'changed' }])
  })
})

describe('remarkFactCheckMarks', () => {
  function render(source: string, marks: FactCheckMarks) {
    const processor = unified()
      .use(remarkParse)
      .use(remarkMath)
      .use(remarkFactCheckMarks, { marks, source })
      .use(remarkRehype)
    return processor.runSync(processor.parse(source)) as unknown as HastNode
  }
  interface HastNode { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HastNode[] }
  function marksIn(node: HastNode, out: Array<[string, string]> = []): Array<[string, string]> {
    if (node.type === 'element' && (node.tagName === 'mark' || node.tagName === 'div') && node.properties?.dataFc) {
      out.push([String(node.properties.dataFc), textOf(node)])
      return out
    }
    for (const c of node.children ?? []) marksIn(c, out)
    return out
  }
  const textOf = (n: HastNode): string => n.value ?? (n.children ?? []).map(textOf).join('')

  it('wraps text in marks by the ranges, through emphasis and math', () => {
    const source = 'One **two** three $x$ four.'
    const at = source.indexOf('three')
    const tree = render(source, { base: 'checked', ranges: [{ start: at, end: at + 5, kind: 'changed' }], issues: [], changedWords: 1 })
    expect(marksIn(tree)).toEqual([
      ['checked', 'One '],
      ['checked', 'two'],
      ['checked', ' '],
      ['changed', 'three'],
      ['checked', ' '],
      ['checked', 'x'],
      ['checked', ' four.'],
    ])
  })
})

describe('markExplanation', () => {
  it('says what each colour means here', () => {
    expect(markExplanation('checked', VERIFIED, undefined)).toBe('Checked on 31 Oct 2026 against 2 sources, and unchanged since.')
    expect(markExplanation('changed', STALE, undefined)).toBe('Changed after the check on 31 Oct 2026. Not checked yet.')
    expect(markExplanation('changed', null, undefined)).toBe('Not fact checked yet.')
    expect(markExplanation('issue', VERIFIED, { id: 'F-1', title: 'A wrong figure', severity: 'major', action: '', placed: true }))
      .toBe('Open issue: A wrong figure')
  })
})
