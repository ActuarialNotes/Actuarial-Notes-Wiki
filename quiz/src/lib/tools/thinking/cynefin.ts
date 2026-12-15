import type { ToolSpec } from '../types'
import { UNTOOLS } from './untools'

/**
 * The Cynefin domains in the order of the figure's cells (top left, top
 * right, bottom left, bottom right), then disorder, drawn at the centre.
 * Each domain's response is the framework's own three verbs.
 */
export const CYNEFIN_DOMAINS = [
  { name: 'Complex', response: 'Probe, sense, respond', advice: 'Run small safe-to-fail experiments and learn from them before you commit.' },
  { name: 'Complicated', response: 'Sense, analyse, respond', advice: 'Bring in expertise, analyse the options and choose among several good answers.' },
  { name: 'Chaotic', response: 'Act, sense, respond', advice: 'Act first to stabilise the situation, then work out what is going on.' },
  { name: 'Clear', response: 'Sense, categorise, respond', advice: 'Apply the known practice. Watch for complacency.' },
  { name: 'Disorder', response: 'Find the domain first', advice: 'Split the problem into parts and place each part in a domain.' },
] as const

const CAUSE = [
  { value: 'obvious', label: 'It is obvious', domain: 3 },
  { value: 'analysis', label: 'Analysis or an expert would find it', domain: 1 },
  { value: 'hindsight', label: 'Only in hindsight', domain: 0 },
  { value: 'none', label: 'There is no telling', domain: 2 },
  { value: 'unsure', label: 'I can\'t say', domain: 4 },
]

export const cynefinFramework: ToolSpec = {
  id: 'thinking.cynefin_framework',
  version: '1.0.0',
  name: 'Cynefin Framework',
  area: 'thinking',
  answers: 'What kind of situation is this, and so how should it be approached?',
  aka: ['untools', 'Snowden', 'complex', 'complicated', 'chaotic', 'known unknowns'],
  fields: [
    {
      kind: 'choice', key: 'cause', label: 'How well can cause and effect be known?', judgment: true, default: 'hindsight',
      description: 'Whether the link between cause and effect is obvious, can be worked out by analysis or an expert, shows only in hindsight, cannot be seen at all, or you cannot say.',
      options: CAUSE.map(c => ({ value: c.value, label: c.label })),
    },
    {
      kind: 'choice', key: 'control', label: 'Is the situation under control?', judgment: true, default: 'yes',
      description: 'Whether things are stable enough to stop and study, or are getting worse while you look.',
      options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }],
    },
  ],
  notation: () => 'cause and effect × control → domain',
  view: 'none',
  compute: input => {
    const cause = CAUSE.find(c => c.value === input.cause) ?? CAUSE[4]
    const inControl = input.control === 'yes'
    // Out of control, anything not already obvious is acted on first.
    const index = !inControl && cause.domain !== 3 && cause.domain !== 4 ? 2 : cause.domain
    const d = CYNEFIN_DOMAINS[index]
    const warnings: string[] = []
    if (!inControl && cause.domain === 3) warnings.push('The fix is known but the situation is out of control: apply it now, then ask why the known practice failed to hold.')
    if (!inControl && cause.domain === 4) warnings.push('Out of control and unsure of the cause: stabilise first, then place the problem.')
    if (index === 3) warnings.push('A clear situation can tip into chaos when people trust the old answer too long.')
    return {
      tiles: [
        { symbol: '◇', label: 'Domain', value: index, unit: 'plain', text: d.name },
        { symbol: '→', label: 'Response', value: index, unit: 'plain', text: d.response },
      ],
      trace: [
        { label: 'Cause and effect', formula: cause.label, result: cause.domain, unit: 'plain' },
        { label: 'Under control', formula: inControl ? 'Yes' : 'No', result: inControl ? 1 : 0, unit: 'plain' },
      ],
      warnings,
      values: { domain: d.name, response: d.response, advice: d.advice, quadrant: index },
      summary: `${d.name}: ${d.response.toLowerCase()}. ${d.advice}`,
    }
  },
  method: {
    concepts: ['Emerging Risk', 'Model Risk', 'Decision-Making'],
    readings: [],
    after: UNTOOLS('cynefin-framework'),
  },
  next: [
    { tool: 'thinking.decision_matrix', label: 'Decision Matrix', build: () => ({}) },
    { tool: 'thinking.pre_mortem', label: 'Pre-mortem', build: () => ({}) },
  ],
}
