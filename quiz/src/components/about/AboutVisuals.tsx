// The pictures on About's pages (lib/about.ts). One visual language for all
// of them: a few large shapes, solid ink for the thing the page is about, a
// thick outline for what sits behind or beside it, the level shades only where
// a level is meant (style guide §13.2). No thin lines, arrows or words: the
// page beside each picture says what it shows, so every picture is decorative
// and hidden from a screen reader. Cut-outs are masks, never a fill in the
// ground colour, so a picture reads on any surface.

import type { CSSProperties, ReactElement, ReactNode } from 'react'
import type { AboutSectionId } from '@/lib/about'
import type { PlaceId } from '@/lib/places'
import { PlaceIcon } from '@/components/nav/Places'
import { ProfileRing } from '@/components/nav/ProfileButton'
import { LevelSquare } from '@/components/LevelSquare'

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
