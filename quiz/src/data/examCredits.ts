/**
 * **Exam credit and exemptions**: how a requirement can be met other than by
 * sitting it, transcribed from the societies' own pages. Version 1 covers two
 * things:
 *
 *   • **VEE routes**: the ways the SOA and the CAS give credit for each VEE
 *     topic (an approved course, an alternate option, credit from another
 *     body, transition credit), with the conditions their pages state; and
 *   • **the CIA's qualification pathways**: who each pathway is for, and what
 *     is still required of them for the ACIA or FCIA.
 *
 * Nothing reads this yet. It is the draft table for the credit checker, the
 * "Ways to get credit" section on a requirement's page and the *Credited*
 * progress state (design: the "Exam credit and exemptions" canvas).
 *
 * ── Rules for this file ─────────────────────────────────────────────────────
 * The rule of `examFees.ts` and `examSittingDetails.ts`: **transcribed from
 * the body's own page, never constructed**. Every `words`, `eligible` and
 * requirement `name` is the page's own text; a rule the page doesn't state is
 * absent. What *is* ours is the mapping of a requirement onto a
 * `data/tracks.ts` id (`id`, `holds`), so the app can read it, and each such
 * reading is noted where it isn't literal. `examCredits.test.ts` holds every id
 * to `tracks.ts` and every rule to a source and a date.
 */

export type CreditBody = 'SOA' | 'CAS' | 'CIA'

export interface CreditSource {
  label: string
  url: string
  /** When the page was read (ISO date). */
  checked: string
}

// ── Sources ─────────────────────────────────────────────────────────────────

const READ = '2026-12-11'

export const SOURCES = {
  soaVee: {
    label: 'SOA: Validation by Educational Experience (VEE)',
    url: 'https://www.soa.org/education/exam-req/edu-vee/',
    checked: READ,
  },
  soaVeeApplying: {
    label: 'SOA: Applying for VEE Credit',
    url: 'https://www.soa.org/education/exam-req/course-info/edu-vee-applying-process/',
    checked: READ,
  },
  soaVeeFaq: {
    label: 'SOA: VEE Frequently Asked Questions (updated May 20, 2022)',
    url: 'https://www.soa.org/education/exam-req/resources/edu-vee-applying-faq/',
    checked: READ,
  },
  soaVeeDirectory: {
    label: 'SOA: VEE Directory of Approved Courses and Alternate Options',
    url: 'https://store.soa.org/VEESchoolSearch.aspx?VEE=displayonly',
    checked: READ,
  },
  casVee: {
    label: 'CAS: Validation by Educational Experience (VEE)',
    url: 'https://www.casact.org/exams-admissions/validation-educational-experience',
    checked: READ,
  },
  ciaPathways: {
    label: 'CIA: Qualification pathways',
    url: 'https://www.cia-ica.ca/becoming-a-member/qualification-pathways/',
    checked: READ,
  },
  ciaPathway1: {
    label: 'CIA: Pathway 1',
    url: 'https://www.cia-ica.ca/becoming-a-member/qualification-pathways/pathway-1/',
    checked: READ,
  },
  ciaPathway2: {
    label: 'CIA: Pathway 2',
    url: 'https://www.cia-ica.ca/becoming-a-member/qualification-pathways/pathway-2/',
    checked: READ,
  },
  ciaPathway3: {
    label: 'CIA: Pathway 3',
    url: 'https://www.cia-ica.ca/becoming-a-member/qualification-pathways/pathway-3/',
    checked: READ,
  },
  ciaUniversities: {
    label: 'CIA: Actuarial education in Canada (accredited universities)',
    url: 'https://www.cia-ica.ca/starting-your-journey/actuarial-education-in-canada/',
    checked: READ,
  },
} satisfies Record<string, CreditSource>

// ── VEE routes ──────────────────────────────────────────────────────────────

export type VeeId = 'VEE-MS' | 'VEE-ECON' | 'VEE-AF'

