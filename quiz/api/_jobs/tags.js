// What a posting asks for, read off its own words (api/jobs-feed.js,
// scripts/jobs-employers.mjs): the level (a student's co-op or internship, an
// entry-level role, or an experienced one), the practice area, the exams and
// designations it names, how many exams it asks for, and whether it is written
// in French. **Read, never guessed**: a tag is set only where the title or the
// description says it, and an employer's own line of business (`area`) is used
// only when the posting's words name none. The description is read here and
// never stored or sent on: only the tags leave this module.
//
// Pure and tested (src/lib/jobsTags.test.ts). The exam ids are the app's
// (lib/jobs.ts, `JOB_EXAMS`), which holds the two tables together.

/** The exams a posting can name, each with the words that name it. */
export const EXAM_PATTERNS = [
  ['P', /\bexams?\s+P(?:-1)?\b|\bP\s*(?:\/|and|&|,)\s*FM\b/i],
  ['FM', /\bexams?\s+(?:P\s*(?:\/|and|&|,)\s*)?FM(?:-2)?\b|\bP\s*(?:\/|and|&|,)\s*FM\b/i],
  ['FAM', /\bFAM\b/],
  ['SRM', /\bSRM\b/],
  ['PA', /\bexams?\s+PA\b/i],
  ['ALTAM', /\bALTAM\b/],
  ['ASTAM', /\bASTAM\b/],
  ['ATPA', /\bATPA\b/],
  ['MAS-I', /\bMAS[- ]?(?:I|1)\b(?![I\d])/],
  ['MAS-II', /\bMAS[- ]?(?:II|2)\b/],
]

/** The designations a posting can ask for. */
export const DESIGNATIONS = ['ACAS', 'FCAS', 'ASA', 'FSA', 'ACIA', 'FCIA']

const NUMBER_WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 }

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

/** A description's words: tags and entities out, white space folded. */
export function plainText(html) {
  return String(html ?? '')
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim()
}

/** The CAS's numbered exams a text names: "Exam 5", "Exams 5 and 6", "CAS Exams 7, 8 or 9". */
function casExams(text) {
  const out = new Set()
  for (const m of text.matchAll(/\bexams?\s+([5-9](?:\s*(?:,|and|&|\/|or)\s*[5-9])*)\b/gi)) {
    for (const d of m[1].match(/[5-9]/g)) out.add(d)
  }
  return [...out]
}

/** The fewest exams a text asks for: "2+ exams", "at least three actuarial exams", "two or more SOA exams". */
export function examCount(text) {
  const m = text.match(/\b(\d|one|two|three|four|five|six|seven|eight)\s*(?:\+|or more)?\s+(?:actuarial\s+|SOA\s+|CAS\s+|preliminary\s+|professional\s+)*exams?\b/i)
  if (!m) return null
  const n = NUMBER_WORDS[m[1].toLowerCase()] ?? Number(m[1])
  return n >= 1 && n <= 12 ? n : null
}

const STUDENT = /\bintern(?:ship)?s?\b|\bco-?op\b|\bstagiaire\b|\bstage\b|\bsummer (?:analyst|associate|program)\b|\bstudent\b|\bwork term\b/i
const LEADER = /\b(?:director|directeur|directrice|vp|avp|svp|vice[- ]president|head of|chief|manager|gestionnaire|lead|principal|managing)\b/i
const SENIOR = /\b(?:senior|sr\.?|principal|lead|specialist|consultant|conseill[eè]re?|actuary|actuaire)\b/i
const ENTRY_TITLE = /\b(?:analyst|analyste|assistant|associate|junior|entry)\b/i
const ENTRY_TEXT = /\bentry[- ]level\b|\bnew grad(?:uate)?s?\b|\brecent grad(?:uate)?s?\b|\b0\s*[-–to]+\s*2 years\b/i

/** Student (co-op, internship), entry or experienced, from the title and then the text. */
export function jobLevel(title, text = '') {
  if (STUDENT.test(title)) return 'student'
  if (LEADER.test(title) || SENIOR.test(title)) return 'experienced'
  if (ENTRY_TITLE.test(title) || ENTRY_TEXT.test(text)) return 'entry'
  return 'experienced'
}

const AREAS = [
  ['pc', /\bproperty\b|\bcasualty\b|\bP&C\b|\bgeneral insurance\b|\bpersonal lines\b|\bcommercial lines\b|\bspecialty lines\b|\bauto(?:mobile)?\b|\bhomeowners?\b|\bworkers'? ?comp|\bIARD\b|\bdommages\b/i],
  ['health', /\bhealth\b|\bmedical\b|\bmedicare\b|\bmedicaid\b|\bgroup benefits\b|\bdental\b|\bsanté\b/i],
  ['pension', /\bpension\b|\bretirement\b|\bdefined benefit\b|\bOPEB\b|\bretraite\b/i],
  ['life', /\blife\b|\bannuit(?:y|ies)\b|\bmortality\b|\bvie\b/i],
]

/** The practice area the words name: the title first, then the employer's line, then the text. */
export function jobArea(title, text = '', employerArea = null) {
  for (const [id, re] of AREAS) if (re.test(title)) return id
  if (employerArea) return employerArea
  // In a description, P&C words and life words both turn up in boilerplate: only a clear majority counts.
  const hits = AREAS.map(([id, re]) => [id, (text.match(new RegExp(re.source, 'gi')) ?? []).length])
  hits.sort((a, b) => b[1] - a[1])
  return hits[0][1] >= 2 && hits[0][1] >= 2 * hits[1][1] ? hits[0][0] : null
}

const FRENCH = /\b(?:actuariat|actuaire|stagiaire|analyste|conseill[eè]re?|été|automne|hiver|poste|principale?)\b|\(e\)/i

/** Every tag the posting's words support; a tag with nothing behind it is left out. */
export function jobTags({ title, description = '', employerArea = null }) {
  const text = plainText(description)
  const both = `${title} ${text}`
  const exams = [...EXAM_PATTERNS.filter(([, re]) => re.test(both)).map(([id]) => id), ...casExams(both)]
  const designations = DESIGNATIONS.filter(d => new RegExp(`\\b${d}\\b`).test(both))
  const tags = { level: jobLevel(title, text) }
  const area = jobArea(title, text, employerArea)
  if (area) tags.area = area
  if (exams.length) tags.exams = exams
  if (designations.length) tags.designations = designations
  const count = examCount(text)
  if (count) tags.examCount = count
  if (FRENCH.test(title)) tags.french = true
  return tags
}
