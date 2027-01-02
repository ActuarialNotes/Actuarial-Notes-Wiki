import { useId, useMemo, useState, type ReactNode } from 'react'
import { backLabel, useBack } from '@/hooks/useBack'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronLeft, Loader2, X } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useSubscription } from '@/hooks/useSubscription'
import { useExamInFocus } from '@/hooks/useExamInFocus'
import { useExamProgress } from '@/contexts/examProgress'
import { examAccentStyle } from '@/lib/examColors'
import { benefitApplies, benefitOpen, defaultFocus, upgradeExam, upgradeHeadline, type UpgradeExam } from '@/lib/upgradeExam'
import { GIFT_BANNER_ID } from '@/lib/banners'
import { requestBannerUnlock } from '@/lib/bannerUnlock'
import { requestProCelebration } from '@/lib/proCelebration'
import { useProjectsAccess } from '@/hooks/useProjectsAccess'
import { supabase } from '@/lib/supabase'
import { openBillingPage } from '@/lib/billing'
import { Button } from '@/components/ui/button'
import { Popup, PopupFoot } from '@/components/ui/Popup'
import { GROUND, OutlineCard, OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { CheckMark } from '@/components/CheckMark'
import { AnalyticsArt, DebriefArt, HistoryArt, PodcastArt, ProjectArt, SpreadsheetArt, StrategyArt, StudyPlanArt } from '@/components/ProBenefitArt'
import { trackUpgradeClicked } from '@/lib/analytics'
import { EveryExamCard } from '@/components/EveryExamCard'
import { InvoiceFields } from '@/components/InvoiceFields'
import { PlanPicker } from '@/components/PlanPicker'
import { TierTable } from '@/components/TierTable'
import { SwitchRow } from '@/components/you/rows'
import { invoiceExamName } from '@/lib/invoiceExams'
import { NO_DETAILS } from '@/lib/proInvoices'
import { dayText, openingPlan, planTerms, planThroughExam, proPlan, type ProPlanId } from '@/lib/proPlans'
import { RESTORE_SCROLL } from '@/lib/routeScrollMemory'
import { orderBenefits, type UpgradeBenefit } from '@/lib/upgradeBenefits'
import { cn } from '@/lib/utils'

// The screen is drawn in the redesign's system (docs/style-guide.md §13): the
// one ground, outlined cards, one text colour, and one filled button, Get Pro,
// fixed to the foot. Opened from inside the app it is a popup over the page it
// was opened from (`onClose`; lib/upgradeOver.ts, components/UpgradeOverlay.tsx).
// Opened by its address it is a page of its own: a sheet over You, so it opens
// on a back arrow and has no place bar (lib/places.ts).

// What Pro unlocks: each one a thing the app actually gates on `isPro` today,
// named (`title`), with its payoff in a few words for the table (`line`) and
// what it does where its row opens (`body`). Keep this list honest: a benefit belongs
// here only once a surface checks for it, and a free feature goes in
// `FREE_FEATURES` instead. The table's Pro rows are these titles and
// lines, so each feature has one name on the page, the one the app uses for it,
// and its facts are said once, where its row opens. The benefit the reader came from is drawn first (`?for=`,
// lib/upgradeBenefits.ts). The copy follows the app-copy skill
// (.claude/skills/app-copy/, "Selling Pro").
//
// The page is told for the exam in focus (lib/upgradeExam.ts): the pictures
// draw its own concepts and sections, the colour is its colour, and a benefit
// that does nothing for it (the CAS grade on an SOA exam) moves under "On
// other exams". Off PCPA, the project benefit is named for research projects.
interface Benefit {
  id: UpgradeBenefit
  title: string
  line: string
  body: string
  Art?: (props: { exam: UpgradeExam | null }) => React.JSX.Element
}

const BENEFITS: Benefit[] = [
  {
    id: 'plan',
    title: 'Today’s Study Plan',
    line: 'Know what to study each day',
    body: 'Set your exam date and you’ll know what to learn and review each day until then. The plan is updated every morning, so if you miss a day, its work moves to the days you have left.',
    Art: ({ exam }) => <StudyPlanArt concepts={exam?.concepts} daysLeft={exam?.daysLeft} />,
  },
  {
    id: 'strategy',
    title: 'Study Order',
    line: 'Put the heaviest topics first',
    body: 'Go through the syllabus in order, or start with the topics worth the most marks. You can switch whenever you like, and your plan changes to match.',
    Art: ({ exam }) => <StrategyArt sections={exam?.syllabusSections} />,
  },
  {
    id: 'listen',
    title: 'Daily Podcast',
    line: 'Listen to your study plan',
    body: 'Hear the day’s concepts in one short episode, with your phone in your pocket. You get each one’s definition, its key formulas and the trap to watch for.',
    Art: ({ exam }) => <PodcastArt concept={exam?.concepts[1] ?? exam?.concepts[0]} concepts={exam?.concepts.slice(0, 4)} />,
  },
  {
    id: 'analytics',
    title: 'Quiz Analysis',
    line: 'See where you’re losing marks',
    body: 'See how often you’re right, how your pace compares with the exam’s, and how many marks each syllabus section cost you. On the CAS’s written exams, you also see the points your written answers earned.',
    Art: ({ exam }) => <AnalyticsArt section={exam?.sections[0]} sections={exam?.sections} />,
  },
  {
    id: 'history',
    title: 'Quiz History',
    line: 'Look back at every quiz',
    body: 'We keep every quiz you finish, with your score and time. Open any one to see its results again, with what to fix and what levelled up.',
    Art: ({ exam }) => <HistoryArt concepts={exam?.concepts} />,
  },
  {
    id: 'spreadsheet',
    title: 'Exam Spreadsheet',
    line: 'Practice in Pearson VUE’s or Excel',
    body: 'Work a question in the spreadsheet you’ll have on the exam, with its tables already filled in. That’s Pearson VUE’s on the CAS exams, and Excel on ALTAM and ASTAM.',
    Art: ({ exam }) => <SpreadsheetArt name={exam?.spreadsheet} />,
  },
  {
    id: 'grade',
    title: 'Estimated Grade',
    line: 'See it on the CAS’s 0 to 10 scale',
    body: 'Finish a CAS Practice Exam and we’ll estimate your grade from the pass marks the CAS has published. You also see the points you lost and the time you spent on each syllabus section.',
    Art: ({ exam }) => <DebriefArt sitting={exam?.gradeSitting} sections={exam?.sections} />,
  },
  {
    id: 'email',
    title: 'Daily Email',
    line: 'Your study plan in your inbox',
    body: 'Get Today’s Study Plan by email, at the hour you choose. On a day with nothing planned, you won’t get one.',
  },
  {
    id: 'voices',
    title: 'Natural Voices',
    line: 'In place of your browser’s voice',
    body: 'Listen reads any concept page aloud. On Free, you hear your browser’s own voice. With Pro, you hear a recording if we’ve made one, and a more natural voice if we haven’t.',
  },
  {
    id: 'project',
    title: 'PCPA Rehearsal',
    line: 'Practice the project start to finish',
    body: 'Pick a case, get a data set and build your model in R or Python in your browser. Write the report under the real 1,250-word limit, then see how your model does on data it hasn’t seen.',
    Art: ({ exam }) => <ProjectArt inExam={!!exam} />,
  },
]

/** A benefit as told for this exam: off PCPA the project is a research project. */
function forExam(benefit: Benefit, exam: UpgradeExam | null): Benefit {
  if (!exam) return benefit
  if (benefit.id === 'spreadsheet' && exam.spreadsheet) {
    const pearson = exam.spreadsheet === 'Pearson VUE'
    return {
      ...benefit,
      title: pearson ? 'Pearson VUE Spreadsheet' : 'Excel Spreadsheet',
      line: `Practice in the one on ${exam.label}`,
      body: pearson
        ? `Work a question in the spreadsheet you’ll have on ${exam.label}, with its tables already filled in. We’ll tell you if you use a function Pearson VUE doesn’t have.`
        : `You’ll have Excel on ${exam.label}, so work a question in a spreadsheet with its tables already filled in.`,
    }
  }
  if (benefit.id === 'analytics' && !exam.writtenFeedback) {
    return { ...benefit, body: 'See how often you’re right, how your pace compares with the exam’s, and how many marks each syllabus section cost you.' }
  }
  if (benefit.id !== 'project' || exam.isPcpa) return benefit
  return {
    ...benefit,
    title: 'Research Projects',
    line: 'Build a model and write it up',
    body: 'Pick a case, get a data set and build your model in R or Python in your browser. Write the report under a word limit, then see how your model does on data it hasn’t seen.',
  }
}

// The text colour: the exam's hue belongs on its logo only (style guide §13.1).
const ACCENT_TEXT = 'text-foreground'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

// What a reader sees when checkout or a code fails: never the server's own
// words (R5 in the app-copy skill), which can be a config error or "Unauthorized".
const CHECKOUT_FAILED = 'Checkout didn’t open. Try again in a minute, or contact us from Help if it keeps happening.'
// stripe-create-checkout refuses a second subscription (`already_subscribed`).
const ALREADY_SUBSCRIBED = 'You already have Pro on this account. You can manage it in Settings.'
const BILLING_FAILED = 'The billing page didn’t open. Try again in a minute, or contact us from Help.'
// A subscription whose retries are over but which wasn't cancelled: there is a
// bill to pay, not a new checkout to start.
const PAYMENT_FAILED = 'Your last payment didn’t go through, so Pro is off. Pay or update your card on the billing page to turn it back on.'

/** Checkout's refusal of a second subscription, told apart from a failure. */
class AlreadySubscribed extends Error {}

/** The redeem-beta-code function's errors, said the way a reader needs them. */
function betaCodeMessage(raw: string): string {
  const msg = raw.toLowerCase()
  if (msg.includes('invalid or already used')) return 'That code isn’t valid or has already been used. Check it and try again.'
  if (msg.includes('already redeemed')) return 'You’ve already redeemed a code on this account.'
  if (msg.includes('already have a pro')) return 'You already have Pro, so there’s nothing to redeem.'
  if (msg.includes('unauthorized')) return 'Your sign-in has expired. Sign in again, then redeem the code.'
  return 'That code couldn’t be redeemed just now. Try again in a minute.'
}

/** `onClose` draws it as a popup over the page it was opened from; without it, it is a page. */
export default function Upgrade({ onClose }: { onClose?: () => void }) {
  const titleId = useId()
  const navigate = useNavigate()
  const location = useLocation()
  const back = useBack({ to: '/you', label: 'You' })
  const { user } = useAuth()
  const { isPro, hasPass, currentPeriodEnd, paymentDue, loading: subLoading } = useSubscription()
  // A payment failed and the retries are over: Pro is off, but the account
  // still has its subscription, so the page offers the billing page.
  const owesPayment = paymentDue && !isPro
  const [params] = useSearchParams()
  const { active, activeKey } = useExamInFocus()
  const { targetDates } = useExamProgress()
  const targetDate = activeKey ? targetDates[activeKey] : null
  const exam = useMemo(() => upgradeExam(active, targetDate, new Date()), [active, targetDate])
  const projectsOpen = useProjectsAccess()
  const asked = params.get('for') ?? defaultFocus(exam)
  const focus = benefitOpen(asked, projectsOpen) ? asked : null
  const ordered = orderBenefits(BENEFITS.filter(b => benefitOpen(b.id, projectsOpen)).map(b => forExam(b, exam)), focus)
  const headline = upgradeHeadline(focus, exam)
  const benefits = ordered.filter(b => benefitApplies(b.id, exam))
  const elsewhere = ordered.filter(b => !benefitApplies(b.id, exam))
  // The plan: the one picked, else the one the page opens on, which can change
  // while the exam's date is still loading.
  const [picked, setPicked] = useState<ProPlanId | null>(null)
  // With a pass already, another one starts the day it ends.
  const starts = hasPass && currentPeriodEnd ? new Date(currentPeriodEnd) : new Date()
  const opening = openingPlan(params.get('plan'), targetDate, starts)
  const plan = proPlan(picked ?? opening)!
  const throughExam = exam ? planThroughExam(targetDate, starts) : null
  const [renewOn, setRenewOn] = useState(params.get('renew') === '1')
  const renew = renewOn && !hasPass
  const [reimbursed, setReimbursed] = useState(false)
  const [details, setDetails] = useState(NO_DETAILS)
  // Turned on, the invoice starts on the exam in focus: an employer pays for an exam's materials.
  function setReimbursement(on: boolean) {
    setReimbursed(on)
    if (on && active && !details.exam) setDetails({ ...details, exam: invoiceExamName(active) })
  }
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [betaCode, setBetaCode] = useState('')
  const [betaSubmitting, setBetaSubmitting] = useState(false)
  const [betaError, setBetaError] = useState<string | null>(null)
  const [betaSuccess, setBetaSuccess] = useState(false)

  // Back here once signed in, on the same benefit and plan, over the same page.
  function signIn() {
    const search = new URLSearchParams(location.search)
    search.set('plan', plan.id)
    if (renew) search.set('renew', '1')
    else search.delete('renew')
    navigate('/auth', { state: { from: `/upgrade?${search}`, fromState: location.state } })
  }

  async function handleBetaCode() {
    if (!user) {
      signIn()
      return
    }
    const code = betaCode.trim()
    if (!code) return
    setBetaSubmitting(true)
    setBetaError(null)
    try {
      const { data, error: invokeError } = await supabase.functions.invoke<{ success?: boolean; error?: string; banner?: string | null; currentPeriodEnd?: string }>(
        'redeem-beta-code',
        { body: { code } },
      )
      if (invokeError) {
        let msg = invokeError.message
        const ctx = (invokeError as { context?: Response }).context
        let code: unknown = null
        if (ctx) {
          try {
            const body = await ctx.json()
            if (typeof body?.error === 'string') msg = body.error
            code = body?.code
          } catch {}
        }
        if (code === 'already_subscribed') throw new AlreadySubscribed(msg)
        throw new Error(msg)
      }
      if (data?.error) throw new Error(data.error)
      if (!data?.success) throw new Error('Redemption failed')
      setBetaSuccess(true)
      // A gifted key comes with the Fully Credible banner, and its unlock is the celebration.
      const gift = data.banner === GIFT_BANNER_ID
      requestProCelebration({ confirmed: true, gift })
      if (gift) requestBannerUnlock({ banner: GIFT_BANNER_ID, proUntil: data.currentPeriodEnd ?? null })
    } catch (err) {
      setBetaError(betaCodeMessage(err instanceof Error ? err.message : ''))
    } finally {
      setBetaSubmitting(false)
    }
  }

  async function handleUpgrade() {
    if (!user) {
      signIn()
      return
    }
    trackUpgradeClicked({ plan: plan.id, renew, invoice: reimbursed })
    setSubmitting(true)
    setError(null)
    try {
      const { data, error: invokeError } = await supabase.functions.invoke<{ url?: string; plan?: string; renew?: boolean; error?: string }>(
        'stripe-create-checkout',
        { body: { plan: plan.id, renew, ...(reimbursed ? { invoice: details } : {}) } },
      )
      if (invokeError) {
        let msg = invokeError.message
        const ctx = (invokeError as { context?: Response }).context
        let code: unknown = null
        if (ctx) {
          try {
            const body = await ctx.json()
            if (typeof body?.error === 'string') msg = body.error
            code = body?.code
          } catch {}
        }
        if (code === 'already_subscribed') throw new AlreadySubscribed(msg)
        console.error('upgrade: invoke error:', invokeError)
        throw new Error(msg)
      }
      if (data?.error) throw new Error(data.error)
      if (!data?.url) throw new Error('Missing checkout URL')
      // A function deployed before these plans sells something else for what it is asked.
      if (data.plan !== plan.id || data.renew !== renew) throw new Error(`Checkout opened for ${data.plan ?? 'no plan'}, renewing ${data.renew}, not ${plan.id}, ${renew}`)
      window.location.assign(data.url)
    } catch (err) {
      console.error('upgrade: checkout failed:', err)
      setError(err instanceof AlreadySubscribed ? ALREADY_SUBSCRIBED : CHECKOUT_FAILED)
      setSubmitting(false)
    }
  }

  async function handleManage() {
    setSubmitting(true)
    setError(null)
    const ok = await openBillingPage()
    if (!ok) {
      setError(BILLING_FAILED)
      setSubmitting(false)
    }
  }

  const waiting = subLoading || submitting
  const buying = (!isPro || hasPass) && !owesPayment

  // The page's own title is its `h1`; over another page, which has one, it is an `h2`.
  const Headline = onClose ? 'h2' : 'h1'
  const proTag = (
    <span className={cn('shrink-0 rounded-full border-[1.5px] border-current px-2.5 py-0.5 text-[13px] font-bold', ACCENT_TEXT)}>Pro</span>
  )

  const content = (
    <>
      <div className="flex flex-col gap-3">
        <Headline
          id={titleId}
          className={cn('font-bold leading-[1.1] tracking-[-0.02em] text-balance', onClose ? 'text-[30px]' : 'text-figure')}
          data-testid="upgrade-headline"
        >
          {headline.before}
          {headline.exam && <span className={ACCENT_TEXT}>{headline.exam}</span>}
          {headline.after}
        </Headline>
        <p className="text-[17px] leading-normal" data-testid="upgrade-lead">{headline.lead}</p>
      </div>

      {buying && (
        <OutlineCard className="flex flex-col gap-4">
          {hasPass && <p className="text-[17px] leading-normal" data-testid="upgrade-pass-ends">Your pass ends {starts.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}. If you get another one now, it starts that day.</p>}
          <PlanPicker
            value={plan.id}
            onChange={setPicked}
            renew={renew}
            onRenew={hasPass ? undefined : setRenewOn}
            through={throughExam && exam && targetDate ? { id: throughExam.id, text: `Covers ${exam.label} on ${dayText(targetDate)}` } : null}
            disabled={submitting}
          />
          {user && (
            <div className="flex flex-col gap-3.5" data-testid="upgrade-invoice">
              <SwitchRow label="I’m getting reimbursed" on={reimbursed} onChange={setReimbursement} testId="upgrade-reimbursed" />
              {reimbursed && (
                <>
                  <InvoiceFields value={details} onChange={setDetails} disabled={submitting} />
                  <p className="text-[15px] leading-normal">We’ll print these on your invoice. You can download it from Settings once you’ve paid.</p>
                </>
              )}
            </div>
          )}
        </OutlineCard>
      )}

      <EveryExamCard examLabel={exam?.label} />

      <OutlineCard className="flex flex-col gap-5">
        <TierTable
          pro={benefits.map(({ id, title, line, body, Art }) => ({
            id,
            title,
            line,
            detail: (
              <div className="flex max-w-[520px] flex-col gap-3">
                <p className="text-[15px] leading-normal">{body}</p>
                {Art && <Art exam={exam} />}
              </div>
            ),
          }))}
        />
        {elsewhere.length > 0 && (
          <div className="flex flex-col gap-2 border-t border-border pt-4" data-testid="upgrade-elsewhere">
            <h2 className="text-[15px] font-bold">With Pro on other exams</h2>
            <ul className="flex flex-col gap-2 text-[15px] leading-snug">
              {elsewhere.map(({ id, title, line }) => (
                <li key={id} className="flex items-start gap-3">
                  <CheckMark className="mt-px h-[18px] w-[18px] text-foreground" />
                  <span><span className="block font-bold">{title}</span> <span className="block text-[13px]">{line}</span></span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {isPro && !subLoading && (
          <p className="border-t border-border pt-4 text-[17px] font-semibold" data-testid="upgrade-on-pro">
            You’re on Pro. Thank you.
          </p>
        )}
      </OutlineCard>

      {!isPro && !owesPayment && !subLoading && (
        <section className="flex flex-col gap-2" aria-labelledby="upgrade-code">
          <h2 id="upgrade-code" className="text-[15px] font-bold">Have a code?</h2>
          {betaSuccess ? (
            <p className="text-[17px] font-semibold">That worked. You have Pro now.</p>
          ) : (
            <>
              <div className="flex gap-2">
                <input
                  aria-labelledby="upgrade-code"
                  placeholder="Enter code"
                  value={betaCode}
                  onChange={e => setBetaCode(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleBetaCode()}
                  disabled={betaSubmitting}
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                  className={cn(
                    OUTLINE_TILE,
                    'h-12 min-w-0 flex-1 rounded-full px-5 font-mono text-[15px] placeholder:text-foreground/60',
                    'focus-visible:border-foreground focus-visible:outline-none disabled:opacity-50',
                  )}
                />
                <Button
                  variant="edge"
                  size="lg"
                  onClick={handleBetaCode}
                  disabled={betaSubmitting || !betaCode.trim()}
                >
                  {betaSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-label="Redeeming" /> : 'Redeem'}
                </Button>
              </div>
              {betaError && <p role="alert" className="text-[15px] text-answer-incorrect">{betaError}</p>}
            </>
          )}
        </section>
      )}
    </>
  )

  // The one thing to do next, held at the foot: pay a bill, get Pro, or nothing with Pro on.
  const foot: ReactNode = owesPayment ? (
    <div className="flex flex-col gap-2" data-testid="upgrade-payment-failed">
      <p className="text-[15px] leading-normal">{PAYMENT_FAILED}</p>
      {error && <p role="alert" className="text-[15px] text-answer-incorrect">{error}</p>}
      <Button onClick={() => void handleManage()} disabled={waiting} size="main" className="w-full">
        {submitting ? 'Opening…' : 'Manage subscription'}
      </Button>
    </div>
  ) : buying ? (
    <div className="flex flex-col gap-2">
      {error && <p role="alert" className="text-[15px] text-answer-incorrect">{error}</p>}
      <Button
        onClick={handleUpgrade}
        disabled={waiting}
        size="main"
        className="w-full"
        data-testid="upgrade-get-pro"
      >
        {submitting ? (
          <>
            <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
            Opening checkout…
          </>
        ) : hasPass ? 'Get another pass' : user ? 'Get Pro' : 'Sign in to get Pro'}
      </Button>
      <p className="text-center text-[13px]" data-testid="upgrade-terms">{planTerms(plan, renew)} Secure checkout with Stripe.</p>
    </div>
  ) : null

  if (onClose) {
    return (
      // Over the concept reader (56) and the search (60), under the welcome to Pro (70).
      <Popup onClose={onClose} labelledBy={titleId} layer="z-[66]" className="sm:max-w-[760px]">
        <div className="flex flex-col gap-6" style={exam ? examAccentStyle(exam.key) : undefined} data-testid="upgrade">
          {/* Held at the top under the handle, so the way out never scrolls away. */}
          <div className="sticky top-3 z-10 -mx-5 -mb-3 flex items-center gap-2.5 bg-ground px-5 pb-1 sm:-top-6 sm:-mx-6 sm:-mt-6 sm:px-6 sm:pt-4">
            <span className="min-w-0 truncate text-[17px] font-semibold">Actuarial Notes</span>
            {proTag}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              data-testid="upgrade-close"
              className="-mr-2 ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-5 w-5" strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
          {content}
          {foot && <PopupFoot className="border-t border-border">{foot}</PopupFoot>}
        </div>
      </Popup>
    )
  }

  return (
    <div className={cn(GROUND, 'min-h-dvh')} style={exam ? examAccentStyle(exam.key) : undefined} data-testid="upgrade">
      <div className="mx-auto flex min-h-dvh w-full max-w-[460px] flex-col lg:max-w-[760px] lg:pt-6">
        <div className="flex items-center gap-2 pl-2 pr-5 pt-3">
          <Link
            to={back.to}
            state={RESTORE_SCROLL}
            onClick={back.onLinkClick}
            aria-label={backLabel(back)}
            title={backLabel(back)}
            data-testid="upgrade-back"
            className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-full', FOCUS)}
          >
            <ChevronLeft className="h-[22px] w-[22px]" strokeWidth={2.5} aria-hidden="true" />
          </Link>
          <span className="min-w-0 flex-1 truncate text-[17px] font-semibold">Actuarial Notes</span>
          {proTag}
        </div>

        <div className="flex flex-1 flex-col gap-9 px-5 pb-8 pt-5">{content}</div>

        {foot && (
          <div className="sticky bottom-0 z-30 border-t border-border bg-ground px-5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3">
            {foot}
          </div>
        )}
      </div>
    </div>
  )
}
