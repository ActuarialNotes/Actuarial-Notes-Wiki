// The Jobs popups' pictures (docs/jobs.md, "Pictures"): a photo of the city a
// popup lists, and the logo of who each posting is from. Both are local copies
// in `public/`, never hotlinks, so opening Jobs sends nothing to Wikimedia or
// to an employer. Kept out of lib/jobs.ts, which Apply's home reads, so the
// photo table rides only in the Jobs chunk.
//
// - City photos: `data/jobCityPhotos.json`, written by
//   `scripts/job-city-photos.mjs` (never hand-edited) — each the lead photo of
//   the city's Wikipedia article, freely licensed on Wikimedia Commons, credited
//   with its author and licence. A city with no photo there shows none.
// - Logos: `public/job-logos/`, each the employer's own site icon (its
//   apple-touch-icon or favicon), keyed by the board the posting was read from
//   (api/_jobs/sources.js). A recruiter's posting names no employer, so it
//   carries the recruiter's logo.

import data from '@/data/jobCityPhotos.json'
import type { JobPosting } from './jobs'

export interface JobCityPhoto {
  src: string
  width: number
  height: number
  artist: string | null
  license: string
  /** The file's page on Wikimedia Commons. */
  file: string
}

const PHOTOS = data.photos as Record<string, JobCityPhoto>
const CITIES = data.cities as Record<string, string>

/** The photo of a city the map labels ("Minneapolis, MN"), or null. */
export function cityPhoto(label: string): JobCityPhoto | null {
  const article = CITIES[label]
  return article ? PHOTOS[article] ?? null : null
}

/** The credit under a photo: "Photo: Tony Webster, CC BY 2.0". */
export function photoCredit(photo: Pick<JobCityPhoto, 'artist' | 'license'>): string {
  return `Photo${photo.artist ? `: ${photo.artist}` : ''}, ${photo.license}`
}

const LOGO = '/job-logos'

/** Each board's logo, by the board's id in api/_jobs/sources.js (`gh:<board>:`, `ashby:<board>:`). */
export const BOARD_LOGOS: Readonly<Record<string, string>> = {
  oscar: `${LOGO}/oscar.png`,
  ethoslife: `${LOGO}/ethos.png`,
  pieinsurance: `${LOGO}/pie.png`,
  cloverhealth: `${LOGO}/clover.png`,
  coalition: `${LOGO}/coalition.png`,
  lemonade: `${LOGO}/lemonade.png`,
  akur8: `${LOGO}/akur8.png`,
  kin: `${LOGO}/kin.png`,
  steadily: `${LOGO}/steadily.png`,
  openly: `${LOGO}/openly.png`,
  ladder: `${LOGO}/ladder.png`,
  bestow: `${LOGO}/bestow.png`,
  shepherd: `${LOGO}/shepherd.png`,
}

/** A recruiter's logo, by its source id: its postings name no employer. */
export const SOURCE_LOGOS: Readonly<Record<string, string>> = {
  dwsimpson: `${LOGO}/dwsimpson.png`,
}

/** The board a posting was read from, out of its id ("gh:oscar:123" → "oscar"), or null. */
export function postingBoard(id: string): string | null {
  const m = id.match(/^(?:gh|ashby):([^:]+):/)
  return m ? m[1] : null
}

/** One or two letters for a tile with no logo: "Kin Insurance" → "KI", "Akur8" → "A". */
export function monogram(name: string): string {
  const words = name.replace(/^Through\s+/i, '').split(/\s+/).filter(w => /^[A-Za-z0-9]/.test(w))
  return words.slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?'
}

/** The mark beside a posting: its employer's logo, or its recruiter's, with a monogram to fall back on. */
export function postingLogo(job: Pick<JobPosting, 'id' | 'source'>, from: string): { name: string; short: string; logo?: string } {
  const board = postingBoard(job.id)
  const logo = (board && BOARD_LOGOS[board]) || SOURCE_LOGOS[job.source]
  return { name: from, short: monogram(from), logo }
}
