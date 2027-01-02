// The navigation (docs/redesign-spec.md R2, §8 Phase F): four places in the
// order of the path, Today, Learn, Practice and Apply. On a phone they are a
// bar at the bottom of the screen (`PlaceBar`) under a top row holding the exam
// in focus and the profile button (`PlaceTopRow`, `PlaceHeader`); on a wide
// screen they are a rail down the left (`PlaceRail`) with the exam at its head
// and You at its foot. Which place a path is in, and where the bar is drawn,
// is `lib/places.ts`.

import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronLeft, MessageSquare, Plus } from 'lucide-react'
import { ExamLogo } from '@/components/ExamLogo'
import { ExamSwitcherButton } from '@/components/switcher/ExamSwitcherButton'
import { PRO_BADGE_SM } from '@/components/ProBadge'
import { ProTag } from '@/components/you/ProTag'
import { BannerPill } from '@/components/BannerArt'
import { ProfileButton, ProfileRing, UnreadDot, useAccountMenu, useProfileName } from '@/components/nav/ProfileButton'
import { RailSearch, SearchButton } from '@/components/nav/HeaderSearch'
import { useAuth } from '@/hooks/useAuth'
import { backLabel, type Back } from '@/hooks/useBack'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { usePageLocation } from '@/hooks/usePageLocation'
import { useSubscription } from '@/hooks/useSubscription'
import { useNotifications } from '@/hooks/useNotifications'
import { useExamSwitcher } from '@/stores/examSwitcher'
import { useFeedback } from '@/stores/feedback'
import { parseBanner, DESIGNATION_BANNERS } from '@/lib/banners'
import { awardById } from '@/lib/awards'
import { LEARN_SUBPLACES, PLACES, isSessionRoute, learnSubplace, learnTarget, showsPlaceBar, type PlaceId } from '@/lib/places'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { placeShown, searchUnder } from '@/lib/searchContext'
import { upgradeUnder } from '@/lib/upgradeOver'
import { wikiRoute } from '@/lib/wikiRoutes'
import { YOU_PATH } from '@/lib/you'
import { cn } from '@/lib/utils'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

/**
 * Below lg, a top row that carries the search spans the screen whatever
 * column its page is drawn in, 20px in from each edge, so the search and the
 * profile button stand in the same place on every page. Needs a centred
 * column (`mx-auto`); `main` clips the sideways overflow.
 */
export const TOP_ROW_EDGES = 'max-lg:mx-[calc(50%_-_50vw)] max-lg:px-5'

/** A place's icon: outlined at rest, filled for the place the reader is in. */
export function PlaceIcon({ place, filled = false, className }: { place: PlaceId; filled?: boolean; className?: string }) {
  const shape = {
    today: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="3" fill={filled ? 'currentColor' : 'none'} />
        <path d="M8 3v4M16 3v4" fill="none" />
      </>
    ),
    learn: (
      <>
        <path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z" fill={filled ? 'currentColor' : 'none'} />
        <path d="M12 6v14" fill="none" stroke={filled ? 'hsl(var(--background))' : 'currentColor'} />
      </>
    ),
    practice: <path d="M7 4l13 8-13 8z" fill={filled ? 'currentColor' : 'none'} />,
    apply: (
      <>
        <path d="M9 3h6" fill="none" />
        <path d="M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" fill={filled ? 'currentColor' : 'none'} />
      </>
    ),
  }[place]
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {shape}
    </svg>
  )
}

function lastLearnPath(): string | null {
  try { return sessionStorage.getItem('wiki:last-path') } catch { return null }
}

/** Each place with where it leads from the page showing, and whether the reader is in it. */
export function usePlaceLinks() {
  const { pathname, search } = usePageLocation()
  const { active } = useExamInFocus()
  // The search is in the place it was opened from (lib/searchContext.ts).
  const current = placeShown(pathname, search)
  const learnHome = active?.fileName ? wikiRoute({ kind: 'exam', name: active.fileName }) : null
  return PLACES.map(place => ({
    ...place,
    to: place.id === 'learn' ? learnTarget(pathname, lastLearnPath(), learnHome) : place.to,
    current: place.id === current,
  }))
}

