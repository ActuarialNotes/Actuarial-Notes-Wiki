// The Jobs map's server half (api/jobs-feed.js, api/_jobs/): the sources read
// the way they publish, every location placed or left off the map. The
// endpoint is plain JS, exercised from here the way passRate*.test.ts do theirs.
import { describe, expect, it } from 'vitest'
import { foldName, locate, parseAddress, parseLocation } from '../../api/_jobs/locate.js'
import { READ_SOURCES, isActuarial, parseAshby, parseGreenhouse, parseJobPostingPage, parseYmRss, sitemapJobUrls } from '../../api/_jobs/sources.js'
import { assemble, cacheControl } from '../../api/jobs-feed.js'

const GAZ: Record<string, [number, number]> = {
  'US|IL|bloomington': [4048, -8899],
  'US|IN|bloomington': [4916, -8653],
  'US|NY|new york': [4071, -7401],
  'US|IL|schaumburg': [4203, -8808],
  'CA|MB|winnipeg': [4988, -9714],
  'CA|QC|montreal': [4550, -7360],
  'NL||amsterdam': [5237, 489],
  'FR||paris': [4887, 233],
  'GB||london': [5150, -12],
}

describe('parseLocation', () => {
  it('reads city, state or province, and country', () => {
    expect(parseLocation('Bloomington, Illinois')).toEqual({ city: 'Bloomington', region: 'IL', country: 'US' })
    expect(parseLocation('Winnipeg, Manitoba, Canada')).toEqual({ city: 'Winnipeg', region: 'MB', country: 'CA' })
    expect(parseLocation('New York, New York, United States')).toEqual({ city: 'New York', region: 'NY', country: 'US' })
    expect(parseLocation('Toronto or Mississauga, Ontario, Canada')).toEqual({ city: 'Toronto', region: 'ON', country: 'CA' })
    expect(parseLocation('Amsterdam, Netherlands')).toEqual({ city: 'Amsterdam', region: null, country: 'NL' })
    expect(parseLocation('Arlington, VA')).toEqual({ city: 'Arlington', region: 'VA', country: 'US' })
    expect(parseLocation('US-IL-Bloomington;US-TX-Dallas')).toEqual({ city: 'Bloomington', region: 'IL', country: 'US' })
  })
  it('places nothing that names no city', () => {
    for (const text of ['Remote', 'Remote US', 'Nationwide', 'United States', 'NC', 'Multiple U.S. Locations | Remote', '', 'Paris']) {
      expect(parseLocation(text), text).toBeNull()
    }
  })
})

describe('locate', () => {
  it('finds a city by its state, never another state’s town of the same name', () => {
    expect(locate(parseLocation('Bloomington, Illinois'), GAZ)).toMatchObject({ lat: 40.48, label: 'Bloomington, IL' })
    expect(locate(parseLocation('Montréal, Quebec, Canada'), GAZ)).toMatchObject({ label: 'Montréal, QC' })
    expect(locate(parseAddress('New York City', 'New York', 'United States'), GAZ)).toMatchObject({ label: 'New York, NY' })
    expect(locate(parseLocation('Amsterdam, North Holland, Netherlands'), GAZ)).toMatchObject({ label: 'Amsterdam, Netherlands' })
    // Intl names an old code like today's (FX and FR are both "France", UK and GB "United Kingdom"): today's is kept.
    expect(locate(parseAddress('Paris', 'Ile-de-France', 'France'), GAZ)).toMatchObject({ label: 'Paris, France', country: 'FR' })
    expect(locate(parseLocation('London, England, United Kingdom'), GAZ)).toMatchObject({ label: 'London, United Kingdom', country: 'GB' })
    // A number a recruiter's form puts after the city is not part of its name.
    expect(locate(parseAddress('New York 17+', 'New York', 'US'), GAZ)).toMatchObject({ label: 'New York, NY' })
    expect(locate(parseLocation('Bloomington, Ohio'), GAZ)).toBeNull()
    expect(locate(null, GAZ)).toBeNull()
  })
  it('folds names', () => {
    expect(foldName('St. Petersburg')).toBe(foldName('Saint Petersburg'))
    expect(foldName('Montréal')).toBe('montreal')
  })
})

