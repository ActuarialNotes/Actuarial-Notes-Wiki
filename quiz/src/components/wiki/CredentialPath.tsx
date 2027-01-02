// The credential path, drawn as a route down the page: one filled card per
// stage — the start, associateship, fellowship, and the continuing education
// that keeps the letters current — joined by a line between the cards, the
// last joined by a dashed one because it never ends. The page it is on is the
// grey ground, not paper (`[data-pathway]`, index.css).
//
// It stands in for a `%%credential-path%%` line (see `data/credentialPaths.ts`,
// which holds the stages and keeps them in step with `data/tracks.ts`). On a
// designation page the line names the page — `%%credential-path ACAS%%` — and
// the route opens at that stop, marked as the page you're on; the bare line
// (the general guide) opens at the reader's first stage with work left. Any
// stop opens and folds; a folded stop lists its requirements in one line.
//
// The route is also the reader's own: each requirement shows what the app
// already knows about it — done, being studied (with the exam's readiness
// score), or nothing yet — and the head of the route counts what's done up to
// the page's stage. The rules are `lib/credentialProgress.ts`; nothing is
// shown for a reader with nothing on the path, so signed out it is a plain
// route. Outside the app's providers (a test rendering an article) there is
// no progress to read and it draws the plain route too.
//
// Exams lead their row with the same logo tile the Study Guides list uses, so
// the colours climb the same ladder; the courses, modules and credentials get
// an icon tile in the colour of the exam in focus. The whole row is the target,
// with a chevron, as a grouped list's is. A requirement with a vault page opens it the
// way any link in the article does — through `onOpen`, the article's own link
// handler — except the stop the page is about, which is where you already are.

import { useContext, useMemo, useState, type MouseEvent, type ReactNode } from 'react'
import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { ExamLogo } from '@/components/ExamLogo'
import { IconTile } from '@/components/ui/IconTile'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { useExamFamily } from '@/components/nav/PlaceCover'
import { CheckMark } from '@/components/CheckMark'
import { ExamProgressContext } from '@/contexts/examProgress'
import { useConceptMastery } from '@/hooks/useConceptMastery'
import { useWikiSyllabus } from '@/hooks/useWikiSyllabus'
import { useExamCredits } from '@/hooks/useExamCredits'
import { requirementName, ruleLabel } from '@/lib/examCreditClaims'
import { matchesSelectedVariant } from '@/data/examSittings'
import { computeExamReadiness } from '@/lib/readiness'
import { examStatus } from '@/lib/examStatus'
import { wikiExamIdToProgressKey } from '@/lib/wikiParser'
import { loadGuideBody, type GuideBody } from '@/lib/bodyFilter'
import { wikiRoute, type WikiEntryRef } from '@/lib/wikiRoutes'
import {
  firstOpenStage,
  itemProgress,
  pathTally,
  stageProgress,
  type ItemProgress,
  type ProgressMap,
} from '@/lib/credentialProgress'
import { cn } from '@/lib/utils'
import {
  CREDENTIAL_PATHS,
  type PathItem,
  type PathLink,
  type PathPosition,
  type PathStage,
} from '@/data/credentialPaths'
import { Fold } from '@/components/ui/Fold'

type OpenRef = (ref: WikiEntryRef, e: MouseEvent<HTMLAnchorElement>) => void

const BODY_OPTIONS = [
  { value: 'SOA' as const, label: 'SOA' },
  { value: 'CAS' as const, label: 'CAS' },
  { value: 'CIA' as const, label: 'CIA' },
]

const NO_PROGRESS: ProgressMap = {}

export function PageLink({
  refTo,
  onOpen,
  plain = false,
  className,
  children,
}: {
  refTo: WikiEntryRef
  onOpen: OpenRef
  /** No underline: the row or pill it is in already says it opens something. */
  plain?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <a
      href={wikiRoute(refTo)}
      className={cn(!plain && 'underline decoration-foreground/40 underline-offset-2 hover:decoration-foreground', className)}
      onClick={e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
        onOpen(refTo, e)
      }}
    >
      {children}
    </a>
  )
}

