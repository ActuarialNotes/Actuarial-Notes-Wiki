// About, `/you/about`: an index of four pages (lib/about.ts), each at
// `/you/about/<page>` with a picture over its words. Opened from the account
// menu and from a row on You. Every sentence is a claim about the app or the
// vault, checked against the code and the docs it names (the levels against
// lib/mastery.ts, Fact Check against docs/verification.md, the question bank
// against docs/pdf-question-pipeline.md). No list of exams or counts is typed
// here: they go stale (docs/writing-style.md, rule 2).

import type { ReactElement, ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { usePageLabel } from '@/hooks/useBack'
import { ABOUT_SECTIONS, aboutPath, aboutSection, nextAboutSection, type AboutSectionId } from '@/lib/about'
import { DECAY_DAYS_LEVEL1, DECAY_DAYS_LEVEL2, DECAY_DAYS_LEVEL3 } from '@/lib/mastery'
import { VAULT_REPO_URL } from '@/lib/github'
import { SETTINGS_PATH, YOU_PATH } from '@/lib/you'
import { Row, YouScreen } from '@/components/you/rows'
import { AboutVisual } from '@/components/about/AboutVisuals'

const LINK = 'rounded-sm font-semibold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

function P({ children }: { children: ReactNode }) {
  return <p className="text-[16px] leading-relaxed">{children}</p>
}

/** The four places, in the order the navigation draws them. */
const PLACES: readonly { name: string; does: string }[] = [
  { name: 'Today', does: 'Your daily session, sized to the time you have. It starts with the questions you got wrong, then new concepts, then concepts due for review.' },
  { name: 'Learn', does: 'The study guide for your exam. Each learning objective lists its concepts, and each concept has a page with its definition, formula and a worked example.' },
  { name: 'Practice', does: 'Quizzes, Practice Exams, past papers and flashcards, drawn from the question bank.' },
  { name: 'Apply', does: 'Projects, calculators and published tables, for using the material the way the work does.' },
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
        It is written for candidates working through the exams, and for actuaries who want a
        sourced reference to material they last studied years ago.
      </P>
    </>
  )
}

function HowItWorks() {
  return (
    <>
      <P>The app has four places, in the order you study:</P>
      <dl className="flex flex-col gap-3">
        {PLACES.map(p => (
          <div key={p.name}>
            <dt className="text-[16px] font-bold">{p.name}</dt>
            <dd className="text-[16px] leading-relaxed">{p.does}</dd>
          </div>
        ))}
      </dl>
      <P>
        Every concept has a level. Your first correct answer on it takes it to Level 1, a second
        to Level 2 and a third to Level 3, one level a day at most. A concept you leave alone
        slips back: Level 3 drops after {DECAY_DAYS_LEVEL3} days without a correct answer,
        Level 2 after {DECAY_DAYS_LEVEL2} more and Level 1 to Forgotten after {DECAY_DAYS_LEVEL1}{' '}
        more. The Syllabus figure on Today adds up your levels across the syllabus, weighted the
        way the exam weights it. 100% means every concept is at Level 3.
      </P>
      <P>
        You can read and practice without an account. Signing in keeps your progress on every
        device. <Link to="/upgrade" className={LINK}>Pro</Link> paces Today’s Study Plan to your
        exam date and adds Analytics and the daily podcast.
      </P>
      <P>
        You can also add the notes to Claude or ChatGPT as a connector. The assistant can then
        search them, quiz you and mark your answer against the official solution.{' '}
        <Link to={`${SETTINGS_PATH}#ai`} className={LINK}>AI assistants</Link> in Settings has
        the address.
      </P>
    </>
  )
}

function HowItsMade() {
  return (
    <>
      <P>
        Actuarial Notes is built by one developer. AI is used to write code, organise the notes
        and review pages, and no page is published 100% AI-written without a person reviewing it.
      </P>
      <P>
        The notes are markdown files in a{' '}
        <a href={VAULT_REPO_URL} target="_blank" rel="noopener noreferrer" className={LINK}>public repository on GitHub</a>,
        and the app is built from them. You can read every page there, and see every change
        made to it.
      </P>
      <P>
        Questions from past papers and sample sets are read off the SOA’s and CAS’s own PDFs by
        script, never retyped. Questions whose source is Actuarial Notes are the app’s own, each
        written to a learning objective.
      </P>
    </>
  )
}

function HowItsChecked() {
  return (
    <>
      <P>
        Every page and question has a Fact Check. It reads Fact checked only once the content has
        been checked against a source you can look up: the official exam material first, then the
        syllabus reading. An AI’s reasoning can find a mistake, but it can’t mark a page checked.
      </P>
      <P>
        A check covers the page as it was. Any edit sends it back to be checked again. A question
        with a serious open issue is kept out of quizzes until the issue is fixed.
      </P>
      <P>
        If you find a mistake, open Fact Check on the page or question and choose Report an
        issue. Reports go into the same record as the checks.
      </P>
      <P>
        An exam marked Beta is usable, with questions and pages still being added and checked.
        In Development means a syllabus outline only, with no practice questions yet.
      </P>
    </>
  )
}

const BODIES: Record<AboutSectionId, () => ReactElement> = {
  'what': What,
  'how-it-works': HowItWorks,
  'how-its-made': HowItsMade,
  'how-its-checked': HowItsChecked,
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
        <P>
          This is study material, not professional actuarial advice. The official syllabus and its
          readings have the final say.
        </P>
      </div>
    </YouScreen>
  )
}

function AboutPage({ id, title }: { id: AboutSectionId; title: string }) {
  usePageLabel(title)
  const Body = BODIES[id]
  const next = nextAboutSection(id)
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
