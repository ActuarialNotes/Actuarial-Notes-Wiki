import { describe, expect, it } from 'vitest'
import { readdirSync, readFileSync } from 'fs'
import path from 'path'
import {
  placeToRestore,
  viewSignature,
  conceptGraphHref,
  adjacency,
  attachQuestions,
  buildKnowledgeGraph,
  nodeKind,
  nodeTitle,
  convexHull,
  examGroups,
  examObjectiveGroups,
  gatherGroups,
  groupLayout,
  pushOutside,
  graphGroups,
  groupAnchors,
  groupIndex,
  edgesInView,
  FLOW,
  flowArrows,
  linkWays,
  clearPane,
  fitBounds,
  layoutGraph,
  levelStrip,
  linkTarget,
  nodesInView,
  readGroup,
  readView,
  ringPositions,
  zoomAbout,
  type GraphPage,
} from './knowledgeGraph'
import type { MasteryState } from './mastery'

const page = (p: string, markdown: string): GraphPage => ({ path: p, markdown })

describe('buildKnowledgeGraph', () => {
  it('joins pages by their links, once a pair, either way', () => {
    const g = buildKnowledgeGraph([
      page('Concepts/B.md', 'See [[A]] and [[Concepts/C|the C page]] and [[A#Heading]].'),
      page('Concepts/A.md', 'Back to [[b]].'),
      page('Concepts/C.md', 'Nothing.'),
    ])
    expect(g.paths).toEqual(['Concepts/A.md', 'Concepts/B.md', 'Concepts/C.md'])
    expect(g.links).toEqual([0, 1, 1, 2])
    // A and B link each other; only B links C.
    expect(g.dir).toEqual([3, 1])
  })

  it('skips embeds, self-links and pages that are not nodes', () => {
    const g = buildKnowledgeGraph([
      page('Concepts/A.md', '![[B]] [[A]] [[Exam P-1 (SOA)]]'),
      page('Concepts/B.md', ''),
    ])
    expect(g.links).toEqual([])
  })

  it('reads + as a space, as question tags write it', () => {
    expect(linkTarget('Concepts/Bayes+Theorem')).toBe('bayes theorem')
  })
})

describe('layoutGraph', () => {
  it('is deterministic and centred', () => {
    const links = [0, 1, 1, 2, 2, 3, 3, 0, 4, 5]
    const a = layoutGraph(6, links, 120)
    const b = layoutGraph(6, links, 120)
    expect(a).toEqual(b)
    const mean = a.x.reduce((s, v) => s + v, 0) / 6
    expect(Math.abs(mean)).toBeLessThan(1)
  })

  it('pulls linked nodes closer than unlinked ones', () => {
    const { x, y } = layoutGraph(4, [0, 1, 2, 3], 300)
    const d = (i: number, j: number) => Math.hypot(x[i] - x[j], y[i] - y[j])
    expect(d(0, 1)).toBeLessThan(d(0, 2))
  })
})