/** A society's own page, opened in a new tab: the vault has none for it. */
function OutLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/** One of several pages a requirement has (the DISCs, a track's exams): a grey pill in the row. */
const CHIP = cn(
  'inline-flex min-h-9 items-center rounded-full bg-foreground/[0.07] px-3 text-[14px] font-medium text-foreground transition-colors hover:bg-foreground/[0.12]',
  FOCUS,
)

function LinkTo({ link, onOpen }: { link: PathLink; onOpen: OpenRef }) {
  if (link.ref) return <PageLink refTo={link.ref} onOpen={onOpen} plain className={CHIP}>{link.label}</PageLink>
  if (link.href) return <OutLink href={link.href} className={CHIP}>{link.label}</OutLink>
  return <span className="inline-flex min-h-9 items-center text-[14px]">{link.label}</span>
}

/** Stretches a row's one link over the whole row, so the row is the target. */
const WHOLE_ROW =
  "after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-ring"

/** The item's name, linked to its page in the vault or, failing that, the society's. */
function ItemName({ item, onOpen }: { item: PathItem; onOpen: OpenRef }) {
  if (item.ref) return <PageLink refTo={item.ref} onOpen={onOpen} plain className={WHOLE_ROW}>{item.name}</PageLink>
  if (item.href) return <OutLink href={item.href} className={WHOLE_ROW}>{item.name}</OutLink>
  return <>{item.name}</>
}

function FamilyRoot({ children }: { children: ReactNode }) {
  const family = useExamFamily()
  return <div {...family}>{children}</div>
}

/** Gives the icon tiles inside it the colour of the exam in focus. Outside the app's providers there is none to read. */
export function InExamFamily({ children }: { children: ReactNode }) {
  return useContext(ExamProgressContext) ? <FamilyRoot>{children}</FamilyRoot> : <>{children}</>
}

function ItemTile({ item }: { item: PathItem }) {
  if (item.exam) return <ExamLogo examKey={item.exam} size="md" />
  return item.icon ? <IconTile icon={item.icon} tone="soft" size="sm" className="h-[34px] w-[34px]" /> : null
}

/** What the row says about the reader's own progress on it. Quiet for "nothing yet". */
function ItemStatus({
  progress, credited, open, onToggle,
}: { progress: ItemProgress | null; credited?: boolean; open?: boolean; onToggle?: () => void }) {
  if (!progress || progress.state === 'todo') return null
  if (progress.state === 'done') {
    return (
      <span className="flex shrink-0 items-center gap-2">
        {credited && (
          <button
            type="button"
            aria-expanded={open}
            onClick={onToggle}
            className="relative z-10 min-h-11 text-[13px] font-semibold text-foreground underline decoration-dotted underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            data-testid="by-credit"
          >
            By credit
          </button>
        )}
        <CheckMark className="h-5 w-5 text-foreground" label={credited ? 'Done by credit' : 'Done'} />
      </span>
    )
  }
  return (
    <span className="shrink-0 text-[15px] tabular-nums text-foreground">
      {progress.readyPct !== undefined ? `${Math.round(progress.readyPct)}% ready` : 'Studying'}
    </span>
  )
}

export function ItemRow({ item, progress, onOpen }: { item: PathItem; progress: ItemProgress | null; onOpen: OpenRef }) {
  const { record } = useExamCredits()
  const [why, setWhy] = useState(false)
  const claims = progress?.state === 'done' ? record.credits.filter(c => (item.trackIds ?? []).includes(c.id)) : []
  const credited = claims.length > 0
  return (
    <li
      className={cn(
        'relative flex min-h-[60px] items-center gap-3 px-4 py-2.5',
        // The hairline above each row but the first, from under the text (16 + 34 + 12).
        "hair-before before:pointer-events-none before:absolute before:left-[62px] before:right-0 before:top-0 before:h-px before:bg-border before:content-[''] first:before:hidden",
        (item.ref || item.href) && 'transition-colors hover:bg-foreground/5 active:bg-foreground/10',
      )}
    >
      <ItemTile item={item} />
      <div className="min-w-0 flex-1 leading-snug">
        <p className="text-[17px] font-medium leading-snug text-foreground">
          <ItemName item={item} onOpen={onOpen} />
        </p>
        {item.note && <p className="mt-0.5 text-[15px] leading-snug text-foreground">{item.note}</p>}
        {item.links && (
          <div className="mt-2 space-y-2" data-testid="path-item-links">
            {item.links.map((row, i) => (
              <div key={row.label ?? i} className="flex items-start gap-2 text-foreground">
                {row.label && <span className="w-9 shrink-0 text-[14px] font-semibold leading-9">{row.label}</span>}
                <p className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                  {row.links.map(link => <LinkTo key={link.label} link={link} onOpen={onOpen} />)}
                </p>
              </div>
            ))}
          </div>
        )}
        <Fold open={credited && why}>
          <p className="mt-0.5 text-[13px] text-foreground" data-testid="by-credit-rule">
            {claims.map(c => `${requirementName(c.id)}: ${ruleLabel(c.rule)}`).join('. ')}
          </p>
        </Fold>
      </div>
      <ItemStatus progress={progress} credited={credited} open={why} onToggle={() => setWhy(w => !w)} />
      {item.ref ? (
        <ChevronRight className="h-4 w-4 shrink-0 text-foreground" strokeWidth={2.5} aria-hidden="true" />
      ) : item.href ? (
        <ArrowUpRight className="h-4 w-4 shrink-0 text-foreground" strokeWidth={2.5} aria-hidden="true" />
      ) : null}
    </li>
  )
}