/** The app's name, where there is no exam to show in its place. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link to="/dashboard" className={cn('flex h-11 min-w-0 items-center gap-2 rounded-xl text-[17px] font-semibold', FOCUS, className)}>
      <img src="/actuarialnotes-logo.svg" alt="" className="h-6 w-6 shrink-0 brightness-0 dark:invert" />
      <span className="truncate">Actuarial Notes</span>
    </Link>
  )
}

/**
 * The way back, as the first thing in a top row. Every back arrow on a page
 * with the app's top row stands here, never in a row of its own under it.
 */
export function HeaderBack({ back, label, restoreScroll = false, testId }: {
  back: Back
  /** The accessible name; `backLabel(back)` when left out. */
  label?: string
  /** Return to where the page was last left (an up-link, lib/routeScrollMemory.ts). */
  restoreScroll?: boolean
  testId?: string
}) {
  const name = label ?? backLabel(back)
  return (
    <Link
      to={back.to}
      state={restoreScroll ? RESTORE_SCROLL : undefined}
      onClick={back.onLinkClick}
      aria-label={name}
      title={name}
      data-testid={testId}
      className={cn('-ml-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-foreground', FOCUS)}
    >
      <ChevronLeft className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
    </Link>
  )
}

/**
 * The top row of a place on a phone: the exam showing at the left (the
 * switcher), the profile button at the right, and whatever the page adds
 * before it. With no exam to name, the app's name stands at the left. On a
 * wide screen the exam is the rail's, and only the way back and the page's
 * own controls are drawn.
 */
export function PlaceTopRow({
  examKey, label, visiting = null, testId, profile = true, search = profile, className, children, lead, back,
}: {
  /** The way back (`HeaderBack`), before the exam. Drawn at every width. */
  back?: ReactNode
  /** Stands in for the exam at the left: a page's own exam control (Learn's exam page). */
  lead?: ReactNode
  /** The exam the page shows (its exam_progress key), or null when it shows none. */
  examKey?: string | null
  label?: string
  visiting?: string | null
  testId?: string
  profile?: boolean
  /** The search in the header (components/nav/HeaderSearch.tsx). On a wide screen the rail carries it. Drawn with the profile button unless a page says otherwise. */
  search?: boolean
  className?: string
  /** The page's own controls, drawn before the profile button at every width. */
  children?: ReactNode
}) {
  return (
    <div className={cn('flex items-center gap-2', !children && !back && 'lg:hidden', className)}>
      {back}
      {/* One element carries the name whatever stands in it. A page often
          learns what to show here a frame after it mounts, and a named element
          that is replaced while a move is drawing ends the move on the spot. */}
      <span className="paper-chrome-lead flex min-w-0 items-center lg:hidden">
        {lead
          ? lead
          : examKey && label
          ? <ExamSwitcherButton examKey={examKey} label={label} visiting={visiting} testId={testId} />
          : <Wordmark />}
      </span>
      <span className="flex-1" />
      {children}
      {search && <SearchButton className="lg:hidden" />}
      {profile && <ProfileButton className="lg:hidden" />}
    </div>
  )
}

/**
 * The app's own top row on a phone, for a page that draws none
 * (`drawsOwnTopRow` in lib/places.ts): the exam in focus and the profile
 * button. The sign-in screens get the app's name alone.
 */
export function PlaceHeader({ lead, back, search = true }: {
  lead?: ReactNode
  /** The page's way back (`HeaderBack`), at the left of the row. */
  back?: ReactNode
  /** The search in the header; off where the page's own field sits right under it (Learn). */
  search?: boolean
} = {}) {
  const { pathname } = usePageLocation()
  const { active, activeKey } = useExamInFocus()
  const signingIn = pathname === '/auth' || pathname.startsWith('/auth/')
  return (
    <PlaceTopRow
      examKey={signingIn ? null : activeKey}
      label={active?.examLabel}
      profile={!signingIn}
      search={search && !signingIn}
      lead={lead}
      back={back}
      // pt-3: where Today and Practice draw theirs, inside a column with pt-3.
      className="px-5 pb-1.5 pt-3"
    />
  )
}

/** Publishes the bar's height while it is drawn, so anything parked on the bottom edge rides above it (index.css). */
function usePlaceBarFlag(shown: boolean) {
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('has-place-bar', shown)
    return () => root.classList.remove('has-place-bar')
  }, [shown])
}

