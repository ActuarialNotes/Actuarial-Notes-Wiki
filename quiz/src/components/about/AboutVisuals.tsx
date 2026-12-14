// The pictures on About's pages (lib/about.ts). One visual language for all
// of them: a few large shapes, solid ink for the thing the page is about, a
// thick outline for what sits behind or beside it, the level shades only where
// a level is meant (style guide §13.2). No thin lines, arrows or words: the
// page beside each picture says what it shows, so every picture is decorative
// and hidden from a screen reader. Cut-outs are masks, never a fill in the
// ground colour, so a picture reads on any surface.

import type { CSSProperties, ReactElement, ReactNode } from 'react'
import type { AboutSectionId } from '@/lib/about'

const INK = 'currentColor'
/** The outline weight every picture shares, in its own viewBox units. */
const RULE = 6

/** A page's picture: a strip across the top of the page, never taller than a phone's thumb reach. */
function Figure({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 112" width="100%" fill={INK} stroke="none" aria-hidden="true" className="block max-h-[132px] text-foreground">
      {children}
    </svg>
  )
}

/** A page with its corner turned, as Learn's picture draws it, `w` wide. */
function Page({ x, y, w, h, outline = false, style }: {
  x: number; y: number; w: number; h: number; outline?: boolean; style?: CSSProperties
}) {
  const fold = w * 0.3
  const notch = fold + w * 0.08
  const body = `M${x} ${y}H${x + w - notch}V${y + notch}H${x + w}V${y + h}H${x}z`
  const corner = `M${x + w - fold} ${y}L${x + w} ${y + fold}H${x + w - fold}z`
  if (outline) {
    const i = RULE / 2
    return <path d={`M${x + i} ${y + i}H${x + w - fold}L${x + w - i} ${y + fold}V${y + h - i}H${x + i}z`} fill="none" stroke={INK} strokeWidth={RULE} strokeLinejoin="round" style={style} />
  }
  return <g style={style}><path d={body} /><path d={corner} /></g>
}

/** A solid chevron pointing right: the one way a picture says "then". */
function Then({ x, y }: { x: number; y: number }) {
  return <path d={`M${x} ${y - 14}L${x + 10} ${y - 14}L${x + 22} ${y}L${x + 10} ${y + 14}L${x} ${y + 14}L${x + 12} ${y}z`} />
}

/** What: a syllabus, its objectives, their concepts. */
function WhatVisual() {
  return (
    <Figure>
      <rect x={40} y={0} width={240} height={28} rx={14} />
      <rect x={40} y={40} width={112} height={24} rx={12} />
      <rect x={168} y={40} width={112} height={24} rx={12} />
      {[40, 104, 168, 232].map(x => (
        <rect key={x} x={x + RULE / 2} y={76 + RULE / 2} width={48 - RULE} height={36 - RULE} rx={8} fill="none" stroke={INK} strokeWidth={RULE} />
      ))}
    </Figure>
  )
}

/** How it's made: the official PDF, then the notes, then the app. */
function HowItsMadeVisual() {
  return (
    <Figure>
      <Page x={24} y={12} w={64} h={88} />
      <Then x={104} y={56} />
      <Page x={140} y={12} w={56} h={76} style={{ fill: 'hsl(var(--level-1))' }} />
      <Page x={150} y={18} w={56} h={76} style={{ fill: 'hsl(var(--level-2))' }} />
      <Page x={160} y={24} w={56} h={76} />
      <Then x={232} y={56} />
      <mask id="about-made-phone">
        <rect x={262} y={8} width={52} height={96} rx={12} fill="white" />
        <rect x={278} y={90} width={20} height={5} rx={2.5} fill="black" />
      </mask>
      <rect x={262} y={8} width={52} height={96} rx={12} mask="url(#about-made-phone)" />
    </Figure>
  )
}

