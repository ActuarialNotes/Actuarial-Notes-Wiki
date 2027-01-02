// The Jobs map's server half (api/jobs-feed.js, api/_jobs/): the sources read
// the way they publish, every location placed or left off the map. The
// endpoint is plain JS, exercised from here the way passRate*.test.ts do theirs.
import { describe, expect, it } from 'vitest'
import { findCity, foldName, locate, parseAddress, parseLocation } from '../../api/_jobs/locate.js'
import { READ_SOURCES, isActuarial, parseAdzuna, parseAshby, parseGreenhouse, parseJobPostingPage, parseLever, parseOracle, parseRmkPage, parseWorkdayPage, parseYmRss, readSource, robotsSitemaps, sitemapIndexUrls, sitemapJobUrls } from '../../api/_jobs/sources.js'
import { assemble, cacheControl } from '../../api/jobs-feed.js'
import { brokenKinds, freshSnapshot, isSnapshot, keptPostings, workdayTurn } from '../../api/_jobs/snapshot.js'

// The day the tests read a page on: a posting older than half a year is left out.
const NOW = new Date('2026-12-21T12:00:00Z')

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
  'DE||munchen': [4814, 1158],
  'CA|ON|toronto': [4370, -7942],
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
    // A form's aside is not part of the city's name.
    expect(locate(parseAddress('Unterföhring (bei München)', null, 'DE'), { 'DE||unterfohring': [4819, 1164] })).toMatchObject({ country: 'DE' })
    // A country as a careers site writes it: three letters, "UK", and a region that repeats it.
    expect(parseAddress('London', 'GB-LND', 'GBR')).toEqual({ city: 'London', region: 'lnd', country: 'GB' })
    expect(parseAddress('London', 'London', 'UK')).toMatchObject({ country: 'GB' })
    expect(parseAddress('New York', 'US-NY', 'USA')).toEqual({ city: 'New York', region: 'NY', country: 'US' })
    expect(locate(parseLocation('Bloomington, Ohio'), GAZ)).toBeNull()
    expect(locate(null, GAZ)).toBeNull()
  })
  it('folds names', () => {
    expect(foldName('St. Petersburg')).toBe(foldName('Saint Petersburg'))
    expect(foldName('Montréal')).toBe('montreal')
  })
})

describe('findCity', () => {
  const G: Record<string, [number, number]> = {
    ...GAZ, 'US|NY|york': [4270, -7790], 'US|CT|hartford': [4176, -7268], 'US|OH|columbus': [3998, -8299], 'US|GA|columbus': [3249, -8494],
    'FR||puteaux': [4888, 224], 'HK||hong kong': [2230, 11419], 'MY||kuala lumpur': [313, 10170], 'CA|QC|levis': [4680, -7118],
    'US|WI|toronto': [4300, -9000], 'US|CA|los angeles': [3402, -11841], 'US|DC|washington dc': [3890, -7702],
  }
  const at = (office: string, slug: string, country: string) => findCity({ office, slug, country }, G)?.label ?? null
  it('reads the city out of an office’s name, in the state the office or the address names', () => {
    expect(at('Hartford - Tower', 'CT---Hartford', 'US')).toBe('Hartford, CT')
    expect(at('Ohio - Columbus, One Nationwide Plaza', 'Ohio---Columbus', 'US')).toBe('Columbus, OH')
    expect(at('CA LA-515 Flower Street', 'Los-Angeles-CA-USA', 'US')).toBe('Los Angeles, CA')
    expect(at('Chicago or Washington, D.C.', 'Chicago-or-Washington-DC', 'US')).toBe('Washington, DC')
    expect(at('Puteaux Bellini', 'Puteaux', 'FR')).toBe('Puteaux, France')
    expect(at('Malaysia - KL Eco City', 'Malaysia---KL-Eco-City', 'MY')).toBe('Kuala Lumpur, Malaysia')
    expect(at('HK-AIA Building (Group Office)', 'Hong-Kong-HK', 'HK')).toMatch(/^Hong Kong/)
  })
  it('never reads a city out of a state’s name', () => {
    expect(at('New York', 'New-York', 'US')).toBe('New York, NY')
    expect(at('1271 Avenue of the Americas, New York, NY, USA', 'New-York-NY-USA', 'US')).toBe('New York, NY')
    expect(at('Midtown New York Office', 'NY-Midtown-New-York-Office', 'US')).toBe('New York, NY')
  })
  it('takes a city without its state only when one state has it', () => {
    expect(at('Toronto - 18 York Street', 'Toronto', 'CA')).toBe('Toronto, ON')
    expect(at('150, rue des Commandeurs Lévis', 'Lvis', 'CA')).toBe('Lévis, QC')
    expect(at('Columbus', 'Columbus', 'US')).toBeNull()
    expect(at('Hartford Building One', 'x', 'US')).toBeNull()
  })
  it('gives a remote office no city', () => {
    expect(at('Remote - Hartford, CT', 'Remote', 'US')).toBeNull()
    expect(at('Hartford', 'Remote-USA', 'US')).toBeNull()
  })
})

