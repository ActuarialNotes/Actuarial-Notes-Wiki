import { describe, expect, it } from 'vitest'
import graph from 'virtual:concept-graph'
import syllabi from 'virtual:exam-syllabi'
import paths from 'virtual:learning-paths'
import unaskable from 'virtual:unaskable-concepts'
import { askableSyllabus } from './bankConcepts'
import { graphCentrality } from './graphCentrality'
import { adjacency, graphGroups, nodeKind, nodeName } from './knowledgeGraph'
import { learningOrder, syllabusPositions } from './learningOrder'
import { firstStops, pathOrder, type LearningPath } from './learningPath'
import type { ConceptMasteryRecord } from './mastery'
import { addDays, generateStudyPlan, todayISO } from './studyPlan'
import { orderConceptsForPlan } from './studyPlanOrder'
import { wikiExamIdToProgressKey } from './wikiParser'

// C and D build on A; B stands alone; D scores highest.
const path: LearningPath = { names: ['A', 'B', 'C', 'D'], score: [0, 1, 1, 2], before: [[], [], [0], [0]] }

describe('pathOrder', () => {
  it('puts nothing before what it builds on, then the highest score first', () => {
    expect(pathOrder(path, () => true)).toEqual(['B', 'A', 'D', 'C'])
  })
  it('leaves out what is learned, which holds nothing back', () => {
    expect(pathOrder(path, n => n !== 'A')).toEqual(['D', 'B', 'C'])
  })
})

describe('firstStops', () => {
  it('lists forgotten before new, skips what the plan cannot book, and stops at the count', () => {
    const state = { A: 'new', B: null, C: 'forgotten', D: 'new' } as const
    expect(firstStops(path, n => state[n as keyof typeof state], 9)).toEqual(['C', 'A', 'D'])
    expect(firstStops(path, () => 'new', 2)).toEqual(['B', 'A'])
  })
})

describe('orderConceptsForPlan — strong_path', () => {
  const concepts = ['A', 'X', 'B', 'C', 'D'].map(name => ({ name }))
  it('follows the path, a concept off the map last', () => {
    expect(orderConceptsForPlan(concepts, { strategy: 'strong_path', path }).map(c => c.name)).toEqual(['B', 'A', 'D', 'C', 'X'])
  })
  it('is syllabus order without a path', () => {
    expect(orderConceptsForPlan(concepts, { strategy: 'strong_path', path: null })).toEqual(concepts)
  })
})

describe('the vault', () => {
  const index = new Map<string, number>()
  graph.paths.forEach((p, i) => { if (nodeKind(p) === 'concept') index.set(nodeName(p).toLowerCase(), i) })
  const adj = adjacency(graph.paths.length, graph.links)
  /** A third of the concepts learned, the same ones each run. */
  const someLearned = (name: string) => name.length % 3 === 0

  it('orders every exam as its knowledge graph does, whatever is learned', () => {
    expect(Object.keys(paths).length).toBeGreaterThan(20)
    for (const s of syllabi) {
      if (!paths[s.examId]) continue
      const groups = graphGroups(s.topics, n => index.get(n.toLowerCase()))
      const nodes = groups.flatMap(g => g.nodes)
      const scores = graphCentrality(graph.paths.length, nodes, graph.links, graph.dir).torque
      for (const learned of [() => false, someLearned]) {
        const map = learningOrder({
          set: nodes, toLearn: i => !learned(nodeName(graph.paths[i])), adj, scores,
          pos: syllabusPositions(groups, graph.paths.length),
        }).map(i => nodeName(graph.paths[i]))
        expect(pathOrder(paths[s.examId], n => !learned(n)), s.examId).toEqual(map)
      }
    }
  })

  it('books a plan in that order, and the picture shows its first concepts', () => {
    for (const examId of ['P-1', 'FM-2', '5', 'MAS-I']) {
      const syllabus = syllabi.find(s => s.examId === examId)!
      const key = wikiExamIdToProgressKey(examId)
      const masteryRecords = paths[examId].names.filter(someLearned).map(concept_slug => ({
        concept_slug, exam_id: key, state: 'level3', last_correct_at: new Date().toISOString(),
      }) as ConceptMasteryRecord)
      const plan = generateStudyPlan({
        examId: key, syllabus: askableSyllabus(syllabus, unaskable), masteryRecords, path: paths[examId], examDate: addDays(todayISO(), 120),
        config: { targetReadyDate: addDays(todayISO(), 100), targetStrengthLevel: 'strong_path', planStartDate: todayISO() },
      })
      const intros = plan.assignments.filter(a => a.initialState === 'new').map(a => a.conceptName)
      const booked = new Set(intros)
      expect(intros.length, examId).toBeGreaterThan(20)
      expect(intros, examId).toEqual(pathOrder(paths[examId], n => !someLearned(n)).filter(n => booked.has(n)))
      expect(firstStops(paths[examId], n => someLearned(n) ? 'level3' : booked.has(n) ? 'new' : null, 6), examId).toEqual(intros.slice(0, 6))
    }
  })
})
