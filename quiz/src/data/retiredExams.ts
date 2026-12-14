/**
 * **Retired exams** and what they count for today: the SOA's and the CAS's
 * transition rules, one row per old exam, for the route finder's "Passed an
 * exam that's been retired?" (roadmap L36).
 *
 * ── Rules for this file ─────────────────────────────────────────────────────
 * The rule of `examCredits.ts`: **transcribed from the body's own page, never
 * constructed**. `name`, `current` and `notes` are the page's words. What is
 * ours is `grants`, the reading of `current` onto `data/tracks.ts` ids, so
 * the app can count it; a row whose page offers a choice, or no credit, grants
 * nothing and says so in `current`. A row that maps an exam onto itself under
 * the same name (P, FM, SRM, PA) is left out: it is not a retired exam.
 * `retiredExams.test.ts` holds every id to `tracks.ts` and every row to a source.
 */

import type { CreditSource } from './examCredits'

const READ = '2026-12-12'

export const RETIRED_SOURCES = {
  soa: {
    label: 'SOA: Main Transition Rules (revised November 1, 2024)',
    url: 'https://www.soa.org/education/general-info/edu-transition-resources/charts/',
    checked: READ,
  },
  cas: {
    label: 'CAS: Transition Rules',
    url: 'https://www.casact.org/exams-admissions/transition-rules',
    checked: READ,
  },
  casOther: {
    label: 'CAS: Members of Other Actuarial Organizations',
    url: 'https://www.casact.org/exams-admissions/waiver-policy/members-other-actuarial-organizations',
    checked: '2026-12-14',
  },
} satisfies Record<string, CreditSource>

export interface RetiredExam {
  id: string
  body: 'SOA' | 'CAS'
  /** The short code a candidate knows it by. */
  code: string
  /** The page's name for it. */
  name: string
  /** The page's table it is in. */
  table: string
  /** What the page says it counts for today, in its words. */
  current: string
  /** The `data/tracks.ts` ids that credit is for. Empty when the page names a choice or no credit. */
  grants: string[]
  /** Half of Exam FAM: the full exam needs both halves (`RETIRED_COMBOS`). */
  half?: 'FAM-L' | 'FAM-S'
  /** The page's footnotes and conditions for the row, in its words. */
  notes?: string[]
  /**
   * Another body's exam the CAS waives, not one of its own retired exams: the
   * body that set it. Its `body` is the CAS, whose page grants the credit.
   */
  from?: 'IFoA'
  source: CreditSource
}

// The SOA's footnotes, as the page numbers them under each table.
const ATPA_NOTE =
  'This credit was earned via a transition to Exam IFM. While the ATPA requirement is deemed to have been met, this credit cannot be applied to earn the Data Science for Actuaries micro-credential.'
const FAM_NOTE =
  'Candidates with FAM-L credit must pass or have transition credit for FAM-S by July 2024, else this credit is lost. Candidates with FAM-S credit must pass or have transition credit for FAM-L by July 2024, else credit is lost. Candidates with both FAM-L and FAM-S have credit for the full FAM exam.'
const MODULES_NOTE =
  'Credit for PAF and ASF modules is earned by transition and while the requirement is deemed to have been met, this credit cannot be applied to earn the associated micro-credentials.'
const ADDITIONAL_NOTE =
  'Credit for one additional course means any course in the catalog, however, the choice cannot be used to meet the requirement to complete a 101-201 sequence from a single practice area.'
const GIINT_NOTE =
  'Candidates with GI INT credit, but not FREU or FREC can use that credit to replace one of the modules of the three needed to earn credit for one additional course.'
const FAP_CURRENT =
  'All of the following: Pre-Actuarial Foundations (PAF) Module, Actuarial Science Foundations (ASF) Module, Fundamentals of Actuarial Practice (FAP) Course – final assessment'

const ASA_2018 = 'ASA Exams Given 2018-2022'
const ASA_2005 = 'ASA Exams Given 2005-2018'
const FSA_2023 = 'FSA Exams Given 2023-2025'

