// About, `/you/about`: what Actuarial Notes is, how it works and how it is
// made. Opened from the account menu and from a row on You. Every sentence is
// a claim about the app or the vault, checked against the code and the docs it
// names (the levels against lib/mastery.ts, Fact Check against
// docs/verification.md, the question bank against docs/pdf-question-pipeline.md).
// No list of exams or counts is typed here: they go stale (docs/writing-style.md,
// rule 2).

import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { usePageLabel } from '@/hooks/useBack'
import { DECAY_DAYS_LEVEL1, DECAY_DAYS_LEVEL2, DECAY_DAYS_LEVEL3 } from '@/lib/mastery'
import { VAULT_REPO_URL } from '@/lib/github'
import { SETTINGS_PATH, YOU_PATH } from '@/lib/you'
import { YouScreen } from '@/components/you/rows'

const LINK = 'font-semibold underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3" aria-label={title}>
      <h2 className="text-[20px] font-bold">{title}</h2>
      {children}
    </section>
  )
}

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

export default function About() {
  usePageLabel('About')
  return (
    <YouScreen title="About" way="back" to={YOU_PATH} label="You" testId="about">
      <div className="flex flex-col gap-8 px-5 pb-12 pt-3">
        <Section title="What Actuarial Notes is">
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
        </Section>

        <Section title="How it works">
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
        </Section>

        <Section title="How it’s made">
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
            script, never retyped. Questions whose source
            is Actuarial Notes are the app’s own, each written to a learning objective.
          </P>
        </Section>

        <Section title="How it’s checked">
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
        </Section>

        <P>
          This is study material, not professional actuarial advice. The official syllabus and its
          readings have the final say.
        </P>
      </div>
    </YouScreen>
  )
}
