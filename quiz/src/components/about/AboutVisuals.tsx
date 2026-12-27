// The pictures on About's pages (lib/about.ts): a flowchart over each page,
// and on How it works a small symbol beside each section (below). Ink and ground
// only, as every figure in the app is drawn; the level squares wear the
// levels' own shades (style guide §13.2). Each picture is decorative: its page
// says everything it shows, so it is hidden from a screen reader.

import type { ReactElement, ReactNode } from 'react'
import type { PlaceId } from '@/lib/places'
import { DECAY_DAYS_LEVEL1, DECAY_DAYS_LEVEL2, DECAY_DAYS_LEVEL3 } from '@/lib/mastery'
import { PlaceIcon } from '@/components/nav/Places'
import { ProfileRing } from '@/components/nav/ProfileButton'
import { LevelSquare } from '@/components/LevelSquare'
import { BookOpen, FileSearch, GitPullRequest, Layers, Wrench, type LucideIcon } from 'lucide-react'
import type { AboutSectionId } from '@/lib/about'

const INK = 'currentColor'
const LABEL = { fontSize: 12, fontWeight: 600, fill: INK, textAnchor: 'middle' as const, dominantBaseline: 'central' as const }
const SMALL = { ...LABEL, fontSize: 11, fontWeight: 500 }

function Figure({ viewBox, children }: { viewBox: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} width="100%" fill="none" stroke={INK} strokeWidth={1.5} aria-hidden="true" className="block text-foreground">
      <defs>
        <marker id="about-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={INK} stroke="none" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

/** The size of an icon inside a box, and the room it takes on the box's left. */
const ICON = 14
const ICON_ROOM = 34

/**
 * A rounded box with its label in the middle; `solid` fills it with ink. An
 * `icon` sits at the box's left and the label is centred in the room after it.
 */
function Box({ x, y, w, h, label, solid = false, dashed = false, icon: Icon }: {
  x: number; y: number; w: number; h: number; label: string; solid?: boolean; dashed?: boolean; icon?: LucideIcon
}) {
  const textX = Icon ? x + (ICON_ROOM + w - 10) / 2 : x + w / 2
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2.5} fill={solid ? INK : 'none'} strokeDasharray={dashed ? '4 3' : undefined} />
      {Icon && (
        <Icon
          x={x + 14}
          y={y + (h - ICON) / 2}
          width={ICON}
          height={ICON}
          strokeWidth={2}
          className={solid ? 'text-ground' : 'text-foreground'}
        />
      )}
      <text x={textX} y={y + h / 2} {...LABEL} stroke="none" className={solid ? 'fill-ground' : undefined}>{label}</text>
    </g>
  )
}

function Arrow({ d, dashed = false }: { d: string; dashed?: boolean }) {
  return <path d={d} markerEnd="url(#about-arrow)" strokeWidth={2} strokeDasharray={dashed ? '4 3' : undefined} />
}

/** A page with a folded corner, its label inside. */
function Doc({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <path d={`M${x} ${y}h56l18 18v76h-74z`} />
      <path d={`M${x + 56} ${y}v18h18`} />
      {[34, 46, 58].map(dy => <path key={dy} d={`M${x + 12} ${y + dy}h50`} strokeWidth={1} />)}
      <text x={x + 37} y={y + 80} {...LABEL} stroke="none">{label}</text>
    </g>
  )
}

/** The notes, linked: a syllabus, its objectives, their concepts, and what each concept leads to. */
function WhatVisual() {
  const concepts = [52, 138, 212, 298]
  return (
    <Figure viewBox="0 0 350 232">
      <Box x={105} y={4} w={140} h={34} label="Exam syllabus" solid />
      <Arrow d="M175 38L95 72" />
      <Arrow d="M175 38L255 72" />
      <Box x={40} y={74} w={110} h={30} label="Objective" />
      <Box x={200} y={74} w={110} h={30} label="Objective" />
      {concepts.map((cx, i) => (
        <g key={cx}>
          <Arrow d={`M${i < 2 ? 95 : 255} 104L${cx} 138`} />
          <Box x={cx - 32} y={140} w={64} h={26} label="Concept" />
          <Arrow d={`M${cx} 166V194`} dashed />
        </g>
      ))}
      <Box x={10} y={196} w={330} h={32} label="Readings and practice questions" />
    </Figure>
  )
}