describe('the sources', () => {
  it('keeps only actuarial titles', () => {
    expect(isActuarial('Senior Actuarial Analyst')).toBe(true)
    expect(isActuarial('Conseiller en actuariat')).toBe(true)
    expect(isActuarial('Marketing Manager')).toBe(false)
  })

  it('reads a YM Careers feed: title and employer split, the place off the description', () => {
    const xml = `<rss><channel>
      <item><link>https://careers.casact.org/jobs/rss/22802288/senior-p-c-actuarial-analyst</link>
        <title>Senior P&amp;C Actuarial Analyst | State Farm</title>
        <description>Bloomington, Illinois,  Location  US-IL-Bloomington</description>
        <pubDate>Thu, 03 Dec 2026 16:39:21 -0500</pubDate></item>
      <item><link>https://careers.casact.org/jobs/rss/1/x</link><title>Marketing Manager | Casualty Actuarial Society</title>
        <description>Arlington, VA, text</description><pubDate>Fri, 11 Dec 2026 12:07:21 -0500</pubDate></item>
      <item><link>https://careers.casact.org/jobs/rss/2/y</link><title>Summer Intern - Actuarial | Admiral</title>
        <description>Moorestown, New Jersey,  As a Summer Intern in our department</description><pubDate>Wed, 14 Oct 2026 18:06:31 -0400</pubDate></item>
    </channel></rss>`
    const jobs = parseYmRss(xml, { id: 'cas' })
    expect(jobs.map(j => j.title)).toEqual(['Senior P&C Actuarial Analyst', 'Summer Intern - Actuarial'])
    expect(jobs[0]).toMatchObject({ id: 'ym:22802288', employer: 'State Farm', posted: '2026-12-03', location: 'Bloomington, Illinois' })
    expect(jobs[1].location).toBe('Moorestown, New Jersey')
  })

  it('reads Greenhouse and Ashby boards', () => {
    const gh = parseGreenhouse({ jobs: [
      { id: 1, title: 'Senior Actuarial Analyst', location: { name: 'New York, New York, United States' }, absolute_url: 'https://x.com/1', first_published: '2026-10-16T11:56:12-04:00', company_name: 'Oscar Health' },
      { id: 2, title: 'Engineer', location: { name: 'Remote' }, absolute_url: 'https://x.com/2' },
    ] }, 'oscar')
    expect(gh).toHaveLength(1)
    expect(gh[0]).toMatchObject({ employer: 'Oscar Health', posted: '2026-10-16' })
    const ashby = parseAshby({ jobs: [{
      id: 'f', title: 'Pricing Actuary', location: 'New York City', jobUrl: 'https://jobs.ashbyhq.com/akur8/f', publishedAt: '2026-10-23T15:15:58Z',
      address: { postalAddress: { addressLocality: 'New York City', addressRegion: 'New York', addressCountry: 'United States' } },
      secondaryLocations: [{ location: 'Chicago', address: { postalAddress: { addressLocality: 'Chicago', addressRegion: 'Illinois', addressCountry: 'United States' } } }],
    }] }, 'akur8', 'Akur8')
    expect(ashby[0].parts.map(p => p.city)).toEqual(['New York City', 'Chicago'])
    expect(ashby[0].location).toBe('New York City · Chicago')
    expect(ashby[0].remote).toBe(false)
  })

  it('marks a posting remote only where its source says so', () => {
    const gh = parseGreenhouse({ jobs: [
      { id: 1, title: 'Actuary', location: { name: 'Remote - USA' }, absolute_url: 'https://x.com/1' },
      { id: 2, title: 'Actuary II', location: { name: 'United States' }, absolute_url: 'https://x.com/2' },
    ] }, 'pie')
    expect(gh.map(j => j.remote)).toEqual([true, false])
    // Ashby's own flag, even where the location names a country ("UK") or an office.
    const ashby = parseAshby({ jobs: [
      { id: 'a', title: 'Actuary, UK', location: 'UK', isRemote: true, workplaceType: 'Remote', jobUrl: 'https://jobs.ashbyhq.com/l/a' },
      { id: 'b', title: 'Pricing Actuary', location: 'Remote', workplaceType: 'Remote', jobUrl: 'https://jobs.ashbyhq.com/k/b',
        address: { postalAddress: { addressLocality: 'St. Petersburg', addressRegion: 'Florida', addressCountry: 'United States' } } },
      { id: 'c', title: 'Actuarial Data Scientist', location: 'Paris', isRemote: true, workplaceType: 'Hybrid', jobUrl: 'https://jobs.ashbyhq.com/a/c' },
    ] }, 'l', 'Lemonade')
    // A hybrid role isn't remote, though Ashby's isRemote says true for it.
    expect(ashby.map(j => j.remote)).toEqual([true, true, false])
    expect(ashby[1].parts.map(p => p.city)).toEqual(['St. Petersburg'])
    const page = (extra: string) => `<script type="application/ld+json">{"@type":"JobPosting","title":"Actuary","datePosted":"2026-12-17"${extra},
      "jobLocation":{"@type":"Place","address":{"addressLocality":"Schaumburg","addressRegion":"IL","addressCountry":"US"}}}</script>`
    expect(parseJobPostingPage(page(',"jobLocationType":"TELECOMMUTE"'), 'https://x/1', { id: 'dwsimpson' })?.remote).toBe(true)
    expect(parseJobPostingPage(page(''), 'https://x/1', { id: 'dwsimpson' })?.remote).toBe(false)
    // The title's own "Hybrid" wins over the flag; "Remote or Hybrid" is still remote.
    const titled = (title: string) => page(',"jobLocationType":"TELECOMMUTE"').replace('"title":"Actuary"', `"title":"${title}"`)
    expect(parseJobPostingPage(titled('Senior Actuary - Hybrid'), 'https://x/1', { id: 'dwsimpson' })?.remote).toBe(false)
    expect(parseJobPostingPage(titled('Actuary - Remote or Hybrid'), 'https://x/1', { id: 'dwsimpson' })?.remote).toBe(true)
  })

  it('reads a recruiter’s sitemap and each posting’s JobPosting', () => {
    expect(sitemapJobUrls('<loc>https://jobs.dwsimpson.com/jb/Actuary-Jobs-in-Chicago-Illinois/1</loc><loc>https://jobs.dwsimpson.com/about</loc>'))
      .toEqual(['https://jobs.dwsimpson.com/jb/Actuary-Jobs-in-Chicago-Illinois/1'])
    const page = (title: string, extra = '') => `<script type="application/ld+json">{"@type":"Organization"}</script>
      <script type="application/ld+json">{"@type":"JobPosting","title":"${title}","datePosted":"2026-12-17"${extra},
      "jobLocation":{"@type":"Place","address":{"addressLocality":"Schaumburg","addressRegion":"IL","addressCountry":"US"}}}</script>`
    const job = parseJobPostingPage(page('Actuarial Property Lead'), 'https://jobs.dwsimpson.com/jb/x/14462940', { id: 'dwsimpson' })
    expect(job).toMatchObject({ id: 'dwsimpson:14462940', employer: null, posted: '2026-12-17', location: 'Schaumburg, IL' })
    expect(parseJobPostingPage(page('Quick Apply'), 'https://x/1', { id: 'dwsimpson' })).toBeNull()
    expect(parseJobPostingPage(page('Actuary', ',"validThrough":"2020-01-01"'), 'https://x/1', { id: 'dwsimpson' })).toBeNull()
  })

  it('places each posting once, the CAS’s and the Academy’s copy of one posting kept once', () => {
    const one = { id: 'ym:1', title: 'Actuary', employer: 'Acme', source: 'cas', url: 'https://a/1', posted: '2026-12-01', location: 'Schaumburg, Illinois', parts: [parseLocation('Schaumburg, Illinois')] }
    const jobs = assemble([
      { jobs: [one] },
      { jobs: [{ ...one, source: 'academy' }, { ...one, id: 'ym:2', title: 'Pricing Actuary', location: 'Remote', parts: [] }] },
    ], GAZ)
    expect(jobs.map(j => [j.id, j.places.map(p => p.label)])).toEqual([['ym:1', ['Schaumburg, IL']], ['ym:2', []]])
    expect('parts' in jobs[0]).toBe(false)
    expect(jobs.map(j => j.remote)).toEqual([false, false])
  })

  it('reads no career centre whose terms bar it', () => {
    expect(READ_SOURCES.map(s => s.id)).not.toContain('cas')
    expect(READ_SOURCES.map(s => s.id)).not.toContain('academy')
  })

  it('tags a Greenhouse posting from its escaped description, keeps its requisition and drops the text', () => {
    const [job] = parseGreenhouse({ jobs: [{
      id: 9, title: 'Actuarial Analyst', location: { name: 'Remote' }, absolute_url: 'https://x.com/9', company_name: 'Oscar Health', requisition_id: 'R0009204',
      content: '&lt;p&gt;Passed Exam P and 2+ exams; ASA preferred.&lt;/p&gt;',
    }] }, 'oscar', 'health')
    expect(job.reqId).toBe('R0009204')
    expect(job.tags).toEqual({ level: 'entry', area: 'health', exams: ['P'], designations: ['ASA'], examCount: 2 })
    expect(JSON.stringify(job)).not.toContain('preferred')
  })

  it('keeps one posting an employer lists twice under one requisition', () => {
    const one = { id: 'gh:a:1', title: 'Actuary', employer: 'Acme', source: 'greenhouse', url: 'https://a/1', posted: null, location: 'Remote', reqId: 'R1', parts: [], tags: { level: 'experienced' } }
    const jobs = assemble([{ jobs: [one, { ...one, id: 'gh:a:2', title: 'Actuary (Remote)', location: 'Remote US' }] }], GAZ)
    expect(jobs.map(j => j.id)).toEqual(['gh:a:1'])
    expect('reqId' in jobs[0]).toBe(false)
  })
})

describe('cacheControl', () => {
  const long = (r: object[]) => /s-maxage=21600/.test(cacheControl(r))
  it('keeps a whole read for six hours', () => {
    expect(long([{ ok: true }, { ok: true, partial: false }])).toBe(true)
  })
  it('keeps a read that ran out of time only a few minutes', () => {
    expect(cacheControl([{ ok: true }, { ok: true, partial: true }])).toMatch(/s-maxage=300$/)
  })
  it('keeps a read that lost a source only a few minutes', () => {
    expect(cacheControl([{ ok: true }, { ok: false }])).toMatch(/s-maxage=300$/)
  })
  it('keeps a failure briefly', () => {
    expect(cacheControl([{ ok: false }, { ok: false }])).toMatch(/s-maxage=120$/)
  })
})
