import type { ItemStatus } from '@/data/tracks'

// How far along an exam's material is — the one definition of "is this exam
// ready to study from?", keyed by the exam_progress key used everywhere else
// (`P`, `FM`, `MAS-I`, `CAS-5`, `CAS-7`, … — see `wikiExamIdToProgressKey`).
//
// Three states:
//   'ready'       — a mature syllabus page plus a full question bank, all of it
//                   fact checked and every question answerable from its pages:
//                   every gate of `scripts/publication_readiness.py` passes.
//                   Exam P, since 2026-12-19, Exam FM, since
//                   2026-12-26, and MAS-I, since 2027-01-02. The twelve that were (P, FM, FAM,
//                   SRM, MAS-I, MAS-II, the three DISCs and Exams 5, 7 and 9)
//                   went back to beta on 2026-12-07: the concept pages
//                   rewritten since 2026-11-06 lost their fact checks (G4) and
//                   the quotes the answerability record leans on (G8).
//   'beta'        — usable, still being filled out (the rest: Exams
//                   6C, 6U and 8 — their banks converted from the released
//                   papers — 6I, from the CAS's sample workbooks and borrowed
//                   questions, FAM and SRM, from the SOA's sample sets, ALTAM and
//                   ASTAM from their sample sets and released papers,
//                   PA, ATPA and PCPA, and twenty-one fellowship exams:
//                   CFE 101, CFE 201, CP 311, CP 312, CP 321, CP 341, CP 351, GH 101, GH 201, GH 301, GI 101, GI 201,
//                   GI 301, GI 302, ILA 101, ILA 201, INV 101, INV 201, RET 101, RET 201 and RET 301)
//   'development' — syllabus scaffolding only: no question bank, concept
//                   pages mostly unwritten. Not something a candidate can
//                   study from yet (Exam 6T, the other fellowship
//                   exams, the CIA's ACIA and FCIA exams and modules, and the
//                   non-exam requirements — VEE, the modules and the
//                   professionalism courses).
//
// An exam moves up when `scripts/publication_readiness.py --check` says so:
// development → beta on the beta bar (`--check-beta`: every objective covered,
// three questions a concept, page and bank fact checked); beta → ready once all of it is fact checked
// and every question is answerable from its pages (docs/content-plan.md).
//
// Surfaces read this rather than re-deriving "not P and not FM" locally: the
// exam rows on the Study Guides and Quiz tabs (`components/ExamRow.tsx`, its
// status tag) and the exam page's status banner (`pages/wiki/WikiExam.tsx` →
// `WikiFloatingSearch`).
export type ExamStatus = 'ready' | 'beta' | 'development'

/** Exams whose material is finished enough to carry no status label at all: each passes all eight
 * gates of `publication_readiness.py --check`. The twelve ready exams went back to beta on 2026-12-07 on G4
 * and G8 (docs/roadmap.md, Lane 3); each comes back once `--check` passes again, Exam P first on 2026-12-19, then Exam FM on 2026-12-26 and MAS-I on 2027-01-02. */
const READY_EXAMS = new Set<string>(['P', 'FM', 'MAS-I'])

/**
 * Exams that exist only as a syllabus outline so far. Greyed out wherever they
 * are listed — they are visible so candidates can see what is coming, not
 * because they are usable.
 */
// (The three DISCs left this set once their pages were
// written section by section and their banks — the vault's own questions,
// since The Institutes publishes none — covered every concept.)
// SRM left this set once the SOA's sample set was converted into its bank and
// five of the vault's own questions covered the concepts the set doesn't;
// FAM the same way, from its two sets (FAM-S and FAM-L) and six of the
// vault's own; ASTAM from its written-answer sample set and its seven released
// sittings (Spring 2023 to Spring 2026), and two of the vault's own; ALTAM from
// its sample set and seven sittings alone.
// PA and the ATPA assessment left it once their banks, the vault's own
// questions (the SOA publishes their practice as projects), covered every
// concept on their syllabi.
// The FSA courses have pages transcribed from their syllabi by the syllabus
// pipeline (docs/syllabus-pipeline.md) and banks of the SOA's curated questions
// and released papers. Each leaves this set when it passes the beta bar
// (`publication_readiness.py --check-beta`), as
// CFE 101, CFE 201, CP 311, CP 312, CP 321, CP 341, CP 351, GH 101, GH 201, GH 301, GI 101, GI 201,
// GI 301, GI 302, ILA 101, ILA 201, INV 101, INV 201, RET 101, RET 201 and RET 301 have.
// The non-exam requirements — the three VEEs, the SOA's e-learning modules
// (PAF, ASF, FAP, DMAC), and the professionalism courses (the SOA's APC and FAC,
// the CAS's Course on Professionalism, keyed `CAS-APC`) — have pages transcribed
// from what the bodies publish about them, and no questions: there is nothing
// here to study them from yet.
const IN_DEVELOPMENT_EXAMS = new Set([
  'VEE-MS', 'VEE-ECON', 'VEE-AF',
  'PAF', 'ASF', 'FAP', 'APC', 'FSA-DMAC', 'FSA-FAC', 'CAS-APC',

  // The CIA's own pathway: the ACIA modules and Capstone Exam, and each FCIA track's two modules
  // and three exams (F3BNK the banking option for F3FIE) — pages transcribed
  // from the CIA's syllabi by the same pipeline. F1PC, F2PC, F3PC, F1ILA, F2ILA, F3ILA, F1GB, F2GB, F3GB, F1RET, F2RET, F3RET, F1FIE, F2FIE and the Capstone have left
  // it, each with a solved paper, the vault's own questions and shared ones.
  'CIA-ACIA-M1', 'CIA-ACIA-M2',
  'CIA-PC-M1', 'CIA-PC-M2',
  'CIA-ILA-M1', 'CIA-ILA-M2',
  'CIA-GB-M1', 'CIA-GB-M2',
  'CIA-RET-M1', 'CIA-RET-M2',
  'CIA-FIE-M1', 'CIA-FIE-M2', 'CIA-F3FIE', 'CIA-F3BNK',
])