/** The four places as a bar at the bottom of a phone. */
export function PlaceBar() {
  const location = usePageLocation()
  const links = usePlaceLinks()
  // The search laid over a page covers its bar and doesn't take it away: the
  // page is seen while the search's sheet rises and drops.
  const searched = searchUnder(location)
  const under = searched && (upgradeUnder(searched) ?? searched)
  const shown = showsPlaceBar((under ?? location).pathname)
  usePlaceBarFlag(shown)
  if (!shown) return null
  return (
    <nav
      aria-label="Places"
      data-testid="place-bar"
      className="paper-chrome-bar material-bar fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border bg-ground px-2 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-2 lg:hidden"
    >
      {links.map(place => (
        <Link
          key={place.id}
          to={place.to}
          aria-current={place.current ? 'page' : undefined}
          data-tour={place.id === 'practice' ? 'nav-quiz' : undefined}
          className={cn(
            'flex flex-col items-center gap-1 rounded-xl py-1.5 text-[13px] leading-4',
            place.current ? 'font-bold' : 'font-medium',
            FOCUS,
          )}
        >
          <PlaceIcon place={place.id} filled={place.current} className="h-6 w-6" />
          {place.label}
        </Link>
      ))}
    </nav>
  )
}

/**
 * The exam at the head of the rail: the switcher, or the way to add a first
 * exam. The only switcher on a wide screen, so on a visit it names the exam
 * the page shows (`visit`, stores/examSwitcher.ts), not the one in focus.
 */
function RailExam() {
  const { active, activeKey, loading } = useExamInFocus()
  const open = useExamSwitcher(s => s.open)
  const openAdd = useExamSwitcher(s => s.openAdd)
  const visit = useExamSwitcher(s => s.visit)
  const shown = visit ?? (active && activeKey ? { examKey: activeKey, label: active.examLabel, visiting: null } : null)
  if (shown) {
    return (
      <button
        type="button"
        onClick={() => open(shown.visiting)}
        aria-haspopup="dialog"
        aria-label={`Switch exam, ${shown.label}`}
        data-testid="rail-exam"
        className={cn('mb-[18px] flex h-[52px] w-full min-w-0 items-center gap-2.5 rounded-xl px-2 text-left hover:bg-foreground/10', FOCUS)}
      >
        <ExamLogo examKey={shown.examKey} size="md" />
        <span className="min-w-0 flex-1 truncate text-[17px] font-semibold">{shown.label}</span>
        <ChevronDown className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </button>
    )
  }
  return (
    <div className="mb-[18px] flex flex-col gap-2 px-2">
      <Wordmark className="h-[52px]" />
      {!loading && (
        <button
          type="button"
          onClick={() => openAdd()}
          data-testid="rail-add-exam"
          className={cn('flex h-11 items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 text-[15px] font-semibold hover:bg-foreground/10', FOCUS)}
        >
          <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          Add an exam
        </button>
      )}
    </div>
  )
}

/** Send feedback, just above You at the foot of the rail. */
function RailFeedback() {
  const show = useFeedback(s => s.show)
  return (
    <button
      type="button"
      onClick={show}
      data-testid="rail-feedback"
      className={cn('mt-auto flex h-[42px] shrink-0 items-center gap-3 rounded-xl px-3 text-[15px] font-medium hover:bg-foreground/10', FOCUS)}
    >
      <MessageSquare className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
      Send feedback
    </button>
  )
}

/**
 * You at the foot of the rail: the character, the name and what the account
 * carries. Pressed, it opens the account menu above it, as the profile button
 * does on a phone; You is the menu's first row.
 */