const soa = (row: Omit<RetiredExam, 'body' | 'source'>): RetiredExam => ({ ...row, body: 'SOA', source: RETIRED_SOURCES.soa })
const cas = (row: Omit<RetiredExam, 'body' | 'source'>): RetiredExam => ({ ...row, body: 'CAS', source: RETIRED_SOURCES.cas })

const IFOA_TABLE = 'Members of Other Actuarial Organizations'
const IFOA_3F =
  'Candidates who earned CT8 or CM1 from the Institute and Faculty of Actuaries (U.K.), Actuaries Institute (Australia), and Institute of Actuaries of India or who eared A205 or A214 from the Actuarial Society of South Africa prior to 2023 can receive credit for Exam 3F and do not need to take DISC DA.'
const IFOA_CONDITIONS = [
  'The CAS will not grant credit for examinations waived on account of academic records achieved in U.S. universities, nor for credit granted to candidates not qualifying directly in obtaining membership through the normal qualification/examination process.',
  'Credit will not be given to Fellows of these actuarial organizations who have attained their designation through mutual recognition rather than through the organization’s standard credentialing process. Fellows by mutual recognition should pursue examination waivers based on their original credentials.',
  'Please address all waiver requests to exam-waivers@casact.org.',
]
const IFOA_MAS_I = 'CT3, CT4, and CT6 (passed after 9/1/2016) or CS1 and CS2: Exam MAS-I'

/** One IFoA subject: its code, the table's row for it (in the page's words) and what that row is tracked as. */
const IFOA_ROWS: { code: string; current: string; grants: string[]; notes?: string[] }[] = [
  { code: 'CT2', current: 'CT2 or CB1: VEE-Accounting and Finance', grants: ['VEE-AF'] },
  { code: 'CB1', current: 'CT2 or CB1: VEE-Accounting and Finance', grants: ['VEE-AF'] },
  { code: 'CT7', current: 'CT7 or CB2: VEE-Economics', grants: ['VEE-ECON'] },
  { code: 'CB2', current: 'CT7 or CB2: VEE-Economics', grants: ['VEE-ECON'] },
  { code: 'CT3', current: 'CT3 or CS1: Exam 1', grants: ['P'] },
  { code: 'CS1', current: 'CT3 or CS1: Exam 1', grants: ['P'] },
  { code: 'CT1', current: 'CT1 or CM1: Exam 2', grants: ['FM'] },
  // Exam 3F has no tracks id, and CM1's DISC DA credit depends on when it was
  // earned, which the row can't test; the note says so and the reader claims DISC DA itself.
  { code: 'CM1', current: 'CT1 or CM1: Exam 2', grants: ['FM'], notes: [IFOA_3F] },
  // CT8 was last set before 2023, so its note always applies: DISC DA.
  { code: 'CT8', current: IFOA_3F, grants: ['CAS-DA'] },
  { code: 'CT4', current: IFOA_MAS_I, grants: [] },
  { code: 'CT6', current: IFOA_MAS_I, grants: [] },
  { code: 'CS2', current: IFOA_MAS_I, grants: [] },
]

const ifoa = (row: (typeof IFOA_ROWS)[number]): RetiredExam => ({
  id: `ifoa-${row.code.toLowerCase()}`,
  body: 'CAS',
  from: 'IFoA',
  code: row.code,
  name: `IFoA ${row.code}`,
  table: IFOA_TABLE,
  current: row.current,
  grants: row.grants,
  notes: [...(row.notes ?? []), ...IFOA_CONDITIONS],
  source: RETIRED_SOURCES.casOther,
})

