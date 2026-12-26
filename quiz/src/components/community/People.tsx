// The People tab and the pieces a reader is drawn with
// (docs/community-makeover.md §3 and §4): a reader is their Gem Shop
// character in a circle, never a photo; their exams are squares (filled for
// passed, outlined for studying); a face pile is the first five of the
// readers going or following, drawn only from three readers up.
//
// The tab lists the readers with a live profile on the exam in focus, the
// reader's own sitting first. A reader with no live profile sees the others
// and a card that sets theirs up; their own is never shown until they say so.

import type { ReactNode } from 'react'
import { Flag, UserRound } from 'lucide-react'
import { AvatarDisplay } from '@/components/AvatarDisplay'
import { LoadingMark } from '@/components/LoadingMark'
import { ListPanel } from '@/components/ui/ListPanel'
import { Notice, NOTICE_ACTION } from '@/components/ui/Notice'
import { OUTLINE_CARD } from '@/components/ui/OutlineCard'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { identicon } from '@/lib/community/identicon'
import { ruleLabel } from '@/lib/community/guidelines'
import {
  avatarUrlOf,
  examShort,
  pileLabel,
  readerLine,
  sittingLabel,
  type AnimalAvatar,
  type OwnProfile,
  type PathStep,
  type Reader,
  type ReaderPile,
} from '@/lib/community/profile'
import type { LoadStatus } from '@/hooks/useCommunityProfile'
import { cn } from '@/lib/utils'

/** A reader's character in a circle. The handle beside it names them, so it is decoration. */
export function ReaderAvatar({ avatar, size = 48, className }: { avatar: AnimalAvatar; size?: number; className?: string }) {
  return (
    <span aria-hidden className={cn('inline-flex shrink-0 rounded-full border-[1.5px] border-border bg-background', className)}>
      <AvatarDisplay avatarUrl={avatarUrlOf(avatar)} initials="" size={size - 3} />
    </span>
  )
}

/** An r/actuary author's pattern (lib/community/identicon.ts), in a row's 48px tile. */
export function AuthorPattern({ name, size = 48 }: { name: string; size?: number }) {
  const { fg, bg, cells } = identicon(name)
  return (
    <span
      aria-hidden
      data-testid="community-identicon"
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-[14px]"
      style={{ width: size, height: size, backgroundColor: bg }}
    >
      <svg viewBox="-1 -1 7 7" width={size * 0.72} height={size * 0.72} shapeRendering="crispEdges">
        {cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fg} />
        ))}
      </svg>
    </span>
  )
}

/** The reader's exams as squares: filled for passed, outlined for studying. */
export function PathSquares({ path, className }: { path: readonly PathStep[]; className?: string }) {
  if (!path.length) return null
  const done = path.filter(s => s.state === 'done').length
  return (
    <span className={cn('flex flex-wrap gap-1', className)} role="img" aria-label={`${done} passed, ${path.length - done} studying`} data-testid="community-path">
      {path.map(s => (
        <span
          key={s.key}
          title={`${examShort(s.key)}: ${s.state === 'done' ? 'passed' : 'studying'}`}
          className={cn(
            'flex h-[22px] min-w-[22px] items-center justify-center rounded-[6px] border-[1.5px] border-foreground px-1 text-[10px] font-bold leading-none',
            s.state === 'done' ? 'bg-foreground text-ground' : '',
          )}
        >
          {examShort(s.key)}
        </span>
      ))}
    </span>
  )
}

/** The first five faces, overlapping, and how many there are. Each face opens its reader. */
export function FacePile({
  pile,
  verb,
  selfHandle,
  onOpenReader,
}: {
  pile: ReaderPile
  verb: string
  selfHandle?: string | null
  onOpenReader: (handle: string) => void
}) {
  return (
    <div className="flex items-center gap-3" data-testid="community-face-pile">
      <span className="flex">
        {pile.faces.map((f, i) => (
          <button
            key={f.handle}
            type="button"
            onClick={() => onOpenReader(f.handle)}
            aria-label={`Open ${f.handle}`}
            className={cn('rounded-full ring-2 ring-background focus-visible:outline-none focus-visible:ring-ring', i > 0 && '-ml-2.5')}
          >
            <ReaderAvatar avatar={f.avatar} size={36} />
          </button>
        ))}
      </span>
      <span className="text-[15px] font-semibold">{pileLabel(pile, verb, selfHandle)}</span>
    </div>
  )
}

function ReaderRow({ reader, examName, onOpen, mark }: { reader: Reader; examName: (k: string) => string; onOpen: () => void; mark?: ReactNode }) {
  const line = readerLine({ ...reader, examKey: null }, examName)
  return (
    <button
      type="button"
      onClick={onOpen}
      data-testid="community-reader"
      className={cn(
        'relative flex w-full items-center gap-3 py-3 pl-4 pr-3 text-left hover:bg-foreground/5 active:bg-foreground/10',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
        "before:pointer-events-none before:absolute before:left-[76px] before:right-0 before:top-0 before:h-px before:bg-border before:content-['']",
      )}
    >
      <ReaderAvatar avatar={reader.avatar} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-base font-semibold">{reader.handle}</span>
          {mark}
        </span>
        {line && <span className="mt-0.5 block truncate text-sm font-medium">{line}</span>}
        <PathSquares path={reader.path} className="mt-1.5" />
      </span>
    </button>
  )
}

