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
//   apple-touch-icon or favicon), written by `scripts/job_logos.py` and keyed by
//   the source the posting was read from, or its board (api/_jobs/sources.js).
//   A recruiter's posting names no employer, so it carries the recruiter's logo.

import data from '@/data/jobCityPhotos.json'
import logoKeys from '@/data/jobLogos.json'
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

/** The sources and boards with a logo in `public/job-logos/`, by the id each has in api/_jobs/sources.js. */
export const LOGO_KEYS: ReadonlySet<string> = new Set(logoKeys)

/** The board a posting was read from, out of its id ("gh:oscar:123" → "oscar"), or null. */
export function postingBoard(id: string): string | null {
  const m = id.match(/^(?:gh|ashby|lever):([^:]+):/)
  return m ? m[1] : null
}

/** One or two letters for a tile with no logo: "Kin Insurance" → "KI", "Akur8" → "A". */
export function monogram(name: string): string {
  const words = name.replace(/^Through\s+/i, '').split(/\s+/).filter(w => /^[A-Za-z0-9]/.test(w))
  return words.slice(0, 2).map(w => w[0].toUpperCase()).join('') || '?'
}

/** The mark beside a posting: its employer's logo, or its recruiter's, with a monogram to fall back on. */
export function postingLogo(job: Pick<JobPosting, 'id' | 'source'>, from: string): { name: string; short: string; logo?: string } {
  const key = postingBoard(job.id) ?? job.source
  return { name: from, short: monogram(from), logo: LOGO_KEYS.has(key) ? `/job-logos/${key}.png` : undefined }
}