interface Readiness {
  progress: ProgressMap
  readiness: Record<string, number>
}

/** One stop on the route. */
function Stop({
  stage,
  index,
  last,
  open,
  here,
  data,
  onToggle,
  onOpen,
  panelId,
}: {
  stage: PathStage
  index: number
  last: boolean
  open: boolean
  here: boolean
  data: Readiness
  onToggle: () => void
  onOpen: OpenRef
  panelId: string
}) {
  const { complete } = stageProgress(stage, data.progress)
  const nextIsOngoing = !last && stage.kind === 'fellow'
  return (
    <li data-stage={index}>
      <div className={cn(OUTLINE_CARD, 'overflow-hidden')}>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className={cn('flex min-h-[60px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-foreground/5 active:bg-foreground/10', FOCUS, 'focus-visible:ring-inset')}
        >
          {/* As wide as a row's tile, so the names line up down the card. */}
          <span aria-hidden="true" className="flex w-[34px] shrink-0 justify-center">
            {complete ? (
              <CheckMark className="h-6 w-6 text-foreground" />
            ) : (
              <span className={cn('grid h-6 w-6 place-items-center rounded-full border-2', here ? 'border-foreground' : 'border-foreground/25')}>
                {here && <span className="h-2.5 w-2.5 rounded-full bg-foreground" />}
              </span>
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[17px] font-semibold leading-snug text-foreground">
              {stage.short}
              {here && (
                <span className="rounded-full bg-foreground/[0.09] px-2 py-1 text-[13px] font-semibold leading-none">
                  This page
                </span>
              )}
            </span>
            <Fold as="span" open={!open}>
              <span className="mt-0.5 line-clamp-2 text-[15px] leading-snug text-foreground">
                {stage.items.map(i => i.name).join(' · ')}
              </span>
            </Fold>
          </span>
          <ChevronDown
            aria-hidden="true"
            strokeWidth={2.5}
            className={cn('h-4 w-4 shrink-0 text-foreground transition-transform motion-reduce:transition-none', open && 'rotate-180')}
          />
        </button>

        <Fold open={open}>
          <div id={panelId}>
            <div className="px-4 pb-3 text-[15px] leading-snug text-foreground">
              {stage.ref && !here && (
                <p className="mb-1 font-medium">
                  <PageLink refTo={stage.ref} onOpen={onOpen}>{stage.title}</PageLink>
                </p>
              )}
              <p>{stage.blurb}</p>
            </div>
            <ul className="border-t border-border">
              {stage.items.map(item => (
                <ItemRow key={item.name} item={item} progress={itemProgress(item, data.progress, data.readiness)} onOpen={onOpen} />
              ))}
            </ul>
            {stage.optional && (
              <div className="border-t border-border">
                <p className="px-4 pt-3 text-[15px] font-semibold text-foreground">{stage.optional.heading}</p>
                <ul>
                  {stage.optional.items.map(item => (
                    <ItemRow key={item.name} item={item} progress={null} onOpen={onOpen} />
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Fold>
      </div>
      {/* The route to the next card, under the stage marks (16 + half of 34). */}
      {!last && (
        <span
          aria-hidden="true"
          className={cn(
            'ml-8 block h-4 border-l-2',
            nextIsOngoing ? 'border-dashed border-foreground/25' : complete ? 'border-foreground' : 'border-foreground/25',
          )}
        />
      )}
    </li>
  )
}

function Route({ onOpen, start, data }: { onOpen: OpenRef; start?: PathPosition; data: Readiness }) {
  // Open on the page's own society if it names one; otherwise on the society
  // the reader last picked on the Quiz or Study Guides tab. Choosing one here
  // doesn't change that choice — this is a path to compare on, not a setting.
  const [body, setBody] = useState<GuideBody>(() => start?.body ?? loadGuideBody() ?? 'SOA')
  const path = CREDENTIAL_PATHS[body]
  const onPage = start?.body === body
  // The stop the route is anchored at: the page's own, or the reader's next.
  const anchor = start ? start.stage : firstOpenStage(path, data.progress)
  // Open stops, by society — switching society opens the same stage on the other.
  const [opened, setOpened] = useState<Record<string, number[]>>({})
  const open = opened[body] ?? [anchor]
  const tally = pathTally(path, anchor, data.progress)

  function toggle(i: number) {
    setOpened(prev => {
      const current = prev[body] ?? [anchor]
      return { ...prev, [body]: current.includes(i) ? current.filter(x => x !== i) : [...current, i] }
    })
  }

  return (
    <section
      data-credential-path=""
      aria-label={`${path.name} track`}
      className="not-prose"
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex min-w-0 items-baseline justify-between gap-3 text-[22px] font-bold leading-tight tracking-tight text-foreground">
          {tally ? (
            <>
              Your path
              <span className="shrink-0 text-[15px] font-normal tabular-nums tracking-normal">{tally.done} of {tally.total} done</span>
            </>
          ) : (
            path.name
          )}
        </p>
        <SegmentedControl
          value={body}
          onChange={setBody}
          options={BODY_OPTIONS}
          label="Society"
          size="lg"
          pill
          className="w-full rounded-full bg-foreground/[0.07] p-1 sm:w-64 sm:shrink-0"
        />
      </div>
      <ol aria-label={`${body} track stages`}>
        {path.stages.map((stage, i) => (
          <Stop
            key={`${body}-${stage.kind}`}
            stage={stage}
            index={i}
            last={i === path.stages.length - 1}
            open={open.includes(i)}
            here={onPage && start?.stage === i}
            data={data}
            onToggle={() => toggle(i)}
            onOpen={onOpen}
            panelId={`credential-path-${body}-${stage.kind}`}
          />
        ))}
      </ol>
    </section>
  )
}

/** The reader's statuses and readiness, for the route. Mounted only inside the app's providers. */
function RouteWithProgress(props: { onOpen: OpenRef; start?: PathPosition; progress: ProgressMap; variants: Record<string, string | null> }) {
  const { syllabi } = useWikiSyllabus()
  const { records } = useConceptMastery()
  const { progress, variants } = props
  const readiness = useMemo(() => {
    const now = new Date()
    const out: Record<string, number> = {}
    for (const [key, status] of Object.entries(progress)) {
      if (status !== 'in_progress') continue
      const matches = syllabi.filter(s => wikiExamIdToProgressKey(s.examId) === key)
      const syllabus = matches.find(s => matchesSelectedVariant(key, s.examId, variants[key])) ?? matches[0]
      if (!syllabus || examStatus(key, syllabus.examId) === 'development') continue
      const r = computeExamReadiness(syllabus, records.filter(rec => rec.exam_id === key), now)
      if (r.counts.total > 0) out[key] = r.overallPct
    }
    return out
  }, [progress, variants, syllabi, records])
  return <Route onOpen={props.onOpen} start={props.start} data={{ progress, readiness }} />
}

export function CredentialPath({ onOpen, start }: { onOpen: OpenRef; start?: PathPosition }) {
  const ctx = useContext(ExamProgressContext)
  if (!ctx) return <Route onOpen={onOpen} start={start} data={{ progress: NO_PROGRESS, readiness: {} }} />
  return (
    <InExamFamily>
      <RouteWithProgress onOpen={onOpen} start={start} progress={ctx.progress} variants={ctx.examVariants} />
    </InExamFamily>
  )
}