export interface CreditRoute {
  id: string
  /** The `data/tracks.ts` id of the requirement this route gives credit for. */
  requirement: VeeId
  /** The body whose page states the route. */
  body: CreditBody
  kind: 'course' | 'alternate' | 'other-body' | 'transition'
  /** What the page says, in its words. */
  words: string
  /** The conditions it attaches, in its words. */
  conditions?: string[]
  source: CreditSource
}

const ALL_VEES: VeeId[] = ['VEE-MS', 'VEE-ECON', 'VEE-AF']

/** What the SOA asks of every VEE credit application, whichever topic. */
export const SOA_VEE_CONDITIONS: string[] = [
  'You must pass two SOA, CAS, or CIA actuarial exams before applying for VEE credit.',
  'A grade of B– or better (or the accepted equivalent indicated in the VEE Directory) is required for each VEE approved course.',
  'Only courses and educational experiences that appear in the VEE Directory of Approved Courses and Alternate Options may be used for VEE credit.',
  'Candidates may not submit applications for partial credit (e.g., an approved accounting course may not be submitted alone, it must be accompanied by an approved finance course on the same order).',
  'A separate order must be placed for all three VEE topics.',
]

/** What the SOA asks for with an application, in the order its page lists it. */
export const SOA_VEE_APPLICATION: string[] = [
  'University/course provider name',
  'Course number(s)',
  'Date(s) of completion',
  'Scores/Grades',
  'Official transcript document',
  'Valid payment method',
]

/** How each topic's courses combine, from the SOA's FAQ. */
export const SOA_VEE_COMBINATIONS: Record<VeeId, string> = {
  'VEE-ECON':
    'An approved microeconomics course may be combined with any other approved macroeconomics course to fulfill the VEE Economics topic.',
  'VEE-AF':
    'An approved accounting course may be combined with any other approved finance course to fulfill the VEE Accounting& Finance topic.',
  'VEE-MS':
    'When more than one course is listed in the Directory for VEE Mathematical Statistics, the courses must be completed in the combinations shown.',
}

export const VEE_ROUTES: CreditRoute[] = [
  ...ALL_VEES.flatMap((requirement): CreditRoute[] => [
    {
      id: `soa-course-${requirement}`,
      requirement,
      body: 'SOA',
      kind: 'course',
      words:
        'Most candidates can receive VEE credit by showing that they have successfully completed (grade of at least B- or accepted equivalent) VEE-approved university courses or alternate educational experiences found in our VEE Directory of Approved Courses and Alternate Options.',
      conditions: [
        ...SOA_VEE_CONDITIONS,
        SOA_VEE_COMBINATIONS[requirement],
        'The time between the Begin and End Dates, is the time period for which a course is approved. You may only apply for VEE credit with the specific course if you have taken the course during that time.',
      ],
      source: SOURCES.soaVeeFaq,
    },
    {
      id: `soa-alternate-${requirement}`,
      requirement,
      body: 'SOA',
      kind: 'alternate',
      words: 'The required score for each approved standardized exam is posted in the VEE Directory in the Alternate VEE Options area.',
      source: SOURCES.soaVeeFaq,
    },
  ]),
  {
    id: 'soa-ap-economics',
    requirement: 'VEE-ECON',
    body: 'SOA',
    kind: 'alternate',
    words:
      'Yes, the AP Microeconomics and Macroeconomics exams are approved for VEE Economics credit. The accepted scores are a 4 or 5.',
    source: SOURCES.soaVeeFaq,
  },
  {
    id: 'soa-transition-applied-stats',
    requirement: 'VEE-MS',
    body: 'SOA',
    kind: 'transition',
    words: 'VEE Applied Stats gives you transition credit for the SRM exam and VEE Math Stats.',
    source: SOURCES.soaVeeFaq,
  },
  {
    id: 'soa-transition-corporate-finance',
    requirement: 'VEE-AF',
    body: 'SOA',
    kind: 'transition',
    words: 'VEE Corporate Finance gives you transition credit for VEE Accounting & Finance.',
    source: SOURCES.soaVeeFaq,
  },
  // The CAS requires two of the three topics (its page lists Accounting and
  // Finance and Economics), and gives credit for them two ways.
  ...(['VEE-ECON', 'VEE-AF'] as const).flatMap((requirement): CreditRoute[] => [
    {
      id: `cas-through-soa-${requirement}`,
      requirement,
      body: 'CAS',
      kind: 'other-body',
      words: 'The CAS will accept VEE credit through the SOA along with certain other organizations through approved waivers.',
      source: SOURCES.casVee,
    },
    {
      id: `cas-direct-${requirement}`,
      requirement,
      body: 'CAS',
      kind: 'course',
      words: 'Candidates have a choice of obtaining credit for the VEE topics directly through the CAS or through the SOA.',
      conditions: [
        'Credit obtained through the CAS may not be recognized by other actuarial organizations such as the SOA.',
        "Once a candidate's application and documentation of the required grade on an approved course/experience have been validated, credit for the specific VEE topic will be granted.",
        'Candidates may not submit VEE credit applications for partial credit (e.g., a microeconomics course may not be submitted alone but must be accompanied on the same application by an approved macroeconomics course).',
      ],
      source: SOURCES.casVee,
    },
  ]),
]

