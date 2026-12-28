import { defaultInput } from './input'
import { AREAS } from './registry'
import { checksFor, type SourceRef } from './checks'
import type { NumberUnit, TableColumn, ToolField, ToolSpec } from './types'

const UNIT_HINT: Record<NumberUnit, string> = {
  percent: ' A decimal: 0.05 for 5%.',
  money: '',
  factor: '',
  count: '',
  years: ' In years.',
  plain: '',
}

function columnSchema(c: TableColumn): Record<string, unknown> {
  if (c.kind === 'text') return { type: 'string', description: c.label }
  return { type: c.optional ? ['number', 'null'] : 'number', description: `${c.label}.${UNIT_HINT[c.unit ?? 'plain']}` }
}

/** One field as JSON Schema, for an agent's tool call. */
export function fieldSchema(f: ToolField): Record<string, unknown> {
  const judgment = f.judgment ? ' A judgment: if omitted, the default is used and the result says so.' : ''
  switch (f.kind) {
    case 'number':
      return {
        type: f.integer ? 'integer' : 'number',
        minimum: f.min,
        maximum: f.max,
        default: f.default,
        description: `${f.description}${UNIT_HINT[f.unit]}${judgment}${f.bank?.length ? ` Or a published figure from the Assumptions Bank, given as {"assumption": "<id>"}, of kind ${f.bank.join(' or ')}: the run records its source.` : ''}${f.filed?.length ? ` Or a value as filed with OSFI, given as {"filed": "osfi-pc:<quarter>:<OSFI id>:<address>"} for address ${f.filed.join(' or ')} (data.insurer_return hands these on): the run records the filing.` : ''}`,
        ...(f.bank?.length ? { 'x-assumption-kinds': f.bank } : {}),
        ...(f.filed?.length ? { 'x-filed-lines': f.filed } : {}),
      }
    case 'choice':
      return { type: 'string', ...(f.open ? {} : { enum: f.options.map(o => o.value) }), default: f.default, description: `${f.description}${judgment}` }
    case 'date':
      return { type: 'string', format: 'date', default: f.default, description: `${f.description} As YYYY-MM-DD.${judgment}` }
    case 'table':
      return {
        type: 'array',
        minItems: f.minRows,
        maxItems: f.maxRows,
        description: f.description,
        items: {
          type: 'object',
          properties: Object.fromEntries(f.columns.map(c => [c.key, columnSchema(c)])),
          required: f.columns.filter(c => !c.optional).map(c => c.key),
        },
      }
    case 'triangle':
      return {
        type: 'object',
        description: f.description,
        properties: {
          origins: { type: 'array', items: { type: 'string' }, description: 'Origin labels, oldest first.' },
          ages: { type: 'array', items: { type: 'number' }, description: 'Evaluation ages in months.' },
          values: { type: 'array', items: { type: 'array', items: { type: ['number', 'null'] } }, description: 'Cumulative values, one row per origin; null below the diagonal.' },
        },
        required: ['values'],
      }
  }
}

/** A tool's input as one JSON Schema object. */
export function inputSchema(spec: ToolSpec): Record<string, unknown> {
  return {
    type: 'object',
    properties: Object.fromEntries(spec.fields.map(f => [f.key, fieldSchema(f)])),
    additionalProperties: false,
  }
}

/** "Friedland, … (CAS, 2010), Chapter 7, Exhibit I, Sheet 1, p. 106" — a check's source as one line. */
export function sourceLine(s: SourceRef): string {
  if (s.question) return s.title
  return s.page === undefined ? `${s.title}, ${s.locator}` : `${s.title}, ${s.locator}, p. ${s.page}`
}

/** What `list_tools` says about a tool. */
export function toolSummary(spec: ToolSpec) {
  return {
    id: spec.id,
    name: spec.name,
    area: AREAS.find(a => a.id === spec.area)?.label ?? spec.area,
    answers: spec.answers,
    version: spec.version,
    tested_against: checksFor(spec.id).map(sourceLine),
  }
}

/** What `describe_tool` says: everything needed to call it well. */
export function describeTool(spec: ToolSpec) {
  return {
    ...toolSummary(spec),
    notation: spec.notation(defaultInput(spec)),
    input_schema: inputSchema(spec),
    judgments: spec.fields.filter(f => f.judgment).map(f => ({ field: f.key, label: f.label, default: f.kind === 'table' || f.kind === 'triangle' ? null : f.default })),
    method: spec.method,
    next: (spec.next ?? []).map(n => n.tool),
  }
}
