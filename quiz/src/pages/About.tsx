// About, `/you/about`: an index of four pages (lib/about.ts), each at
// `/you/about/<page>` with a picture over its words. Opened from the account
// menu and from a row on You. Every sentence is a claim about the app or the
// vault, checked against the code and the docs it names (the levels against
// lib/mastery.ts, Fact Check against docs/verification.md, the question bank
// against docs/pdf-question-pipeline.md, the fact-check agent against
// docs/validation-agent.md). No list of exams or counts is typed
// here: they go stale (docs/writing-style.md, rule 2). The fact-check table's
// numbers are counted off the vault at build time (`virtual:fact-check-coverage`).

import { useLayoutEffect, type ReactElement, type ReactNode } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { usePageLabel } from '@/hooks/useBack'
import { ABOUT_SECTIONS, LEVELS_ANCHOR, aboutPath, aboutSection, nextAboutSection, type AboutSectionId } from '@/lib/about'
import { DECAY_DAYS_LEVEL1, DECAY_DAYS_LEVEL2, DECAY_DAYS_LEVEL3 } from '@/lib/mastery'
import { VAULT_REPO_URL } from '@/lib/github'
import { SETTINGS_PATH, YOU_PATH } from '@/lib/you'
import { Row, YouScreen } from '@/components/you/rows'
import factCheckCoverage from 'virtual:fact-check-coverage'
import { checkedPercent, coverageTotal } from '@/lib/factCheckCoverage'
import { AboutVisual, HowItWorksIcon, type HowItWorksPart } from '@/components/about/AboutVisuals'

const LINK = 'rounded-sm font-semibold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function P({ children }: { children: ReactNode }) {
  return <p className="text-[16px] leading-relaxed">{children}</p>
}

/** The four places, in the order the navigation draws them. */
const PLACES: readonly { part: HowItWorksPart; name: string; does: string }[] = [
  { part: 'today', name: 'Today', does: 'Your daily session, sized to the time you have. You start with the questions you got wrong, then learn new concepts, then review the ones that are due.' },
  { part: 'learn', name: 'Learn', does: 'The study guide for your exam. Pick a learning objective to see its concepts, then open one for its definition, formula and a worked example.' },
  { part: 'practice', name: 'Practice', does: 'Quizzes, Practice Exams, past papers and flashcards.' },
  { part: 'apply', name: 'Apply', does: 'Actuarial jobs on a map. Projects are coming soon.' },
]

function What() {
  return (
    <>
      <P>
        Actuarial Notes is a study app for the SOA, CAS and CIA exams. Each exam’s syllabus is
        broken into its learning objectives. You can open the concepts under an objective, see
        which readings are assigned, and practice on questions with worked solutions.
      </P>
      <P>
        It is written for candidates studying for exams, and for working actuaries who want a
        sourced reference for actuarial concepts.
      </P>
    </>
  )
}

