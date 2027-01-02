// The picture in the Learning order popup (docs/knowledge-graph.md §2b): four
// concepts joined in a Y, as the map draws them, and how each of the three
// scores is counted on it. The counts are held to the real measures by
// `learningOrder.test.ts` ("the popup's picture").

import type { LucideIcon } from 'lucide-react'

const SIZE = 34
const NODES = [
  { name: 'A', x: 36, y: 66 },
  { name: 'B', x: 140, y: 66 },
  { name: 'C', x: 236, y: 24 },
  { name: 'D', x: 236, y: 108 },
]
/** From the page that refers to the page referred to: the arrow's own way. */
const LINKS = [[1, 0], [2, 1], [3, 1]] as const

/** A line from one square's edge to just short of the other's, where its arrow lands. */
function ends([from, to]: readonly [number, number]) {
  const a = NODES[from], b = NODES[to]
  const dx = b.x - a.x, dy = b.y - a.y
  const edge = (SIZE / 2) / Math.max(Math.abs(dx), Math.abs(dy))
  const gap = 5 / Math.hypot(dx, dy)
  return { x1: a.x + dx * edge, y1: a.y + dy * edge, x2: b.x - dx * (edge + gap), y2: b.y - dy * (edge + gap) }
}

const COUNTS: { kind: 'reach' | 'links' | 'references'; label: string; how: string }[] = [
  { kind: 'reach', label: 'Reach', how: 'From A, you get to B in one link, and to C and D in two. That’s all the others, so A’s reach is 100%.' },
  { kind: 'links', label: 'Links', how: 'Count the lines. A has 1 and B has 3.' },
  { kind: 'references', label: 'References', how: 'Count the arrows pointing in. A has 1 and B has 2.' },
]

export function LinkExample({ icons }: { icons: Partial<Record<string, LucideIcon>> }) {
  return (
    <div className="overflow-hidden rounded-[18px] border border-border" data-testid="knowledge-graph-link-example">
      <svg
        viewBox="0 0 272 132"
        className="mx-auto block w-full max-w-[300px] px-2 pt-3"
        role="img"
        aria-label="Four concepts. A is connected to B, and B is connected to C and D. B’s page refers to A, and the pages for C and D refer to B."
      >
        <defs>
          <marker id="link-example-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 8 4 0 8Z" fill="currentColor" />
          </marker>
        </defs>
        {LINKS.map(l => <line key={l.join()} {...ends(l)} stroke="currentColor" strokeWidth="1.5" markerEnd="url(#link-example-arrow)" />)}
        {NODES.map(n => (
          <g key={n.name}>
            <rect x={n.x - SIZE / 2} y={n.y - SIZE / 2} width={SIZE} height={SIZE} rx="9" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="700" fill="currentColor">{n.name}</text>
          </g>
        ))}
      </svg>
      <p className="px-3.5 pb-3 pt-1 text-center text-[13px] leading-relaxed">An arrow points to the page that’s referenced.</p>
      <ul>
        {COUNTS.map(c => {
          const Icon = icons[c.kind]
          return (
            <li key={c.kind} className="flex gap-1.5 border-t border-border py-3 pl-3 pr-3.5">
              {Icon && (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-pick text-pick-foreground">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
              )}
              <div className="min-w-0">
                <div className="text-[15px] font-semibold leading-6">{c.label}</div>
                <div className="text-[13px] leading-relaxed">{c.how}</div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
