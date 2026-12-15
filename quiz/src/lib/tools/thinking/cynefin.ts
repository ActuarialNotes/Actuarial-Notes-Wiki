import type { ToolSpec } from '../types'
import { UNTOOLS } from './untools'

/** In the figure's order: top left, top right, bottom left, bottom right. */
export const CYNEFIN_DOMAINS = [
  { value: 'hindsight', label: 'In hindsight', name: 'Complex', response: 'Probe, sense, respond' },
  { value: 'analysis', label: 'By analysis', name: 'Complicated', response: 'Sense, analyse, respond' },
  { value: 'never', label: 'Not at all', name: 'Chaotic', response: 'Act, sense, respond' },
  { value: 'obvious', label: 'Obvious', name: 'Clear', response: 'Sense, categorise, respond' },
]

export const cynefinFramework: ToolSpec = {
  id: 'thinking.cynefin_framework',
  version: '2.0.0',
  name: 'Cynefin Framework',
  area: 'thinking',
  answers: 'What kind of situation is this, and how should it be approached?',
  aka: ['untools', 'Snowden', 'complex', 'complicated', 'chaotic'],
  fields: [{
    kind: 'choice', key: 'cause', label: 'Cause and effect can be seen', judgment: true, default: 'hindsight',
    description: 'Whether the link between cause and effect is obvious, found by analysis, seen only in hindsight, or not at all.',
    options: [3, 1, 0, 2].map(k => ({ value: CYNEFIN_DOMAINS[k].value, label: CYNEFIN_DOMAINS[k].label })),
  }],
  notation: () => 'cause and effect → domain',
  view: 'none',
  compute: input => {
    const index = CYNEFIN_DOMAINS.findIndex(d => d.value === input.cause)
    const d = CYNEFIN_DOMAINS[index]
    return {
      tiles: [
        { symbol: '◇', label: 'Domain', value: index, unit: 'plain', text: d.name },
        { symbol: '→', label: 'Response', value: index, unit: 'plain', text: d.response },
      ],
      trace: [],
      warnings: [],
      values: { domain: d.name, response: d.response, quadrant: index },
      summary: `${d.name}: ${d.response.toLowerCase()}.`,
    }
  },
  method: { concepts: ['Emerging Risk', 'Model Risk'], readings: [], after: UNTOOLS('cynefin-framework') },
}