describe('nodesInView', () => {
  // 0 A (learned, exam X), 1 B (new, exam X), 2 C (learned, no exam), 3 a resource linked to B
  const paths = ['Concepts/A.md', 'Concepts/B.md', 'Concepts/C.md', 'Resources/Books/R.md']
  const links = [0, 1, 1, 3]
  const adj = adjacency(4, links)
  const levels: MasteryState[] = ['level2', 'new', 'forgotten', 'new']
  const X = new Set([0, 1])
  const base = { paths, adj, levels, resources: false }

  it('Learned shows learned concepts, Forgotten included, narrowed by the exams picked', () => {
    expect(nodesInView({ ...base, view: 'learned', picked: [] }).nodes).toEqual([0, 2])
    expect(nodesInView({ ...base, view: 'learned', picked: [X] }).nodes).toEqual([0])
  })

  it('By exam shows the exams\u2019 concepts, learned or not', () => {
    expect(nodesInView({ ...base, view: 'exam', picked: [X] }).nodes).toEqual([0, 1])
  })

  it('Everything shows every concept and fades those off the exams picked', () => {
    const v = nodesInView({ ...base, view: 'everything', picked: [X] })
    expect(v.nodes).toEqual([0, 1, 2])
    expect([...v.faded]).toEqual([2])
  })

  it('adds a resource only where it touches a concept in view', () => {
    expect(nodesInView({ ...base, resources: true, view: 'exam', picked: [X] }).nodes).toEqual([0, 1, 3])
    expect(nodesInView({ ...base, resources: true, view: 'learned', picked: [] }).nodes).toEqual([0, 2])
    const lonely = ['Concepts/A.md', 'Resources/Books/Alone.md']
    expect(nodesInView({ ...base, paths: lonely, adj: [[], []], resources: true, view: 'everything', picked: [] }).nodes).toEqual([0])
  })

  it('adds a question only where it tags a concept in scope', () => {
    // 4 a question on A, 5 a question on B and C, 6 a question on C alone
    const qp = [...paths, 'questions/q1.md', 'questions/q2.md', 'questions/q3.md']
    const qadj = adjacency(7, [...links, 0, 4, 1, 5, 2, 5, 2, 6])
    const qbase = { ...base, paths: qp, adj: qadj, levels: [...levels, 'new', 'new', 'new'] as MasteryState[] }
    expect(nodesInView({ ...qbase, view: 'exam', picked: [X] }).nodes).toEqual([0, 1])
    expect(nodesInView({ ...qbase, questions: true, view: 'exam', picked: [X] }).nodes).toEqual([0, 1, 4, 5])
    const all = nodesInView({ ...qbase, questions: true, view: 'everything', picked: [X] })
    expect(all.nodes).toEqual([0, 1, 2, 4, 5, 6])
    expect([...all.faded].sort()).toEqual([2, 6])
    // An exam's map keeps to its own bank.
    expect(nodesInView({ ...qbase, questions: true, questionOk: i => i !== 5, view: 'exam', picked: [X] }).nodes).toEqual([0, 1, 4])
  })

  it('with the concepts off, draws their resources and questions alone, joined by concept', () => {
    const qp = [...paths, 'questions/q1.md', 'questions/q2.md']
    const qadj = adjacency(6, [...links, 1, 4, 1, 5])
    const qbase = { ...base, paths: qp, adj: qadj, levels: [...levels, 'new', 'new'] as MasteryState[] }
    const v = nodesInView({ ...qbase, resources: true, questions: true, concepts: false, view: 'exam', picked: [X] })
    expect(v.nodes).toEqual([3, 4, 5])
    // B's resource and its other question hang off its first question.
    expect(v.via).toEqual([4, 3, 4, 5])
    expect(edgesInView(links, 6, v.nodes, v.via).links).toEqual([4, 3, 4, 5])
  })

  it('reads the view off the URL, By exam by default', () => {
    expect(readView(null)).toBe('exam')
    expect(readView('learned')).toBe('learned')
    expect(readView('junk')).toBe('exam')
  })
})

describe('edges, the ring and what to learn next', () => {
  it('keeps the links with both ends in view and counts them', () => {
    const { links, degree } = edgesInView([0, 1, 1, 2, 2, 3], 4, [0, 1, 2])
    expect(links).toEqual([0, 1, 1, 2])
    expect(Array.from(degree)).toEqual([1, 2, 1, 0])
  })

  it('keeps which way each link runs, and none for a stand-in', () => {
    expect(edgesInView([0, 1, 1, 2, 2, 3], 4, [1, 2, 3], [1, 3], [1, 2, 3])).toMatchObject({ links: [1, 2, 2, 3, 1, 3], dir: [2, 3, 0] })
  })

  it('says how each neighbour is linked, from either end', () => {
    const g = { links: [0, 1, 1, 2, 1, 3, 0, 3], dir: [1, 1, 3, 2] }
    expect([...linkWays(g, 1)]).toEqual([[0, 'in'], [2, 'out'], [3, 'both']])
    expect([...linkWays(g, 0)]).toEqual([[1, 'out'], [3, 'in']])
  })

  it('runs the arrows evenly along a line, from nothing at one end to nothing at the other', () => {
    expect(flowArrows(FLOW.shortest - 1, 0.5)).toEqual([])
    const at = flowArrows(FLOW.gap * 3, 0.5)
    expect(at.filter((_, i) => i % 2 === 0)).toEqual([0.5, 1.5, 2.5].map(v => v * FLOW.gap))
    expect(at.filter((_, i) => i % 2 === 1)).toEqual([1, 1, 1])
    // A phase past the last place is the first place again: the loop has no jump.
    expect(flowArrows(100, 0)[1]).toBe(0)
    expect(flowArrows(100, 0.9999).at(-1)).toBeCloseTo(0, 2)
    // A short line still has one arrow.
    expect(flowArrows(20, 0.5)).toEqual([10, 1])
  })

  it('spaces the unlinked nodes round a ring in name order from the top', () => {
    const paths = ['Concepts/Zeta.md', 'Concepts/Alpha.md']
    const ring = ringPositions([0, 1], paths, [0, 0], 100)
    const [ax, ay] = ring.get(1)!
    expect(ax).toBeCloseTo(0)
    expect(ay).toBeCloseTo(-100)
    expect(ring.get(0)![1]).toBeCloseTo(100)
  })
})