/** The four places, then a concept's level going up on right answers and back down with time. */
function HowItWorksVisual() {
  const places = ['Today', 'Learn', 'Practice', 'Apply']
  // Forgotten, New, Level 1, Level 2, Level 3, left to right.
  const xs = [10, 75, 140, 205, 270]
  const names = ['Forgotten', 'New', 'Level 1', 'Level 2', 'Level 3']
  const mid = (i: number) => xs[i]! + 20
  const up = (a: number, b: number) => `M${mid(a) + 6} 118Q${(mid(a) + mid(b)) / 2} 96 ${mid(b) - 6} 118`
  const down = (a: number, b: number, depth: number) => `M${mid(a)} 192Q${(mid(a) + mid(b)) / 2} ${192 + depth} ${mid(b)} 192`
  return (
    <Figure viewBox="0 0 350 244">
      {places.map((p, i) => (
        <g key={p}>
          <Box x={i * 89} y={4} w={78} h={34} label={p} solid={i === 0} />
          {i < 3 && <Arrow d={`M${i * 89 + 79} 21h8`} />}
        </g>
      ))}
      <text x={175} y={82} {...SMALL} stroke="none">Right answer: up a level</text>
      <Arrow d={up(1, 2)} />
      <Arrow d={up(2, 3)} />
      <Arrow d={up(3, 4)} />
      <rect x={xs[0]} y={122} width={40} height={40} rx={6} strokeDasharray="4 3" />
      <rect x={xs[1]} y={122} width={40} height={40} rx={6} style={{ stroke: 'hsl(var(--border))' }} />
      <rect x={xs[2]} y={122} width={40} height={40} rx={6} stroke="none" style={{ fill: 'hsl(var(--level-1))' }} />
      <rect x={xs[3]} y={122} width={40} height={40} rx={6} stroke="none" style={{ fill: 'hsl(var(--level-2))' }} />
      <rect x={xs[4]} y={122} width={40} height={40} rx={6} fill={INK} stroke="none" />
      {names.map((n, i) => <text key={n} x={mid(i)} y={178} {...SMALL} stroke="none">{n}</text>)}
      <Arrow d={down(4, 3, 26)} dashed />
      <Arrow d={down(3, 2, 26)} dashed />
      <Arrow d={down(2, 0, 50)} dashed />
      <text x={(mid(4) + mid(3)) / 2} y={220} {...SMALL} stroke="none">{DECAY_DAYS_LEVEL3} days</text>
      <text x={(mid(3) + mid(2)) / 2} y={220} {...SMALL} stroke="none">{DECAY_DAYS_LEVEL2} days</text>
      <text x={(mid(2) + mid(0)) / 2} y={232} {...SMALL} stroke="none">{DECAY_DAYS_LEVEL1} days</text>
    </Figure>
  )
}

/**
 * How it's made, as one flow down the page: the official PDFs read into the
 * notes, the notes built into the app. Beside each step, what else goes into
 * it. The numbers are the page's own numbered steps.
 */
function HowItsMadeVisual() {
  const steps = ['Official PDFs', 'The notes on GitHub', 'The app']
  const sides: { y: number; label: string; to: number }[] = [
    { y: 104, label: 'Written with AI', to: 136 },
    { y: 152, label: 'An agent checks', to: 154 },
    { y: 250, label: 'Tests run', to: 264 },
  ]
  const arrowLabel = { ...SMALL, textAnchor: 'start' as const }
  return (
    <Figure viewBox="0 0 350 290">
      {steps.map((label, i) => (
        <g key={label}>
          <circle cx={18} cy={24 + i * 120} r={14} fill={i === 2 ? INK : 'none'} />
          <text x={18} y={24 + i * 120} {...LABEL} stroke="none" className={i === 2 ? 'fill-ground' : undefined}>{i + 1}</text>
          <Box x={42} y={4 + i * 120} w={170} h={40} label={label} solid={i === 2} />
        </g>
      ))}
      <Arrow d="M127 44V120" />
      <text x={136} y={82} {...arrowLabel} stroke="none">Read by a script</text>
      <Arrow d="M127 164V240" />
      <text x={136} y={208} {...arrowLabel} stroke="none">Built from the notes</text>
      {sides.map(side => (
        <g key={side.label}>
          <Box x={236} y={side.y} w={110} h={32} label={side.label} dashed />
          <Arrow d={`M236 ${side.y + 16}L216 ${side.to}`} dashed />
        </g>
      ))}
    </Figure>
  )
}

