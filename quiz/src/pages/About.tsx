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
  { part: 'today', name: 'Today', does: 'Your daily session, sized to the time you have. It starts with the questions you got wrong, then new concepts, then concepts due for review.' },
  { part: 'learn', name: 'Learn', does: 'The study guide for your exam. Each learning objective lists its concepts, and each concept has a page with its definition, formula and a worked example.' },
  { part: 'practice', name: 'Practice', does: 'Quizzes, Practice Exams, past papers and flashcards, drawn from the question bank.' },
  { part: 'apply', name: 'Apply', does: 'Actuarial jobs on a map. Projects are in development.' },
]

function What() {
  return (
    <>
      <P>
        Actuarial Notes is a study app for the SOA, CAS and CIA exams. It is built on a set of
        linked notes: each exam’s syllabus broken into its learning objectives, a page for every
        concept on it, a page for each assigned reading, and a bank of practice questions with
        worked solutions.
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
          Levels can also go down. At Level 2 or 3, two misses in a row drop a concept one level.
          Without a right answer, Level 3 drops to Level 2 after {DECAY_DAYS_LEVEL3} days, Level 2
          to Level 1 after {DECAY_DAYS_LEVEL2} more, and Level 1 to Forgotten after {DECAY_DAYS_LEVEL1}{' '}
          more.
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
          You can read and practice without an account. Signing in keeps your progress on every
          device. <Link to="/upgrade" className={LINK}>Pro</Link> paces Today’s Study Plan to your
          exam date and adds Analytics and the daily podcast.
        </P>
      </Part>
      <Part part="ai">
        <P>
          You can also add the notes to Claude or ChatGPT as a connector. The assistant can then
          search them, quiz you and mark your answer against the official solution.{' '}
          <Link to={`${SETTINGS_PATH}#ai`} className={LINK}>AI assistants</Link> in Settings has
          the address.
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
        Actuarial Notes is built by one developer. AI is used to write code, organise the notes
        and review pages.
      </P>
      <ol className="flex flex-col gap-4">
        <Step n={1} title="Official PDFs">
          Questions from past papers and sample sets are read off the SOA’s and CAS’s own PDFs by a
          script, never retyped. Questions whose source is Actuarial Notes are the app’s own, each
          written to a learning objective.
        </Step>
        <Step n={2} title="The notes on GitHub">
          Every concept page, reading page and question is a markdown file in a{' '}
          <a href={VAULT_REPO_URL} target="_blank" rel="noopener noreferrer" className={LINK}>public repository on GitHub</a>.
          AI helps write them, and the fact-check agent reviews them against their sources. You can
          read every page there and see every change made to it.
        </Step>
        <Step n={3} title="The app">
          The app is built from the notes. Its own code is written with AI too, and its tests run on
          every change to it.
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
        Every page and question has a Fact Check. A page or question is labelled “Fact checked”
        only once the content has been checked against a source you can look up: the official exam
        material first, then the syllabus reading.
      </P>
      <FactCheckTable />
      <P>
        A check covers the page as it was. Any edit marks it “Re-check needed” until it is checked
        again. A question
        with a serious open issue is kept out of quizzes until the issue is fixed.
      </P>
      <P>
        If you find a mistake, open Fact Check on the page or question and press Report.
        Reports go into the same record as the checks.
      </P>
      <P>
        An exam marked Beta is usable, with questions and pages still being added and checked.
        In Development means a syllabus outline only, with no practice questions yet.
      </P>
    </>
  )
}

function FactCheckAgent() {
  return (
    <>
      <P>
        Fact checks are run by an AI agent. It is started by hand, on one batch of pages at a time,
        and never runs on a schedule.
      </P>
      <P>
        It starts with what is known to be wrong, then pages edited since they were checked, then
        pages never checked, then checks more than six months old. Within each group, the pages
        that cover more of the syllabus go first.
      </P>
      <P>
        For each page it reads the page, its whole fact-check record and any notes people have left
        on it. A person’s note outranks the agent’s own reading. It also reads the other questions
        converted from the same PDF, since a mistake made in one conversion is often repeated across
        it. Then it goes to the source: the official exam material, then the syllabus reading.
      </P>
      <P>
        For a question with a numerical answer, it works the answer out from scratch before it looks
        at the official solution, then compares the two. Agreeing with the page proves nothing on its
        own: the agent could have made the same mistake.
      </P>
      <P>
        It may make a page say what its source says: correct a number that differs from the official
        PDF, a broken link, a formula that doesn’t display, a typo. It doesn’t decide what is true.
        Where sources disagree, or the right answer is in doubt, it records an issue and leaves the
        page as it is.
      </P>
      <P>
        Everything it finds is added to the page’s record, which is only ever added to. The script
        that writes the record won’t mark a page Fact checked without a cited source, or while a
        serious issue is open. Each run’s changes go in as a pull request on GitHub, never straight
        into the app, and the record is checked again there before they are merged.
      </P>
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
