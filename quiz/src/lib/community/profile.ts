// A reader's Community profile as data (docs/community-makeover.md §4): off
// until they go live, then shown with the fields they switch on. The database
// is the authority (supabase/migrations/20261218_community_profiles.sql): it
// checks the handle, the age and the guidelines again, and only ever hands
// another reader a live, unhidden profile's switched-on fields. This module is
// the app's half: the fields, the handle's format (to say what is wrong before
// a save), what a reader's line says and when a face pile is drawn. Pure and
// tested.

import { parseAvatarUrl } from '../avatar'
import { GUIDELINES_VERSION } from './guidelines'

/** HANDLE_PATTERN in the migration's `community_handle_problem`. */
export const HANDLE_PATTERN = /^[A-Za-z][A-Za-z0-9_]{2,23}$/

/** `community_reserved_handles`, seeded by the migration; the database also holds a private list of terms. */
export const RESERVED_HANDLES: readonly string[] = [
  'admin', 'administrator', 'moderator', 'mod', 'staff', 'official', 'support', 'help', 'system',
  'actuarialnotes', 'actuarial_notes', 'soa', 'cas', 'cia', 'iaa', 'ami', 'tutor', 'everyone', 'anonymous',
]

/** A face pile, or a count of readers, is drawn from this many up (the SQL's `HAVING count(*) >= 3`). */
export const PILE_MIN = 3

export type ProfileField = 'exams' | 'city' | 'path' | 'streak' | 'replies' | 'groups'

export const PROFILE_FIELDS: readonly { key: ProfileField; label: string; hint: string }[] = [
  { key: 'exams', label: 'Exam and sitting', hint: 'So readers sitting it with you find you' },
  { key: 'city', label: 'City', hint: 'Your Community city. Never a location' },
  { key: 'path', label: 'Your exams', hint: 'Passed and studying, as squares' },
  { key: 'streak', label: 'Streak', hint: 'Days in a row studied' },
  { key: 'replies', label: 'Events you’re going to', hint: 'Your character on those events' },
  { key: 'groups', label: 'Groups you follow', hint: 'Listed on your profile' },
]

export type ShowFields = Record<ProfileField, boolean>

/** Off by default, but for the exam: the one field a cohort is found by. */
export const DEFAULT_SHOW: ShowFields = { exams: true, city: false, path: false, streak: false, replies: false, groups: false }

export interface PathStep {
  key: string
  state: 'done' | 'studying'
}

export interface AnimalAvatar {
  type: 'animal'
  value: string
  variant?: string
  hat?: string
  glasses?: string
  necklace?: string
}

export const DEFAULT_AVATAR: AnimalAvatar = { type: 'animal', value: 'fox' }

/** The reader's own profile, as their own row holds it. */
export interface OwnProfile {
  handle: string
  avatar: AnimalAvatar
  live: boolean
  show: ShowFields
  examKey: string | null
  sitting: string | null
  city: string | null
  adult: boolean
  guidelinesVersion: number | null
  hiddenRule: number | null
  hidden: boolean
}

/** Another reader, as far as they show themselves. */
export interface Reader {
  handle: string
  avatar: AnimalAvatar
  examKey: string | null
  sitting: string | null
  city: string | null
  path: PathStep[]
  streak: number | null
  groups: string[]
  going: string[]
  followed: boolean
  isSelf: boolean
}

export interface ReaderPile {
  readers: number
  faces: { handle: string; avatar: AnimalAvatar }[]
}

export type HandleProblem = 'handle-format' | 'handle-blocked'

/** What is wrong with a handle that the app can tell before saving (the database also checks taken handles and its private terms). */
export function handleProblem(raw: string): HandleProblem | null {
  const handle = raw.trim()
  if (!HANDLE_PATTERN.test(handle)) return 'handle-format'
  if (RESERVED_HANDLES.includes(handle.toLowerCase())) return 'handle-blocked'
  return null
}

/** What each answer of `save_community_profile` means, for the reader. */
export const SAVE_PROBLEM: Readonly<Record<string, string>> = {
  'signed-out': 'Sign in to save a profile.',
  'handle-format': 'A handle is 3 to 24 letters, numbers or underscores, starting with a letter.',
  'handle-blocked': 'That handle isn’t allowed. Choose another.',
  'handle-taken': 'Someone already has that handle.',
  avatar: 'Your profile shows your Gem Shop character. Choose one in the Gem Shop first.',
  'not-adult': 'Live profiles are for readers 18 or older.',
  guidelines: 'Accept the community guidelines to go live.',
  hidden: 'Your profile is hidden by a moderator, so it can’t go live.',
}

/** The character on the account, as a Community avatar: an animal, or the fox when the account shows something else (a photo never reaches Community). */
export function communityAvatar(avatarUrl: string | null | undefined): AnimalAvatar {
  const parsed = parseAvatarUrl(avatarUrl ?? '')
  if (parsed.type !== 'animal') return DEFAULT_AVATAR
  const out: AnimalAvatar = { type: 'animal', value: parsed.value }
  if (parsed.variant) out.variant = parsed.variant
  if (parsed.worn?.hat) out.hat = parsed.worn.hat
  if (parsed.worn?.glasses) out.glasses = parsed.worn.glasses
  if (parsed.worn?.necklace) out.necklace = parsed.worn.necklace
  return out
}

/** An avatar from the database, drawn by `AvatarDisplay` (which reads the JSON form). */
export function avatarUrlOf(avatar: AnimalAvatar): string {
  return JSON.stringify(avatar)
}

