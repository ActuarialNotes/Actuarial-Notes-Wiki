import { formatValue } from '../format'
import type { ToolSpec } from '../types'

/**
 * Credibility Weighting (docs/actuarial-tools.md §4.3): the indication blended
 * with its complement, Z to the one and 1 − Z to the other, as the last rows of
 * Werner & Modlin's indications do. Z is an input: Partial Credibility or
 * Bühlmann Credibility works it out. What the complement should be is the
 * reader's choice, and Chapter 12 is about making it.
 */

const KINDS = [
  { value: 'change', label: 'Rate changes' },
  { value: 'amount', label: 'Amounts' },
]

export const credibilityWeighting: ToolSpec = {
  id: 'ratemaking.credibility_weighting',
  version: '1.0.0',
  name: 'Credibility Weighting',
  area: 'ratemaking',
  answers: "What's the credibility-weighted indication?",
  aka: ['complement of credibility', 'Z', 'credibility-weighted', 'blend', 'trended present rates'],
  fields: [
    {
      kind: 'choice', key: 'kind', label: 'Estimates', options: KINDS, default: 'change',
      description: 'What is being blended: indicated rate changes, as decimals (−0.062 or "−6.2%"), or amounts such as pure premiums.',
    },
    { kind: 'number', key: 'z', label: 'Credibility', symbol: 'Z', unit: 'percent', judgment: true, min: 0, max: 1, step: 0.005, default: 0.5, description: 'The weight on the indication, between 0 and 1. The complement takes the rest.' },
    {
      kind: 'number', key: 'indication', label: 'Indicated change', unit: 'percent', min: -1, max: 10, sliderMin: -0.3, sliderMax: 0.6, step: 0.001, default: 0.1,
      showWhen: { field: 'kind', in: ['change'] },
      description: 'The indicated rate change from the experience being reviewed.',
    },
    {
      kind: 'number', key: 'complement', label: 'Complement', unit: 'percent', judgment: true, min: -1, max: 10, sliderMin: -0.3, sliderMax: 0.6, step: 0.001, default: 0.04,
      showWhen: { field: 'kind', in: ['change'] },
      description: 'The rate change the related experience indicates: the trended present rates indication, or a countrywide or competitor indication.',
    },
    {
      kind: 'number', key: 'indication_amount', label: 'Indicated amount', unit: 'money', min: -1e15, max: 1e15, sliderMin: 0, sliderMax: 1000, step: 0.01, default: 470,
      showWhen: { field: 'kind', in: ['amount'] },
      description: 'The amount the experience being reviewed indicates, such as its projected pure premium.',
    },
    {
      kind: 'number', key: 'complement_amount', label: 'Complement', unit: 'money', judgment: true, min: -1e15, max: 1e15, sliderMin: 0, sliderMax: 1000, step: 0.01, default: 585,
      showWhen: { field: 'kind', in: ['amount'] },
      description: 'The same amount from the related experience, such as a regional pure premium.',
    },
  ],
  notation: () => 'Estimate = Z · indication + (1 − Z) · complement',
  view: 'none',
  compute: input => {
    const amounts = input.kind === 'amount'
    const unit = amounts ? 'money' as const : 'percent' as const
    const z = Number(input.z)
    const indication = Number(amounts ? input.indication_amount : input.indication)
    const complement = Number(amounts ? input.complement_amount : input.complement)
    const weighted = z * indication + (1 - z) * complement
    return {
      tiles: [{ symbol: 'Ĉ', label: amounts ? 'Credibility-weighted amount' : 'Credibility-weighted change', value: weighted, unit }],
      trace: [
        { label: 'From the indication', formula: `${formatValue(z, 'percent')} × ${formatValue(indication, unit)}`, result: z * indication, unit },
        { label: 'From the complement', formula: `${formatValue(1 - z, 'percent')} × ${formatValue(complement, unit)}`, result: (1 - z) * complement, unit },
      ],
      warnings: [],
      values: { weighted, indication, complement, z, unit },
      summary: `Credibility-weighted ${amounts ? 'amount' : 'change'} of ${formatValue(weighted, unit)}: ${formatValue(z, 'percent')} on ${formatValue(indication, unit)} and the rest on ${formatValue(complement, unit)}.`,
    }
  },
  method: {
    concepts: ['Complement of Credibility', 'Credibility'],
    readings: [{ resource: 'Basic Ratemaking (Werner - 2016)', locator: 'Ch. 12' }],
  },
}
