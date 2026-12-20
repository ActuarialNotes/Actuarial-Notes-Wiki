// The sources of the Jobs map (api/jobs-feed.js), each read the way it
// publishes: actuarial employers' job boards on Greenhouse and Ashby through
// their public job board APIs, and DW Simpson's postings through its sitemap
// and each posting's schema.org JobPosting. **Transcribed, never constructed**:
// a title, employer, link and date are passed through as the source states
// them; only a posting whose title says actuarial work is kept (`isActuarial`),
// from every source (DW Simpson lists analytics and pension roles too). Each
// posting's description is read for its tags (tags.js) and then dropped: the
// map keeps facts and a link, never the employer's text (docs/jobs.md).
//
// Not read: the CAS's and the Academy's career centres. Both publish RSS, but
// their terms bar using the site to find jobs for anyone but yourself, so a
// public feed of their postings waits for their permission (`permission:
// false`, skipped by api/jobs-feed.js; the parser stays for that day). Nor
// employers' Workday sites, whose search answers anything but a browser with a
// bot check: those are links under Where to look (data/jobPlaces.ts).
//
// The parsers are pure and tested (src/lib/jobsFeed.test.ts); the fetchers
// take `fetch` so the tests can hand them a page.

import { parseAddress, parseLocation } from './locate.js'
import { jobTags } from './tags.js'

// A board's `area` is the employer's own line of business, used for a posting
// only when its words name none (tags.js, `jobArea`).
export const SOURCES = [
  { id: 'cas', name: 'CAS Career Center', kind: 'rss', url: 'https://careers.casact.org/jobs/?display=rss', permission: false },
  { id: 'academy', name: 'American Academy of Actuaries Career Center', kind: 'rss', url: 'https://careercenter.actuary.org/jobs/?display=rss', permission: false },
  { id: 'dwsimpson', name: 'DW Simpson', kind: 'sitemap', url: 'https://jobs.dwsimpson.com/sitemap/102685/sitemap.xml', recruiter: true },
  {
    id: 'greenhouse', name: 'Greenhouse', kind: 'greenhouse',
    boards: { oscar: 'health', ethoslife: 'life', pieinsurance: 'pc', cloverhealth: 'health', coalition: 'pc' },
  },
  // Ashby's job board API names no employer: each board's name as the employer writes it.
  {
    id: 'ashby', name: 'Ashby', kind: 'ashby',
    boards: {
      lemonade: { name: 'Lemonade', area: 'pc' }, akur8: { name: 'Akur8', area: 'pc' }, kin: { name: 'Kin Insurance', area: 'pc' },
      steadily: { name: 'Steadily', area: 'pc' }, openly: { name: 'Openly', area: 'pc' }, ladder: { name: 'Ladder', area: 'life' },
      bestow: { name: 'Bestow', area: 'life' },
    },
  },
]

/** The sources the map reads: every one but those waiting for permission. */
export const READ_SOURCES = SOURCES.filter(s => s.permission !== false)

/** A location written as remote work: "Remote", "Remote US", "Remote - USA", "Work from home". */
export function saysRemote(text) {
  return typeof text === 'string' && /\b(remote|work from home|wfh|telecommute|virtual)\b/i.test(text)
}

/**
 * Remote, as the source flags it, unless the title says the role is hybrid and
 * not remote: DW Simpson marks "Senior Actuary - Hybrid" as TELECOMMUTE, and the
 * posting's own words win.
 */
export function remoteUnlessHybrid(flagged, title) {
  return flagged && !(/\bhybrid\b/i.test(title) && !saysRemote(title))
}

/** A title that says actuarial work: "Actuary", "Actuarial Analyst", "Actuariat". */
export function isActuarial(title) {
  return /actuar/i.test(title)
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export function decodeEntities(text) {
  return String(text)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\u00a0/g, ' ')
}

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))
  return m ? decodeEntities(m[1]).trim() : ''
}

const isoDate = value => {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10)
}

const clean = text => String(text).replace(/\s+/g, ' ').trim()

/**
 * A YM Careers RSS feed's postings. The title is "Job title | Employer", the
 * description opens with the location ("Bloomington, Illinois, …"), and the
 * link is the posting's page, its number the job's id on the network.
 */