function parseAvatar(raw: unknown): AnimalAvatar {
  if (!raw || typeof raw !== 'object') return DEFAULT_AVATAR
  const r = raw as Record<string, unknown>
  if (r.type !== 'animal' || typeof r.value !== 'string' || !/^[a-z]{2,20}$/.test(r.value)) return DEFAULT_AVATAR
  const out: AnimalAvatar = { type: 'animal', value: r.value }
  for (const k of ['variant', 'hat', 'glasses', 'necklace'] as const) {
    if (typeof r[k] === 'string') out[k] = r[k] as string
  }
  return out
}

function parsePath(raw: unknown): PathStep[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter((s): s is PathStep => !!s && typeof s === 'object' && typeof (s as PathStep).key === 'string' && ((s as PathStep).state === 'done' || (s as PathStep).state === 'studying'))
    .slice(0, 40)
}

const str = (v: unknown) => (typeof v === 'string' && v ? v : null)
const strs = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [])

export function parseOwnProfile(row: Record<string, unknown> | null | undefined): OwnProfile | null {
  if (!row || typeof row.handle !== 'string') return null
  return {
    handle: row.handle,
    avatar: parseAvatar(row.avatar),
    live: row.live === true,
    show: {
      exams: row.show_exams !== false,
      city: row.show_city === true,
      path: row.show_path === true,
      streak: row.show_streak === true,
      replies: row.show_replies === true,
      groups: row.show_groups === true,
    },
    examKey: str(row.exam_key),
    sitting: str(row.sitting),
    city: str(row.city),
    adult: !!row.adult_confirmed_at,
    guidelinesVersion: typeof row.guidelines_version === 'number' ? row.guidelines_version : null,
    hiddenRule: typeof row.hidden_rule === 'number' ? row.hidden_rule : null,
    hidden: !!row.hidden_at,
  }
}

export function parseReader(row: Record<string, unknown>): Reader | null {
  if (typeof row.handle !== 'string') return null
  return {
    handle: row.handle,
    avatar: parseAvatar(row.avatar),
    examKey: str(row.exam_key),
    sitting: str(row.sitting),
    city: str(row.city),
    path: parsePath(row.path),
    streak: typeof row.streak === 'number' ? row.streak : null,
    groups: strs(row.groups),
    going: strs(row.going),
    followed: row.followed === true,
    isSelf: row.is_self === true,
  }
}

/** A face pile from `community_event_readers` / `community_group_readers`, or null below PILE_MIN. */
export function parsePile(row: Record<string, unknown>): ReaderPile | null {
  const readers = typeof row.readers === 'number' ? row.readers : 0
  if (readers < PILE_MIN) return null
  const faces = Array.isArray(row.faces)
    ? row.faces
        .filter((f): f is Record<string, unknown> => !!f && typeof f === 'object' && typeof (f as Record<string, unknown>).handle === 'string')
        .map(f => ({ handle: f.handle as string, avatar: parseAvatar(f.avatar) }))
        .slice(0, 5)
    : []
  return { readers, faces }
}

/** Whether going live needs the guidelines step (never accepted, or an older version). */
export function needsGuidelines(profile: OwnProfile | null): boolean {
  return profile?.guidelinesVersion !== GUIDELINES_VERSION
}

/** A sitting kept as `YYYY-MM`, from the exam's date. */
export function sittingOf(date: string | null | undefined): string | null {
  const m = date ? /^(\d{4})-(\d{2})/.exec(date) : null
  return m ? `${m[1]}-${m[2]}` : null
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "May 2027". */
export function sittingLabel(sitting: string | null | undefined): string | null {
  const m = sitting ? /^(\d{4})-(\d{2})$/.exec(sitting) : null
  if (!m) return null
  const month = MONTHS[Number(m[2]) - 1]
  return month ? `${month} ${m[1]}` : null
}

/** An exam's short name for a square or a line: `CAS-5` → `5`, `MAS-I` stays. */
export function examShort(key: string): string {
  return key.replace(/^(CAS|CIA|FSA)-/, '')
}

/** The reader's exams as the profile's path: passed first, then studying, in the order given. */
export function pathFromProgress(progress: Readonly<Record<string, string>>): PathStep[] {
  const done = Object.keys(progress).filter(k => progress[k] === 'completed').map(key => ({ key, state: 'done' as const }))
  const studying = Object.keys(progress).filter(k => progress[k] === 'in_progress').map(key => ({ key, state: 'studying' as const }))
  return [...done, ...studying].slice(0, 40)
}

/** "Exam 5 · May 2027 · Toronto · 12-day streak": what a reader shows, in one line. */
export function readerLine(r: Pick<Reader, 'examKey' | 'sitting' | 'city' | 'streak'>, examName?: (key: string) => string): string {
  const exam = r.examKey ? (examName ? examName(r.examKey) : `Exam ${examShort(r.examKey)}`) : null
  return [exam, sittingLabel(r.sitting), r.city, r.streak ? `${r.streak}-day streak` : null].filter(Boolean).join(' · ')
}

/** "3 readers going", "You and 3 readers going". */
export function pileLabel(pile: ReaderPile, verb: string, selfHandle?: string | null): string {
  const self = !!selfHandle && pile.faces.some(f => f.handle === selfHandle)
  const others = self ? pile.readers - 1 : pile.readers
  if (self) return `You and ${others} ${others === 1 ? 'reader' : 'readers'} ${verb}`
  return `${pile.readers} readers ${verb}`
}