export const RETIRED_EXAMS: RetiredExam[] = [
  // ── SOA: the ASA's exams ──
  soa({ id: 'soa-ltam', code: 'LTAM', name: 'LTAM', table: ASA_2018, current: 'FAM-L and Advanced Long-Term Actuarial Mathematics (ALTAM) Exam', grants: ['ALTAM'], half: 'FAM-L', notes: [FAM_NOTE] }),
  soa({ id: 'soa-stam', code: 'STAM', name: 'STAM', table: ASA_2018, current: 'FAM-S and Advanced Short-Term Actuarial Mathematics (ASTAM) Exam', grants: ['ASTAM'], half: 'FAM-S', notes: [FAM_NOTE] }),
  soa({ id: 'soa-ifm', code: 'IFM', name: 'IFM', table: ASA_2018, current: 'Advanced Topics in Predictive Analytics (ATPA) Assessment', grants: ['ATPA'], notes: [ATPA_NOTE] }),
  soa({ id: 'soa-mlc', code: 'MLC', name: 'MLC', table: ASA_2005, current: 'FAM-L and Advanced Long-Term Actuarial Mathematics (ALTAM) Exam', grants: ['ALTAM'], half: 'FAM-L', notes: [FAM_NOTE] }),
  soa({ id: 'soa-c', code: 'C', name: 'C', table: ASA_2005, current: 'All of the following: VEE Mathematical Statistics, Advanced Short-Term Actuarial Mathematics (ASTAM) Exam, FAM-S', grants: ['VEE-MS', 'ASTAM'], half: 'FAM-S', notes: [FAM_NOTE] }),
  soa({ id: 'soa-mfe', code: 'MFE', name: 'MFE', table: ASA_2005, current: 'Advanced Topics in Predictive Analytics (ATPA) Assessment', grants: ['ATPA'], notes: [ATPA_NOTE] }),
  soa({ id: 'soa-m', code: 'M', name: 'M', table: ASA_2005, current: 'All of the following: FAM-L, Advanced Long-Term Actuarial Mathematics (ALTAM) Exam, Advanced Topics in Predictive Analytics (ATPA) Assessment', grants: ['ALTAM', 'ATPA'], half: 'FAM-L', notes: [FAM_NOTE, ATPA_NOTE] }),
  soa({ id: 'soa-vee-applied-stats', code: 'VEE Applied Statistics', name: 'VEE Applied Statistics', table: ASA_2005, current: 'VEE Mathematical Statistics and Statistics for Risk Modeling (SRM) Exam', grants: ['VEE-MS', 'SRM'] }),
  soa({ id: 'soa-vee-corporate-finance', code: 'VEE Corporate Finance', name: 'VEE Corporate Finance', table: ASA_2005, current: 'VEE Accounting and Finance', grants: ['VEE-AF'] }),
  soa({ id: 'soa-fap-interim', code: 'FAP', name: 'Original FAP Interim and Final Assessments', table: ASA_2018, current: FAP_CURRENT, grants: ['PAF', 'ASF', 'FAP'], notes: [MODULES_NOTE] }),
  soa({ id: 'soa-fap-ema', code: 'FAP', name: 'Original FAP EMAs and Final Assessments', table: ASA_2018, current: FAP_CURRENT, grants: ['PAF', 'ASF', 'FAP'], notes: [MODULES_NOTE] }),

  // ── SOA: the FSA's exams, to their Fall 2025 courses ──
  soa({ id: 'soa-erm', code: 'ERM', name: 'Enterprise Risk Management (ERM) Exam', table: FSA_2023, current: 'CFE 101', grants: ['FSA-CFE101'] }),
  soa({ id: 'soa-cfefd', code: 'CFEFD', name: 'Foundations of Corporate Finance and ERM (CFEFD) Exam', table: FSA_2023, current: 'CFE 201', grants: ['FSA-CFE201'] }),
  soa({ id: 'soa-cfesdm', code: 'CFESDM', name: 'Strategic Decision Making (CFESDM) Exam', table: FSA_2023, current: 'CP 311', grants: ['FSA-CP311'] }),
  soa({ id: 'soa-qfiqf', code: 'QFIQF', name: 'Quantitative Finance and Investment Quantitative Finance (QFIQF) Exam', table: FSA_2023, current: 'INV 201', grants: ['FSA-INV201'] }),
  soa({ id: 'soa-qfipm', code: 'QFIPM', name: 'Quantitative Finance and Investment Portfolio Management (QFIPM) Exam', table: FSA_2023, current: 'INV 101', grants: ['FSA-INV101'] }),
  soa({ id: 'soa-qfiirm', code: 'QFIIRM', name: 'Quantitative Finance and Investment Risk Management (QFIIRM) Exam', table: FSA_2023, current: 'Credit for one additional course', grants: [], notes: [ADDITIONAL_NOTE] }),
  soa({ id: 'soa-ilalpm', code: 'ILALPM', name: 'Life Product Management (ILALPM) Exam', table: FSA_2023, current: 'ILA 101', grants: ['FSA-ILA101'] }),
  soa({ id: 'soa-ilalfm', code: 'ILALFMU/C', name: 'Life Financial Management (ILALFMU/C) Exam', table: FSA_2023, current: 'ILA 201', grants: ['FSA-ILA201'] }),
  soa({ id: 'soa-ilalam', code: 'ILALAM', name: 'Life ALM and Modeling (ILALAM) Exam', table: FSA_2023, current: 'CP 351', grants: ['FSA-CP351'] }),
  soa({ id: 'soa-retda', code: 'RETDAU/C', name: 'Retirement Design and Accounting (RETDAU/C) Exam', table: FSA_2023, current: 'RET 101', grants: ['FSA-RET101'] }),
  soa({ id: 'soa-retfrc', code: 'RETFRC', name: 'Funding and Regulation (RETFRC) Exam - Canada', table: FSA_2023, current: 'Choice of one of the following: RET 201 (added 8/27/2025), RET 301', grants: [] }),
  soa({ id: 'soa-retrpirm', code: 'RETRPIRM', name: 'Retirement Plan Investment and Risk Management (RETRPIRM) Exam', table: FSA_2023, current: 'Choice of one of the following: RET 201, Credit for one additional course', grants: [], notes: [ADDITIONAL_NOTE] }),
  soa({ id: 'soa-ghdp', code: 'GHDP', name: 'Group and Health Design and Pricing (GHDP) Exam', table: FSA_2023, current: 'GH 101', grants: ['FSA-GH101'] }),
  soa({ id: 'soa-ghvr', code: 'GHVRU/C', name: 'Group and Health Valuation and Regulation (GHVRU/C) Exam', table: FSA_2023, current: 'GH 201', grants: ['FSA-GH201'] }),
  soa({ id: 'soa-ghrm', code: 'GHRM', name: 'Group and Health Risk Mitigation (GHRM) Exam', table: FSA_2023, current: 'GH 301', grants: ['FSA-GH301'] }),
  soa({ id: 'soa-giint', code: 'GIINT', name: 'Introduction to General Insurance (GIINT) Exam', table: FSA_2023, current: 'No credit earned', grants: [], notes: [GIINT_NOTE] }),
  soa({ id: 'soa-girr', code: 'GIRR', name: 'Ratemaking and Reserving (GIRR) Exam', table: FSA_2023, current: 'GI 101', grants: ['FSA-GI101'] }),
  soa({ id: 'soa-gifreu', code: 'GIFREU', name: 'Financial and Regulatory Environment (GIFREU) Exam', table: FSA_2023, current: 'GI 201', grants: ['FSA-GI201'] }),
  soa({ id: 'soa-giadv', code: 'GIADV', name: 'Advanced Topics in General Insurance (GIADV) Exam', table: FSA_2023, current: 'GI 301', grants: ['FSA-GI301'] }),

  // ── CAS ──
  cas({
    id: 'cas-exam-s', code: 'Exam S', name: 'Exam S–Statistics and Probabilistic Models', table: 'Education structure implemented in January 2018',
    current: 'To receive credit for the new Exam Modern Actuarial Statistics-I (MAS-I), the candidate must have credit for Exam S–Statistics and Probabilistic Models by January 1, 2018.',
    grants: ['MAS-I'],
    notes: ['Credit for Exam S must be achieved through an examination administered prior to January 1, 2018.'],
  }),
  cas({
    id: 'cas-exam-4', code: 'Exam 4', name: 'Exam 4–Construction and Evaluation of Actuarial Models', table: 'Education structure implemented in January 2018',
    current: 'To receive credit for the new Exam Modern Actuarial Statistics-II (MAS-II), the candidate must have credit for Exam 4–Construction and Evaluation of Actuarial Models by July 1, 2018.',
    grants: ['MAS-II'],
    notes: ['Credit for Exam 4 must be achieved through an examination administered prior to July 1, 2018 or through course work completed by 12/31/2018 under the CIA’s University Accreditation Program.'],
  }),
  cas({ id: 'cas-vee-corporate-finance', code: 'VEE-Corporate Finance', name: 'VEE-Corporate Finance', table: 'Education structure implemented in July 2018', current: 'VEE-Accounting and Finance', grants: ['VEE-AF'] }),
  cas({
    id: 'cas-exam-3f', code: 'Exam 3F', name: 'Exam 3F-Models for Financial Economics', table: 'Credential Requirements are Changing in 2023',
    current: 'Candidates who have completed Exam 3F by the end of 2022, will follow the current requirements of submitting a waiver request for credit towards their ACAS credential.',
    grants: [],
  }),

  // ── IFoA: the CAS's waivers for another body's exams ──
  // The CAS's table puts the IFoA, the Actuaries Institute (Australia) and the
  // Institute of Actuaries of India in one column, so a row's subject is any of
  // the three's; the app names the IFoA, whose subject codes they are. Its
  // "Exam 1" and "Exam 2" are tracked as P and FM, as `examCredits.ts` reads
  // them for the CIA. The page's ASSA column is left out.
  ...IFOA_ROWS.map(ifoa),
]

