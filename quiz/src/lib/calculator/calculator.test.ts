// Both calculators against the screens their own guidebooks, and the SOA's
// calculator note for Exam FM, print. The documents read (sha256):
//   SOA FM-23-05  1b71586cc1b08d7bc36c04ecb3d4e6b367fce30f394e63efafc879e6b6e466fa
//   BA II Plus guidebook (1997, 2002)   6b0887b0c5106430ad7579278813849590feb0706338c6982e2a21d3de5f1a01
//   TI-30XS MultiView guidebook (2006)  adb602ffc9fd0dd608a2bb217b3e7b671cd91425223e6d95c65e4a444e8007ee
// The two guidebooks were read from copies on other sites: TI's own links
// answered 404 on 2026-12-25 (docs/calculator.md §7).

import { describe, expect, it } from 'vitest'
import { BA_KEYS, BA_READY, BA_RESET, Ba2Plus, type BaSettings } from './ba2plus'
import { XS_KEYS, Ti30xs } from './ti30xs'
import {
  countKeys, exampleKey, keyCaps, matchExamples, pageExamples, parseKeystrokes, pressAll, screenMatches, screenValue, settingProblem,
} from './keySequence'

const ba = (keys: string, settings: Partial<BaSettings> = {}) =>
  pressAll(new Ba2Plus({ ...BA_READY, ...settings }), 'ba', keys).text()
const factory = (keys: string, settings: Partial<BaSettings> = {}) => ba(keys, { ...BA_RESET, ...settings })
const xs = (keys: string) => pressAll(new Ti30xs(), 'xs', keys).text()

describe('BA II Plus: the guidebook’s arithmetic, at factory settings', () => {
  it.each([
    ['6 + 4 =', '10.00'],
    ['3 yx 1.25 =', '3.95'],
    ['7 * ( 3 + 5 =', '56.00'],
    ['453 * 4 pct =', '18.12'],
    ['498 + 7 pct =', '532.86'],
    ['69.99 - 10 pct =', '62.99'],
    ['52 2nd + 5 =', '2,598,960.00'],
    ['8 2nd - 3 =', '336.00'],
    ['5 2nd *', '120.00'],
    ['203.45 LN', '5.32'],
    ['.69315 2nd LN', '2.00'],
    ['2 / 3 = 2nd STO', '0.67'],
    ['3 + 2 * 4 =', '20.00'],
  ])('%s', (keys, shows) => expect(factory(keys)).toBe(shows))

  it('works in algebraic order when set to AOS', () => {
    expect(factory('3 + 2 * 4 =', { aos: true })).toBe('11.00')
    expect(factory('2nd . DN 2nd ENTER 2nd CPT 3 + 2 * 4 =')).toBe('11.00')
  })
})

describe('BA II Plus: SOA study note FM-23-05', () => {
  it.each([
    ['1000 PV 9 IY 3 N CPT FV', '1,295.029'],
    ['1000000 FV 19.5 IY 25 N CPT PV', '11,635.96'],
    ['25000 PV 1000000 +/- FV 25 N CPT IY', '15.89972344'],
    ['100 PV 300 +/- FV .75 IY CPT N', '147.03026'],
    ['500 FV 8 +/- IY 8 +/- N CPT PV', '256.61'],
    ['2nd 2 24 ENTER DN DN 12 ENTER DN DN CPT', '26.82'],
    ['2nd 2 DN 26.82 ENTER DN 12 ENTER DN CPT', '23.9966'],
    ['20 N 4 IY 0 PV 1000 PMT CPT FV', '29,778.08'],
    ['120 N .75 IY 50 PMT 0 FV CPT PV', '3,947.08'],
    ['36 N .5 IY 1000 PV 0 FV CPT PMT', '30.42'],
    ['36 N 1000 +/- PV 35 PMT 0 FV CPT IY', '1.31'],
    ['1000 FV 50 +/- PMT 4 IY 0 PV CPT N', '14.9866'],
    ['5000 PV 100 +/- PMT .75 IY 62 N CPT FV', '89.55'],
    ['2nd IY 1 ENTER DN 4 ENTER 2nd CPT 10 N 8 IY 1 +/- PMT CPT PV', '6.637'],
    ['2nd IY 12 ENTER DN 1 ENTER 2nd CPT 5 2nd N N 6 IY 1 +/- PMT CPT PV', '51.924'],
    ['2nd PMT 2nd ENTER 2nd CPT 20 N 8 IY 1 +/- PMT 20 FV CPT PV', '6.3126'],
    ['35 N 4 IY 35 +/- PV 1 PMT CPT FV', '64.4609'],
    ['360 N .75 IY 250000 PV CPT PMT 2nd PV 12 ENTER DN 12 ENTER DN', '248,292.01'],
    ['360 N .75 IY 250000 PV CPT PMT 2nd PV 12 ENTER DN 12 ENTER DN DN', '148.25'],
  ])('%s', (keys, prints) => expect(screenMatches(ba(keys), prints)).toBe(true))
})

