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
  'Exam ATPA': 'ATPA',
  'Exam MAS-I': 'MAS-I',
  'Exam MAS-II': 'MAS-II',
  // The three DISC courses. The Institutes sells their sample questions and
  // publishes none, so each bank is the vault's own (`discda-an-001`, …).
  'Exam DISC-DA': 'CAS-DA',
  'Exam DISC-RM': 'CAS-RM',
  'Exam DISC-IA': 'CAS-IA',
  'Exam 5': 'CAS-5',
  // The CAS publishes no PCPA questions: its bank is other exams' questions on
  // its concepts (lib/sharedQuestions.ts) and the vault's own (`pcpa-an-001`, …).
  'Exam PCPA': 'CAS-PCPA',
  // Exam 6 is sat in regional variants that share the `CAS-6` progress key,
  // and three of them have banks: the international one (the CAS's
  // sample questions, `cas6i-sample-*`), the U.S. one (the CAS's 2012–2019 Exam 6-US
  // papers, `cas6u-*`, converted from Spring 2017 on) and the Canadian one
  // (the 2013–2019 Exam 6-Canada papers). Any label's answers level the
  // shared key. `bankLabelFor` binds each syllabus to its own bank. Exam 6C
  // comes last: `EXAM_ID_TO_LABEL` keeps the last label for a key, and every
  // reader of it that predates 6U's bank expects `CAS-6` → `Exam 6C`.
  'Exam 6I': 'CAS-6',
  'Exam 6U': 'CAS-6',
  'Exam 6C': 'CAS-6',
  'Exam 7': 'CAS-7',
  'Exam 8': 'CAS-8',
  // Exam 9's bank so far is what the syllabus moved there from older papers:
  // the ERM questions of the 2012–2019 Exam 7 papers (CAS moved Brehm's ERM to
  // Exam 9) and the reinsurance and catastrophe questions of the 2012–2019
  // Exam 8 papers, each carrying `originally_exam`.
  'Exam 9': 'CAS-9',
  // The CIA's FCIA exams, from the papers the CIA publishes with its
  // participants' sample solutions (`cia-f1pc-2025s-q1`, …).
  'Exam F1PC': 'CIA-F1PC',
  'Exam F2PC': 'CIA-F2PC',
  'Exam F3PC': 'CIA-F3PC',
  'Exam F1FIE': 'CIA-F1FIE',
  'Exam F2FIE': 'CIA-F2FIE',
  'Exam F3FIE': 'CIA-F3FIE',
  'Exam F1GB': 'CIA-F1GB',
  'Exam F2GB': 'CIA-F2GB',
  'Exam F3GB': 'CIA-F3GB',
  'Exam F1ILA': 'CIA-F1ILA',
  'Exam F2ILA': 'CIA-F2ILA',
  'Exam F3ILA': 'CIA-F3ILA',
  'Exam F1RET': 'CIA-F1RET',
  'Exam F2RET': 'CIA-F2RET',
  'Exam F3RET': 'CIA-F3RET',
  'Exam ACIA-CAPSTONE': 'CIA-ACIA-CAPSTONE',
  // The SOA's fellowship courses, from its curated past exam items: old
  // fellowship questions the SOA filed under each new course's objectives
  // (`gi101-girr-2021f-q6`, …), each carrying `originally_exam`. GH 201 and
  // ILA 201 are sat in regional variants that share a key, bound to their own
  // banks by `bankLabelFor`; the U.S. one comes last, as Exam 6C does.
  'Exam CFE-101': 'FSA-CFE101',
  'Exam CFE-201': 'FSA-CFE201',
  'Exam CP-311': 'FSA-CP311',
  'Exam CP-312': 'FSA-CP312',
  'Exam CP-321': 'FSA-CP321',
  'Exam CP-341': 'FSA-CP341',
  'Exam CP-351': 'FSA-CP351',
  'Exam GH-101': 'FSA-GH101',
  'Exam GH-201C': 'FSA-GH201',
  'Exam GH-201U': 'FSA-GH201',
  'Exam GH-301': 'FSA-GH301',
  'Exam GI-101': 'FSA-GI101',
  'Exam GI-201': 'FSA-GI201',
  'Exam GI-301': 'FSA-GI301',
  'Exam GI-302': 'FSA-GI302',
  'Exam ILA-101': 'FSA-ILA101',
  'Exam ILA-201I': 'FSA-ILA201',
  'Exam ILA-201U': 'FSA-ILA201',
  'Exam INV-101': 'FSA-INV101',
  'Exam INV-201': 'FSA-INV201',
  'Exam RET-101': 'FSA-RET101',
  'Exam RET-201': 'FSA-RET201',
  'Exam RET-301': 'FSA-RET301',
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
// them. Keyed by progress key, then wiki exam id; a variant not listed (6T)
// has no bank, whatever its key maps to.
const VARIANT_BANK_LABELS: Record<string, Record<string, string>> = {
  'CAS-6': { '6C': 'Exam 6C', '6U': 'Exam 6U', '6I': 'Exam 6I' },
  'FSA-GH201': { 'GH-201C': 'Exam GH-201C', 'GH-201U': 'Exam GH-201U' },
  'FSA-ILA201': { 'ILA-201I': 'Exam ILA-201I', 'ILA-201U': 'Exam ILA-201U' },
}

/** The bank label a syllabus's questions carry, or undefined when it has no bank. */
export function bankLabelFor(syllabus: { examId: string }): string | undefined {
  const key = wikiExamIdToProgressKey(syllabus.examId)
  const variants = VARIANT_BANK_LABELS[key]
  return variants ? variants[syllabus.examId] : EXAM_ID_TO_LABEL[key]
}