/** A page checked against its source is fact checked; an edit marks it for a re-check. */
function HowItsCheckedVisual() {
  return (
    <Figure viewBox="0 0 350 236">
      <Doc x={24} y={4} label="Page" />
      <Doc x={252} y={4} label="Source" />
      <path d="M108 50H242" markerEnd="url(#about-arrow)" markerStart="url(#about-arrow)" />
      <text x={175} y={38} {...SMALL} stroke="none">Checked against</text>
      <g>
        <rect x={10} y={146} width={150} height={36} rx={18} fill={INK} />
        <circle cx={34} cy={164} r={8} className="fill-ground" stroke="none" />
        <path d="M30 164l3 3 5-6" strokeWidth={2} />
        <text x={96} y={164} {...LABEL} stroke="none" className="fill-ground">Fact checked</text>
      </g>
      <Box x={190} y={146} w={150} h={36} label="Re-check needed" dashed />
      <Arrow d="M110 144Q175 112 240 144" />
      <text x={175} y={118} {...SMALL} stroke="none">Any edit</text>
      <Arrow d="M240 184Q175 216 110 184" />
      <text x={175} y={222} {...SMALL} stroke="none">Checked again</text>
    </Figure>
  )
}

/** One run of the fact-check agent, top to bottom, with the two checks beside it. */
function FactCheckAgentVisual() {
  const steps: [string, LucideIcon][] = [
    ['Pick the pages', Layers],
    ['Read page and record', BookOpen],
    ['Check against the source', FileSearch],
    ['Fix, or record an issue', Wrench],
    ['Pull request', GitPullRequest],
  ]
  return (
    <Figure viewBox="0 0 352 300">
      {steps.map(([label, icon], i) => (
        <g key={label}>
          <circle cx={18} cy={22 + i * 62} r={14} fill={i === 4 ? INK : 'none'} />
          <text x={18} y={22 + i * 62} {...LABEL} stroke="none" className={i === 4 ? 'fill-ground' : undefined}>{i + 1}</text>
          <Box x={42} y={4 + i * 62} w={196} h={36} label={label} icon={icon} solid={i === 4} />
          {i < 4 && <Arrow d={`M140 ${40 + i * 62}V${64 + i * 62}`} />}
        </g>
      ))}
      <path d="M238 146H252" strokeDasharray="3 3" />
      <Box x={252} y={132} w={98} h={28} label="Solve it first" dashed />
      <path d="M238 270H252" strokeDasharray="3 3" />
      <Box x={252} y={256} w={98} h={28} label="Checked again" dashed />
    </Figure>
  )
}

const VISUALS: Record<AboutSectionId, () => ReactElement> = {
  'what': WhatVisual,
  'how-it-works': HowItWorksVisual,
  'how-its-made': HowItsMadeVisual,
  'how-its-checked': HowItsCheckedVisual,
  'fact-check-agent': FactCheckAgentVisual,
}

export function AboutVisual({ id }: { id: AboutSectionId }) {
  const Visual = VISUALS[id]
  return <Visual />
}

// ── How it works: the app's own symbols ─────────────────────────────────────
// Each section of How it works is marked with the symbol the app already uses
// for it, so the page teaches the marks the reader will meet: the place bar's
// icons, the level squares and the profile ring. Only the AI connector has no
// mark in the app, and gets a chat bubble on the bar icons' grid and weight.

/** The sections of How it works that carry a symbol, in the page's order. */
export type HowItWorksPart = PlaceId | 'levels' | 'account' | 'ai'

function AiSymbol({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-4 3v-3a2 2 0 0 1-2-2z" />
    </svg>
  )
}

/** The symbol beside one section of How it works, in a 40px column so the words line up. */
export function HowItWorksIcon({ part }: { part: HowItWorksPart }) {
  const symbol =
    part === 'levels' ? (
      <span aria-hidden="true" className="grid grid-cols-2 gap-1">
        {(['new', 'level1', 'level2', 'level3'] as const).map(state => (
          <LevelSquare key={state} state={state} size="sm" decorative />
        ))}
      </span>
    ) : part === 'account' ? (
      <ProfileRing size={32} />
    ) : part === 'ai' ? (
      <AiSymbol className="h-8 w-8" />
    ) : (
      <PlaceIcon place={part} className="h-8 w-8" />
    )
  return <span className="flex h-10 w-10 shrink-0 items-center justify-center text-foreground">{symbol}</span>
}