/** How it's checked: the page held to its source, and fact checked. */
function HowItsCheckedVisual() {
  return (
    <Figure>
      <Page x={20} y={12} w={64} h={88} />
      <rect x={104} y={44} width={36} height={8} rx={4} />
      <rect x={104} y={60} width={36} height={8} rx={4} />
      <Page x={160} y={12} w={64} h={88} outline />
      <mask id="about-checked-tick">
        <circle cx={272} cy={56} r={36} fill="white" />
        <path d="M256 57l11 11 21-23" fill="none" stroke="black" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </mask>
      <circle cx={272} cy={56} r={36} mask="url(#about-checked-tick)" />
    </Figure>
  )
}

/** The fact-check agent: a page under the glass, the source read beside it. */
function FactCheckAgentVisual() {
  return (
    <Figure>
      <mask id="about-agent-page">
        <rect x={0} y={0} width={320} height={112} fill="white" />
        <circle cx={104} cy={62} r={34} fill="black" />
      </mask>
      <g mask="url(#about-agent-page)"><Page x={52} y={8} w={72} h={96} /></g>
      <circle cx={104} cy={62} r={26} fill="none" stroke={INK} strokeWidth={RULE + 2} />
      <rect x={122} y={80} width={34} height={14} rx={7} transform="rotate(45 122 80)" />
      <Page x={200} y={8} w={72} h={96} outline />
    </Figure>
  )
}

// How it works draws no picture over the page: each of its sections has a
// small one beside it (`HowItWorksIcon`, below), in the same language.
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
// Each is one or two large shapes, solid ink against the ground, so it reads
// at a glance: no thin lines, no labels, no arrows.

/** The sections of How it works that carry a picture, in the page's order. */
export type HowItWorksPart = 'today' | 'learn' | 'practice' | 'apply' | 'levels' | 'account' | 'ai'

const LEVEL_FILL = (n: 1 | 2) => ({ fill: `hsl(var(--level-${n}))` })

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" fill={INK} stroke="none" aria-hidden="true" className="block shrink-0 text-foreground">
      {children}
    </svg>
  )
}

/** Today: a session sized by time, a clock face with today's share filled. */
function TodayIcon() {
  return (
    <Icon>
      <circle cx={32} cy={32} r={28} fill="none" stroke={INK} strokeWidth={RULE} />
      <path d="M32 32V12A20 20 0 0 1 52 32z" />
    </Icon>
  )
}

/** Learn: the study guide, one page with its corner turned. */
function LearnIcon() {
  return (
    <Icon>
      <path d="M10 4H36V24H54V60H10z" />
      <path d="M42 4L54 16V18H42z" />
    </Icon>
  )
}

/** Practice: a card on top of the pile. */
function PracticeIcon() {
  return (
    <Icon>
      <rect x={17} y={4} width={42} height={42} rx={8} fill="none" stroke={INK} strokeWidth={RULE} />
      <rect x={5} y={18} width={42} height={42} rx={8} />
    </Icon>
  )
}

/** Apply: a table of figures, one cell worked out. */
function ApplyIcon() {
  return (
    <Icon>
      <rect x={4} y={4} width={26} height={26} rx={6} />
      <rect x={34} y={4} width={26} height={26} rx={6} />
      <rect x={4} y={34} width={26} height={26} rx={6} />
      <rect x={37} y={37} width={20} height={20} rx={4} fill="none" stroke={INK} strokeWidth={RULE} />
    </Icon>
  )
}

/** Levels: three steps, each shaded as its level is. */
function LevelsIcon() {
  return (
    <Icon>
      <rect x={4} y={42} width={16} height={18} rx={4} style={LEVEL_FILL(1)} />
      <rect x={24} y={24} width={16} height={36} rx={4} style={LEVEL_FILL(2)} />
      <rect x={44} y={4} width={16} height={56} rx={4} />
    </Icon>
  )
}

/** Account: you. */
function AccountIcon() {
  return (
    <Icon>
      <circle cx={32} cy={18} r={14} />
      <path d="M6 60a26 22 0 0 1 52 0z" />
    </Icon>
  )
}

/** The connector: an assistant's chat. */
function AiIcon() {
  return (
    <Icon>
      <path d="M4 14A10 10 0 0 1 14 4h36a10 10 0 0 1 10 10v24a10 10 0 0 1-10 10H26L12 60V48A10 10 0 0 1 4 38z" />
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
