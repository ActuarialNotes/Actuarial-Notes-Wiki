import { describe, expect, it } from 'vitest'
import { appTab, isAppTab, outputPath, parseAppTab, resultCsv, withApp, withoutApp, workflowCsv } from './workspaceApps'
import type { ToolResult } from '../tools/types'

const result = (over: Partial<ToolResult>): ToolResult => ({
  tool: 't', version: '1', engine: '1', inputHash: 'h', input: {}, summary: '', tiles: [], values: {},
  judgments: [], warnings: [], trace: [], method: { concepts: [], readings: [] } as unknown as ToolResult['method'], ...over,
})

describe('workspace apps', () => {
  it('names a tab no file can have, and reads it back', () => {
    expect(appTab({ kind: 'tool', id: 'bond-price' })).toBe('tool:bond-price')
    expect(parseAppTab('workflow:abc')).toEqual({ kind: 'workflow', id: 'abc' })
    expect(parseAppTab('code/model.R')).toBeNull()
    expect(parseAppTab('tool:')).toBeNull()
    expect(isAppTab('data/claims.csv')).toBe(false)
  })

  it('adds an app once and removes it', () => {
    const a = withApp(withApp([], { kind: 'tool', id: 'x' }), { kind: 'tool', id: 'x' })
    expect(a).toHaveLength(1)
    expect(withoutApp(a, { kind: 'tool', id: 'x' })).toEqual([])
  })

  it('writes a result table, else its headline figures', () => {
    const table = { columns: [{ key: 'ay', label: 'AY' }, { key: 'u', label: 'Ultimate' }], rows: [{ ay: 2020, u: 1234.5 }] }
    expect(resultCsv(result({ table } as Partial<ToolResult>))).toBe('AY,Ultimate\n2020,1234.5\n')
    expect(resultCsv(result({ tiles: [{ symbol: 'P', label: 'Price', value: 98.2, unit: 'money' } as ToolResult['tiles'][number]] }))).toBe('result,value\nPrice,98.2\n')
  })

  it('writes a workflow one row a figure, skipping a step that did not run', () => {
    const r = result({ tiles: [{ symbol: 'f', label: 'Factor', value: 1.05, unit: 'ratio' } as ToolResult['tiles'][number]] })
    expect(workflowCsv([{ name: 'Trend Fit', result: r }, { name: 'Broken', result: null }])).toBe('step,result,value\nTrend Fit,Factor,1.05\n')
  })

  it('finds a free name under output/', () => {
    const taken = new Set(['output/bond-price.csv'])
    expect(outputPath('Bond Price', p => taken.has(p))).toBe('output/bond-price-2.csv')
    expect(outputPath('***', () => false)).toBe('output/result.csv')
  })
})