describe('the sources', () => {
  it('keeps only actuarial titles', () => {
    expect(isActuarial('Senior Actuarial Analyst')).toBe(true)
    expect(isActuarial('Conseiller en actuariat')).toBe(true)
    for (const title of ['Actuaire IARD', 'Team Lead Aktuar Norge', 'Attuario Vita', 'Atuário Pleno']) expect(isActuarial(title), title).toBe(true)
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
    expect(parseJobPostingPage(page(',"jobLocationType":"TELECOMMUTE"'), 'https://x/1', { id: 'dwsimpson' }, NOW)?.remote).toBe(true)
    expect(parseJobPostingPage(page(''), 'https://x/1', { id: 'dwsimpson' }, NOW)?.remote).toBe(false)
    // The title's own "Hybrid" wins over the flag; "Remote or Hybrid" is still remote.
    const titled = (title: string) => page(',"jobLocationType":"TELECOMMUTE"').replace('"title":"Actuary"', `"title":"${title}"`)
    expect(parseJobPostingPage(titled('Senior Actuary - Hybrid'), 'https://x/1', { id: 'dwsimpson' }, NOW)?.remote).toBe(false)
    expect(parseJobPostingPage(titled('Actuary - Remote or Hybrid'), 'https://x/1', { id: 'dwsimpson' }, NOW)?.remote).toBe(true)
  })

  it('reads a recruiter’s sitemap and each posting’s JobPosting', () => {
    expect(sitemapJobUrls('<loc>https://jobs.dwsimpson.com/jb/Actuary-Jobs-in-Chicago-Illinois/1</loc><loc>https://jobs.dwsimpson.com/about</loc>'))
      .toEqual(['https://jobs.dwsimpson.com/jb/Actuary-Jobs-in-Chicago-Illinois/1'])
    const page = (title: string, extra = '') => `<script type="application/ld+json">{"@type":"Organization"}</script>
      <script type="application/ld+json">{"@type":"JobPosting","title":"${title}","datePosted":"2026-12-17"${extra},
      "jobLocation":{"@type":"Place","address":{"addressLocality":"Schaumburg","addressRegion":"IL","addressCountry":"US"}}}</script>`
    const job = parseJobPostingPage(page('Actuarial Property Lead'), 'https://jobs.dwsimpson.com/jb/x/14462940', { id: 'dwsimpson' }, NOW)
    expect(job).toMatchObject({ id: 'dwsimpson:14462940', employer: null, posted: '2026-12-17', location: 'Schaumburg, IL' })
    expect(parseJobPostingPage(page('Quick Apply'), 'https://x/1', { id: 'dwsimpson' }, NOW)).toBeNull()
    expect(parseJobPostingPage(page('Actuary', ',"validThrough":"2020-01-01"'), 'https://x/1', { id: 'dwsimpson' }, NOW)).toBeNull()
  })

  it('reads a Lever board: the board’s name as the employer, Lever’s own word for remote', () => {
    const lever = parseLever([
      { id: 'a', text: 'Consulting Actuary', hostedUrl: 'https://jobs.lever.co/perrknight/a', createdAt: Date.UTC(2026, 11, 1), workplaceType: 'remote',
        categories: { location: 'U.S. Remote', allLocations: ['U.S. Remote'] }, descriptionPlain: 'FCAS or ACAS required.' },
      { id: 'b', text: 'Chief Actuary', hostedUrl: 'https://jobs.lever.co/protective/b', createdAt: Date.UTC(2026, 11, 2), workplaceType: 'onsite', categories: { location: 'Birmingham, AL' } },
      { id: 'c', text: 'Engineer', hostedUrl: 'https://jobs.lever.co/x/c', categories: { location: 'Remote' } },
    ], 'perrknight', 'Perr&Knight')
    expect(lever.map(j => [j.id, j.employer, j.remote, j.posted])).toEqual([['lever:perrknight:a', 'Perr&Knight', true, '2026-12-01'], ['lever:perrknight:b', 'Perr&Knight', false, '2026-12-02']])
    expect(lever[0].tags.designations).toEqual(['ACAS', 'FCAS'])
    expect(lever[1].parts).toEqual([{ city: 'Birmingham', region: 'AL', country: 'US' }])
  })

  it('reads an employer’s careers sitemap: only the addresses that say actuarial work, the employer named', () => {
    const xml = '<urlset><url><loc>https://careers.acme.com/job/london/senior-actuary/1/22</loc></url><url><loc>https://careers.acme.com/job/london/claims-handler/1/23</loc></url><url><loc>https://careers.acme.com/category/actuarial-jobs/1</loc></url><url><loc>https://careers.acme.com/job/paris/Charg%C3%A9-d%27%C3%A9tudes-actuarielles/1/24</loc></url></urlset>'
    const source = { id: 'acme', employer: 'Acme Re', titled: true, job: '/job/' }
    expect(sitemapJobUrls(xml, source)).toEqual(['https://careers.acme.com/job/london/senior-actuary/1/22', 'https://careers.acme.com/job/paris/Charg%C3%A9-d%27%C3%A9tudes-actuarielles/1/24'])
    expect(sitemapIndexUrls('<sitemapindex><sitemap><loc>https://careers.acme.com/sitemap1.xml</loc></sitemap></sitemapindex>')).toEqual(['https://careers.acme.com/sitemap1.xml'])
    // The address as a careers site writes it: a three-letter country, the region with its country, the place as a list.
    const page = `<script type="application/ld+json">{"@type":"JobPosting","title":"Senior Basis Development Actuary","datePosted":"2026-12-18",
      "hiringOrganization":{"name":"ERGO | Acme"},"jobLocation":[{"@type":"Place","address":{"addressLocality":"London","addressRegion":"GB-LND","addressCountry":"GBR"}},
      {"address":[{"name":"New York","addressRegion":"New York","addressCountry":"United States"}]}]}</script>`
    const job = parseJobPostingPage(page, 'https://careers.acme.com/job/london/senior-actuary/1/22', source, NOW)
    expect(job).toMatchObject({ employer: 'Acme Re', source: 'acme', location: 'London · New York, New York', remote: false })
    expect(job?.parts).toEqual([{ city: 'London', region: 'lnd', country: 'GB' }, { city: 'New York', region: 'NY', country: 'US' }])
    // A recruiter's form: the city written as the region, the country left to the site's own.
    const eames = '<script type="application/ld+json">{"@type":"JobPosting","title":"Pricing Actuary","datePosted":"2026-12-10","jobLocation":{"address":{"addressCountry":"","addressRegion":"London"}}}</script>'
    expect(parseJobPostingPage(eames, 'https://www.eames.com/jobs/29720-Pricing-Actuary/', { id: 'eames', country: 'GB' }, NOW)).toMatchObject({ employer: null, location: 'London', parts: [{ city: 'London', country: 'GB' }] })
    // A page still up half a year after it was posted is not a vacancy.
    expect(parseJobPostingPage(eames.replace('2026-12-10', '2025-01-30'), 'https://www.eames.com/jobs/1-Pricing-Actuary/', { id: 'eames', country: 'GB' }, NOW)).toBeNull()
  })

  it('reads a SuccessFactors posting page from its meta tags', () => {
    const page = (address: string, title = 'P&amp;C Reserving Actuary') => `<meta property="og:title" content="${title}" />${address}
      <meta itemprop="datePosted" content="Mon Nov 30 00:00:00 UTC 2026"><span class="jobdescription"><p>FCAS preferred. Exam 7 passed.</p></span>`
    const src = { id: 'swissre', employer: 'Swiss Re', area: 'pc' }
    const street = (a: string) => `<meta itemprop="streetAddress" content="${a}">`
    const london = parseRmkPage(page(street('London, GB')), 'https://careers.swissre.com/job/London-P&C-Reserving-Actuary/1461773833/', src, NOW)
    expect(london).toMatchObject({ id: 'swissre:1461773833', title: 'P&C Reserving Actuary', employer: 'Swiss Re', posted: '2026-11-30', location: 'London, GB', parts: [{ city: 'London', region: null, country: 'GB' }] })
    expect(london?.tags).toMatchObject({ area: 'pc', exams: ['7'], designations: ['FCAS'] })
    expect(parseRmkPage(page(street('Chicago, IL, US')), 'https://x/job/a/1/', src, NOW)?.parts).toEqual([{ city: 'Chicago', region: 'IL', country: 'US' }])
    // A state alone names no city; a postal code is no part of the place; a city-state's code names the city.
    expect(parseRmkPage(page(street('GA, US')), 'https://x/job/a/1/', src, NOW)?.parts).toEqual([])
    expect(parseRmkPage(page(street('OSLO, NO, 0191')), 'https://x/job/a/1/', src, NOW)?.parts).toEqual([{ city: 'OSLO', region: null, country: 'NO' }])
    expect(parseRmkPage(page(street('SG, 048583')), 'https://x/job/a/1/', src, NOW)?.parts).toEqual([{ city: 'Singapore', region: null, country: 'SG' }])
    // The address as separate tags, the city as a form wrote it.
    const tags = '<meta itemprop="addressLocality" content="North York - Toronto, ON (Hybr"><meta itemprop="addressRegion" content="ON"><meta itemprop="addressCountry" content="CA">'
    expect(parseRmkPage(page(tags), 'https://x/job/a/1/', src, NOW)).toMatchObject({ location: 'Toronto, ON, CA', parts: [{ city: 'Toronto', region: 'ON', country: 'CA' }] })
    expect(parseRmkPage(page(street('London, GB'), 'Claims Handler'), 'https://x/job/a/1/', src, NOW)).toBeNull()
    expect(parseRmkPage('<meta property="og:title" content="Actuary" />', 'https://x/job/a/1/', src, NOW)).toBeNull()
  })

  it('reads Adzuna’s search: its own link, the city its area ends in, its coordinates where that is a county', () => {
    const jobs = parseAdzuna({ results: [
      { id: '1', title: 'Senior <strong>Actuarial</strong> Analyst', company: { display_name: 'Acme Mutual' }, created: '2026-12-15T10:00:00Z', redirect_url: 'https://www.adzuna.com/land/ad/1',
        location: { display_name: 'Chicago, Cook County', area: ['US', 'Illinois', 'Cook County', 'Chicago'] }, description: 'ACAS preferred' },
      { id: '2', title: 'Actuary', company: { display_name: 'Acme Mutual' }, created: '2026-12-16T10:00:00Z', redirect_url: 'https://www.adzuna.com/land/ad/2',
        location: { display_name: 'Cook County, Illinois', area: ['US', 'Illinois', 'Cook County'] }, latitude: 41.84, longitude: -87.82 },
      { id: '3', title: 'Data Engineer', redirect_url: 'https://www.adzuna.com/land/ad/3' },
    ] }, 'us', { id: 'adzuna' })
    expect(jobs.map(j => j.id)).toEqual(['adzuna:1', 'adzuna:2'])
    expect(jobs[0]).toMatchObject({ title: 'Senior Actuarial Analyst', employer: 'Acme Mutual', posted: '2026-12-15', parts: [{ city: 'Chicago', region: 'IL', country: 'US' }] })
    expect(jobs[1]).toMatchObject({ parts: [], at: { lat: 41.84, lng: -87.82, label: 'Cook County, IL', country: 'US' } })
    const placed = assemble([{ jobs }], GAZ)
    expect(placed[0].places).toEqual([{ lat: 41.84, lng: -87.82, label: 'Cook County, IL', country: 'US' }])
    expect('at' in placed[0]).toBe(false)
  })

  it('reads Adzuna only where the deployment holds a key', async () => {
    const source = READ_SOURCES.find(s => s.id === 'adzuna')!
    const asked: string[] = []
    const fetchFn = async (url: string) => { asked.push(url); return { ok: true, text: async () => JSON.stringify({ results: [{ id: '9', title: 'Actuary', redirect_url: 'https://www.adzuna.com/land/ad/9' }] }) } }
    expect(await readSource(source, { fetchFn, env: {} })).toEqual({ jobs: [], ok: true, skipped: true })
    expect(asked).toEqual([])
    const read = await readSource({ ...source, countries: ['us'], pages: {}, wait: 1 }, { fetchFn, env: { ADZUNA_APP_ID: 'i', ADZUNA_APP_KEY: 'k' } })
    expect(new Set(read.jobs.map((j: { id: string }) => j.id))).toEqual(new Set(['adzuna:9']))
    expect(asked[0]).toContain('https://api.adzuna.com/v1/api/jobs/us/search/1?app_id=i&app_key=k')
  })

  it('reads a sitemap index down to its postings, a few pages at a time', async () => {
    const pages: Record<string, string> = {
      'https://c.acme.com/sitemap_index.xml': '<sitemapindex><sitemap><loc>https://c.acme.com/sitemap1.xml</loc></sitemap></sitemapindex>',
      'https://c.acme.com/sitemap1.xml': '<urlset><url><loc>https://c.acme.com/job/1/Pricing-Actuary</loc></url><url><loc>https://c.acme.com/job/2/Underwriter</loc></url></urlset>',
      'https://c.acme.com/job/1/Pricing-Actuary': `<script type="application/ld+json">{"@type":"JobPosting","title":"Pricing Actuary","datePosted":"${new Date().toISOString().slice(0, 10)}","jobLocation":{"address":{"addressLocality":"Toronto","addressRegion":"ON","addressCountry":"CA"}}}</script>`,
    }
    const asked: string[] = []
    const fetchFn = async (url: string) => { asked.push(url); return { ok: url in pages, status: 404, text: async () => pages[url] } }
    const read = await readSource({ id: 'acme', employer: 'Acme', kind: 'sitemap', url: 'https://c.acme.com/sitemap_index.xml', titled: true }, { fetchFn })
    expect(read).toMatchObject({ ok: true, partial: false })
    expect(read.jobs.map((j: { title: string; employer: string }) => [j.title, j.employer])).toEqual([['Pricing Actuary', 'Acme']])
    expect(asked).not.toContain('https://c.acme.com/job/2/Underwriter')
  })

  const workdayPage = (title: string, office: string, req = 'R1') => `<script type="application/ld+json">${JSON.stringify({
    '@type': 'JobPosting', title, datePosted: new Date().toISOString().slice(0, 10), identifier: { value: req }, jobLocationType: 'TELECOMMUTE',
    jobLocation: { address: { addressLocality: office, addressCountry: 'United States of America' } }, description: 'ACAS preferred',
  })}</script>`

  it('reads a Workday posting: remote only where the office or the title says so, whatever the page flags', () => {
    const source = { id: 'wd-acme', employer: 'Acme', kind: 'workday' }
    const url = 'https://acme.wd1.myworkdayjobs.com/Careers/job/IL---Bloomington/Pricing-Actuary_R-54106-1'
    const job = parseWorkdayPage(workdayPage('Pricing Actuary', 'Bloomington HQ'), url, source)!
    expect(job).toMatchObject({ id: 'wd-acme:R-54106', employer: 'Acme', remote: false, tags: { designations: ['ACAS'] } })
    expect(assemble([{ jobs: [job] }], GAZ)[0]).toMatchObject({ location: 'Bloomington, IL', places: [{ label: 'Bloomington, IL' }] })
    expect(parseWorkdayPage(workdayPage('Pricing Actuary', 'Remote USA'), url, source)!.remote).toBe(true)
    // A closed posting's page is still there, with nothing in it.
    expect(parseWorkdayPage('<script>postingAvailable: false</script>', url, source)).toBeNull()
  })

  it('reads the sitemaps a robots.txt names, not one an employer marks confidential', () => {
    expect(robotsSitemaps('Sitemap: https://a.com/Careers/siteMap.xml\nSitemap: https://a.com/Acme_Confidential/siteMap.xml\nUser-agent: *')).toEqual(['https://a.com/Careers/siteMap.xml'])
  })

  it('reads a Workday employer off its sitemaps and the addresses known before, waiting when told to', async () => {
    const host = 'https://acme.wd1.myworkdayjobs.com'
    const pages: Record<string, string> = {
      [`${host}/robots.txt`]: `Sitemap: ${host}/Careers/siteMap.xml`,
      [`${host}/Careers/siteMap.xml`]: `<urlset><url><loc>${host}/Careers/job/NY/Actuary_R1</loc></url><url><loc>${host}/Careers/job/NY/Clerk_R2</loc></url><url><loc>${host}/Careers/job/NY/Actuary-II_R5</loc></url></urlset>`,
      [`${host}/Careers/job/NY/Actuary_R1`]: workdayPage('Actuary', 'New York, NY'),
      [`${host}/Careers/job/NY/Old-Actuary_R3`]: workdayPage('Old Actuary', 'New York, NY', 'R3'),
    }
    let refused = false
    const fetchFn = async (url: string) => {
      if (url.endsWith('siteMap.xml') && !refused) { refused = true; return { ok: false, status: 429, text: async () => '' } }
      return { ok: url in pages, status: url.endsWith('_R5') ? 403 : 404, text: async () => pages[url] }
    }
    const read = await readSource({ id: 'wd-acme', employer: 'Acme', kind: 'workday', tenant: 'acme.wd1', gap: 1 }, { fetchFn, known: [`${host}/Careers/job/NY/Old-Actuary_R3`, `${host}/Careers/job/NY/Gone-Actuary_R4`] })
    expect(read.ok).toBe(true)
    expect(read.jobs.map((j: { id: string }) => j.id).sort()).toEqual(['wd-acme:R1', 'wd-acme:R3'])
    // Refused, not gone: it may still be up. The one that answered 404 is gone.
    expect(read.failed).toEqual([`${host}/Careers/job/NY/Actuary-II_R5`])
  })

  it('reads an Oracle Recruiting search: its link, every office, a city that is its own country', () => {
    const source = { id: 'acme', employer: 'Acme', host: 'x.fa.ocs.oraclecloud.com', siteNumber: 'CX_1' }
    const req = { Id: '7', Title: 'Reserving Actuary', PostedDate: '2026-12-10', PrimaryLocation: 'Singapore, Singapore', WorkplaceTypeCode: 'ORA_HYBRID', secondaryLocations: [{ Name: 'London, England, United Kingdom' }] }
    expect(parseOracle(req, { ExternalDescriptionStr: 'FCAS' }, source, NOW)).toMatchObject({
      id: 'acme:7', url: 'https://x.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/7', posted: '2026-12-10', remote: false,
      parts: [{ city: 'Singapore', country: 'SG' }, { city: 'London', country: 'GB' }], tags: { designations: ['FCAS'] },
    })
    expect(parseOracle({ ...req, Title: 'Underwriter' }, null, source, NOW)).toBeNull()
  })

  it('names every source once, and an employer for every site that is not a recruiter’s', () => {
    const ids = READ_SOURCES.map(s => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const s of READ_SOURCES.filter(s => s.kind === 'sitemap' || s.kind === 'rmk')) {
      expect(Boolean(s.employer) !== Boolean(s.recruiter), s.id).toBe(true)
      expect(String(s.url), s.id).toMatch(/^https:\/\//)
    }
  })

  it('keeps a search engine’s copy of an employer’s own posting once', () => {
    const own = { id: 'intact:1', title: 'Pricing Actuary', employer: 'Intact', source: 'intact', url: 'https://a/1', posted: '2026-12-01', location: 'Toronto, ON', parts: [{ city: 'Toronto', region: 'ON', country: 'CA' }] }
    const copy = { ...own, id: 'adzuna:7', source: 'adzuna', location: 'Toronto, Ontario', url: 'https://www.adzuna.ca/land/ad/7' }
    expect(assemble([{ jobs: [own] }, { jobs: [copy] }], GAZ).map(j => j.id)).toEqual(['intact:1'])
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
  it('keeps a read that ran out of time a quarter of an hour, and still serves it stale', () => {
    expect(cacheControl([{ ok: true }, { ok: true, partial: true }])).toMatch(/s-maxage=900, stale-while-revalidate=86400$/)
  })
  it('keeps a read that lost a source a quarter of an hour', () => {
    expect(cacheControl([{ ok: true }, { ok: false }])).toMatch(/s-maxage=900/)
  })
  it('keeps a read that lost some of a source’s pages a quarter of an hour', () => {
    expect(cacheControl([{ ok: true }, { ok: true, partial: false, failed: ['https://x/1'] }])).toMatch(/s-maxage=900/)
    expect(long([{ ok: true, failed: [] }])).toBe(true)
  })
  it('keeps a failure briefly', () => {
    expect(cacheControl([{ ok: false }, { ok: false }])).toMatch(/s-maxage=120$/)
  })
})

describe('the daily list', () => {
  const now = Date.parse('2026-12-21T12:00:00Z')
  const job = (id: string, source: string, title = id) => ({ id, source, title, employer: 'Acme', location: null, url: `https://x/${id}`, places: [] })
  const snapshot = { jobs: [job('a:1', 'a'), job('b:1', 'b'), job('b:2', 'b'), job('c:1', 'c')], asOf: '2026-12-20T12:00:00Z',
    sources: [{ id: 'a' }, { id: 'b' }, { id: 'c', readAt: '2026-12-10T12:00:00Z' }] }

  it('keeps what could not be read today, for a week, and nothing that was read and is gone', () => {
    const kept = (results: object[], jobs: object[] = []) => keptPostings(snapshot, results as never, jobs as never, now).map((j: { id: string }) => j.id)
    expect(kept([{ source: { id: 'a' }, ok: true }, { source: { id: 'b' }, ok: true, failed: ['https://x/b:2'] }])).toEqual(['b:2'])
    expect(kept([{ source: { id: 'a' }, ok: false }])).toEqual(['a:1'])
    expect(kept([{ source: { id: 'a' }, ok: false }], [job('a:1', 'a')])).toEqual([])
    // Down since the tenth: its postings go.
    expect(kept([{ source: { id: 'c' }, ok: false }])).toEqual([])
    // On Workday the wait between turns is longer, and one waiting its turn keeps its postings.
    expect(kept([{ source: { id: 'c', kind: 'workday' }, ok: true, resting: true }])).toEqual(['c:1'])
    expect(kept([{ source: { id: 'c', kind: 'workday' }, ok: true }])).toEqual([])
    expect(keptPostings(null, [], [], now)).toEqual([])
  })

  it('asks a fifth of the employers on Workday a day, each in its turn, refused or not', () => {
    const sources = [...Array.from({ length: 10 }, (_, i) => ({ id: `w${i}`, kind: 'workday' })), { id: 's', kind: 'sitemap' }]
    const seen = new Map<string, number>()
    let previous: object | null = null
    for (let day = 1; day <= 5; day++) {
      const turn = workdayTurn(sources as never, previous as never).map((s: { id: string }) => s.id)
      expect(turn).toHaveLength(2)
      for (const id of turn) seen.set(id, day)
      // Never read, only asked.
      previous = { sources: [...seen].map(([id, d]) => ({ id, ok: false, readAt: null, triedAt: `2026-12-0${d}` })) }
    }
    expect(seen.size).toBe(10)
    const old = { sources: sources.map((s, i) => ({ id: s.id, readAt: i === 7 ? '2026-12-01' : '2026-12-09' })) }
    expect(workdayTurn(sources as never, old as never)[0].id).toBe('w7')
  })

  it('says when most sources of one kind could not be read', () => {
    const of = (kind: string, n: number, down: number, more = {}) => Array.from({ length: n }, (_, i) => ({ source: { id: `${kind}${i}`, kind }, ok: i >= down, ...more }))
    expect(brokenKinds([...of('sitemap', 40, 3), ...of('workday', 6, 4)] as never)).toEqual([{ kind: 'workday', asked: 6, down: 4 }])
    expect(brokenKinds([...of('workday', 6, 3), ...of('ashby', 1, 1)] as never)).toEqual([])
    expect(brokenKinds(of('workday', 6, 6, { resting: true }) as never)).toEqual([])
  })

  it('is served while it is recent, and passed over when it is old, missing or not a list', async () => {
    const answer = (json: unknown, ok = true) => ({ now, fetchFn: async () => ({ ok, json: async () => json }) as never })
    expect(await freshSnapshot(answer(snapshot))).toEqual(snapshot)
    expect(await freshSnapshot(answer({ ...snapshot, asOf: '2026-12-17T12:00:00Z' }))).toBeNull()
    expect(await freshSnapshot(answer(snapshot, false))).toBeNull()
    expect(await freshSnapshot(answer({ jobs: [] }))).toBeNull()
    expect(await freshSnapshot({ now, fetchFn: async () => { throw new Error('down') } })).toBeNull()
    expect(isSnapshot(snapshot)).toBe(true)
  })
})
