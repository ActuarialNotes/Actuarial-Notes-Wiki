// The awards: banners that can't be bought with gems, each unlocked by a
// moment the app already records and named after the actuarial idea that
// describes it. Each one is a row in `user_banners`, worn like any banner, and
// unlocked with its own short scene (components/BannerUnlock.tsx), played once
// per account on a device (lib/bannerUnlock.ts).
//
//   Fully Credible   a gifted Pro subscription (redeem-beta-code grants it)
//   Fully Developed  every concept on an exam's syllabus at Level 3 (Today)
//   Ultimate Loss    an exam marked as passed (components/AwardWatcher.tsx)

export type AwardId = 'fully_credible' | 'fully_developed' | 'ultimate_loss'

/** The scene that plays before the stamp comes down. */
export type AwardScene = 'credibility' | 'triangle' | 'development'

export interface Award {
  id: AwardId
  /** The banner's name, and the words on its stamp. */
  label: string
  /** The banner as the rail's small pill shows it. */
  short: string
  scene: AwardScene
  /** What earns it, for a reader who hasn't: under the padlock in the Gem Shop. */
  how: string
  /** The line above the scene. */
  kicker: (exam: string | null) => string
  /** The heading after the stamp. */
  title: (exam: string | null) => string
  /** One or two sentences under it. */
  body: (exam: string | null, replay: boolean) => string
}

export const AWARDS: readonly Award[] = [
  {
    id: 'fully_credible',
    label: 'Fully Credible',
    short: 'Z = 1',
    scene: 'credibility',
    how: 'Comes with a gift of Pro',
    kicker: () => 'A gift',
    title: () => 'You’re fully credible',
    body: (_exam, replay) => replay
      ? 'Given with a gift of Pro. Z = 1, so no complement of credibility is needed.'
      : 'Someone gave you Pro, and it comes with this banner. Z = 1, so no complement of credibility is needed.',
  },
  {
    id: 'fully_developed',
    label: 'Fully Developed',
    short: 'Dev 100%',
    scene: 'triangle',
    how: 'Every concept on an exam’s syllabus at Level 3',
    kicker: exam => exam ?? 'Fully Developed',
    title: () => 'Fully developed',
    body: (exam, replay) => replay || !exam
      ? 'Every concept on a syllabus at Level 3. The triangle is complete.'
      : `Every concept on the ${exam} syllabus is at Level 3. The triangle is complete.`,
  },
  {
    id: 'ultimate_loss',
    label: 'Ultimate Loss',
    short: 'Ultimate',
    scene: 'development',
    how: 'Mark an exam as passed',
    kicker: exam => exam ?? 'Ultimate Loss',
    title: exam => exam ? `${exam} took the loss` : 'The exam took the loss',
    body: (_exam, replay) => replay
      ? 'An exam passed and closed at ultimate. Nothing left to emerge.'
      : 'You passed. It’s developed to ultimate, with nothing left to emerge.',
  },
]

export function awardById(id: string): Award | undefined {
  return AWARDS.find(a => a.id === id)
}

export function isAwardId(id: string): id is AwardId {
  return AWARDS.some(a => a.id === id)
}

/** The first exam marked as passed, as its name ("Exam P"), or null. */
export function passedExam(progress: Record<string, string>): string | null {
  const key = Object.keys(progress).sort().find(k => progress[k] === 'completed')
  return key ? examName(key) : null
}

/** An exam's name from its progress key: `P` → Exam P, `CAS-5` → Exam 5. */
export function examName(key: string): string {
  return `Exam ${key.replace(/^(CAS|CIA|SOA)-/, '')}`
}

/** Whether a syllabus is fully developed: it has concepts and every one is at Level 3. */
export function isFullyDeveloped(counts: { total: number; level3: number }): boolean {
  return counts.total > 0 && counts.level3 === counts.total
}

// ── The triangle ──────────────────────────────────────────────────────────────

/** The triangle's size: accident years down, development ages across. */
export const TRIANGLE_SIZE = 6

export interface TriangleCell {
  row: number
  col: number
  /** On the diagonal of a calendar year already known when the scene opens. */
  known: boolean
  /** Which of the unknown diagonals it is on, 0 first; -1 when known. */
  wave: number
}

/** Every cell of an n × n triangle-to-rectangle, row by row. */
export function triangleCells(n: number = TRIANGLE_SIZE): TriangleCell[] {
  const cells: TriangleCell[] = []
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const diagonal = row + col
      const known = diagonal < n
      cells.push({ row, col, known, wave: known ? -1 : diagonal - n })
    }
  }
  return cells
}

/** How many unknown diagonals have filled by `t` (0–1) of the scene. */
export function wavesFilled(t: number, n: number = TRIANGLE_SIZE): number {
  const waves = n - 1
  if (t <= 0) return 0
  if (t >= 1) return waves
  return Math.min(waves, Math.floor(t * waves + 0.0001))
}

/** The share of cells filled once `waves` diagonals have, 0–1. */
export function filledShare(waves: number, n: number = TRIANGLE_SIZE): number {
  const cells = triangleCells(n)
  return cells.filter(c => c.known || c.wave < waves).length / cells.length
}

// ── The development curve ─────────────────────────────────────────────────────

/**
 * Cumulative losses at each age as a share of ultimate: an illustration of a
 * development pattern (made up for the scene, labelled nowhere as data). Ends
 * at exactly 1.
 */
export const DEVELOPMENT_PATTERN: readonly number[] = [0.42, 0.68, 0.83, 0.92, 0.97, 0.99, 1]

/** The share of ultimate at `t` (0–1) along the curve, eased between ages. */
export function developedAt(t: number, pattern: readonly number[] = DEVELOPMENT_PATTERN): number {
  if (t <= 0) return pattern[0]
  if (t >= 1) return pattern[pattern.length - 1]
  const x = t * (pattern.length - 1)
  const i = Math.floor(x)
  const f = x - i
  const s = f * f * (3 - 2 * f)
  return pattern[i] + (pattern[i + 1] - pattern[i]) * s
}

/** The age-to-ultimate factor at a share of ultimate: 1 / share, three decimals as printed. */
export function ageToUltimate(share: number): string {
  return (1 / Math.max(share, 0.0001)).toFixed(3)
}