describe('BA II Plus: worksheets and settings', () => {
  it('resets to 12 payments a year and 2 decimals', () => {
    const c = pressAll(new Ba2Plus(BA_READY), 'ba', '2nd +/- ENTER') as Ba2Plus
    expect(c.settings).toEqual(BA_RESET)
    expect(c.text()).toBe('0.00')
  })

  it('sets C/Y with P/Y', () => {
    const c = pressAll(new Ba2Plus(BA_RESET), 'ba', '2nd IY 1 ENTER') as Ba2Plus
    expect(c.settings).toMatchObject({ py: 1, cy: 1 })
  })

  it('finds the NPV and IRR of cash flows', () => {
    const flows = 'CF 2nd C 10000 +/- ENTER DN 6000 ENTER DN DN 5500 ENTER'
    expect(ba(`${flows} NPV 8 ENTER DN CPT`)).toMatch(/^NPV= 270\.919/)
    expect(ba(`${flows} IRR CPT`)).toBe('IRR= 10')
  })

  it('takes a TVM value inside a worksheet but computes one only outside it', () => {
    expect(ba('2nd 2 5 N 2nd CPT 7 IY 100 FV RCL N')).toBe('N= 5')
    expect(ba('2nd FV 5 N 7 IY 100 FV 2nd PMT CPT PV 2nd CPT RCL PV')).toBe('PV= 0')
  })

  it('gives one-variable statistics, with counts', () => {
    const data = '2nd 7 2nd C 45 ENTER DN DN 55 ENTER DN 3 ENTER 2nd 8 2nd ENTER 2nd ENTER 2nd ENTER 2nd ENTER'
    expect(ba(`${data} DN`)).toBe('n= 4')
    expect(ba(`${data} DN DN`)).toBe('x̄= 52.5')
    expect(ba(`${data} DN DN DN`)).toBe('Sx= 5')
  })

  it('reports an error until CE|C clears it', () => {
    expect(ba('1 / 0 =')).toBe('Error')
    expect(ba('1 / 0 = 5')).toBe('Error')
    expect(ba('1 / 0 = C')).toBe('0')
  })

  it('says so when a key is not modelled', () => {
    const c = pressAll(new Ba2Plus(), 'ba', '2nd 4')
    expect(c.note).not.toBe('')
    expect(c.press('5').note).toBe('')
  })
})

describe('TI-30XS: the guidebook’s examples', () => {
  it.each([
    ['60 * 5 * neg 12 enter', '-3600'],
    ['1 + neg 8 + 12 enter', '5'],
    ['2nd sq 9 + 16 enter', '5'],
    ['4 * ( 2 + 3 ) enter', '20'],
    ['4 ( 2 + 3 enter', '20'],
    ['8 prb 1 3 enter', '336'],
    ['52 prb 2 5 enter', '2598960'],
    ['4 prb 3 enter', '24'],
    ['data data 4 45 DN 55 DN 55 DN 55 enter 2nd data 1 DN DN enter 2 enter', '52.5'],
    ['15 sto var enter var sq enter', '225'],
    ['350 * 560 sto var enter 340 * 610 sto var var enter 150 * var enter', '29400000'],
  ])('%s', (keys, shows) => expect(xs(keys)).toBe(shows))
})