const TAG = 'rounded-full border-[1.5px] border-foreground px-2 text-[12px] font-bold leading-[18px]'

export function PeopleTab({
  status,
  own,
  people,
  peopleStatus,
  examKey,
  examName,
  onOpenReader,
  onSetUp,
  onRequestReview,
  signIn,
}: {
  status: LoadStatus
  own: OwnProfile | null
  people: readonly Reader[]
  peopleStatus: LoadStatus
  examKey: string | null
  examName: (key: string) => string
  onOpenReader: (handle: string) => void
  onSetUp: () => void
  onRequestReview: () => void
  signIn: ReactNode
}) {
  if (status === 'signed-out') {
    return (
      <section className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-5')} data-testid="community-people-signed-out">
        <h2 className="text-xl font-bold">Find people sitting your exam</h2>
        <p className="text-[15px] leading-normal">Sign in to see who has a live profile on your exam, and to make one yourself.</p>
        {signIn}
      </section>
    )
  }
  if (status === 'loading') return <LoadingMark className="flex justify-center py-12" />
  if (status === 'unavailable') return <p className="text-[15px]">People couldn’t be loaded just now. Try again later.</p>

  const exam = examKey ? examName(examKey) : null
  const mySitting = own?.live ? own.sitting : null
  const sorted = [...people].sort((a, b) => Number(b.followed) - Number(a.followed))
  const same = mySitting ? sorted.filter(p => p.sitting === mySitting) : []
  const rest = mySitting ? sorted.filter(p => p.sitting !== mySitting) : sorted
  const row = (r: Reader) => (
    <ReaderRow key={r.handle} reader={r} examName={examName} onOpen={() => onOpenReader(r.handle)} mark={r.followed ? <span className={TAG}>Following</span> : undefined} />
  )

  return (
    <>
      {own?.hidden ? (
        <Notice
          tone="alert"
          icon={Flag}
          title="A moderator hid your profile"
          testId="community-hidden-notice"
          actions={
            <button type="button" onClick={onRequestReview} className={NOTICE_ACTION}>
              Ask for another look
            </button>
          }
        >
          It broke {ruleLabel(own.hiddenRule).toLowerCase()}. No one else can see it until a moderator restores it.
        </Notice>
      ) : own?.live ? (
        <button
          type="button"
          onClick={onSetUp}
          data-testid="community-own-profile"
          className={cn(OUTLINE_CARD, 'flex items-center gap-3 p-4 text-left hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring')}
        >
          <ReaderAvatar avatar={own.avatar} size={56} />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <span className="truncate text-lg font-bold">{own.handle}</span>
              <span className={TAG}>Live</span>
            </span>
            <span className="block text-sm font-medium">Your profile. Change what it shows</span>
          </span>
        </button>
      ) : (
        <section className={cn(OUTLINE_CARD, 'flex flex-col gap-3 p-5')} data-testid="community-go-live">
          <span className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-foreground">
              <UserRound className="h-6 w-6" strokeWidth={2} aria-hidden />
            </span>
            <h2 className="text-xl font-bold">{own ? 'Your profile is off' : 'Make a profile'}</h2>
          </span>
          <p className="text-[15px] leading-normal">
            No one can see you here until you turn your profile on. It shows your handle and your Gem Shop character, and only the details you choose.
          </p>
          <button type="button" onClick={onSetUp} className={cn(buttonVariants({ size: 'main' }), 'w-full')} data-testid="community-set-up">
            {own ? 'Turn your profile on' : 'Set up your profile'}
          </button>
        </section>
      )}

      {!examKey ? (
        <p className="text-[15px]">Add an exam to see who is sitting it.</p>
      ) : peopleStatus === 'loading' ? (
        <LoadingMark className="flex justify-center py-8" />
      ) : peopleStatus === 'unavailable' ? (
        <p className="text-[15px]">People couldn’t be loaded just now. Try again later.</p>
      ) : !people.length ? (
        <p className="text-[15px] leading-normal" data-testid="community-people-empty">
          No one has a live profile on {exam} yet.
        </p>
      ) : (
        <>
          {same.length > 0 && (
            <section className="flex flex-col gap-2" aria-label="Your sitting">
              <h2 className="flex items-baseline justify-between text-[17px] font-bold">
                {exam}, {sittingLabel(mySitting)}
                <span className="text-[15px] font-semibold tabular-nums">{same.length}</span>
              </h2>
              <ListPanel>{same.map(row)}</ListPanel>
            </section>
          )}
          {rest.length > 0 && (
            <section className="flex flex-col gap-2" aria-label={same.length ? 'Other sittings' : exam ?? 'People'}>
              <h2 className="flex items-baseline justify-between text-[17px] font-bold">
                {same.length ? 'Other sittings' : `Sitting ${exam}`}
                <span className="text-[15px] font-semibold tabular-nums">{rest.length}</span>
              </h2>
              <ListPanel>{rest.map(row)}</ListPanel>
            </section>
          )}
        </>
      )}
    </>
  )
}
