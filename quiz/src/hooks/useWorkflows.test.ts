import { beforeEach, describe, expect, it } from 'vitest'
import { TEMPLATES, addStep } from '@/lib/workflow'
import { useWorkflows, workflowPath } from './useWorkflows'

// Phase 0.5 of docs/workflows-redesign.md: looking at a template doesn't save it.

const template = TEMPLATES[0]
const state = () => useWorkflows.getState()

beforeEach(() => useWorkflows.setState({ workflows: [], currentId: null, draft: null }))

describe('a template that was only looked at', () => {
  it('is on screen and not in the library', () => {
    const id = state().create(template)
    expect(state().workflows).toEqual([])
    expect(state().draft).toMatchObject({ id, title: template.title })
    expect(state().currentId).toBe(id)
  })

  it('is kept on its first change, under the same id', () => {
    const id = state().create(template)
    state().update((wf, now) => addStep(wf, { kind: 'tool', ref: 'reserving.benktander' }, now).workflow)
    expect(state().draft).toBeNull()
    expect(state().workflows.map(w => w.id)).toEqual([id])
    expect(state().workflows[0].nodes.length).toBe(template.steps.length + 1)
  })

  it('is not kept by a change that changes nothing', () => {
    state().create(template)
    state().update(wf => wf)
    state().rename(state().currentId!, template.title)
    expect(state().workflows).toEqual([])
    expect(state().draft).not.toBeNull()
  })

  it('is kept by a new name, and can be copied or let go', () => {
    const id = state().create(template)
    state().rename(id, 'My review')
    expect(state().workflows.map(w => w.title)).toEqual(['My review'])

    const other = state().create(template)
    expect(state().duplicate(other)).not.toBeNull()
    state().remove(other)
    expect(state().draft).toBeNull()
  })

  it('opens again from its address, under the id the address has', () => {
    expect(workflowPath('wf-1', template)).toBe(`/workflows/wf-1?template=${template.id}`)
    expect(workflowPath('wf-1')).toBe('/workflows/wf-1')
    expect(state().openTemplate('wf-1', template.id)).toBe(true)
    expect(state().draft).toMatchObject({ id: 'wf-1', title: template.title })
    expect(state().openTemplate('wf-2', 'no-such-template')).toBe(false)
  })

  it('still keeps a new, empty workflow at once', () => {
    const id = state().create()
    expect(state().workflows.map(w => w.id)).toEqual([id])
    expect(state().draft).toBeNull()
  })
})