describe('TI-30XS: order and errors', () => {
  it.each([
    ['neg 3 sq enter', '-9'],
    ['2 ^ 3 RT + 1 enter', '9'],
    ['2 ^ 3 + 1 enter', '16'],
    ['1.5 E neg 3 enter', '0.0015'],
    ['10 enter / 4 enter', '2.5'],
    ['10 enter 100 - 2nd neg enter', '90'],
    ['2nd ln 1 enter', '2.718281828'],
    ['1 / 0 enter', 'DIVIDE BY 0 Error'],
    ['2 + * 3 enter', 'SYNTAX Error'],
    ['1 / 0 enter clear 7 enter', '7'],
  ])('%s', (keys, shows) => expect(xs(keys)).toBe(shows))

  it('shows an exponent raised', () => {
    const c = pressAll(new Ti30xs(), 'xs', '1.05 ^ neg 4')
    expect(c.screen().lines[0]).toMatchObject({ parts: [{ text: '1.05' }, { text: '-4', sup: true }, { caret: true }] })
  })

  it('takes back the last key', () => expect(xs('12 del 5 enter')).toBe('15'))
})

describe('key sequences', () => {
  it('writes a number as one cap and names a key after 2nd by the word above it', () => {
    expect(keyCaps('ba', '20 N 2nd FV').map(c => c.label)).toEqual(['20', 'N', '2ND', 'CLR TVM'])
    expect(keyCaps('ba', '2nd 2 6').map(c => c.label)).toEqual(['2ND', 'ICONV', '6'])
    expect(countKeys('ba', [{ label: '', keys: '20 N 2nd FV' }])).toBe(5)
    expect(() => keyCaps('ba', '5 XX')).toThrow(/XX/)
  })

  it('names every key once', () => {
    for (const keys of [BA_KEYS, XS_KEYS]) expect(new Set(keys.map(k => k.id)).size).toBe(keys.length)
  })

  it('reads a screen, and matches it to a printed figure', () => {
    expect(screenValue('PV= -3,331.711')).toBe(-3331.711)
    expect(screenMatches('PV= -3,331.711', '3,331.71')).toBe(true)
    expect(screenMatches('PV= -3,331.711', '3,331.72')).toBe(false)
    expect(screenMatches('0.063500', '6.35%')).toBe(true)
    expect(screenMatches('I/Y= 6.35', '6.35%')).toBe(true)
    expect(screenMatches('0.0635', '6.35')).toBe(false)
    expect(screenMatches('Error', '0')).toBe(false)
  })

  it('says which setting would spoil the keys', () => {
    const tvm = [{ label: '', keys: '5 N CPT PV' }]
    expect(settingProblem(BA_READY, tvm)).toBeNull()
    expect(settingProblem(BA_RESET, tvm)).toMatch(/P\/Y is 12/)
    expect(settingProblem({ ...BA_READY, bgn: true }, tvm)).toMatch(/BGN/)
    expect(settingProblem(BA_RESET, [{ label: '', keys: 'CF 2nd C' }])).toBeNull()
  })

  it('reads a file of keys, and refuses a line it can’t', () => {
    const file = '---\nconcept: "X"\n---\n\n## What is $v^6$?\n\n### BA II Plus\n\n- A: b: `5 N` = 1,000.5% (why (so))\n\n### TI-30XS\n\nNo key for it.\n'
    expect(parseKeystrokes(file)).toEqual([{
      title: 'What is $v^6$?',
      ba: { steps: [{ label: 'A: b', keys: '5 N', expect: '1,000.5%', note: 'why (so)' }] },
      xs: { steps: [], text: 'No key for it.' },
    }])
    expect(() => parseKeystrokes('## X\n### BA II Plus\n- no keys here\n')).toThrow(/no keys here/)
  })

  it('finds an example by its question, and takes two of the same name in turn', () => {
    const page = '> [!example]- What of $\\$5{,}000$? {Example}\n> - x\n\n> [!example]- Same? {Example}\n\n> [!example]- Same? {Example}\n\n> [!example]- An objective\n'
    const examples = pageExamples(page)
    expect(examples.map(e => e.key)).toEqual([exampleKey('What of $\\$5{,}000$?'), 'same', 'same'])
    const key = (title: string, text: string) => ({ title, ba: { steps: [], text }, xs: { steps: [] } })
    expect(matchExamples(examples, [key('Same?', '1'), key('Same?', '2')]).map(k => k?.ba.text)).toEqual([undefined, '1', '2'])
  })
})
