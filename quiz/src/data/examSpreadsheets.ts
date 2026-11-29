/**
 * The spreadsheet each exam is sat with — **Open in Spreadsheet**'s profiles
 * (docs/question-spreadsheet.md).
 *
 * An exam is listed here only when its examining body says candidates have a
 * spreadsheet on exam day (the CAS's exams at Pearson VUE, the SOA's ALTAM and
 * ASTAM at Prometric); a question from any other exam gets no button.
 * Every rule is transcribed from the body's or the test vendor's own page, with
 * the page and the date it was read, never constructed. The function list is
 * the vendor's file, read mechanically by `scripts/spreadsheet_functions.py`
 * into `data/pearsonVueFunctions.json` — kept out of this module so the quiz
 * page doesn't carry it; the spreadsheet pane loads it.
 *
 * To add an exam, add its progress key to a profile that matches its test
 * driver, or a new profile with its own list and its own sources.
 */

export type SpreadsheetProfileId = 'pearson-vue' | 'prometric-excel'

export interface SpreadsheetFact {
  /** The rule, in the source's words or close to them. */
  text: string
  source: string
  checked: string
}

export interface SpreadsheetProfile {
  id: SpreadsheetProfileId
  /** The test driver's name, as the pill shows it. */
  name: string
  /** Progress keys (`lib/examIds.ts`) of the exams sat with it. */
  exams: readonly string[]
  /** One worksheet per question: no second tab. */
  singleSheet: boolean
  /**
   * The vendor publishes the functions its spreadsheet has, so Warn and
   * Enforce check formulas against that list. Without one (Excel itself) there
   * is nothing to check a formula against, and the pane offers no rules.
   */
  functionList: boolean
  /** The page the rules menu's foot links to: where the exam-day spreadsheet is described. */
  rulesPage: string
  /** The keys that do nothing on exam day, as `KeyboardEvent.key` names. Enforce swallows them. */
  blockedKeys: readonly string[]
  /** What the profile's rules rest on, for the menu's "about" line. */
  facts: readonly SpreadsheetFact[]
}

const CAS_KNOW_BEFORE = 'https://www.casact.org/exams-admissions/exams/candidate-know-you-go'
const PEARSON_CAS = 'https://www.pearsonvue.com/us/en/cas.html'
const PEARSON_FUNCTIONALITY =
  'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/clients/cas/Spreadsheet-Functionality-for-CAS-Exams.pdf'

// The SOA's *The Prometric Center Experience for SOA Written-Answer Exams*,
// "Updated August 17, 2026" (sha256 898b4dae…8a91453), and the exams' syllabi.
const SOA_PROMETRIC = 'https://www.soa.org/globalassets/assets/files/edu/prometric-exp-written-exams.pdf'
const SOA_ALTAM_SYLLABUS = 'https://www.soa.org/globalassets/assets/files/edu/2026/spring/syllabi/2026-spring-exam-altam-syllabus.pdf'
const SOA_ASTAM_SYLLABUS = 'https://www.soa.org/globalassets/assets/files/edu/2026/astam/2026-fall-exam-astam-syllabus.pdf'

export const SPREADSHEET_PROFILES: readonly SpreadsheetProfile[] = [
  {
    id: 'pearson-vue',
    name: 'Pearson VUE',
    // "Candidates can expect to see this spreadsheet on all CAS exams at
    // Pearson VUE test centers." The DISCs (The Institutes) and PCPA (a
    // project) aren't sat there.
    exams: ['MAS-I', 'MAS-II', 'CAS-5', 'CAS-6', 'CAS-7', 'CAS-8', 'CAS-9'],
    singleSheet: true,
    functionList: true,
    rulesPage: PEARSON_CAS,
    // "Function keys such as F2, F4, etc. do not operate." F11 and F12 stay
    // the browser's.
    blockedKeys: ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10'],
    facts: [
      {
        text: 'Candidates can expect to see this spreadsheet on all CAS exams at Pearson VUE test centers.',
        source: CAS_KNOW_BEFORE,
        checked: '2026-11-08',
      },
      {
        text: 'This is not a workbook: the spreadsheet response type offers a single worksheet per instance.',
        source: PEARSON_FUNCTIONALITY,
        checked: '2026-11-08',
      },
      {
        text: 'Function keys such as F2, F4, etc. do not operate in the Pearson VUE environment.',
        source: CAS_KNOW_BEFORE,
        checked: '2026-11-08',
      },
      {
        text: 'Candidates are free to use any of these functions in their responses to the questions on the exam.',
        source: CAS_KNOW_BEFORE,
        checked: '2026-11-08',
      },
      {
        text: 'The functions are Pearson VUE’s Spreadsheet Function List, published on its CAS page.',
        source: PEARSON_CAS,
        checked: '2026-11-08',
      },
    ],
  },
  {
    id: 'prometric-excel',
    name: 'Excel',
    // The SOA's written-answer exams with a question bank here: ALTAM and
    // ASTAM give every candidate an Excel workbook, one question answered in
    // it, and Excel for the calculations of the other five.
    exams: ['ALTAM', 'ASTAM'],
    singleSheet: false,
    functionList: false,
    rulesPage: SOA_PROMETRIC,
    // From the SOA's list of shortcut keys that are disabled. Only the function
    // keys reach a spreadsheet in a browser; the rest are the system's.
    blockedKeys: ['F1', 'F3', 'F11'],
    facts: [
      {
        text: 'Candidates will also be provided with an Excel Workbook. One of the questions will be answered in the Excel Workbook.',
        source: SOA_ALTAM_SYLLABUS,
        checked: '2026-11-29',
      },
      {
        text: 'Candidates may use Excel for calculations, but only the answers provided in the exam answer booklet will be graded.',
        source: SOA_ASTAM_SYLLABUS,
        checked: '2026-11-29',
      },
      {
        text: 'Prometric computers will have the 2024 versions of Word and Excel.',
        source: SOA_PROMETRIC,
        checked: '2026-11-29',
      },
      {
        text: 'Analysis-ToolPak and Solver will not be available. Goal Seek and pivot tables will be available.',
        source: SOA_PROMETRIC,
        checked: '2026-11-29',
      },
      {
        text: 'For ASTAM, tables will not be provided. Candidates will be expected to use Excel to calculate probabilities and quantiles from common distributions.',
        source: SOA_PROMETRIC,
        checked: '2026-11-29',
      },
    ],
  },
]

/** The spreadsheet an exam is sat with, by progress key, or null for none. */
export function spreadsheetProfileFor(examKey: string | null | undefined): SpreadsheetProfile | null {
  if (!examKey) return null
  return SPREADSHEET_PROFILES.find(p => p.exams.includes(examKey)) ?? null
}