/** Credit that two rows give only together, in the page's words. */
export interface RetiredCombo {
  id: string
  /** Every one of these rows, or for a half, any row of that half. */
  needs: { rows?: string[]; halves?: ('FAM-L' | 'FAM-S')[] }
  current: string
  grants: string[]
  source: CreditSource
}

export const RETIRED_COMBOS: RetiredCombo[] = [
  {
    id: 'soa-fam-halves',
    needs: { halves: ['FAM-L', 'FAM-S'] },
    current: 'Candidates with both FAM-L and FAM-S have credit for the full FAM exam.',
    grants: ['FAM'],
    source: RETIRED_SOURCES.soa,
  },
  {
    id: 'soa-giint-gifreu',
    needs: { rows: ['soa-giint', 'soa-gifreu'] },
    current: 'Introduction to General Insurance (GIINT) Exam and Financial and Regulatory Environment (GIFREU) Exam - U.S.: GI 201 and GI 302',
    grants: ['FSA-GI201', 'FSA-GI302'],
    source: RETIRED_SOURCES.soa,
  },
  {
    id: 'ifoa-ct3-ct4-ct6',
    needs: { rows: ['ifoa-ct3', 'ifoa-ct4', 'ifoa-ct6'] },
    current: IFOA_MAS_I,
    grants: ['MAS-I'],
    source: RETIRED_SOURCES.casOther,
  },
  {
    id: 'ifoa-cs1-cs2',
    needs: { rows: ['ifoa-cs1', 'ifoa-cs2'] },
    current: IFOA_MAS_I,
    grants: ['MAS-I'],
    source: RETIRED_SOURCES.casOther,
  },
]

