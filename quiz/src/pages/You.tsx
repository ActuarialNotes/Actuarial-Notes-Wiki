// You, the profile (docs/redesign-spec.md §7b.1): the reader's character, name
// and level; the streak and gems; the daily goal; and the rows that lead on to
// Stickers, League, Quiz history, Your path, Your reports (once one is sent),
// Settings, Store, Community (for the accounts that have it) and Help.
//
// A visitor's level, streak, goal and stickers are kept in the browser, so the
// screen works without an account; what an account holds (a name, the Pro
// tag, gems, the league) is replaced by Sign in.

import { useContext, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell, ChevronDown, HelpCircle, Flag, Flame, Gem, History, Inbox, Info, Newspaper, Pencil, Route, Settings as SettingsIcon, ShoppingBag, Sticker as StickerIcon, Trophy, Users } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useSettings } from '@/hooks/useSettings'
import { useXp } from '@/hooks/useXp'
import { useStreak } from '@/hooks/useStreak'
import { useGems } from '@/hooks/useGems'
import { useOpenStickers } from '@/hooks/useOpenStickers'
import { useStickers } from '@/hooks/useStickers'
import { ComingSoonTag } from '@/components/practice/ProjectPreview'
import { useLeague } from '@/hooks/useLeague'
import { QuizHistoryEntry } from '@/components/practice/QuizHistoryEntry'
import { useCommunityAccess } from '@/hooks/useCommunityAccess'
import { useMyReports } from '@/hooks/useContentReports'
import { useIsReportAdmin } from '@/hooks/useReportInbox'
import { REPORT_INBOX_PATH, REPORTS_PATH, reportsRowValue } from '@/lib/reportReplies'
import { useSubscription } from '@/hooks/useSubscription'
import { ProTag } from '@/components/you/ProTag'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useExamCredits } from '@/hooks/useExamCredits'
import { ExamProgressContext } from '@/contexts/examProgress'
import { useYourPath } from '@/stores/yourPath'
import { credentialSteps, doneSet, pathValue } from '@/lib/examCreditClaims'
import { usePageLabel } from '@/hooks/useBack'
import { LEAGUES_ENABLED, LEAGUES_OPEN, STICKERS_ENABLED, STREAK_ENABLED, XP_ENABLED } from '@/lib/featureFlags'
import { STICKERS } from '@/data/stickers'
import { unlockedCount } from '@/lib/stickers'
import { UPDATES_PATH } from '@/lib/updatesPath'
import updatesLive from 'virtual:updates-live'
import { ABOUT_PATH, NOTIFICATIONS_PATH, SETTINGS_PATH, STICKERS_PATH, leaguePath, leagueRowValue, readerInitials, readerName } from '@/lib/you'
import { AvatarDisplay } from '@/components/AvatarDisplay'
import { CharacterSkinSelector } from '@/components/MascotWidget'
import { buttonVariants } from '@/components/ui/buttonVariants'
import { OUTLINE_TILE, OUTLINE_TILE_PRESSABLE } from '@/components/ui/OutlineCard'
import { GoalSheet, HelpSheet } from '@/components/you/YouSheets'
import { Sticker } from '@/components/stickers/Sticker'
import { TextFieldSheet } from '@/components/you/SettingsSheets'
import { Meter, Row, RowGroup, YouScreen } from '@/components/you/rows'
import { useNotifications } from '@/hooks/useNotifications'
import { cn } from '@/lib/utils'

const TILE = cn(OUTLINE_TILE, 'flex min-w-0 flex-1 basis-0 items-center gap-3 px-4 py-3.5')

