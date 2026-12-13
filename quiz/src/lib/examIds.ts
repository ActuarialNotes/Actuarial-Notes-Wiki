// Relative, not `@/`-aliased: `lib/seo.ts` imports this into the vite config's
// own Node graph.
import { wikiExamIdToProgressKey } from './wikiParser'

// Canonical mapping between a Question's `exam` label (e.g. "Probability", as
// stored on Question.exam and quiz_sessions.exam) and the short exam id used
// to key concept_mastery, daily_completions and exam_progress rows (e.g. "P").
//
// This map has to cover **every** `exam:` label the question bank actually
// uses. An unmapped label is silently dropped by the mastery write path
// (`upsertMasteryFromResponses` / `computeMasteryTransitions` in quizStore skip
// a question whose exam has no id), so a missing entry means correct answers on
// that exam never level a concept up. `examIds.test.ts` reads the bank and
// fails if a label is missing.

export const EXAM_LABEL_TO_ID: Record<string, string> = {
  'Probability': 'P',
  'Financial Mathematics': 'FM',
  // SRM's bank is the SOA's sample set (`srm-<n>`, sample question n). Unlike
  // P and FM, the SOA's own subject line isn't the label: the bank says
  // "Exam SRM", as the CAS banks name their exam.
  'Exam SRM': 'SRM',
  // FAM's bank is the SOA's two sample sets, each numbered from 1: FAM-S
  // (`fams-<n>`, Topics 1-6) and FAM-L (`faml-<chapter>-<n>`, Topics 7-10,
  // numbered by AMLCR chapter as the SOA numbers them).
  'Exam FAM': 'FAM',
  // ASTAM's bank is written-answer: the SOA's sample set (`astam-<n>`, sample
  // question n) and its released sittings, Spring 2023 on
  // (`astam-<year><s|f>-q<n>`). The Excel-workbook question is left out.
  'Exam ASTAM': 'ASTAM',
  // ALTAM's the same way: its sample set (`altam-<n>`, many of them old MLC and
  // LTAM written-answer questions) and its released sittings, Spring 2023 on.
  'Exam ALTAM': 'ALTAM',
  // PA and ATPA are sat as projects: a written exam on a data set, and a
  // take-home assessment. The SOA releases PA's sittings as projects and one
  // ATPA sample assessment, so each bank is the vault's own questions on the
  // syllabus concepts (`pa-an-001`, `atpa-an-001`, …).
  'Exam PA': 'PA',
  // GI 101's bank is the SOA's curated past exam items: questions from the
  // retired GIRR exam's sittings (`gi101-girr-<year><s|f>-q<n>`), each carrying
  // `originally_exam: Exam GIRR`, filed under the course's objectives.
  'Exam GI 101': 'FSA-GI101',
  'Exam ATPA': 'ATPA',
  'Exam MAS-I': 'MAS-I',
  'Exam MAS-II': 'MAS-II',
  // The three DISC courses. The Institutes sells their sample questions and
  // publishes none, so each bank is the vault's own (`discda-an-001`, …).
  'Exam DISC-DA': 'CAS-DA',
  'Exam DISC-RM': 'CAS-RM',
  'Exam DISC-IA': 'CAS-IA',
  'Exam 5': 'CAS-5',
  // Exam 6 is sat in regional variants that share the `CAS-6` progress key,
  // and two of them have banks: the U.S. one (the CAS's 2012–2019 Exam 6-US
  // papers, `cas6u-*`, converted from Spring 2017 on) and the Canadian one
  // (the 2013–2019 Exam 6-Canada papers). Either label's answers level the
  // shared key. `bankLabelFor` binds each syllabus to its own bank. Exam 6C
  // comes last: `EXAM_ID_TO_LABEL` keeps the last label for a key, and every
  // reader of it that predates 6U's bank expects `CAS-6` → `Exam 6C`.
  'Exam 6U': 'CAS-6',
  'Exam 6C': 'CAS-6',
  'Exam 7': 'CAS-7',
  'Exam 8': 'CAS-8',
  // Exam 9's bank so far is what the syllabus moved there from older papers:
  // the ERM questions of the 2012–2019 Exam 7 papers (CAS moved Brehm's ERM to
  // Exam 9) and the reinsurance and catastrophe questions of the 2012–2019
  // Exam 8 papers, each carrying `originally_exam`.
  'Exam 9': 'CAS-9',
}

export const EXAM_ID_TO_LABEL: Record<string, string> = Object.fromEntries(
  Object.entries(EXAM_LABEL_TO_ID).map(([label, id]) => [id, label])
)

/**
 * Every bank label filed under one progress key: `CAS-6` → Exam 6C and Exam
 * 6U. A store keyed by the label (`quiz_sessions.exam`) has to be read or
 * cleared under all of them, where `EXAM_ID_TO_LABEL` names only one.
 */
export function labelsForExamId(examId: string): string[] {
  return Object.entries(EXAM_LABEL_TO_ID).filter(([, id]) => id === examId).map(([label]) => label)
}

// Exams with tracked quiz history / learning progress, for use in exam-scoped
// data controls (e.g. per-exam history reset).
export const RESETTABLE_EXAMS: Array<{ id: string; label: string }> =
  Object.entries(EXAM_ID_TO_LABEL).map(([id, label]) => ({ id, label }))

// The `exam:` label the question bank — and therefore `quiz_sessions.exam` and
// `Question.exam` — uses for a wiki syllabus.
//
// A syllabus page's `examTopic` is its *subject line* ("Probability",
// "Basic Techniques for Ratemaking and Estimating Claim Liabilities"), which
// happens to equal the bank label for the SOA exams and never does for the CAS
// ones (the bank says "Exam 5", "Exam MAS-I"). Comparing `session.exam` or
// `question.exam` to `examTopic` therefore silently matched nothing on Exam 5 /
// MAS-I / MAS-II — the Study Schedule reported "No quizzes finished yet today"
// on a day that had quizzes. Route every syllabus → bank-label lookup through
// here so the two spellings can't drift apart again.
export function questionExamLabel(syllabus: { examId: string; examTopic: string }): string {
  return bankLabelFor(syllabus) ?? syllabus.examTopic
}

// A bank belongs to one syllabus, and a progress key can be shared by several:
// Exam 6's regional variants are all `CAS-6`, and each bank was sat on one of
// them. Keyed by progress key, then wiki exam id; a variant not listed (6I,
// 6T) has no bank, whatever its key maps to.
const VARIANT_BANK_LABELS: Record<string, Record<string, string>> = {
  'CAS-6': { '6C': 'Exam 6C', '6U': 'Exam 6U' },
}

/** The bank label a syllabus's questions carry, or undefined when it has no bank. */
export function bankLabelFor(syllabus: { examId: string }): string | undefined {
  const key = wikiExamIdToProgressKey(syllabus.examId)
  const variants = VARIANT_BANK_LABELS[key]
  return variants ? variants[syllabus.examId] : EXAM_ID_TO_LABEL[key]
}