describe('the camera', () => {
  it('fits the points in the pane', () => {
    const cam = fitBounds([-100, 100], [-50, 50], 440, 440, 20)
    expect(cam.k).toBeCloseTo(400 / 201, 2)
    expect(cam.tx).toBeCloseTo(220)
  })

  it('measures what a card leaves of the map: above a phone\'s, left of a wide screen\'s', () => {
    const phone = { left: 0, top: 60, right: 390, bottom: 760 }
    expect(clearPane(phone, { left: 8, top: 360, right: 382, bottom: 752 })).toEqual({ width: 390, height: 300 })
    const wide = { left: 200, top: 60, right: 1400, bottom: 860 }
    expect(clearPane(wide, { left: 964, top: 200, right: 1384, bottom: 844 })).toEqual({ width: 764, height: 800 })
  })

  it('zooms about a point, leaving that point where it was', () => {
    const cam = zoomAbout({ k: 1, tx: 0, ty: 0 }, [100, 50], 2)
    expect(cam.k).toBe(2)
    expect((100 - cam.tx) / cam.k).toBeCloseTo(100)
  })
})

describe('levelStrip', () => {
  it('draws an exam as ten squares in proportion, Level 3 first, every level present kept', () => {
    const states = [...Array(50).fill('level3'), ...Array(1).fill('level1'), ...Array(49).fill('new')]
    const strip = levelStrip(states)
    expect(strip).toHaveLength(10)
    expect(strip[0]).toBe('level3')
    expect(strip).toContain('level1')
    expect(strip.filter(s => s === 'level3').length).toBeGreaterThanOrEqual(4)
  })

  it('is empty for an exam with no concepts', () => {
    expect(levelStrip([])).toEqual([])
  })
})

describe('the vault', () => {
  const root = path.resolve(__dirname, '../../..')
  const pages: GraphPage[] = readdirSync(path.join(root, 'Concepts'))
    .filter(n => n.endsWith('.md'))
    .map(n => page(`Concepts/${n}`, readFileSync(path.join(root, 'Concepts', n), 'utf8')))

  it('builds and lays out every concept page in good time', () => {
    const g = buildKnowledgeGraph(pages)
    expect(g.paths.length).toBe(pages.length)
    expect(g.links.length / 2).toBeGreaterThan(pages.length)
    const started = Date.now()
    const { x, y } = layoutGraph(g.paths.length, g.links)
    expect(Date.now() - started).toBeLessThan(20000)
    expect(x.every(Number.isFinite) && y.every(Number.isFinite)).toBe(true)
  }, 30_000)
})

