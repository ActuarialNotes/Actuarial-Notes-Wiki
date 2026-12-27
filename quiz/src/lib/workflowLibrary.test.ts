import { describe, expect, it } from 'vitest'
import { TEMPLATES, fromTemplate, newWorkflow, runOrder, stepName, type Workflow } from './workflow'
import { duplicateWorkflow, editedLabel, libraryWorkflows, subWorkflowChoices, workflowThumbnail } from './workflowLibrary'

const T0 = Date.UTC(2026, 10, 14, 12)

function wf(id: string, updatedAt: number, title = id): Workflow {
  return { ...fromTemplate(TEMPLATES[0], id, updatedAt), title }
}

describe('libraryWorkflows', () => {
  it('lists every workflow with a step, newest edit first', () => {
    const list = [wf('a', 1), wf('b', 3), newWorkflow('empty', 5), wf('c', 2)]
    expect(libraryWorkflows(list).map(w => w.id)).toEqual(['b', 'c', 'a'])
  })

  it('narrows to the workflows whose title or goal holds every word', () => {
    const list = [wf('a', 1, 'Reserve review'), wf('b', 2, 'Rate indication')]
    expect(libraryWorkflows(list, 'reserve').map(w => w.id)).toEqual(['a'])
    expect(libraryWorkflows(list, 'RATE ind').map(w => w.id)).toEqual(['b'])
    expect(libraryWorkflows(list, 'nothing')).toEqual([])
  })

  it('offers every other workflow as a sub-workflow', () => {
    const list = [wf('a', 1), wf('b', 2), newWorkflow('empty', 3)]
    expect(subWorkflowChoices(list, 'a').map(w => w.id)).toEqual(['b'])
  })
})

describe('duplicateWorkflow', () => {
  it('copies the workflow under a new id and title, leaving the original alone', () => {
    const original = wf('a', 1, 'Reserve review')
    const copy = duplicateWorkflow(original, 'b', 9)
    expect(copy.id).toBe('b')
    expect(copy.title).toBe('Reserve review (copy)')
    expect(copy.updatedAt).toBe(9)
    expect(copy.steps).toEqual(original.steps)
    copy.steps[0].note = 'mine'
    expect(original.steps[0].note).not.toBe('mine')
  })
})

describe('workflowThumbnail', () => {
  it('names nothing for an empty workflow', () => {
    expect(workflowThumbnail(newWorkflow('e', 0))).toEqual({ names: [], more: 0 })
  })

  it('names the steps in the order they run', () => {
    const review = fromTemplate(TEMPLATES.find(t => t.id === 'reserve-review')!, 'r', 0)
    expect(workflowThumbnail(review)).toEqual({ names: runOrder(review).map(stepName), more: 0 })
  })

  it('names six, and counts the rest', () => {
    const many = { ...newWorkflow('many', 0), steps: Array.from({ length: 9 }, (_, i) => ({ id: `n${i}`, kind: 'tool' as const, ref: 'finance.annuity' })) }
    const thumb = workflowThumbnail(many)
    expect(thumb.names).toHaveLength(6)
    expect(thumb.more).toBe(3)
  })
})

describe('editedLabel', () => {
  it('says how long ago, then the date', () => {
    expect(editedLabel(T0, T0 + 10_000)).toBe('Edited just now')
    expect(editedLabel(T0, T0 + 60_000)).toBe('Edited 1 minute ago')
    expect(editedLabel(T0, T0 + 5 * 60_000)).toBe('Edited 5 minutes ago')
    expect(editedLabel(T0, T0 + 3 * 3_600_000)).toBe('Edited 3 hours ago')
    expect(editedLabel(T0, T0 + 2 * 86_400_000)).toBe('Edited 2 days ago')
    expect(editedLabel(T0, T0 + 30 * 86_400_000)).toBe('Edited Nov 14')
    expect(editedLabel(Date.UTC(2025, 2, 3, 12), T0)).toBe('Edited Mar 3, 2025')
  })
})