// ── The CIA's qualification pathways ────────────────────────────────────────

/** A designation the pathways name. */
export type Designation =
  | 'ASA' | 'ACAS' | 'FSA' | 'FCAS'
  | 'ASSA' | 'IAAust' | 'IFoA' | 'SAI' | 'DAV'
  | 'ACIA'

export interface PathwayRequirement {
  /** The page's own words for it. */
  name: string
  /** The `data/tracks.ts` id, when the app tracks it. Absent for the workshop, the experience requirement and the like. */
  id?: string
  /** Met instead by credit for all of these ids, in the page's words "(or credit for PAF and ASF)". */
  orCreditFor?: string[]
}

/**
 * What a reader must hold for a rule to apply, as the app can test it: every
 * group satisfied, a group by any one of its ids or designations.
 */
export interface Holds {
  allOf?: string[][]
  designationAnyOf?: Designation[]
  /** The reader studies at, or graduated from, a CIA-accredited program (they say so; the app can't check it). */
  accreditedProgram?: boolean
}

export interface PathwayRule {
  id: string
  pathway: '1' | '2' | '3A' | '3B'
  designation: 'ACIA' | 'FCIA'
  /** Who the rule is for, in the page's words. */
  eligible: string
  /** The same, as the app tests it. Absent when the page's words can't be tested (a degree, a recognition list). */
  holds?: Holds
  /** What is still required, in the page's order. */
  requires: PathwayRequirement[]
  source: CreditSource
  /** Where `holds` or an `id` is our reading of the page rather than its words. */
  reading?: string
  /** A rule for a society's candidates, whose exams it lists: which society. */
  candidateOf?: 'SOA' | 'CAS'
}

const WORKSHOP: PathwayRequirement = { name: 'CIA Professionalism Workshop' }
const ACIA_M1: PathwayRequirement = { name: 'ACIA Module 1', id: 'CIA-ACIA-M1', orCreditFor: ['PAF', 'ASF'] }
const ACIA_M2: PathwayRequirement = { name: 'ACIA Module 2', id: 'CIA-ACIA-M2' }
const CAPSTONE: PathwayRequirement = { name: 'ACIA Capstone Exam', id: 'CIA-ACIA-CAPSTONE' }
const APLC: PathwayRequirement = { name: 'CIA Advanced Professionalism and Leadership Course' }
const ORIENTATION: PathwayRequirement = { name: 'Enrol as a CIA Candidate member and successfully complete the CIA orientation module.' }