function RailYou() {
  const { user } = useAuth()
  const { isPro, isBetaTester } = useSubscription()
  const { name } = useProfileName()
  const { unread } = useNotifications()
  const { pathname } = usePageLocation()
  const banner = parseBanner(user?.user_metadata?.banner_data as string | undefined)
  const designation = DESIGNATION_BANNERS.find(b => b.id === banner?.id)
  const bannerLabel = banner?.id === 'custom'
    ? (banner.text ?? '').slice(0, 10) || null
    : banner?.id === 'beta_tester'
    ? 'Beta'
    : banner && awardById(banner.id)
    ? awardById(banner.id)!.short
    : banner
    ? banner.id.toUpperCase()
    : null
  // The menu opens above the row, its left edge on the row's.
  const { open, toggle, buttonRef, menu } = useAccountMenu(rect => ({
    bottom: window.innerHeight - rect.top + 6,
    left: rect.left,
  }))
  return (
    <div className="flex items-center gap-2">
      {/* The whole row is the button that opens the account menu, and the
          character, name and tags lie over it in the same grid cell, so the Pro
          tag can be a button of its own: a button can't sit inside another. */}
      <div
        className={cn(
          'grid min-h-[52px] min-w-0 flex-1 rounded-xl text-base font-medium has-[>button:hover]:bg-foreground/10',
          (open || pathname === YOU_PATH) && 'bg-foreground/10',
        )}
      >
        <button
          ref={buttonRef}
          type="button"
          onClick={toggle}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={`${user ? `${name}, account` : 'Account'}${unread > 0 ? `, ${unread} unread ${unread === 1 ? 'notification' : 'notifications'}` : ''}`}
          data-testid="rail-you"
          className={cn('rounded-xl [grid-area:1/1]', FOCUS)}
        />
        <span className="pointer-events-none flex min-w-0 items-center gap-3 px-2 py-1.5 [grid-area:1/1]">
          <span className="relative shrink-0">
            <ProfileRing size={34} />
            {unread > 0 && <UnreadDot className="-right-0.5 -top-0.5" />}
          </span>
          {/* The name is never cut short: it has the line to itself, wrapping if it
              must, and the designation and Pro tags sit on the line under it. */}
          <span className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="break-words leading-tight" data-testid="rail-you-name">{name}</span>
            {user && (bannerLabel || isPro) && (
              <span className="flex flex-wrap items-center gap-1.5">
                {bannerLabel && banner && <BannerPill id={banner.id} label={bannerLabel} title={designation?.fullName} />}
                {isPro && (
                  <span className="pointer-events-auto flex">
                    <ProTag className={PRO_BADGE_SM} title={isBetaTester ? 'Beta Tester' : undefined} />
                  </span>
                )}
              </span>
            )}
          </span>
        </span>
      </div>
      {menu}
      {!user && (
        <Link
          to="/auth"
          state={{ from: pathname }}
          className={cn('flex h-10 shrink-0 items-center rounded-full border-[1.5px] border-foreground px-3.5 text-[15px] font-semibold hover:bg-foreground/10', FOCUS)}
        >
          Sign in
        </Link>
      )}
    </div>
  )
}

/** Learn's pages under it in the rail: Exams, Resources and the knowledge graph. */
function RailLearnPages() {
  const { pathname, search } = usePageLocation()
  // The one search, opened over a Learn page, is not that page.
  const on = placeShown(pathname, search) === 'learn' ? learnSubplace(pathname) : null
  return (
    <ul aria-label="Learn" data-testid="rail-learn-pages" className="-mt-0.5 mb-1 ml-[22px] flex flex-col gap-0.5 border-l border-border pl-3">
      {LEARN_SUBPLACES.map(sub => (
        <li key={sub.id}>
          <Link
            to={sub.to}
            aria-current={on === sub.id ? 'page' : undefined}
            data-testid={`rail-learn-${sub.id}`}
            className={cn(
              'flex h-9 items-center rounded-lg px-3 text-[15px]',
              on === sub.id ? 'font-bold underline decoration-2 underline-offset-4' : 'font-medium hover:bg-foreground/10',
              FOCUS,
            )}
          >
            {sub.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** The four places as a rail down the left of a wide screen. */
export function PlaceRail() {
  const { pathname } = usePageLocation()
  const links = usePlaceLinks()
  if (isSessionRoute(pathname)) return null
  return (
    <nav
      aria-label="Places"
      data-testid="place-rail"
      className="paper-chrome-rail sticky top-0 hidden h-screen w-[var(--sidebar-width)] shrink-0 flex-col gap-1.5 overflow-y-auto border-r border-border bg-ground px-4 py-5 lg:flex"
    >
      <RailExam />
      <RailSearch />
      {links.map(place => [
        <Link
          key={place.id}
          to={place.to}
          aria-current={place.current ? 'page' : undefined}
          data-tour={place.id === 'practice' ? 'nav-quiz' : undefined}
          className={cn(
            'flex h-[46px] shrink-0 items-center gap-3 rounded-xl px-3 text-base',
            place.current ? 'bg-foreground font-bold text-background' : 'font-medium hover:bg-foreground/10',
            FOCUS,
          )}
        >
          <PlaceIcon place={place.id} className="h-5 w-5 shrink-0" />
          {place.label}
        </Link>,
        // Learn's own pages, one step in under it.
        place.id === 'learn' && <RailLearnPages key="learn-pages" />,
      ])}
      <RailFeedback />
      <RailYou />
    </nav>
  )
}