export function parseYmRss(xml, source) {
  const out = []
  for (const [, item] of String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const full = clean(tag(item, 'title'))
    const cut = full.lastIndexOf(' | ')
    const title = cut > 0 ? full.slice(0, cut).trim() : full
    const employer = cut > 0 ? full.slice(cut + 3).trim() : null
    if (!title || !isActuarial(title)) continue
    const url = tag(item, 'link')
    if (!/^https:\/\//.test(url)) continue
    const id = url.match(/\/jobs\/(?:rss\/)?(\d+)/)?.[1] ?? url
    const description = clean(tag(item, 'description'))
    // The location is what comes before the text: the description's first two or three comma parts.
    const lead = description.match(/^((?:[^,]{1,60},\s*){1,3})/)?.[1] ?? ''
    const location = lead.split(',').map(s => s.trim()).filter(Boolean)
    const place = bestParts(location)
    const written = place ? location.slice(0, place.n).join(', ') : (location[0] ?? '')
    out.push({
      id: `ym:${id}`,
      title,
      employer: employer && /^https?:\/\//.test(employer) ? new URL(employer).hostname.replace(/^www\./, '') : employer,
      source: source.id,
      url,
      posted: isoDate(tag(item, 'pubDate')),
      location: written || null,
      remote: saysRemote(written),
      parts: place ? [place.parts] : [],
      tags: jobTags({ title, description }),
    })
  }
  return out
}

// The description's leading parts run into its text ("Moorestown, New Jersey, As a
// Summer Intern…"): the shortest run of them that reads as a place.
function bestParts(parts) {
  for (let n = 1; n <= Math.min(3, parts.length); n++) {
    const read = parseLocation(parts.slice(0, n).join(', '))
    if (read) return { parts: read, n }
  }
  return null
}

/** A Greenhouse board's postings (`/v1/boards/<board>/jobs`). */
export function parseGreenhouse(json, board, area = null) {
  const jobs = Array.isArray(json?.jobs) ? json.jobs : []
  return jobs.flatMap(j => {
    const title = clean(j?.title ?? '')
    const url = j?.absolute_url
    if (!title || !isActuarial(title) || typeof url !== 'string' || !/^https:\/\//.test(url)) return []
    const location = typeof j?.location?.name === 'string' ? clean(j.location.name) : null
    return [{
      id: `gh:${board}:${j.id}`,
      title,
      employer: typeof j.company_name === 'string' ? j.company_name : null,
      source: 'greenhouse',
      url,
      posted: isoDate(j.first_published ?? j.updated_at),
      location,
      reqId: typeof j.requisition_id === 'string' && j.requisition_id.trim() ? j.requisition_id.trim() : null,
      // Greenhouse has no remote field: the location as the employer writes it says so or not.
      remote: remoteUnlessHybrid(saysRemote(location), title),
      parts: [parseLocation(location ?? '')].filter(Boolean),
      // Greenhouse sends the description as escaped HTML: decoded once into HTML, read by tags.js.
      tags: jobTags({ title, description: decodeEntities(j.content ?? ''), employerArea: area }),
    }]
  })
}

/** An Ashby board's postings (`posting-api/job-board/<board>`): the main address and every other one. */
export function parseAshby(json, board, employer, area = null) {
  const jobs = Array.isArray(json?.jobs) ? json.jobs : []
  return jobs.flatMap(j => {
    const title = clean(j?.title ?? '')
    const url = j?.jobUrl
    if (!title || !isActuarial(title) || j?.isListed === false || typeof url !== 'string' || !/^https:\/\//.test(url)) return []
    const addresses = [j.address, ...(Array.isArray(j.secondaryLocations) ? j.secondaryLocations.map(s => s?.address) : [])]
    const parts = addresses
      .map(a => a?.postalAddress)
      .filter(Boolean)
      .map(p => parseAddress(p.addressLocality, p.addressRegion, p.addressCountry))
      .filter(Boolean)
    const written = [j.location, ...(Array.isArray(j.secondaryLocations) ? j.secondaryLocations.map(s => s?.location) : [])].filter(Boolean)
    return [{
      id: `ashby:${board}:${j.id}`,
      title,
      employer,
      source: 'ashby',
      url,
      posted: isoDate(j.publishedAt),
      location: written.length ? written.join(' · ') : null,
      // Ashby's `workplaceType` says so (Remote, Hybrid or OnSite); its `isRemote` is true for a hybrid
      // role too, so it counts only where no workplace type is given, as a written "Remote" does.
      remote: remoteUnlessHybrid(j.workplaceType ? j.workplaceType === 'Remote' : j.isRemote === true || written.some(saysRemote), title),
      parts,
      tags: jobTags({ title, description: j.descriptionPlain ?? j.descriptionHtml ?? '', employerArea: area }),
    }]
  })
}

/** The posting pages a recruiter's sitemap lists. */
export function sitemapJobUrls(xml) {
  return [...String(xml).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => decodeEntities(m[1])).filter(u => /^https:\/\/[^/]+\/jb\//.test(u))
}

/** A posting page's schema.org JobPosting, or null (one past its `validThrough` too). */
export function parseJobPostingPage(html, url, source, now = new Date()) {
  for (const [, block] of String(html).matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    let data
    try { data = JSON.parse(block) } catch { continue }
    const posting = [data].flat().find(d => d && d['@type'] === 'JobPosting')
    if (!posting) continue
    const title = clean(decodeEntities(posting.title ?? ''))
    if (!title || !isActuarial(title)) return null
    if (posting.validThrough && new Date(posting.validThrough) < now) return null
    const places = [posting.jobLocation].flat().filter(Boolean)
    const parts = places.map(l => l.address).filter(Boolean).map(a => parseAddress(a.addressLocality, a.addressRegion, a.addressCountry)).filter(Boolean)
    const written = places.map(l => l.address).filter(Boolean).map(a => [a.addressLocality, a.addressRegion].filter(Boolean).join(', ')).filter(Boolean)
    return {
      id: `${source.id}:${url.match(/\/(\d+)\/?$/)?.[1] ?? url}`,
      title,
      employer: null,
      source: source.id,
      url,
      posted: isoDate(posting.datePosted),
      location: written.join(' · ') || null,
      // schema.org's own word for remote work, or the address written as remote.
      remote: remoteUnlessHybrid([posting.jobLocationType].flat().includes('TELECOMMUTE') || written.some(saysRemote), title),
      reqId: typeof posting.identifier?.value === 'string' ? posting.identifier.value : null,
      parts,
      tags: jobTags({ title, description: decodeEntities(posting.description ?? '') }),
    }
  }
  return null
}

// ── Fetching ────────────────────────────────────────────────────────────────

const HEADERS = { 'user-agent': 'ActuarialNotes/1.0 (+https://quiz.actuarialnotes.com)', accept: '*/*' }

async function get(fetchFn, url, ms) {
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), ms)
  try {
    const res = await fetchFn(url, { headers: HEADERS, signal: ctl.signal })
    if (!res.ok) throw new Error(`${res.status}`)
    return await res.text()
  } finally { clearTimeout(timer) }
}

/** One source's postings; a source that can't be read gives none, and says so. */
export async function readSource(source, { fetchFn = fetch, deadline = Date.now() + 8000 } = {}) {
  const left = () => Math.max(500, deadline - Date.now())
  try {
    if (source.kind === 'rss') return { jobs: parseYmRss(await get(fetchFn, source.url, left()), source), ok: true }
    if (source.kind === 'greenhouse') {
      const lists = await Promise.allSettled(Object.entries(source.boards).map(async ([b, area]) => parseGreenhouse(JSON.parse(await get(fetchFn, `https://boards-api.greenhouse.io/v1/boards/${b}/jobs?content=true`, left())), b, area)))
      return { jobs: lists.flatMap(r => (r.status === 'fulfilled' ? r.value : [])), ok: lists.some(r => r.status === 'fulfilled') }
    }
    if (source.kind === 'ashby') {
      const lists = await Promise.allSettled(Object.entries(source.boards).map(async ([b, { name, area }]) => parseAshby(JSON.parse(await get(fetchFn, `https://api.ashbyhq.com/posting-api/job-board/${b}`, left())), b, name, area)))
      return { jobs: lists.flatMap(r => (r.status === 'fulfilled' ? r.value : [])), ok: lists.some(r => r.status === 'fulfilled') }
    }
    if (source.kind === 'sitemap') {
      const urls = sitemapJobUrls(await get(fetchFn, source.url, left()))
      const jobs = []
      let next = 0
      // Eight pages at a time, until the list or the time runs out.
      const worker = async () => {
        while (next < urls.length && Date.now() < deadline - 300) {
          const url = urls[next++]
          try {
            const job = parseJobPostingPage(await get(fetchFn, url, left()), url, source)
            if (job) jobs.push(job)
          } catch { /* one page missing leaves the rest */ }
        }
      }
      await Promise.all(Array.from({ length: 8 }, worker))
      return { jobs, ok: true, partial: next < urls.length }
    }
  } catch {
    return { jobs: [], ok: false }
  }
  return { jobs: [], ok: false }
}