export default function You() {
  usePageLabel('You')
  const { user, loading: authLoading } = useAuth()
  const { isPro } = useSubscription()
  const xp = useXp()
  const streak = useStreak()
  const gems = useGems()
  const exam = useExamInFocus()
  const league = useLeague(user && LEAGUES_ENABLED && LEAGUES_OPEN ? exam.activeKey : null)
  const showCommunity = useCommunityAccess()
  const notifications = useNotifications()
  const stickers = useStickers()
  const openStickers = useOpenStickers(stickers)
  // Your path: the credential, and how much of it is done (passed or by credit).
  const credits = useExamCredits()
  const progressCtx = useContext(ExamProgressContext)
  const showPath = useYourPath(s => s.show)
  const trackKey = progressCtx?.selectedTrack ?? 'DEFAULT'
  const pathRow = useMemo(
    () => pathValue(trackKey, credentialSteps(trackKey, doneSet(progressCtx?.progress ?? {}, credits.record.credits), credits.record)),
    [trackKey, credits.record, progressCtx],
  )
  const { updateProfile } = useSettings()
  const myReports = useMyReports()
  const reportAdmin = useIsReportAdmin()

  const [sheet, setSheet] = useState<'goal' | 'help' | 'character' | 'name' | null>(null)

  const name = readerName(user)
  // An account with no character is drawn as its initials; a visitor, as an empty ring.
  const avatarUrl = (user?.user_metadata?.avatar_url as string | undefined) ?? ''
  const levelRatio = xp.xpForLevel > 0 ? xp.xpIntoLevel / xp.xpForLevel : 0
  // The sticker unlocked last leads the Stickers row.
  const latestSticker = STICKERS
    .filter(st => stickers.unlocked[st.id])
    .reduce<(typeof STICKERS)[number] | null>((a, b) => (!a || stickers.unlocked[b.id] >= stickers.unlocked[a.id] ? b : a), null)

  const character = <AvatarDisplay avatarUrl={avatarUrl} initials={readerInitials(name)} size={64} />
  const frame = 'flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border-2 border-foreground'

  return (
    <YouScreen way="close" to="/dashboard" label="Today" testId="you">
      <div className="flex flex-col gap-[18px] px-5 pb-6 pt-1">
        {/* Who: the character, the name, the level. */}
        <div className="flex items-center gap-4">
          {user ? (
            <button
              type="button"
              onClick={() => setSheet('character')}
              aria-label="Change character"
              aria-haspopup="dialog"
              className={cn(frame, 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground')}
            >
              {character}
            </button>
          ) : (
            <span className={cn(frame, 'border-dashed')} aria-hidden="true" data-testid="you-visitor-ring" />
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            {user ? (
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="truncate text-2xl font-bold" data-testid="you-name">{name}</span>
                <button
                  type="button"
                  onClick={() => setSheet('name')}
                  aria-label="Edit name"
                  aria-haspopup="dialog"
                  data-testid="you-edit-name"
                  className="-m-1.5 shrink-0 rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Pencil className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden="true" />
                </button>
                {isPro && (
                  <ProTag className="shrink-0 rounded-[10px] bg-foreground px-[9px] py-0.5 text-[13px] font-bold text-ground" />
                )}
              </span>
            ) : !authLoading ? (
              <Link
                to="/auth"
                state={{ from: '/you' }}
                className={cn(buttonVariants({ variant: 'edge' }), 'self-start')}
              >
                Sign in
              </Link>
            ) : null}
            {XP_ENABLED && (
              <span className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2.5 text-[15px]">
                <strong>Level {xp.level}</strong>
                <Meter ratio={levelRatio} label={`${xp.xpIntoLevel} of ${xp.xpForLevel} XP to Level ${xp.level + 1}`} />
                <span className="tabular-nums" aria-hidden="true">{xp.xpIntoLevel} / {xp.xpForLevel}</span>
              </span>
            )}
          </div>
        </div>

        {/* The streak, and gems. */}
        {(STREAK_ENABLED || user) && (
          <div className="flex gap-2.5">
            {STREAK_ENABLED && (
              <div className={TILE} data-testid="you-streak">
                <Flame className="h-6 w-6 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="flex items-baseline gap-1.5">
                  <span className="text-[26px] font-bold leading-none tabular-nums">{streak.currentStreak}</span>
                  <span className="text-[15px]">{streak.currentStreak === 1 ? 'day' : 'days'}</span>
                </span>
              </div>
            )}
            {user && (
              <Link to="/store/gems" className={cn(TILE, OUTLINE_TILE_PRESSABLE)} aria-label={`${gems.balance} gems. Open the Gem Shop`} data-testid="you-gems">
                <Gem className="h-6 w-6 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="flex items-baseline gap-1.5">
                  <span className="text-[26px] font-bold leading-none tabular-nums">{gems.balance}</span>
                  <span className="text-[15px]">{gems.balance === 1 ? 'gem' : 'gems'}</span>
                </span>
              </Link>
            )}
          </div>
        )}

        {/* Today: the daily goal. */}
        {XP_ENABLED && (
          <section className={cn(OUTLINE_TILE, 'px-4 py-3')} aria-labelledby="you-today">
            <span className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3">
              <h2 id="you-today" className="text-[17px] font-bold">Today</h2>
              <Meter ratio={xp.ratio} />
              <button
                type="button"
                onClick={() => setSheet('goal')}
                aria-haspopup="dialog"
                aria-label={`Daily goal, ${xp.earnedToday} of ${xp.target} XP. Change`}
                className="flex h-9 items-center gap-1 rounded-sm text-[15px] font-semibold tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {xp.earnedToday} / {xp.target} XP
                <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </button>
            </span>
          </section>
        )}

        {/* Onwards. */}
        <RowGroup label="Your study">
          {/* Stickers, earned across the app (docs/stickers.md). */}
          {STICKERS_ENABLED && (
            <Row
              label="Stickers" icon={StickerIcon}
              leading={latestSticker ? <Sticker sticker={latestSticker} unlocked size={32} /> : undefined}
              value={`${unlockedCount(stickers)} of ${openStickers.length}`}
              to={STICKERS_PATH}
              testId="you-stickers"
              sound="albumPage"
            />
          )}
          {/* Coming soon to everyone until leagues open (roadmap X14). */}
          {LEAGUES_ENABLED && !LEAGUES_OPEN && (
            <Row label="League" icon={Trophy} tag={<ComingSoonTag />} to={leaguePath()} testId="you-league" />
          )}
          {LEAGUES_ENABLED && LEAGUES_OPEN && user && (
            <Row
              label="League" icon={Trophy}
              to={leaguePath(exam.activeKey)}
              value={league.loading || !exam.activeKey
                ? null
                : leagueRowValue({ optedIn: league.optedIn, tierLabel: league.tier.label, rank: league.selfRank })}
              testId="you-league"
            />
          )}
          {/* Every quiz finished, and its results again (Pro, docs/quiz-history.md). */}
          <QuizHistoryEntry
            render={({ to, onOpen, tag }) => (
              <Row label="Quiz history" icon={History} tag={tag} to={to} onClick={onOpen} testId="you-quiz-history" />
            )}
          />
          {/* What the app has told the reader (docs/notifications.md). */}
          <Row
            label="Notifications" icon={Bell}
            value={notifications.unread > 0 ? `${notifications.unread} new` : null}
            to={NOTIFICATIONS_PATH}
            testId="you-notifications"
          />
          {/* Your path: the credential, what is done and what is left (roadmap L36). */}
          <Row label="Your path" icon={Route} value={pathRow} onClick={() => showPath()} testId="you-path" />
        </RowGroup>
        <RowGroup label="The app">
          {/* Reports sent from a page's Fact Check, and the replies to them. */}
          {user && (myReports.reports.length > 0 || reportAdmin) && (
            <Row label="Your reports" icon={Flag} value={reportsRowValue(myReports.reports)} to={REPORTS_PATH} testId="you-reports" />
          )}
          {/* Every reader's report, to reply to: admins only (report_admins). */}
          {reportAdmin && <Row label="Reader reports" icon={Inbox} to={REPORT_INBOX_PATH} testId="you-report-inbox" />}
          <Row label="Settings" icon={SettingsIcon} to={SETTINGS_PATH} testId="you-settings" />
          <Row label="Store" icon={ShoppingBag} to="/store" testId="you-store" />
          {/* Preview, approved accounts (docs/community.md). */}
          {showCommunity && <Row label="Community" icon={Users} to="/community" testId="you-community" />}
        </RowGroup>
        <RowGroup label="About the app">
          <Row label="Help" icon={HelpCircle} onClick={() => setSheet('help')} testId="you-help" />
          {updatesLive && <Row label="Updates" icon={Newspaper} to={UPDATES_PATH} testId="you-updates" />}
          <Row label="About" icon={Info} to={ABOUT_PATH} testId="you-about" />
        </RowGroup>
      </div>

      {sheet === 'goal' && <GoalSheet onClose={() => setSheet(null)} />}
      {sheet === 'help' && <HelpSheet onClose={() => setSheet(null)} />}
      {sheet === 'name' && user && (
        <TextFieldSheet
          title="Name"
          label="Your name"
          initial={(user.user_metadata?.display_name as string | undefined) ?? ''}
          autoComplete="nickname"
          note="A league you’ve joined shows the name you had when you joined it."
          onSave={value => updateProfile({ displayName: value })}
          onClose={() => setSheet(null)}
        />
      )}
      {sheet === 'character' && user && (
        <CharacterSkinSelector currentAvatarUrl={avatarUrl} onClose={() => setSheet(null)} />
      )}
    </YouScreen>
  )
}
