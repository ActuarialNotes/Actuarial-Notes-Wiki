// Builds `virtual:learning-paths` (lib/learningPath.ts), in the vite config:
// each syllabus's concepts measured as the knowledge graph measures that exam's
// map, its concept pages and the links between them.

import { graphCentrality } from './graphCentrality'
import { adjacency, graphGroups, nodeKind, nodeName } from './knowledgeGraph'
import { FIRST_ORDER_METRIC } from './learningOrder'
import type { LearningPaths } from './learningPath'
import type { WikiExamSyllabus } from './wikiParser'

export function buildLearningPaths(
  syllabi: readonly WikiExamSyllabus[],
  graph: { paths: readonly string[]; links: readonly number[]; dir: readonly number[] },
): LearningPaths {
  const index = new Map<string, number>()
  graph.paths.forEach((p, i) => { if (nodeKind(p) === 'concept') index.set(nodeName(p).toLowerCase(), i) })
  const adj = adjacency(graph.paths.length, graph.links)
  const out: LearningPaths = {}
  for (const s of syllabi) {
    const nodes = graphGroups(s.topics, name => index.get(name.toLowerCase())).flatMap(g => g.nodes)
    const place = new Map(nodes.map((node, i) => [node, i]))
    const before = nodes.map((node, i) =>
      [...new Set(adj[node].flatMap(j => { const p = place.get(j); return p !== undefined && p < i ? [p] : [] }))])
    if (!before.some(b => b.length > 0)) continue
    const torque = graphCentrality(graph.paths.length, nodes, graph.links, graph.dir)[FIRST_ORDER_METRIC]
    // Places rather than scores: smaller, and exact about ties.
    const steps = [...new Set(nodes.map(n => torque[n]))].sort((a, b) => a - b)
    const rank = new Map(steps.map((v, i) => [v, i]))
    out[s.examId] = { names: nodes.map(n => nodeName(graph.paths[n])), score: nodes.map(n => rank.get(torque[n])!), before }
  }
  return out
}
