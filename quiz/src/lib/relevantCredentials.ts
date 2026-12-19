// Which credentials Study Guides' home lists for one reader: those whose route
// takes one of the reader's exams, and the credential they chose on Your path.
// A reader studying Exam PA sees the ASA and FSA, not the CAS's or the CIA's. A
// reader with no exams and no credential chosen sees them all, and the rest
// are always a tap away (`hidden`).

import type { Track } from '../data/tracks'

export interface CredentialSplit<T extends Pick<Track, 'key' | 'sections'>> {
  shown: T[]
  hidden: T[]
}

export function relevantCredentials<T extends Pick<Track, 'key' | 'sections'>>(
  credentials: readonly T[],
  examKeys: readonly string[],
  selectedTrack: string | null,
): CredentialSplit<T> {
  const exams = new Set(examKeys)
  const fits = (t: T) =>
    t.key === selectedTrack || t.sections.some(s => s.items.some(i => exams.has(i.id) || (i.or != null && exams.has(i.or))))
  const shown = credentials.filter(fits)
  if (shown.length === 0) return { shown: [...credentials], hidden: [] }
  return { shown, hidden: credentials.filter(t => !fits(t)) }
}
