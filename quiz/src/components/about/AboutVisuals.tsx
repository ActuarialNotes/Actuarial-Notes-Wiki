// The pictures on About's pages (lib/about.ts), one a page. Ink and ground
// only, as every figure in the app is drawn; the level squares wear the
// levels' own shades (style guide §13.2). Each picture is decorative: its page
// says everything it shows, so it is hidden from a screen reader.

import type { ReactElement, ReactNode } from 'react'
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

/** A rounded box with its label in the middle; `solid` fills it with ink. */
function Box({ x, y, w, h, label, solid = false, dashed = false }: {
  x: number; y: number; w: number; h: number; label: string; solid?: boolean; dashed?: boolean
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={h / 2.5} fill={solid ? INK : 'none'} strokeDasharray={dashed ? '4 3' : undefined} />
      <text x={x + w / 2} y={y + h / 2} {...LABEL} stroke="none" className={solid ? 'fill-ground' : undefined}>{label}</text>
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

/**
 * How it's made, as one flow down the page: the official PDFs read into the
 * notes, the notes built into the app. Beside each step, what else goes into
 * it. The numbers are the page's own numbered steps.
 */
function HowItsMadeVisual() {
  const steps = ['Official PDFs', 'The notes on GitHub', 'The app']
  const sides: { y: number; label: string; to: number }[] = [
    { y: 104, label: 'Written with AI', to: 136 },
    { y: 152, label: 'An agent reviews', to: 154 },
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
  const steps = ['Pick the batch', 'Read the page and record', 'Check against the source', 'Fix, or record an issue', 'Pull request']
  return (
    <Figure viewBox="0 0 350 300">
      {steps.map((label, i) => (
        <g key={label}>
          <circle cx={18} cy={22 + i * 62} r={14} fill={i === 4 ? INK : 'none'} />
          <text x={18} y={22 + i * 62} {...LABEL} stroke="none" className={i === 4 ? 'fill-ground' : undefined}>{i + 1}</text>
          <Box x={42} y={4 + i * 62} w={186} h={36} label={label} solid={i === 4} />
          {i < 4 && <Arrow d={`M135 ${40 + i * 62}V${64 + i * 62}`} />}
        </g>
      ))}
      <path d="M228 146H250" strokeDasharray="3 3" />
      <Box x={250} y={132} w={96} h={28} label="Solve it first" dashed />
      <path d="M228 270H250" strokeDasharray="3 3" />
      <Box x={250} y={256} w={96} h={28} label="Checked again" dashed />
    </Figure>
  )
}

// How it works draws no picture of its own over the page: each of its
// sections has a small one beside it (`HowItWorksIcon`, below).
const VISUALS: Partial<Record<AboutSectionId, () => ReactElement>> = {
  'what': WhatVisual,
  'how-its-made': HowItsMadeVisual,
  'how-its-checked': HowItsCheckedVisual,
  'fact-check-agent': FactCheckAgentVisual,
}

export function AboutVisual({ id }: { id: AboutSectionId }) {
  const Visual = VISUALS[id]
  return Visual ? <Visual /> : null
}

// ── How it works: one small picture a section ───────────────────────────────

/** The sections of How it works that carry a picture, in the page's order. */
export type HowItWorksPart = 'today' | 'learn' | 'practice' | 'apply' | 'levels' | 'account' | 'ai'

const LEVEL_FILL = (n: 1 | 2) => ({ fill: `hsl(var(--level-${n}))` })

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 72 72" width="56" height="56" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="block shrink-0 text-foreground">
      <defs>
        <marker id="about-icon-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={INK} stroke="none" />
        </marker>
      </defs>
      {children}
    </svg>
  )
}

/** Today: mistakes first, then new concepts, then concepts due for review. */
function TodayIcon() {
  return (
    <Icon>
      <circle cx={14} cy={14} r={7} />
      <path d="M11 11l6 6M17 11l-6 6" />
      <rect x={7} y={29} width={14} height={14} rx={3} />
      <rect x={7} y={51} width={14} height={14} rx={3} stroke="none" style={LEVEL_FILL(2)} />
      {[14, 36, 58].map(y => <path key={y} d={`M30 ${y}H64`} />)}
      <path d="M14 22V27M14 44V49" strokeWidth={1.5} strokeDasharray="2 2" />
    </Icon>
  )
}

/** Learn: an objective, its concepts, and a concept's page. */
function LearnIcon() {
  return (
    <Icon>
      <rect x={10} y={4} width={52} height={14} rx={7} fill={INK} />
      <path d="M36 18V24M36 24H14V30M36 24V30M36 24H58V30" strokeWidth={1.5} />
      {[4, 27, 50].map(x => <rect key={x} x={x} y={30} width={18} height={11} rx={5.5} />)}
      <path d="M36 41V47" strokeWidth={1.5} />
      <path d="M24 47h17l7 7v14H24z" />
      <path d="M41 47v7h7M29 59h14M29 64h10" strokeWidth={1.5} />
    </Icon>
  )
}

/** Practice: a question card with its options, a flashcard behind it. */
function PracticeIcon() {
  return (
    <Icon>
      <path d="M18 8V6a4 4 0 0 1 4-4h42a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4h-2" strokeWidth={1.5} />
      <rect x={6} y={10} width={54} height={58} rx={5} className="fill-ground" />
      <path d="M14 20H50M14 27H40" strokeWidth={1.5} />
      {[39, 49, 59].map((y, i) => (
        <g key={y}>
          <circle cx={18} cy={y} r={4} fill={i === 1 ? INK : 'none'} />
          <path d={`M27 ${y}H${i === 1 ? 50 : 44}`} strokeWidth={1.5} />
        </g>
      ))}
    </Icon>
  )
}

/** Apply: a table of figures run through to an answer. */
function ApplyIcon() {
  return (
    <Icon>
      <rect x={6} y={4} width={60} height={36} rx={4} />
      <path d="M6 16H66M6 28H66M26 4V40M46 4V40" strokeWidth={1.5} />
      <rect x={46} y={16} width={20} height={12} stroke="none" style={LEVEL_FILL(1)} />
      <path d="M36 42V52" markerEnd="url(#about-icon-arrow)" />
      <rect x={14} y={56} width={44} height={14} rx={7} fill={INK} />
      <path d="M30 61H42M30 65H42" className="stroke-ground" strokeWidth={1.5} />
    </Icon>
  )
}

/** Levels: up a step on each right answer, back down when left alone. */
function LevelsIcon() {
  return (
    <Icon>
      <rect x={4} y={46} width={14} height={14} rx={3} />
      <rect x={20} y={33} width={14} height={14} rx={3} stroke="none" style={LEVEL_FILL(1)} />
      <rect x={36} y={20} width={14} height={14} rx={3} stroke="none" style={LEVEL_FILL(2)} />
      <rect x={52} y={7} width={14} height={14} rx={3} fill={INK} stroke="none" />
      <path d="M8 40Q16 26 28 26M24 27Q32 13 44 13" strokeWidth={1.5} markerEnd="url(#about-icon-arrow)" />
      <path d="M62 26Q64 66 18 66" strokeWidth={1.5} strokeDasharray="3 3" markerEnd="url(#about-icon-arrow)" />
    </Icon>
  )
}

/** An account: the same progress on a phone and a laptop. */
function AccountIcon() {
  return (
    <Icon>
      <rect x={4} y={20} width={20} height={34} rx={4} />
      <path d="M11 48H17" strokeWidth={1.5} />
      <rect x={36} y={22} width={30} height={22} rx={3} />
      <path d="M31 50H70" />
      <path d="M16 14Q32 0 50 16" strokeWidth={1.5} markerEnd="url(#about-icon-arrow)" />
      <path d="M50 56Q34 72 16 60" strokeWidth={1.5} markerEnd="url(#about-icon-arrow)" />
    </Icon>
  )
}

/** The connector: an assistant's chat reading the notes. */
function AiIcon() {
  return (
    <Icon>
      <path d="M4 10a6 6 0 0 1 6-6h24a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H16l-8 7v-7a6 6 0 0 1-4-6z" />
      {[14, 22, 30].map(x => <circle key={x} cx={x} cy={17} r={2} fill={INK} stroke="none" />)}
      <path d="M40 34h18l10 10v24H40z" />
      <path d="M58 34v10h10M46 52h16M46 59h12" strokeWidth={1.5} />
      <path d="M26 36Q26 52 36 52" strokeWidth={1.5} strokeDasharray="3 3" markerEnd="url(#about-icon-arrow)" />
    </Icon>
  )
}

const HOW_IT_WORKS_ICONS: Record<HowItWorksPart, () => ReactElement> = {
  today: TodayIcon,
  learn: LearnIcon,
  practice: PracticeIcon,
  apply: ApplyIcon,
  levels: LevelsIcon,
  account: AccountIcon,
  ai: AiIcon,
}

/** The small picture beside one section of How it works. Decorative, like the rest. */
export function HowItWorksIcon({ part }: { part: HowItWorksPart }) {
  const Drawn = HOW_IT_WORKS_ICONS[part]
  return <Drawn />
}