export const PATHWAY_RULES: PathwayRule[] = [
  {
    id: 'p1-acia',
    pathway: '1',
    designation: 'ACIA',
    eligible: 'Pathway 1 is designed for students and graduates of CIA-accredited programs who want to achieve the ACIA and FCIA designations.',
    holds: { accreditedProgram: true },
    requires: [
      { name: 'Enrol as a Student member of the CIA while in the first year of your actuarial science program and successfully complete the CIA orientation module.' },
      { name: 'ACIA Module 1', id: 'CIA-ACIA-M1' },
      ACIA_M2,
      { name: 'Complete your CIA-accredited university degree, including courses mandated by the CIA.' },
      CAPSTONE,
      WORKSHOP,
    ],
    source: SOURCES.ciaPathway1,
  },
  {
    id: 'p2-acia-designation',
    pathway: '2',
    designation: 'ACIA',
    eligible: 'Individuals with a recognized associate designation (ASSA, CAS, IAAust, IFoA, SAI, SOA)',
    holds: { designationAnyOf: ['ASSA', 'ACAS', 'IAAust', 'IFoA', 'SAI', 'ASA'] },
    requires: [ACIA_M2, WORKSHOP],
    source: SOURCES.ciaPathway2,
    reading: 'The page names the bodies; we read "CAS" as the ACAS and "SOA" as the ASA, the associate designations they award.',
  },
  {
    id: 'p2-acia-cas-candidate',
    pathway: '2',
    designation: 'ACIA',
    eligible: 'CAS candidates with credit for VEE AF, VEE E, exams 1, 2, M1, M2, DISCS RM, IA, DA',
    candidateOf: 'CAS',
    holds: {
      allOf: [['VEE-AF'], ['VEE-ECON'], ['P'], ['FM'], ['MAS-I'], ['MAS-II'], ['CAS-RM'], ['CAS-IA'], ['CAS-DA']],
    },
    requires: [ACIA_M2, WORKSHOP],
    source: SOURCES.ciaPathway2,
    reading: 'Exams 1 and 2 are tracked as P and FM, and M1 and M2 as MAS-I and MAS-II.',
  },
  {
    id: 'p2-acia-soa-candidate',
    pathway: '2',
    designation: 'ACIA',
    eligible: 'SOA candidates with credit for VEE AF, VEE E, VEE MS, exams P, FM, FAM, ALTAM or ASTAM and SRM',
    candidateOf: 'SOA',
    holds: {
      allOf: [['VEE-AF'], ['VEE-ECON'], ['VEE-MS'], ['P'], ['FM'], ['FAM'], ['ALTAM', 'ASTAM'], ['SRM']],
    },
    requires: [ACIA_M1, ACIA_M2, WORKSHOP],
    source: SOURCES.ciaPathway2,
  },
  {
    id: 'p2-acia-iaa-unrecognized',
    pathway: '2',
    designation: 'ACIA',
    eligible: 'Qualified actuaries from other IAA member organizations that are not recognized by the CIA',
    requires: [ACIA_M1, ACIA_M2, CAPSTONE, WORKSHOP],
    source: SOURCES.ciaPathway2,
  },
  ...(['1', '2'] as const).map((pathway): PathwayRule => ({
    id: `p${pathway}-fcia`,
    pathway,
    designation: 'FCIA',
    eligible: pathway === '1' ? 'Be an ACIA member.' : 'Hold the ACIA designation.',
    holds: { designationAnyOf: ['ACIA'] },
    requires: [
      { name: 'Successfully complete the requirements of an FCIA specialty track, including two track-specific modules and three track-specific exams.' },
      APLC,
      {
        name:
          pathway === '1'
            ? 'Demonstrate 36 months of experience within the last six years, including 12 months of Canadian experience in the last three years certified by an FCIA and accrued while being an ACIA, as outlined in the FCIA application guidelines.'
            : 'Demonstrate 36 months of experience within the past six years, including 12 months of Canadian experience within the past three years accrued as an ACIA and certified by an FCIA, as outlined in the FCIA application guidelines.',
      },
    ],
    source: pathway === '1' ? SOURCES.ciaPathway1 : SOURCES.ciaPathway2,
  })),
  {
    id: 'p3a-fcia',
    pathway: '3A',
    designation: 'FCIA',
    eligible: 'Hold a fellow designation from a recognized actuarial organization.',
    holds: { designationAnyOf: ['FSA', 'FCAS'] },
    requires: [
      ORIENTATION,
      APLC,
      { name: 'Successfully complete FCIA Module 2 in your area of practice.' },
      { name: 'Demonstrate 36 months of practical, Canadian-specific experience accrued after achieving your first fellow designation within the last four years, certified by an FCIA, in accordance with the FCIA Application Guidelines.' },
    ],
    source: SOURCES.ciaPathway3,
    reading: 'The page does not list the recognized organizations here; FSA and FCAS are the ones its fast-track table names.',
  },
  {
    id: 'p3b-fcia',
    pathway: '3B',
    designation: 'FCIA',
    eligible: 'Hold a fellow designation from a recognized actuarial organization.',
    holds: { designationAnyOf: ['FSA', 'FCAS'] },
    requires: [
      ORIENTATION,
      APLC,
      { name: 'Successfully complete FCIA Module 2 in your area of practice.' },
      { name: 'Complete one FCIA exam (see requirements below).' },
      { name: 'Demonstrate 36 months of experience within the last six years, including 12 months of Canadian-specific experience accrued after obtaining your first fellow designation and certified by an FCIA, in accordance with the FCIA Application Guidelines.' },
    ],
    source: SOURCES.ciaPathway3,
    reading: 'As for 3A.',
  },
]