/** One section of How it works: its small picture beside its words. */
function Part({ part, children }: { part: HowItWorksPart; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <HowItWorksIcon part={part} />
      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

function HowItWorks() {
  return (
    <div className="flex flex-col gap-5">
      <dl className="flex flex-col gap-5">
        {PLACES.map(p => (
          <Part key={p.name} part={p.part}>
            <dt className="text-[16px] font-bold">{p.name}</dt>
            <dd className="text-[16px] leading-relaxed">{p.does}</dd>
          </Part>
        ))}
      </dl>
      <div id={LEVELS_ANCHOR} className="scroll-mt-20">
      <Part part="levels">
        <div className="flex flex-col gap-3">
        <P>
          Each concept has a level, and you move up by earning points: 1 for Level 1, 2 for Level 2
          and 3 for Level 3. Get a question about the concept right and you earn 1 point. A question
          that only uses it is usually worth ½. A partly right answer earns its share, rounded to the
          nearest half: 7 marks out of 8 earn 1 point, and 4 out of 8 earn ½.
        </P>
        <P>
          You can go up one level a day on each concept. If you earn enough points for the next level
          on the same day, get another question right on a later day to reach it.
        </P>
        <P>
          You can also lose a level. At Level 2 or 3, two misses in a row on a concept take you
          down one.
        </P>
        <P>
          You lose levels with time too. If you go {DECAY_DAYS_LEVEL3} days without a right answer on
          a Level 3 concept, you drop to Level 2. After {DECAY_DAYS_LEVEL2} more days you drop to
          Level 1, and after {DECAY_DAYS_LEVEL1} more the concept is Forgotten.
        </P>
        <P>
          The Syllabus figure on Today adds up your levels across the syllabus, weighted the
          way the exam weights it. 100% means every concept is at Level 3.
        </P>
        </div>
      </Part>
      </div>
      <Part part="account">
        <P>
          You can read and practice without an account. Create one to see your progress on every
          device. <Link to="/upgrade" className={LINK}>Pro</Link> gives you Today’s Study Plan,
          paced to your exam date, with Analytics and the daily podcast.
        </P>
      </Part>
      <Part part="ai">
        <P>
          You can also add the notes to Claude or ChatGPT, and ask it to search them, quiz you and
          mark your answer against the official solution. To set it up, open{' '}
          <Link to={`${SETTINGS_PATH}#ai`} className={LINK}>AI assistants</Link> in Settings.
        </P>
      </Part>
    </div>
  )
}

/** One numbered step of a page, its number drawn as the picture draws it. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-foreground text-[14px] font-bold text-background">{n}</span>
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-[16px] font-bold">{title}</h2>
        <p className="text-[16px] leading-relaxed">{children}</p>
      </div>
    </li>
  )
}

function HowItsMade() {
  return (
    <>
      <P>
        Actuarial Notes is built by one developer, who uses AI to write code, organise the notes
        and review pages.
      </P>
      <ol className="flex flex-col gap-4">
        <Step n={1} title="Official PDFs">
          Questions from past papers and sample sets are copied by a script from the files the SOA,
          CAS and CIA publish. If a question’s source is Actuarial Notes, it was written for the
          app, to test one of the exam’s learning objectives.
        </Step>
        <Step n={2} title="The notes on GitHub">
          You can read every concept page, reading page and question, and see every change made to
          them, in a{' '}
          <a href={VAULT_REPO_URL} target="_blank" rel="noopener noreferrer" className={LINK}>public repository on GitHub</a>.
          AI helps write them. The fact-check agent then checks them against their sources, and{' '}
          <Link to={aboutPath('how-its-checked')} className={LINK}>How it’s checked</Link> shows how
          many are done.
        </Step>
        <Step n={3} title="The app">
          The app is built from those notes. AI helps write its code too, and automated tests run on
          every change.
        </Step>
      </ol>
    </>
  )
}

const COUNT = new Intl.NumberFormat('en-US')

/** How much of the vault is fact checked, by kind, as the last build counted it. */
function FactCheckTable() {
  const total = coverageTotal(factCheckCoverage)
  const rows = [...factCheckCoverage.map(r => ({ ...r, key: r.kind })), { ...total, key: 'total', label: 'Total' }]
  const num = 'px-2 py-2.5 text-right align-top tabular-nums'
  const head = 'px-2 py-2 text-right align-bottom font-semibold'
  return (
    <div className="rounded-xl border border-border" data-testid="fact-check-coverage">
      <table className="w-full text-[14px]">
        <caption className="sr-only">How much of the wiki has been fact checked</caption>
        <thead>
          <tr className="text-left text-[12px] leading-tight text-muted-foreground">
            <th scope="col" className="py-2 pl-3 pr-2 align-bottom font-semibold">Content</th>
            <th scope="col" className={head}>Fact checked</th>
            <th scope="col" className={head}>Re-check needed</th>
            <th scope="col" className={`${head} pr-3`}>Not checked</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.key} className={r.key === 'total' ? 'border-t border-border font-semibold' : 'border-t border-border'}>
              <th scope="row" className="py-2.5 pl-3 pr-2 text-left align-top font-semibold">
                <span className="block">{r.label}</span>
                <span className="block text-[12px] font-normal tabular-nums text-muted-foreground">{COUNT.format(r.total)}</span>
              </th>
              <td className={num}>
                <span className="block">{COUNT.format(r.checked)}</span>
                <span className="block text-[12px] font-normal text-muted-foreground">{checkedPercent(r)}%</span>
              </td>
              <td className={num}>{COUNT.format(r.recheck)}</td>
              <td className={`${num} pr-3`}>{COUNT.format(r.unchecked)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function HowItsChecked() {
  return (
    <>
      <P>
        Open Fact Check on any page or question to see whether it has been checked. “Fact checked”
        means it was checked against a source you can look up: the official exam material first,
        then the syllabus reading.
      </P>
      <FactCheckTable />
      <P>
        A check only covers the page as it was that day. If the page is edited, you’ll see “Re-check
        needed” until it’s checked again.
      </P>
      <P>
        You won’t get a question with a serious open issue in a quiz until the issue is fixed.
      </P>
      <P>
        If you find a mistake, open Fact Check on the page or question and press Report. We’ll
        reply by email, and your report stays private unless you choose to publish it.
      </P>
      <P>
        You can study from an exam marked Beta now. Its pages and questions are still being added
        and checked.
      </P>
      <P>
        An exam marked In Development isn’t ready to study from. You can read its syllabus, but many
        of its pages and questions are missing or haven’t been checked.
      </P>
    </>
  )
}

function FactCheckAgent() {
  return (
    <>
      <P>
        Fact checks are run by an AI agent. We start each run by hand, on a few pages at a time.
      </P>
      <ol className="flex flex-col gap-4">
        <Step n={1} title="Pick the pages">
          Pages with a known issue go first, then pages edited since they were checked, then pages
          never checked, then checks more than six months old. Within each group, the topics worth
          more of the exam go first.
        </Step>
        <Step n={2} title="Read the page and its record">
          The agent reads the page, every earlier check of it and any notes people have left. If a
          person’s note disagrees with the agent, the note wins. It also reads other questions copied
          from the same PDF, because a copying mistake in one is often in the others.
        </Step>
        <Step n={3} title="Check against the source">
          It checks the page against the official exam material, then the syllabus reading. If a
          question has a numerical answer, the agent works it out before looking at the official
          solution, then compares the two.
        </Step>
        <Step n={4} title="Fix, or record an issue">
          It corrects a number that differs from the official PDF, a broken link, a formula that
          doesn’t display or a typo. If sources disagree, or the right answer is in doubt, it records
          an issue and leaves the page as it is.
        </Step>
        <Step n={5} title="Pull request">
          The changes go to GitHub as a pull request, a proposed change that isn’t in the app until
          it’s merged. A page can’t be marked Fact checked without a cited source, or while a serious
          issue is open. Earlier entries in its record are never edited or deleted.
        </Step>
      </ol>
    </>
  )
}

const BODIES: Record<AboutSectionId, () => ReactElement> = {
  'what': What,
  'how-it-works': HowItWorks,
  'how-its-made': HowItsMade,
  'how-its-checked': HowItsChecked,
  'fact-check-agent': FactCheckAgent,
}

function AboutIndex() {
  usePageLabel('About')
  return (
    <YouScreen title="About" way="back" to={YOU_PATH} label="You" testId="about">
      <div className="flex flex-col gap-6 px-5 pb-12 pt-3">
        <nav aria-label="About" className="flex flex-col divide-y divide-border">
          {ABOUT_SECTIONS.map(s => (
            <Row key={s.id} label={s.title} to={aboutPath(s.id)} testId={`about-${s.id}`} />
          ))}
        </nav>
      </div>
    </YouScreen>
  )
}

function AboutPage({ id, title }: { id: AboutSectionId; title: string }) {
  usePageLabel(title)
  const Body = BODIES[id]
  const next = nextAboutSection(id)
  // A link to one part of the page (`#levels`) opens on it.
  const { hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])
  return (
    <YouScreen title={title} way="back" to={aboutPath()} label="About" testId={`about-page-${id}`}>
      <div className="flex flex-col gap-6 px-5 pb-12 pt-4">
        <AboutVisual id={id} />
        <div className="flex flex-col gap-3">
          <Body />
        </div>
        {next && (
          <div className="border-t border-border">
            <Row label={next.title} to={aboutPath(next.id)} testId="about-next" />
          </div>
        )}
      </div>
    </YouScreen>
  )
}

export default function About() {
  const { section } = useParams<{ section?: string }>()
  if (section === undefined) return <AboutIndex />
  const page = aboutSection(section)
  if (!page) return <Navigate to={aboutPath()} replace />
  return <AboutPage key={page.id} id={page.id} title={page.title} />
}
