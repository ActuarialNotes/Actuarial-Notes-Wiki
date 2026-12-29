import { describe, expect, it } from 'vitest'
import { createActuarialNotesServer } from '../../api/_mcp/server.js'
import { indexKnowledgeBase } from '../../api/_mcp/knowledgeBase.js'
import { buildKnowledgeBase } from './knowledgeBase'
import { toolById, type TableRow } from './tools'
import { installAssumptionBank, type BankFigure } from './tools/bank'
import { CUSTOM_DATA, TEMPLATES, addStep, evaluateWorkflow, fromTemplate, linkTable, newWorkflow, setStrict, stepEdits, updateStep, type Workflow } from './workflow'
import { HOW_TO_RUN, STRICT_RUN, describeWorkflow, publishedIn } from './workflowBrief'

const reserve = () => fromTemplate(TEMPLATES[0], 'wf', 1)

describe('the brief for Claude', () => {
  it('opens with the goal and how to run it with the connector', () => {
    const wf = reserve()
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(brief.startsWith('# Workflow: Reserve review')).toBe(true)
    expect(brief).toContain(`Goal: ${TEMPLATES[0].goal}`)
    expect(brief).toContain(HOW_TO_RUN)
    for (const tool of ['`run_tool`', '`describe_tool`', '`get_concept`']) expect(brief).toContain(tool)
  })

  it('lists every step in run order, with where its values come from, its input and result', () => {
    const wf = reserve()
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    const order = ['Age-to-Age Factors', 'Development to Ultimate', 'Chain Ladder —', 'Bornhuetter-Ferguson']
    const at = order.map(name => brief.indexOf(`. ${name}`))
    expect(at.every(i => i > 0)).toBe(true)
    expect([...at].sort((a, b) => a - b)).toEqual(at)
    expect(brief).toContain('From step 1 (Age-to-Age Factors): Selected factors (`factors`)')
    expect(brief).toContain('From step 1 (Age-to-Age Factors): Origin (`rows.origin`), Latest (`rows.latest`)\nFrom step 2 (Development to Ultimate): CDF (`rows.cdf`)')
    expect(brief).toContain('Rests on: Chain Ladder Method (read with `get_concept`)')
    expect(brief).toMatch(/^Input: \{/m)
    expect(brief).toMatch(/^Result: Age-to-age averages/m)
  })

  it('carries the reader’s own data, and asks for it when there is none', () => {
    const { workflow: blank, id } = addStep(newWorkflow('wf', 0), { kind: 'data', ref: CUSTOM_DATA, label: 'Paid triangle' }, 1)
    expect(describeWorkflow(blank, new Map())).toMatch(/I described none/)
    const wf = updateStep(blank, id, { data: 'AY 2020: 100, 150' }, 2)
    expect(describeWorkflow(wf, new Map())).toContain('AY 2020: 100, 150')
  })
})

describe('the brief for a strict run', () => {
  it('says to stop, and gives no result for a step that rests on a number still to do', () => {
    const wf = reserve()
    const plain = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(plain).not.toContain(STRICT_RUN)
    expect(plain).toContain('Result: ')
    const strict = setStrict(wf, true, 2)
    const brief = describeWorkflow(strict, evaluateWorkflow(strict))
    expect(brief).toContain(STRICT_RUN)
    // The template runs on the tools' own triangle, so every step rests on it.
    expect(brief).not.toContain('Result: ')
    expect(brief).toMatch(/No result: .+ still the tool’s default/)
    expect(brief).toContain('No result: Waiting on Age-to-Age Factors and Development to Ultimate.')
  })
})

describe('the brief, at more than one level', () => {
  it('lists a sub-workflow’s own steps under it, each with what it runs on', async () => {
    const { resolverFor, TEMPLATE_PREFIX } = await import('./workflow')
    const wf = addStep(newWorkflow('h', 0, 'Host'), { kind: 'workflow', ref: TEMPLATE_PREFIX + 'bond-risk', label: 'Bond pricing and risk' }, 1).workflow
    const resolve = resolverFor([])
    const brief = describeWorkflow(wf, evaluateWorkflow(wf, resolve))
    expect(brief).toContain('### 1. Bond pricing and risk — Workflow')
    expect(brief).toContain('A sub-workflow of 4 steps, in run order:')
    expect(brief).toMatch(/\n {2}\d\. Bond Price — Calculation \(`finance\.bond_price`\)\n {5}From Bond Yield: Face amount [^\n]+\n(?: {5}[^\n]+\n)*? {5}Input: \{/)
  })

  it('carries an uploaded CSV whole, and says which columns fill which inputs', async () => {
    const { CSV_DATA } = await import('./workflow')
    const csv = { name: 'cpi.csv', columns: ['Quarter', 'Index'], rows: [['2022Q1', '100'], ['2022Q2', '101']] }
    let wf = addStep(newWorkflow('w', 0), { kind: 'data', ref: CSV_DATA, csv }, 1).workflow
    wf = addStep(wf, { kind: 'tool', ref: 'ratemaking.trend_fit' }, 1, 'n1').workflow
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(brief).toContain('My data, uploaded as cpi.csv (2 rows):')
    expect(brief).toContain('```csv\nQuarter,Index\n2022Q1,100\n2022Q2,101\n```')
    expect(brief).toContain('From step 1 (cpi.csv): Period uses the Quarter column. Value uses the Index column.')
  })

  it('names a source step\'s document and carries its table as read, blanks said to be unread', async () => {
    const { attach, documentStep } = await import('./workflow')
    const { COWORK_RESOURCES, COWORK_ENTITIES } = await import('@/data/coworkSources')
    const fsra = COWORK_RESOURCES.find(r => r.id === 'fsra-ppa-loss-trend-benchmarks')!
    let wf = addStep(newWorkflow('w', 0), documentStep(fsra)!, 1).workflow
    wf = addStep(wf, { kind: 'tool', ref: 'ratemaking.trend_factor' }, 1, 'n1').workflow
    const lookup = (ref: string) => {
      const resource = COWORK_RESOURCES.find(r => r.id === ref)
      return resource && { resource, publisher: COWORK_ENTITIES.find(e => e.id === resource.entityId)?.name }
    }
    const brief = describeWorkflow(wf, evaluateWorkflow(wf), lookup)
    expect(brief).toContain(`### 1. ${fsra.title} — Source`)
    expect(brief).toContain(`Published at: ${fsra.url}`)
    expect(brief).toContain('a blank cell is a figure not read yet')
    expect(brief).toContain('```csv\nCoverage,Past trend,Future trend, low,Future trend, high\n'.replace('Future trend, low', '"Future trend, low"').replace('Future trend, high', '"Future trend, high"'))
    const plain = COWORK_RESOURCES.find(r => !r.table && !r.sample)!
    expect(describeWorkflow(attach(wf, 'n2', 'documents', plain.id, 2), new Map(), lookup)).toContain(plain.title)
    expect(HOW_TO_RUN).toMatch(/never fill it in/)
  })
})

describe('whose each number is', () => {
  const step = (brief: string, n: number) => brief.split(/^### /m)[n]

  it('names the numbers and choices still the tool’s own, and nothing a link fills', () => {
    const wf = reserve()
    const bf = step(describeWorkflow(wf, evaluateWorkflow(wf)), 4)
    expect(bf).toContain('Still the tool’s own numbers, not mine: Expected (`rows.expected`)\n')
    expect(bf).toMatch(/Still the tool’s own choices, not mine: .*\(`basis`\)/)
  })

  it('names every value typed over a linked one, with the linked one, and says to keep it', () => {
    let wf = reserve()
    const run = evaluateWorkflow(wf).get('n3')!
    const rows = (run.input!.rows as TableRow[]).map((r, i) => ({ ...r, cdf: 2 + i, ...(i === 3 ? { latest: 5000 } : {}) }))
    wf = updateStep(wf, 'n3', stepEdits(toolById('reserving.chain_ladder')!, wf.steps[2], run, { ...run.input!, rows }), 2)
    const cl = step(describeWorkflow(wf, evaluateWorkflow(wf)), 3)
    // Five of them: the step on screen counts past four, the brief never does.
    expect(cl.match(/^I changed /gm)).toHaveLength(5)
    expect(cl).toMatch(/I changed 2021’s CDF to 3\.0000, over 1\.0303 from step 2 \(Development to Ultimate\)\. Keep mine\./)
    expect(cl).toMatch(/I changed 2023’s Latest to 5,000/)
  })

  it('says a number is missing, and that the step can’t run', () => {
    const wf = updateStep(reserve(), 'n2', { input: { tail: '' } as never }, 2)
    const brief = describeWorkflow(wf, evaluateWorkflow(wf))
    expect(step(brief, 2)).toContain('Missing, so ask me: Tail factor (`tail`)')
    expect(step(brief, 2)).toContain('It can’t run on that input: ')
    expect(step(brief, 3)).toContain('Waiting on step 2 (Development to Ultimate), which has nothing to give yet: CDF (`rows.cdf`)')
  })

  it('gives a long input whole', () => {
    const rows = Array.from({ length: 300 }, (_, i) => [`${1900 + Math.floor(i / 4)} Q${(i % 4) + 1}`, String(100 + i)])
    let wf = addStep(newWorkflow('w', 0), { kind: 'data', ref: 'csv', csv: { name: 'long.csv', columns: ['Quarter', 'Index'], rows } }, 1).workflow
    wf = addStep(wf, { kind: 'tool', ref: 'ratemaking.trend_fit' }, 1).workflow
    wf = linkTable(wf, 'n2', 'n1', { points: { kind: 'columns', columns: { period: 0, value: 1 } } }, 1)
    const run = evaluateWorkflow(wf)
    const input = JSON.parse(/^Input: (.*)$/m.exec(step(describeWorkflow(wf, run), 2))![1])
    expect(input.points).toHaveLength((run.get('n2')!.input!.points as unknown[]).length)
  })

  it('says what goes into which step of a sub-workflow', async () => {
    const { resolverFor } = await import('./workflow')
    let wf = addStep(newWorkflow('h', 0), { kind: 'tool', ref: 'ratemaking.expense_ratios' }, 1).workflow
    wf = addStep(wf, { kind: 'workflow', ref: 'template:rate-indication', label: 'Rate indication' }, 1).workflow
    wf = updateStep(wf, 'n2', { links: { 'n6/fixed': { from: 'n1', via: 'source', source: 'ratemaking.loss_ratio_method:fixed<ratemaking.expense_ratios' } } }, 1)
    const brief = describeWorkflow(wf, evaluateWorkflow(wf, resolverFor([])))
    expect(brief).toContain('Into its Loss Ratio Method. From step 1 (Expense Ratios): ')
  })
})

describe('the published figures', () => {
  const figure: BankFigure = {
    id: 'a-set#profit', label: 'Profit provision', kind: 'profit-provision', unit: '%', value: 0.06, raw: '6.0', set: 'a-set',
    title: 'A Review', publisher: 'A Board', edition: '2026', effective: '2026-01-01', supersededBy: null, jurisdiction: 'CA-AB',
    locator: 'Profit (p. 7)', document: 'https://example.org/review.pdf', resource: 'A Review', verdict: 'unverified', openCritical: 0,
  }

  it('stay references in the input, and are listed once by document at the foot', () => {
    installAssumptionBank([figure])
    try {
      let wf = addStep(newWorkflow('w', 0), { kind: 'tool', ref: 'ratemaking.permissible_loss_ratio' }, 1).workflow
      wf = addStep(wf, { kind: 'tool', ref: 'ratemaking.permissible_loss_ratio' }, 1).workflow
      for (const id of ['n1', 'n2']) wf = updateStep(wf, id, { input: { profit: { assumption: figure.id } } as never }, 2)
      const runs = evaluateWorkflow(wf)
      const brief = describeWorkflow(wf, runs)
      expect(brief).toContain('"profit":{"assumption":"a-set#profit"}')
      expect(publishedIn(wf, runs)).toHaveLength(1)
      const foot = brief.split('## Published figures')[1]
      expect(foot).toContain('A Board, A Review (2026), https://example.org/review.pdf')
      expect(foot).toMatch(/- Profit provision: 6%, Profit \(p\. 7\) \(not fact checked\), used as .+ in step 1 \(Permissible Loss Ratio\)/)
      expect(foot.match(/^- /gm)).toHaveLength(2)
    } finally {
      installAssumptionBank([])
    }
  })

  it('have no heading when there are none', () => {
    const wf = reserve()
    expect(describeWorkflow(wf, evaluateWorkflow(wf))).not.toContain('## Published figures')
  })
})

describe('the brief, run by an assistant', () => {
  const kb = buildKnowledgeBase({
    pages: {}, questions: {}, assumptions: {}, catalog: [], aliases: {},
    site: { url: 'https://quiz.actuarialnotes.com', repo: 'o/r', branch: 'main', commit: null, builtAt: '2026-12-28T00:00:00.000Z' },
  })
  const server = createActuarialNotesServer({ loadIndex: async () => indexKnowledgeBase(kb) })
  /** What the connector's `run_tool` gives for each step, on the input the brief prints for it. */
  const follow = (wf: Workflow) =>
    Promise.all(describeWorkflow(wf, evaluateWorkflow(wf)).split(/^### /m).slice(1).map(async step => {
      const tool = /\(`([\w.]+)`\)$/m.exec(step.split('\n')[0])![1]
      const input = JSON.parse(/^Input: (.*)$/m.exec(step)![1])
      const out = (await server.methods['tools/call']({ name: 'run_tool', arguments: { tool, input } }, { era: 'modern' })) as { content: { text: string }[]; isError?: boolean }
      expect(out.isError, out.content[0].text).toBeFalsy()
      expect(`Result: ${JSON.parse(out.content[0].text).summary}`).toBe(/^Result: .*$/m.exec(step)![0])
      return tool
    }))

  it.each(TEMPLATES.map(t => [t.title, t] as const))('reproduces %s through the connector', async (_title, t) => {
    expect(await follow(fromTemplate(t, 'wf', 1))).toHaveLength(t.steps.length)
  })
})