/** The combinations a row is part of: the other rows each needs. */
export function combosWith(rowId: string): RetiredCombo[] {
  return RETIRED_COMBOS.filter(c => c.needs.rows?.includes(rowId))
}

/** Every rule id a retired exam's credit can be recorded under. */
export const RETIRED_RULE_IDS: readonly string[] = [...RETIRED_EXAMS.map(r => r.id), ...RETIRED_COMBOS.map(c => c.id)]

/** What the ticked rows earn: each requirement once, under the first row (or combination) that gives it. */
export function retiredCredits(ticked: readonly string[]): { id: string; rule: string }[] {
  const rows = RETIRED_EXAMS.filter(r => ticked.includes(r.id))
  const out: { id: string; rule: string }[] = []
  const add = (id: string, rule: string) => { if (!out.some(o => o.id === id)) out.push({ id, rule }) }
  for (const row of rows) row.grants.forEach(id => add(id, row.id))
  for (const combo of RETIRED_COMBOS) {
    const halves = combo.needs.halves ?? []
    const byHalves = halves.every(h => rows.some(r => r.half === h))
    const byRows = (combo.needs.rows ?? []).every(id => ticked.includes(id))
    if (byHalves && byRows) combo.grants.forEach(id => add(id, combo.id))
  }
  return out
}