/** Pathway 3B's step 5: whether one FCIA exam applies, by the fellow's profile. */
export const FAST_TRACK_PROFILES: { profile: string; rule: string }[] = [
  {
    profile: 'FSA achieved with spring 2025 exam(s) or earlier',
    rule: "One FCIA exam required if Canadian exams in the SOA’s RET, ILA, GH tracks were not completed. No FCIA exam required for the SOA’s QFI and CFE tracks.",
  },
  { profile: 'FSA achieved through fall 2025 exams or earlier', rule: 'One FCIA exam required.' },
  { profile: 'FCAS or FSA in GI track', rule: 'One FCIA exam required if CAS exam 6C was not completed.' },
  { profile: 'Fellows of the ASSA, DAV, IAAust, IFoA or SAI', rule: 'One FCIA exam required.' },
]

/** Pathway 3B: which FCIA exam a track takes, when one applies. */
export const FAST_TRACK_EXAMS: { track: string; exam: string; title: string; id: string; when?: string }[] = [
  { track: 'GB', exam: 'F1', title: 'Product Design and Group Benefits Environment', id: 'CIA-F1GB' },
  { track: 'PC', exam: 'F2', title: 'Estimating Unpaid Claims and Financial Reporting under IFRS 17 – Insurance Contracts', id: 'CIA-F2PC' },
  { track: 'ILA', exam: 'F1', title: 'Finance and Valuation', id: 'CIA-F1ILA' },
  { track: 'FIE', exam: 'F2', title: 'Valuation and Financial Considerations', id: 'CIA-F2FIE' },
  { track: 'RET', exam: 'F3RET', title: 'Pension Risk Management', id: 'CIA-F3RET', when: 'For SOA participants with credit for the pre-fall 2025 exams RETFRC and RETDAC.' },
  { track: 'RET', exam: 'F2RET', title: 'Pension Financial Reporting', id: 'CIA-F2RET', when: 'For SOA participants with credit for the pre-fall 2025 exams RETFRC and RETRPIRM.' },
  { track: 'RET', exam: 'F1RET', title: 'Pension Funding and Regulation', id: 'CIA-F1RET', when: 'In all other cases.' },
]

// ── The CAS's mutual recognition ───────────────────────────────────────────

/**
 * Admission as an FCAS without the CAS's exams, under a Mutual Recognition
 * Agreement with another body. The CAS lists agreements with four bodies; only
 * the IFoA's application has been read, so only it is here.
 */
export interface MutualRecognition {
  id: string
  /** The designation held, as the credit record keeps it. */
  designation: Designation
  /** The designation it leads to. */
  to: 'FCAS'
  /** The page's own words: why the route is open. */
  words: string
  /** What the applicant must have done before admission, in the page's words and order. */
  requires: string[]
  /** What admission brings, in the page's words. */
  after: string[]
  source: CreditSource
}

