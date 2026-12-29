import { describe, expect, it } from 'vitest'
import { TEMPLATES, fromTemplate, newWorkflow, runOrder, stepName, type Workflow } from './workflow'
import { AREA_LOOK, LIBRARY_COLOURS, duplicateWorkflow, editedLabel, libraryWorkflows, subWorkflowChoices, stepArea, toolsByArea, workflowArea, workflowCover, workflowProgress, workflowThumbnail } from './workflowLibrary'
import { AREAS, TOOLS } from './tools'
import { COVER_MOTIFS, FLOW_MOTIFS } from './coverArt'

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

describe('the library as a place to browse', () => {
  const review = fromTemplate(TEMPLATES.find(t => t.id === 'reserve-review')!, 'r', 0)

  it('gives every practice area a colour and a picture', () => {
    for (const a of AREAS) {
      expect(AREA_LOOK[a.id].hue).toBeGreaterThanOrEqual(0)
      expect(COVER_MOTIFS).toContain(AREA_LOOK[a.id].motif)
    }
  })

  it('draws a workflow in the area most of its calculations are in', () => {
    expect(workflowArea(review)).toBe('reserving')
    expect(workflowArea(fromTemplate(TEMPLATES.find(t => t.id === 'bond-risk')!, 'b', 0))).toBe('finance')
    expect(workflowArea(newWorkflow('e', 0))).toBe('general')
  })

  it('colours a workflow’s cover with its steps’ areas, by their share, in run order', () => {
    const cover = workflowCover(review)
    const areas = runOrder(review).map(stepArea)
    const first = [...new Set(areas)]
    expect(cover.colours).toEqual(first.map(a => ({ hue: AREA_LOOK[a].hue, weight: areas.filter(x => x === a).length })))
    expect(cover.colours.reduce((sum, c) => sum + c.weight, 0)).toBe(review.steps.length)
    expect(FLOW_MOTIFS).toContain(cover.motif)
    expect(cover.seed).toBe(review.title)
    expect(workflowCover({ ...review, steps: [] }).colours).toEqual([{ hue: AREA_LOOK.general.hue, weight: 1 }])
    expect(LIBRARY_COLOURS.map(c => c.hue)).toEqual([184, 208, 230, 254, 280, 310, 342, 28])
    // No practice area is green, so no cover and no gradient between two of them is.
    for (const look of Object.values(AREA_LOOK)) expect(look.hue > 60 && look.hue < 184).toBe(false)
  })

  it('draws a step in its tool’s area, a file or a document in Data Sources, and the rest in General', () => {
    expect(stepArea({ kind: 'tool', ref: 'finance.annuity' })).toBe('finance')
    expect(stepArea({ kind: 'data', ref: 'data.yield_curve' })).toBe('data')
    expect(stepArea({ kind: 'data', ref: 'csv' })).toBe('data')
    expect(stepArea({ kind: 'workflow', ref: 'w1' })).toBe('general')
  })

  it('counts the steps that rest on no default: none of a template’s', () => {
    expect(workflowProgress(review)).toEqual({ steps: 4, yours: 0 })
    expect(workflowProgress(newWorkflow('e', 0))).toEqual({ steps: 0, yours: 0 })
  })

  it('lists every tool once, by area, with Data Sources last', () => {
    const groups = toolsByArea()
    expect(groups.flatMap(g => g.tools)).toHaveLength(TOOLS.length)
    expect(groups[groups.length - 1].area).toBe('data')
    for (const g of groups) for (const t of g.tools) expect(t.area).toBe(g.area)
  })

  it('narrows the lists to what a search finds, and drops an area with nothing', () => {
    const groups = toolsByArea('chain ladder')
    expect(groups.flatMap(g => g.tools).map(t => t.name)).toContain('Chain Ladder')
    expect(groups.every(g => g.tools.length > 0)).toBe(true)
    expect(toolsByArea('zzzz')).toEqual([])
  })
})