describe('groups', () => {
  const index = new Map([['a', 0], ['b', 1], ['c', 2], ['d', 3]])
  const at = (n: string) => index.get(n.toLowerCase())
  const topics = [
    { name: 'One', weight: '20–30%', concepts: [{ name: 'A' }, { name: 'B' }, { name: 'Missing' }] },
    { name: 'Two', concepts: [{ name: 'B' }, { name: 'C' }] },
    { name: 'Three', concepts: [{ name: 'Missing' }] },
  ]

  it('puts a concept in the first objective naming it, and leaves out an objective with none on the map', () => {
    const g = graphGroups(topics, at)
    expect(g).toEqual([
      { name: 'One', weight: '20–30%', nodes: [0, 1] },
      { name: 'Two', weight: undefined, nodes: [2] },
    ])
    expect([...groupIndex(g, 4)]).toEqual([0, 0, 1, -1])
  })

  it('reads ?group= by its place, and nothing out of range', () => {
    expect(readGroup('1', 2)).toBe(1)
    expect(readGroup('2', 2)).toBeNull()
    expect(readGroup('x', 2)).toBeNull()
    expect(readGroup(null, 2)).toBeNull()
  })

  it('anchors the groups round a circle from the top, one in the middle', () => {
    expect(groupAnchors(1, [5, 5], 10)).toEqual([[5, 5]])
    const [first, second] = groupAnchors(4, [0, 0], 10)
    expect(first[0]).toBeCloseTo(0); expect(first[1]).toBeCloseTo(-10)
    expect(second[0]).toBeCloseTo(10); expect(second[1]).toBeCloseTo(0)
  })

  it('gathers each group round its anchor, keeping its shape', () => {
    const s = { x: Float64Array.from([0, 10, 100]), y: Float64Array.from([0, 0, 50]), vx: new Float64Array(3), vy: new Float64Array(3) }
    gatherGroups(s, [{ name: 'g', nodes: [0, 1] }], [[200, 200]], 0.5)
    expect([s.x[0], s.x[1], s.y[0]]).toEqual([197.5, 202.5, 200])
    expect(s.x[2]).toBe(100)
  })

  it('joins several exams\' objectives, named with their exam, a concept in the first that names it', () => {
    const exams = [
      { label: 'Exam P', groups: [{ name: 'Probability', nodes: [0, 1] }] },
      { label: 'Exam FM', groups: [{ name: 'Interest', nodes: [1, 2] }, { name: 'Loans', nodes: [1] }] },
    ]
    const short = (l: string) => l.replace(/^Exam /, '')
    expect(examObjectiveGroups(exams, short)).toEqual([
      { name: 'P \u00b7 Probability', weight: undefined, nodes: [0, 1] },
      { name: 'FM \u00b7 Interest', weight: undefined, nodes: [2] },
    ])
    // One exam keeps its objectives' own names.
    expect(examObjectiveGroups(exams.slice(0, 1), short)[0].name).toBe('Probability')
    // The whole knowledge base: one group an exam.
    expect(examGroups(exams)).toEqual([{ name: 'Exam P', nodes: [0, 1] }, { name: 'Exam FM', nodes: [2] }])
  })

  it('packs more than eight groups so no two discs overlap, the first in the middle', () => {
    const sizes = [40, 5, 12, 3, 30, 8, 8, 1, 20, 15, 2, 9]
    const { anchors, room } = groupLayout(sizes, [0, 0], 100)
    expect(anchors[0]).toEqual([0, 0])
    for (let i = 0; i < sizes.length; i++) for (let j = i + 1; j < sizes.length; j++) {
      expect(Math.hypot(anchors[i][0] - anchors[j][0], anchors[i][1] - anchors[j][1])).toBeGreaterThanOrEqual(room[i] + room[j])
    }
    expect(room[0]).toBeGreaterThan(room[1])
  })

  it('sets a few groups round a circle, each with room short of its neighbours', () => {
    const { anchors, room } = groupLayout([10, 10, 10, 10], [0, 0], 100)
    expect(anchors[0][1]).toBeCloseTo(-100)
    expect(room[0] * 2).toBeLessThan(Math.hypot(anchors[0][0] - anchors[1][0], anchors[0][1] - anchors[1][1]))
  })

  it('scales a group to its room', () => {
    const s = { x: Float64Array.from([0, 100]), y: Float64Array.from([0, 0]), vx: new Float64Array(2), vy: new Float64Array(2) }
    gatherGroups(s, [{ name: 'g', nodes: [0, 1] }], [[0, 0]], { room: [10] })
    expect(s.x[1] - s.x[0]).toBeCloseTo(20)
  })

  it('moves the nodes in no group onto a band outside the groups', () => {
    const s = { x: Float64Array.from([1, 0, -5]), y: Float64Array.from([0, 2, 0]), vx: new Float64Array(3), vy: new Float64Array(3) }
    pushOutside(s, [0, 1, 2], [0, 0], 100, 200)
    expect(Math.hypot(s.x[0], s.y[0])).toBeCloseTo(120)
    expect(Math.hypot(s.x[2], s.y[2])).toBeCloseTo(200)
    expect(s.x[2]).toBeLessThan(0)
  })

  it('finds the convex hull', () => {
    const hull = convexHull([[0, 0], [2, 0], [1, 1], [2, 2], [0, 2], [1, 0]])
    expect(hull).toHaveLength(4)
    expect(hull).toEqual(expect.arrayContaining([[0, 0], [2, 0], [2, 2], [0, 2]]))
    expect(convexHull([[1, 1], [0, 0]])).toEqual([[0, 0], [1, 1]])
  })
})