export const MUTUAL_RECOGNITION: MutualRecognition[] = [
  {
    id: 'cas-mra-ifoa',
    designation: 'IFoA',
    to: 'FCAS',
    words: 'The CAS board is extending the prior Mutual Recognition Agreement process that ended in 2022 to Fellows of IFoA. Applicants should meet all prior terms as stated below.',
    requires: [
      'have attained the designation of Fellow of the Institute and Faculty of Actuaries (FIA) by examination and not in recognition of membership of another actuarial association;',
      'have successfully completed the general insurance specialization within the education and examination system of the Institute and Faculty of Actuaries; (Please provide a copy of your transcript)',
      'have successfully completed the CAS Course on Professionalism;',
      'have completed and documented a three-year period of full-time practical general insurance actuarial work experience within the six-year period immediately prior to the application for FCAS status;',
      'disclose to the CAS any public disciplinary sanctions that have been imposed against you by any actuarial organization of which you are a member as well as give your permission to the CAS to contact the appropriate disciplinary body of the Institute and Faculty of Actuaries.',
    ],
    after: [
      'Upon approval as a Fellow of the CAS, the applicant is subject to the same rights, privileges, and obligations as all other Members.',
      'In the United States, applicable actuarial standards of qualification are promulgated by the American Academy of Actuaries, and applicable standards of practice are promulgated by the Actuarial Standards Board.',
    ],
    source: {
      label: 'CAS: Mutual Recognition Application, Institute and Faculty of Actuaries (U.K.)',
      url: 'https://www.casact.org/application/mutual-recognition-institute-faculty-actuaries-uk',
      checked: '2026-12-14',
    },
  },
]

export function mutualRecognitionFor(designation: Designation): MutualRecognition | undefined {
  return MUTUAL_RECOGNITION.find(m => m.designation === designation)
}

// The CIA's accredited universities, their programs and mandatory courses are
// `data/ciaPrograms.json`, read off the CIA's page by `scripts/cia_programs.py`
// (`lib/ciaCourses.ts` searches them).

// ── Reading the rules ───────────────────────────────────────────────────────

export interface Held {
  /** Track ids the reader has passed or holds credit for. */
  credits: ReadonlySet<string>
  designations: ReadonlySet<Designation>
  /** The reader says they study at, or graduated from, a CIA-accredited program. */
  accreditedProgram?: boolean
}

/** Whether a rule's `holds` is met. A rule with none can't be tested, and never matches. */
export function holdsMet(holds: Holds | undefined, held: Held): boolean {
  if (!holds) return false
  if (holds.accreditedProgram && !held.accreditedProgram) return false
  const groups = holds.allOf ?? []
  const allOf = groups.every((group) => group.some((id) => held.credits.has(id)))
  const designation = holds.designationAnyOf
    ? holds.designationAnyOf.some((d) => held.designations.has(d))
    : true
  return allOf && designation
}

/** Whether a requirement is already met by what the reader holds. */
export function requirementMet(req: PathwayRequirement, held: Held): boolean {
  if (req.id && held.credits.has(req.id)) return true
  return !!req.orCreditFor && req.orCreditFor.every((id) => held.credits.has(id))
}

export interface PathwayMatch {
  rule: PathwayRule
  /** What is still required, after what the reader holds. */
  remaining: PathwayRequirement[]
}

/** The pathway rules that apply to a reader, fewest requirements left first. */
export function pathwayMatches(held: Held): PathwayMatch[] {
  return PATHWAY_RULES.filter((rule) => holdsMet(rule.holds, held))
    .map((rule) => ({ rule, remaining: rule.requires.filter((r) => !requirementMet(r, held)) }))
    .sort((a, b) => a.remaining.length - b.remaining.length)
}

/** The routes that give credit for one VEE topic. */
export function veeRoutes(requirement: VeeId, body?: CreditBody): CreditRoute[] {
  return VEE_ROUTES.filter((r) => r.requirement === requirement && (!body || r.body === body))
}
