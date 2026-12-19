// The way into the knowledge graph (docs/knowledge-graph.md): a row under
// Resources on Study Guides' home. Ten level squares for the exam in focus's
// mix, Level 3 first, and how many concepts the reader has learned in all.

import { useMemo } from 'react'
import { Waypoints } from 'lucide-react'
import { ListRow } from '@/components/ui/ListPanel'
import { LevelSquare } from '@/components/LevelSquare'
import { latestMasteryStates, type ConceptMasteryRecord } from '@/lib/mastery'
import { KNOWLEDGE_GRAPH_PATH, levelStrip } from '@/lib/knowledgeGraph'
import type { WikiExamSyllabus } from '@/lib/wikiParser'

export function KnowledgeGraphListRow({ records, exam }: { records: readonly ConceptMasteryRecord[]; exam: WikiExamSyllabus | null }) {
  const { learned, strip } = useMemo(() => {
    const states = latestMasteryStates(records, new Date())
    let learned = 0
    for (const s of states.values()) if (s !== 'new') learned++
    const names = new Set<string>()
    for (const t of exam?.topics ?? []) for (const c of t.concepts) names.add(c.name.toLowerCase())
    return { learned, strip: levelStrip([...names].map(n => states.get(n) ?? 'new')) }
  }, [records, exam])
  return (
    <ListRow
      to={KNOWLEDGE_GRAPH_PATH}
      data-testid="study-guides-link-graph"
      icon
      leading={<Waypoints className="h-[22px] w-[22px] shrink-0" aria-hidden />}
      title="Knowledge graph"
      subtitle={strip.length > 0 ? (
        <span className="mt-1 flex gap-[3px]" aria-hidden>
          {strip.map((s, i) => <LevelSquare key={i} state={s} size="xs" decorative />)}
        </span>
      ) : undefined}
      trailing={learned > 0 ? (
        <span className="text-right text-[15px] leading-tight tabular-nums">{learned}<span className="block text-[13px] text-muted-foreground">learned</span></span>
      ) : undefined}
    />
  )
}