describe('conceptGraphHref', () => {
  it('opens a concept on its exam, selected', () => {
    expect(conceptGraphHref('Pure Premium', 'CAS-5'))
      .toBe('/wiki/graph?exams=CAS-5&node=Concepts%2FPure+Premium.md')
  })
  it('opens a concept on no syllabus on the whole vault', () => {
    expect(conceptGraphHref('Bayes Theorem')).toBe('/wiki/graph?view=everything&node=Concepts%2FBayes+Theorem.md')
  })
})

describe('placeToRestore', () => {
  it('returns the address left, or nothing when there was none', () => {
    expect(placeToRestore(null, 'FM')).toBeNull()
    expect(placeToRestore({ query: '', focus: 'FM' }, 'FM')).toBeNull()
    expect(placeToRestore({ query: 'group=2&node=Concepts%2FLoans', focus: 'FM' }, 'FM')).toBe('group=2&node=Concepts%2FLoans')
  })
  it('drops the exam, group and concept once the exam in focus has changed', () => {
    expect(placeToRestore({ query: 'group=2&node=x&res=1', focus: 'FM' }, 'P')).toBe('res=1')
    expect(placeToRestore({ query: 'group=2', focus: 'FM' }, 'P')).toBeNull()
    // Not known yet: kept.
    expect(placeToRestore({ query: 'group=2', focus: 'FM' }, null)).toBe('group=2')
  })
})

describe('viewSignature', () => {
  it('tells views apart by their nodes and grouping', () => {
    expect(viewSignature([1, 2], true, 3)).toBe(viewSignature([1, 2], true, 3))
    expect(viewSignature([1, 2], true, 3)).not.toBe(viewSignature([1, 2], false, 3))
    expect(viewSignature([1, 2], true, 3)).not.toBe(viewSignature([1, 3], true, 3))
  })
})

describe('attachQuestions', () => {
  const base = { paths: ['Concepts/A.md', 'Concepts/B.md', 'Resources/Books/R.md'], x: [0, 100, 50], y: [0, 0, 50], links: [0, 1], dir: [1] }

  it('appends each question after the pages, linked to its concepts and placed beside them', () => {
    const g = attachQuestions(base, [
      { path: 'questions/q2.md', title: 'Question 2', exam: 'Probability', concepts: ['A', 'B'] },
      { path: 'questions/q1.md', title: 'Question 1', exam: 'Probability', concepts: ['a'] },
      { path: 'questions/q3.md', title: 'Question 3', exam: 'Probability', concepts: ['Nowhere'] },
    ])
    expect(g.paths).toEqual([...base.paths, 'questions/q1.md', 'questions/q2.md'])
    expect(g.links).toEqual([0, 1, 0, 3, 0, 4, 1, 4])
    expect(g.dir).toEqual([1, 2, 2, 2])
    expect(nodeKind(g.paths[3])).toBe('question')
    expect(nodeTitle(g, 4)).toBe('Question 2')
    expect(nodeTitle(g, 0)).toBe('A')
    // q1 beside A; q2 between A and B
    expect(Math.hypot(g.x[3], g.y[3])).toBeLessThan(10)
    expect(Math.abs(g.x[4] - 50)).toBeLessThan(10)
    // The pages keep their places.
    expect(g.x.slice(0, 3)).toEqual(base.x)
  })
})