/**
 * Variants of a shared progress key whose material lags the rest of the key.
 * Exam 6 is sat in regional variants that share `CAS-6`: 6C has its bank (the
 * Fall 2013–Fall 2019 Exam 6-Canada papers) and is beta, and so is 6I
 * (International) and 6U (United States). 6T (Taipei, credited
 * from the AICT's own exams) is still a syllabus outline. Keyed by the page's own exam id — the ids
 * `bankLabelFor` in `lib/examIds.ts` and `LOCALIZED_EXAM_VARIANT_IDS` use.
 */
const IN_DEVELOPMENT_VARIANTS: Record<string, ReadonlySet<string>> = {
  'CAS-6': new Set(['6T']),
}

/**
 * `examId` is the exam page's own id (`6C`, `6T`) where a surface knows which
 * page it is drawing. Without one a shared key reads as its furthest-along
 * variant — `CAS-6` is beta, since 6C can be studied.
 */
export function examStatus(progressKey: string | null | undefined, examId?: string | null): ExamStatus {
  if (!progressKey) return 'beta'
  if (READY_EXAMS.has(progressKey)) return 'ready'
  if (IN_DEVELOPMENT_EXAMS.has(progressKey)) return 'development'
  if (examId && IN_DEVELOPMENT_VARIANTS[progressKey]?.has(examId)) return 'development'
  return 'beta'
}

/** True for the exams that are still scaffolding (Exam 6T, the CIA's modules, the non-exam requirements). */
export function isExamInDevelopment(progressKey: string | null | undefined, examId?: string | null): boolean {
  return examStatus(progressKey, examId) === 'development'
}

/** True for the exams that are usable but still being filled out. */
export function isExamBeta(progressKey: string | null | undefined, examId?: string | null): boolean {
  return examStatus(progressKey, examId) === 'beta'
}

/** Label shown on the status pill / banner, or null when there is nothing to say. */
export const EXAM_STATUS_LABEL: Record<ExamStatus, string | null> = {
  ready: null,
  beta: 'Beta',
  development: 'In Development',
}

/**
 * What a status means, point by point: the Quiz screen's status line unfolds
 * them and the study guide's Beta sheet and the screen before a Beta exam is added list
 * them (`BetaExamDetails`), which draws each one's icon by its `id`.
 */
export const EXAM_STATUS_POINTS = {
  beta: [
    { id: 'checks', label: 'Not everything is fact checked yet', detail: 'Each page and question has a Fact Check that says whether it has been checked against its source.' },
    { id: 'more', label: 'More is on the way', detail: 'Concept pages, readings and questions are still being written for parts of the syllabus.' },
    { id: 'leaves', label: 'When it leaves Beta', detail: 'When every page is written and checked, and every concept has a question.' },
    { id: 'mistake', label: 'Found a mistake?', detail: 'Open Fact Check on the page or question and press Report.' },
  ],
  development: [
    { id: 'outline', label: 'Syllabus outline only', detail: 'The learning objectives and readings are listed. Concept pages are still being written.' },
    { id: 'questions', label: 'No practice questions yet', detail: 'Questions are added once the concept pages they are tagged with exist.' },
  ],
} as const satisfies Record<Exclude<ExamStatus, 'ready'>, readonly { id: string; label: string; detail: string }[]>

/**
 * What the end of a credential-path row offers.
 *
 *   'add'  — nothing started and there is material to study: the Add button,
 *            which marks the exam in progress and opens the study-plan wizard
 *   'plan' — being studied: set or change the exam date
 *   'none' — nothing to offer, for one of two reasons the row states itself.
 *            Either the material isn't there ("In development" / "Not covered
 *            yet"), or the exam is passed — and a passed exam is struck
 *            through, so offering to add it read as "start studying the exam
 *            you just ticked off". Un-tick the dot and 'add' comes back.
 *
 * `canStudy` is `examStatus` above reduced to a yes/no: 'ready' or 'beta'.
 */
export type ExamRowAction = 'add' | 'plan' | 'none'

export function examRowAction(status: ItemStatus, canStudy: boolean): ExamRowAction {
  if (!canStudy) return 'none'
  if (status === 'in_progress') return 'plan'
  return status === 'not_started' ? 'add' : 'none'
}
