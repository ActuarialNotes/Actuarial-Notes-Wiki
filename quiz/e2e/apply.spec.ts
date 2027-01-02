import { test, expect, type Page } from './test'
import { signIn } from './fixtures/signedIn'

/**
 * Apply's home (docs/redesign-spec.md §7c.1): Projects, Workflows and Tools as
 * cards, in that order, each tapped into, each with one count and what the
 * reader last touched. It is the fourth of the places. An exam with no project
 * yet has a Projects card marked Coming soon, which opens a preview.
 */

const BRIEF = 'Collision Claim Severity'

const CHICAGO = { lat: 41.88, lng: -87.63, label: 'Chicago, IL', country: 'US' }
const JOBS_FEED = {
  jobs: [
    { id: 'a', title: 'Senior Actuarial Analyst', employer: 'Acme Insurance', source: 'cas', url: 'https://careers.casact.org/jobs/1', posted: '2026-12-17', location: 'Chicago, Illinois', places: [CHICAGO], tags: { level: 'experienced', area: 'pc', exams: ['5'], designations: ['ACAS'] } },
    { id: 'b', title: 'Pricing Actuary', employer: null, source: 'dwsimpson', url: 'https://jobs.dwsimpson.com/jb/x/2', posted: '2026-12-10', location: 'Chicago, IL', places: [CHICAGO], tags: { level: 'experienced' } },
    { id: 'c', title: 'Reserving Actuary', employer: 'Beta Re', source: 'ashby', url: 'https://jobs.ashbyhq.com/beta/3', posted: '2026-12-01', location: 'New York City', places: [{ lat: 40.71, lng: -74.01, label: 'New York, NY', country: 'US' }], tags: { level: 'entry', area: 'pc' } },
    { id: 'd', title: 'Actuary', employer: 'Gamma', source: 'greenhouse', url: 'https://boards.greenhouse.io/gamma/4', posted: '2026-11-20', location: 'Remote', places: [], remote: true, tags: { level: 'entry' } },
  ],
  sources: [{ id: 'dwsimpson', name: 'DW Simpson', ok: true, count: 1 }],
  asOf: '2026-12-19T00:00:00Z',
}

async function startAttempt(page: Page) {
  await page.goto('/project')
  await page.getByRole('button', { name: 'New project' }).first().click()
  await page.getByRole('dialog', { name: 'New project' }).getByRole('button', { name: new RegExp(BRIEF) }).click()
  const sheet = page.getByRole('dialog', { name: BRIEF })
  await sheet.getByRole('radio', { name: /^Practice/ }).click()
  await sheet.getByRole('button', { name: 'Start project' }).click()
  await expect(page.getByTestId('attempt-overview')).toBeVisible()
}

test.describe('apply', () => {
  test('Jobs shows employers’ head offices on the globe when the layer is switched on', async ({ page }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await page.goto('/apply/jobs')
    const toggle = page.getByTestId('jobs-hq-toggle')
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await expect(page.getByTestId('jobs-hq-legend')).toHaveCount(0)
    await toggle.click()
    await expect(page).toHaveURL(/hq=1/)
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByTestId('jobs-hq-legend')).toBeVisible()
    // The list goes to Head offices: every one a row, narrowed by a search, and a row opens its city's head offices.
    await expect(page.getByTestId('jobs-tab-hq')).toHaveAttribute('aria-pressed', 'true')
    await expect(page.getByTestId('jobs-hq-item').first()).toBeVisible()
    await page.getByTestId('jobs-hq-search').fill('allstate')
    await expect(page.getByTestId('jobs-hq-item')).toHaveCount(1)
    await page.getByTestId('jobs-hq-item').click()
    await expect(page.getByTestId('jobs-hq-row')).toContainText('Allstate')
    await page.keyboard.press('Escape')
    // A jobs tab leaves the head offices on the globe and puts the postings back in the list.
    await page.getByTestId('jobs-tab-all').click()
    await expect(page).toHaveURL(/hq=map/)
    await expect(page.getByTestId('jobs-hq-legend')).toBeVisible()
    await expect(page.getByTestId('job-posting').first()).toBeVisible()
    await toggle.click()
    await expect(page).not.toHaveURL(/hq=/)
    await expect(page.getByTestId('jobs-hq-legend')).toHaveCount(0)
  })

  test('On a phone the Jobs list is a sheet that rests at three stops', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 720 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
    const page = await context.newPage()
    const jobs = Array.from({ length: 60 }, (_, i) => ({ ...JOBS_FEED.jobs[0], id: `m${i}`, title: `Actuarial Analyst ${i}` }))
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: { ...JOBS_FEED, jobs } }))
    await page.goto('/apply/jobs')
    const sheet = page.getByTestId('jobs-panel')
    const list = page.getByTestId('jobs-list')
    await expect(page.getByTestId('job-posting').first()).toBeVisible()
    const cdp = await context.newCDPSession(page)
    /** One finger from a point `from` px below the sheet's top edge, `by` px (down is positive), held still before it lifts. */
    const pull = async (from: number, by: number) => {
      const x = 195
      const y = (await sheet.boundingBox())!.y + from
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
      for (let i = 1; i <= 10; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y + (by * i) / 10 }] })
      await page.waitForTimeout(150)
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    }
    await expect(sheet).toHaveAttribute('data-sheet', 'half')

    // Down by its head: the head alone, cut off exactly where the list begins.
    await pull(60, 220)
    await expect(sheet).toHaveAttribute('data-sheet', 'peek')
    await expect.poll(async () => Math.round((await list.boundingBox())!.y - (await sheet.boundingBox())!.y - (await sheet.boundingBox())!.height)).toBe(0)

    // Up again, then a pull on the list raises the sheet to the title before the list itself moves.
    await pull(60, -190)
    await expect(sheet).toHaveAttribute('data-sheet', 'half')
    await pull(220, -200)
    await expect(sheet).toHaveAttribute('data-sheet', 'full')
    await expect(page.getByTestId('jobs-back')).toBeInViewport()

    // A posting opened from down the list, and closed: the list is where it was left.
    await list.evaluate(el => el.scrollTo({ top: 900 }))
    await page.getByTestId('job-open').filter({ hasText: 'Actuarial Analyst 9' }).first().tap()
    await expect(page.getByTestId('job-detail')).toBeVisible()
    await page.goBack()
    await expect(sheet).toHaveAttribute('data-sheet', 'full')
    await expect.poll(() => list.evaluate(el => el.scrollTop)).toBeGreaterThan(400)
    await context.close()
  })

  test('Jobs puts the postings on a globe beside one list, searched, saved and applied to', async ({ page, context }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await context.route('https://careers.casact.org/**', route => route.fulfill({ body: 'posting' }))
    await page.goto('/apply')
    await expect(page.getByTestId('apply-jobs-count')).toHaveText('4 jobs')
    await page.getByTestId('apply-jobs-open').click()
    await expect(page).toHaveURL(/\/apply\/jobs$/)
    await expect(page.getByRole('heading', { name: 'Jobs', level: 1 })).toBeVisible()
    await expect(page.getByTestId('jobs-map').getByTestId('community-map')).toBeVisible()
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')

    // One list beside the globe, every posting in it, newest first.
    const rows = page.getByTestId('jobs-rows').getByTestId('job-posting')
    await expect(page.getByTestId('jobs-tab-all')).toHaveText('All 4')
    await expect(rows).toHaveCount(4)
    // A row prints what the posting names, and never counts the reader's exams against it.
    await expect(rows.first().getByTestId('job-tag')).toHaveText(['Experienced', 'Property and casualty', 'Exam 5', 'ACAS'])
    await expect(rows.first()).not.toContainText('to go')
    // Every detail is led by its icon.
    for (const meta of await rows.first().locator('[data-meta]').all()) await expect(meta.locator('svg')).toHaveCount(1)
    // Saved and Applied show a count only once there is one.
    await expect(page.getByTestId('jobs-tab-saved')).toHaveText('Saved')
    await expect(rows.nth(1)).toContainText('Through DW Simpson')

    // The search is a button in the globe's top right corner; it narrows the list and the globe, and rides the address.
    await page.getByTestId('jobs-search-open').click()
    await page.getByTestId('jobs-search').fill('reserving')
    await expect(rows).toHaveCount(1)
    await expect(rows.first()).toContainText('Reserving Actuary')
    await expect(page.getByTestId('jobs-count')).toHaveText('1 job in 1 city')
    await expect(page).toHaveURL(/q=reserving/)
    await page.getByTestId('jobs-search-close').click()
    await expect(page.getByTestId('jobs-search')).toHaveCount(0)
    await expect(page).not.toHaveURL(/q=/)
    await expect(rows).toHaveCount(4)

    // Remote is a switch in the list's head; nothing floats over the globe's foot.
    for (const gone of ['jobs-elsewhere', 'jobs-spin']) await expect(page.getByTestId(gone)).toHaveCount(0)
    await expect(page.getByTestId('jobs-panel').getByTestId('jobs-remote')).toHaveText('Remote 1')
    await page.getByTestId('jobs-remote').click()
    await expect(page).toHaveURL(/remote=1/)
    await expect(page.getByTestId('jobs-count')).toHaveText('1 remote job')
    await expect(rows).toHaveText([/Actuary.*Remote/])
    await page.getByTestId('jobs-remote').click()
    await expect(rows).toHaveCount(4)

    // A posting opens in the list's place, on the address; the way out is the foot's button.
    await rows.first().getByTestId('job-open').click()
    await expect(page).toHaveURL(/job=a/)
    const job = page.getByTestId('job-detail')
    await expect(job.getByTestId('job-page')).toContainText('Acme Insurance')
    await expect(job.getByTestId('jobs-city-photo')).toHaveCount(0)
    await expect(job.locator('dt svg')).toHaveCount(await job.locator('dt').count())
    await expect(job.getByRole('link', { name: 'ACAS' })).toHaveAttribute('href', /\/wiki\/concept\/Associate\+of\+the\+Casualty/)
    await expect(job.getByTestId('job-posting-link')).toHaveAttribute('href', 'https://careers.casact.org/jobs/1')
    await expect(job.getByTestId('job-posting-link')).toHaveAttribute('target', '_blank')
    // Back from the source, it asks whether the reader applied.
    const opened = page.waitForEvent('popup')
    await job.getByTestId('job-posting-link').click()
    await (await opened).close()
    await job.getByTestId('job-applied-yes').click()
    await expect(job.getByTestId('job-posting-link')).toContainText('Open on')
    await job.getByTestId('job-back').click()
    await expect(page).not.toHaveURL(/job=/)
    await expect(page.getByTestId('jobs-tab-applied')).toHaveText('Applied 1')
    await expect(rows.first().getByTestId('job-save')).toBeDisabled()

    // The bookmark saves a posting; Saved and Applied are kept across a reload.
    await rows.nth(1).getByTestId('job-save').click()
    await expect(rows.nth(1).getByTestId('job-save')).toHaveAttribute('aria-pressed', 'true')
    await page.reload()
    await expect(page.getByTestId('jobs-tab-saved')).toHaveText('Saved 1')
    await page.getByTestId('jobs-tab-saved').click()
    await expect(page).toHaveURL(/list=saved/)
    await expect(rows).toHaveText([/Pricing Actuary/])
    await page.getByTestId('jobs-tab-applied').click()
    await expect(rows).toHaveText([/Senior Actuarial Analyst.*Applied/])
  })

  test('Jobs narrows the globe and the list by a filter, and lists where else to look', async ({ page }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await page.goto('/apply/jobs')
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')

    // The filter narrows the map and rides the address.
    await page.getByTestId('jobs-filter').click()
    const filter = page.getByRole('dialog', { name: 'Filter' })
    await expect(filter.getByTestId('jobs-level-entry')).toContainText('2')
    await filter.getByTestId('jobs-level-entry').click()
    await expect(page).toHaveURL(/level=entry/)
    await expect(filter.getByTestId('jobs-filter-show')).toHaveText('Show 2 jobs')
    await filter.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('2 jobs · 1 city · 1 remote')
    await expect(page.getByTestId('jobs-filter')).toHaveText('Entry level')
    await page.getByTestId('jobs-filter').click()
    await page.getByRole('dialog', { name: 'Filter' }).getByTestId('jobs-level-any').click()
    await page.getByRole('dialog', { name: 'Filter' }).getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')

    // A province or state narrows the map to its cities.
    await page.getByTestId('jobs-filter').click()
    const byRegion = page.getByRole('dialog', { name: 'Filter' })
    await byRegion.getByTestId('jobs-region-toggle').click()
    await byRegion.getByTestId('jobs-region').getByRole('button', { name: /Illinois/ }).click()
    await expect(page).toHaveURL(/region=US-IL/)
    await byRegion.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('2 jobs in 1 city')
    await expect(page.getByTestId('jobs-filter')).toHaveText('Illinois')
    await page.getByTestId('jobs-filter').click()
    await byRegion.getByTestId('jobs-region-toggle').click()
    await byRegion.getByTestId('jobs-region').getByRole('button', { name: /Everywhere/ }).click()
    await byRegion.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')

    // A company narrows the map to its postings.
    await page.getByTestId('jobs-filter').click()
    await byRegion.getByTestId('jobs-company-toggle').click()
    await byRegion.getByTestId('jobs-company').getByRole('button', { name: /Beta Re/ }).click()
    await expect(page).toHaveURL(/company=Beta(\+|%20)Re/)
    await byRegion.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('1 job in 1 city')
    await expect(page.getByTestId('jobs-filter')).toHaveText('Beta Re')
    await page.getByTestId('jobs-filter').click()
    await byRegion.getByTestId('jobs-company-toggle').click()
    await byRegion.getByTestId('jobs-company').getByRole('button', { name: /Any company/ }).click()
    await byRegion.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')

    await page.getByTestId('jobs-where').click()
    const places = page.getByRole('dialog', { name: 'Where to look' })
    await expect(places.getByRole('heading', { level: 3 })).toHaveText(['Career centres', 'Employers', 'Job boards', 'Recruiters', 'Government'])
    // A search narrows every group; Students keeps the places offering student roles.
    await places.getByTestId('jobs-places-search').fill('usajobs')
    await expect(places.getByTestId('job-place')).toHaveCount(1)
    await places.getByTestId('jobs-places-search').fill('')
    await places.getByTestId('jobs-places-students').click()
    await expect(places.getByTestId('job-place').filter({ hasText: 'CAS Career Center' })).toHaveCount(1)
    await places.getByTestId('jobs-places-students').click()
    // A country narrows the places to those that serve it, its own society first.
    const countryRow = places.getByTestId('jobs-places-country-toggle')
    const countries = places.getByRole('group', { name: 'Country' })
    await countryRow.click()
    await countries.getByRole('button', { name: /Philippines/ }).click()
    await expect(countryRow).toContainText('Philippines')
    await expect(places.getByTestId('job-place').first()).toContainText('Actuarial Society of the Philippines')
    await expect(places.getByTestId('job-place').filter({ hasText: 'CAS Career Center' })).toHaveCount(0)
    await countryRow.click()
    await countries.getByRole('button', { name: /Everywhere/ }).click()
    await expect(places.getByTestId('job-place').filter({ hasText: 'CAS Career Center' })).toHaveCount(1)
    await page.keyboard.press('Escape')
    await page.getByTestId('jobs-back').click()
    await expect(page).toHaveURL(/\/apply$/)
  })

  test('Jobs’ filter is about the list it opens over', async ({ page }) => {
    const munich = { lat: 48.14, lng: 11.58, label: 'Munich, Germany', country: 'DE' }
    const jobs = [...JOBS_FEED.jobs, { ...JOBS_FEED.jobs[1], id: 'm', title: 'Senior Actuary', employer: 'Delta Re', places: [munich], tags: { level: 'experienced', area: 'pc' } }]
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: { ...JOBS_FEED, jobs } }))
    // Under a search, the filter offers only what the search found.
    await page.goto('/apply/jobs?q=munich')
    await page.getByTestId('jobs-filter').click()
    const filter = page.getByRole('dialog', { name: 'Filter' })
    await expect(filter.getByTestId('jobs-filter-show')).toHaveText('Show 1 job')
    await expect(filter.getByTestId('jobs-level-experienced')).toContainText('1')
    await expect(filter.getByTestId('jobs-level-entry')).toHaveCount(0)
    await filter.getByTestId('jobs-region-toggle').click()
    await expect(filter.getByTestId('jobs-region').getByRole('button')).toHaveText([/Everywhere/, /Germany/])
    await filter.getByTestId('jobs-region').getByRole('button', { name: /Germany/ }).click()
    await expect(page).toHaveURL(/region=DE/)
    await filter.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-filter')).toHaveText('Germany')

    // A city tapped on the globe: the choices are that city's, and Location is the way out of it.
    await page.evaluate(m => { localStorage.setItem('actuarial_jobs_near_v1', JSON.stringify(m)); localStorage.removeItem('actuarial_jobs_filter_v1') }, munich)
    await page.goto('/apply/jobs')
    await expect(page.getByTestId('jobs-count')).toHaveText('5 jobs · 3 cities · 1 remote')
    const globe = (await page.getByTestId('community-map').boundingBox())!
    await expect(async () => {
      await page.mouse.click(globe.x + globe.width / 2, globe.y + globe.height / 2)
      await expect(page.getByTestId('jobs-scope')).toContainText('Munich, Germany', { timeout: 1000 })
    }).toPass()
    await page.getByTestId('jobs-filter').click()
    await expect(filter.getByTestId('jobs-region-toggle')).toContainText('Munich, Germany')
    await expect(filter.getByTestId('jobs-filter-show')).toHaveText('Show 1 job')
    await expect(filter.getByTestId('jobs-level-student')).toHaveCount(0)
    await filter.getByTestId('jobs-region-toggle').click()
    await filter.getByTestId('jobs-region').getByRole('button', { name: /Everywhere/ }).click()
    await expect(filter.getByTestId('jobs-filter-show')).toHaveText('Show 5 jobs')
    await expect(page.getByTestId('jobs-scope')).toHaveCount(0)
  })

  test('Jobs marks what is new, and holds postings to the reader’s exams', async ({ page }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    // A return visit (posting a seen before) by a visitor who has passed Exam 5.
    await page.addInitScript(() => {
      if (sessionStorage.getItem('seeded')) return
      sessionStorage.setItem('seeded', '1')
      localStorage.setItem('actuarial_jobs_seen_v1', JSON.stringify(['a']))
      localStorage.setItem('quiz.browserExams', JSON.stringify([{ exam_id: 'CAS-5', status: 'completed', target_date: null }]))
    })
    await page.goto('/apply/jobs')
    // Set for you: Exam 5 points to property and casualty, so the map opens on it; the Filter popup says why.
    await expect(page).toHaveURL(/area=pc/)
    await expect(page.getByTestId('jobs-filter')).toHaveText('Property and casualty')
    await expect(page.getByTestId('jobs-auto')).toHaveCount(0)
    await expect(page.getByTestId('jobs-count')).toHaveText('2 jobs in 2 cities · 3 new')
    await page.getByTestId('jobs-filter').click()
    const set = page.getByRole('dialog', { name: 'Filter' })
    await expect(set.getByTestId('jobs-filter-suggested')).toHaveText('Set from your exams: 1 passed')
    await set.getByTestId('jobs-area-any').click()
    await expect(set.getByTestId('jobs-filter-suggested')).toContainText('Your exams suggest Property and casualty')
    await set.getByTestId('jobs-filter-show').click()
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote · 3 new')

    // New: the three not seen before (one off the map), each marked in the list.
    const rows = page.getByTestId('jobs-rows').getByTestId('job-posting')
    await expect(rows).toHaveCount(4)
    await expect(page.getByTestId('jobs-rows').getByTestId('job-new')).toHaveCount(3)

    // For you: with exams the list opens on the posting that names Exam 5.
    await expect(page.getByTestId('jobs-sort')).toHaveText('For you')
    await expect(rows.first()).toContainText('Senior Actuarial Analyst')
    // The order is a label that opens its choices.
    await page.getByTestId('jobs-sort').click()
    await expect(page.getByTestId('jobs-sort-fit')).toHaveAttribute('aria-checked', 'true')
    await page.getByTestId('jobs-sort-new').click()
    await expect(page.getByTestId('jobs-sort-menu')).toHaveCount(0)
    await expect(page.getByTestId('jobs-sort')).toHaveText('Newest')
    await expect(page).toHaveURL(/sort=new/)

    // A city with a posting every named exam of which is passed is filled on the globe.
    await expect(page.getByTestId('jobs-legend')).toBeVisible()

    // A posting's page prints the exams it names, and no count of the reader's own against them.
    await rows.first().getByTestId('job-open').click()
    await expect(page.getByTestId('job-detail')).toContainText('Exam 5')
    await expect(page.getByRole('heading', { name: 'Your exams' })).toHaveCount(0)
    await page.getByTestId('job-back').click()

    // The reader's own choice of filter stands on the next visit.
    await page.goto('/apply/jobs')
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')
    await expect(page).not.toHaveURL(/area=/)
  })

  test('Jobs fits the way out of a posting to its button', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 })
    const long = { ...JOBS_FEED.jobs[2], id: 'long', employer: 'SCOR', url: 'https://fa-errt-saasfaprod1.fa.ocs.oraclecloud.com/job/1' }
    const longer = { ...long, id: 'longer', employer: 'Blue Cross and Blue Shield of Minnesota' }
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: { ...JOBS_FEED, jobs: [long, longer] } }))
    for (const [id, words] of [['long', 'Apply on SCOR’s site'], ['longer', 'Apply on the company’s site']]) {
      await page.goto(`/apply/jobs?job=${id}`)
      const label = page.getByTestId('job-posting-link').locator('span')
      await expect(label).toHaveText(words)
      expect(await label.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
      // The address itself is still said in full above it.
      await expect(page.getByTestId('job-detail')).toContainText('fa-errt-saasfaprod1.fa.ocs.oraclecloud.com')
    }
  })

  test('Jobs counts a posting with no city as remote', async ({ page }) => {
    const country = { id: 'f', title: 'Director, Actuary', employer: 'Pie Insurance', source: 'greenhouse', url: 'https://boards.greenhouse.io/pie/6', posted: '2026-12-18', location: 'United States', places: [], remote: false, tags: { level: 'experienced', area: 'pc' } }
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: { ...JOBS_FEED, jobs: [...JOBS_FEED.jobs, country] } }))
    await page.goto('/apply/jobs')
    await expect(page.getByTestId('jobs-count')).toHaveText('5 jobs · 2 cities · 2 remote')
    await page.getByTestId('jobs-remote').click()
    await expect(page.getByTestId('jobs-rows').getByTestId('job-posting')).toHaveText([/Director, Actuary.*United States/, /Actuary.*Remote/])
  })

  test.describe('a reader in Canada', () => {
    test.use({ timezoneId: 'America/Toronto' })
    test('Jobs says when the reader’s country has no posting and opens where to look there', async ({ page }) => {
      await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
      await page.goto('/apply/jobs')
      await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')
      await expect(page.getByTestId('jobs-country-gap')).toHaveText('None in Canada · Where to look')
      await page.getByTestId('jobs-country-gap').click()
      const places = page.getByRole('dialog', { name: 'Where to look' })
      await expect(places.getByTestId('jobs-places-gap')).toContainText('The map has no jobs in Canada')
      await expect(places.getByTestId('jobs-places-country-toggle')).toContainText('Canada')
      await expect(places.getByTestId('job-place').filter({ hasText: 'Intact' })).toHaveCount(1)
    })
    test('Jobs says nothing once a posting is in Canada', async ({ page }) => {
      const toronto = { id: 'e', title: 'Pricing Actuary', employer: 'Maple Mutual', source: 'ashby', url: 'https://jobs.ashbyhq.com/maple/5', posted: '2026-12-18', location: 'Toronto, ON', places: [{ lat: 43.7, lng: -79.42, label: 'Toronto, ON', country: 'CA' }], tags: { level: 'experienced', area: 'pc' } }
      await page.route('**/api/jobs-feed', route => route.fulfill({ json: { ...JOBS_FEED, jobs: [...JOBS_FEED.jobs, toronto] } }))
      await page.goto('/apply/jobs')
      await expect(page.getByTestId('jobs-count')).toHaveText('5 jobs · 3 cities · 1 remote')
      await expect(page.getByTestId('jobs-country-gap')).toHaveCount(0)
    })
  })

  test('Jobs opens a city’s jobs from its count on the map', async ({ page }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await page.goto('/apply/jobs')
    await page.getByTestId('jobs-city').click()
    const sheet = page.getByRole('dialog', { name: 'Your city' })
    await sheet.getByTestId('jobs-city-option').filter({ hasText: 'Chicago, IL' }).click()
    await expect(sheet).toHaveCount(0)
    const map = page.getByTestId('jobs-map').getByTestId('community-map')
    await expect(map).toHaveAttribute('data-view', 'city')
    // Under Nearest the list is two cards: the reader's city, then the rest.
    await expect(page.getByTestId('jobs-group-near')).toHaveText('Near Chicago')
    await expect(page.getByTestId('jobs-group-far')).toHaveText('Further away')
    await expect(page.getByTestId('jobs-rows').locator('[data-nearby]')).toHaveCount(2)
    // The map is centred on the city, so its badge is in the middle: 2 jobs, and the list is those 2.
    const canvas = map.locator('canvas')
    const box = (await canvas.boundingBox())!
    await expect(async () => {
      // Pointed at again until the map has turned to the city.
      await canvas.hover({ position: { x: box.width / 2 + 60, y: box.height / 2 + 60 } })
      await canvas.hover({ position: { x: box.width / 2, y: box.height / 2 } })
      await expect(page.getByTestId('community-map-tip')).toContainText('2 jobs', { timeout: 500 })
    }).toPass()
    await canvas.click({ position: { x: box.width / 2, y: box.height / 2 } })
    await expect(map).toHaveAttribute('data-view', 'place')
    await expect(page.getByTestId('jobs-rows').getByTestId('job-posting')).toHaveText([/Chicago/, /Chicago/])
    // The city's photo is a card on the map, over the badge, and not in the list.
    const card = map.getByTestId('jobs-city-photo')
    await expect(card).toBeVisible()
    await expect(card).toContainText('Chicago, IL')
    await expect(page.getByTestId('jobs-panel').locator('img[src*="job-photos"]')).toHaveCount(0)
    await card.getByTestId('jobs-city-photo-close').click()
    await expect(card).toHaveCount(0)
    await expect(page.getByTestId('jobs-scope')).toContainText('Chicago, IL')
  })

  test('On a phone a city’s photo fits between the globe’s buttons and the list', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 720 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' })
    const page = await context.newPage()
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await page.goto('/apply/jobs')
    await page.getByTestId('jobs-city').click()
    await page.getByRole('dialog', { name: 'Your city' }).getByTestId('jobs-city-option').filter({ hasText: 'Chicago, IL' }).click()
    const canvas = page.getByTestId('community-map').locator('canvas')
    const map = (await canvas.boundingBox())!
    const card = page.getByTestId('jobs-city-photo')
    await expect(async () => {
      const sheet = (await page.getByTestId('jobs-panel').boundingBox())!
      await page.touchscreen.tap(map.width / 2, (map.y + sheet.y) / 2)
      await expect(card).toBeVisible({ timeout: 800 })
    }).toPass()
    const box = (await card.boundingBox())!
    const back = (await page.getByTestId('community-map-back').boundingBox())!
    const sheet = (await page.getByTestId('jobs-panel').boundingBox())!
    expect(box.width).toBe(366)
    expect(box.y).toBeGreaterThanOrEqual(back.y + back.height)
    expect(box.y + box.height).toBeLessThan(sheet.y - 30)
    // The zoom buttons step aside for it and come back when it closes.
    await expect(page.getByTestId('community-map-zoom-in')).toBeHidden()
    await card.getByTestId('jobs-city-photo-close').click()
    await expect(page.getByTestId('community-map-zoom-in')).toBeVisible()
    await context.close()
  })

  test('Jobs ranks every posting by how near it is to the city the reader chooses', async ({ page, context }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await context.grantPermissions(['geolocation'])
    await context.setGeolocation({ latitude: 43.7, longitude: -79.4 })
    await page.goto('/apply/jobs')
    const rows = page.getByTestId('jobs-rows').getByTestId('job-posting')
    await expect(page.getByTestId('jobs-city')).toHaveText('Choose your city')

    // Any city can be chosen, with a posting or not: Winnipeg has none.
    await page.getByTestId('jobs-city').click()
    const sheet = page.getByRole('dialog', { name: 'Your city' })
    await expect(sheet.getByTestId('jobs-city-option').first()).toContainText('Chicago, IL')
    await expect(sheet.getByTestId('jobs-city-option').first()).toContainText('2 jobs')
    await sheet.getByTestId('jobs-city-search').fill('winni')
    await sheet.getByTestId('jobs-city-option').filter({ hasText: 'Winnipeg, MB' }).click()
    await expect(sheet).toHaveCount(0)
    await expect(page.getByTestId('jobs-city')).toContainText('Winnipeg, MB')
    await expect(page.getByTestId('jobs-city-flag')).toHaveText('🇨🇦')
    await expect(page.getByTestId('jobs-map').getByTestId('community-map')).toHaveAttribute('data-view', 'city')

    // Every posting is still listed, the nearest first, each with how far; the remote one last, with no distance.
    await expect(page.getByTestId('jobs-count')).toHaveText('4 jobs · 2 cities · 1 remote')
    await expect(page.getByTestId('jobs-sort')).toHaveText('Nearest')
    await expect(rows).toHaveText([/Chicago/, /Chicago/, /New York City/, /Remote/])
    await expect(rows.first().getByTestId('job-distance')).toHaveText(/1,\d{3} km/)
    await expect(rows.nth(3).getByTestId('job-distance')).toHaveCount(0)
    await expect(page.getByTestId('jobs-country-gap')).toHaveText('None in Canada · Where to look')

    // The city is kept; Use my location settles on the nearest city, and Clear lets it go.
    await page.reload()
    await expect(page.getByTestId('jobs-city')).toContainText('Winnipeg, MB')
    await page.getByTestId('jobs-city').click()
    await sheet.getByTestId('jobs-city-locate').click()
    await expect(page.getByTestId('jobs-city')).toContainText('Toronto, ON')
    await expect(rows).toHaveText([/New York City/, /Chicago/, /Chicago/, /Remote/])
    await page.getByTestId('jobs-city').click()
    await sheet.getByTestId('jobs-city-clear').click()
    await expect(page.getByTestId('jobs-city')).toHaveText('Choose your city')
    await expect(page.getByTestId('jobs-sort')).toHaveCount(0)
  })

  test('the resume builder lists the reader’s exams, reads LinkedIn’s export and fits a posting', async ({ page }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await page.addInitScript(() => {
      if (sessionStorage.getItem('seeded')) return
      sessionStorage.setItem('seeded', '1')
      localStorage.setItem('quiz.browserExams', JSON.stringify([
        { exam_id: 'CAS-5', status: 'completed', target_date: null },
        { exam_id: 'P', status: 'completed', target_date: null },
      ]))
    })
    // From a posting's page: its exams first, each said passed or not.
    await page.goto('/apply/jobs?job=a')
    await page.getByTestId('job-resume').click()
    await expect(page).toHaveURL(/\/apply\/jobs\/resume\?job=a$/)
    await expect(page.getByTestId('resume-job-exam')).toHaveText(['Exam 5, passed'])
    await expect(page.getByTestId('resume-exam').first()).toContainText('Exam 5 (CAS)')
    await expect(page.getByTestId('resume-linkedin-add').first()).toHaveAttribute('href', /linkedin\.com\/profile\/add\?startTask=CERTIFICATION_NAME/)

    // LinkedIn's export, its CSVs picked one by one.
    await page.getByTestId('resume-file').setInputFiles([
      { name: 'Positions.csv', mimeType: 'text/csv', buffer: Buffer.from('Company Name,Title,Description,Location,Started On,Finished On\nAcme Insurance,Actuarial Intern,Built a GLM,Toronto,May 2025,Aug 2025\n') },
      { name: 'Skills.csv', mimeType: 'text/csv', buffer: Buffer.from('Name\nR\nExcel\n') },
    ])
    await expect(page.getByTestId('resume-import-note')).toHaveText('Added from LinkedIn: positions, skills.')
    await expect(page.getByTestId('resume-experience')).toHaveCount(1)
    const sheet = page.getByTestId('resume-sheet')
    await expect(sheet).toContainText('Actuarial Intern, Acme Insurance')
    await expect(sheet).toContainText('R, Excel')

    // Kept in the browser across a reload.
    await page.getByTestId('resume-name').fill('Ada Lovelace')
    await page.reload()
    await expect(page.getByTestId('resume-sheet')).toContainText('Ada Lovelace')
  })

  test('opens from the places on its cards, in order, each tapped into', async ({ page }) => {
    await page.route('**/api/jobs-feed', route => route.fulfill({ json: JOBS_FEED }))
    await page.goto('/dashboard')
    await page.getByRole('navigation', { name: 'Places' }).getByRole('link', { name: 'Apply' }).click()
    await expect(page).toHaveURL(/\/apply$/)
    await expect(page.getByRole('heading', { name: 'Apply', level: 1 })).toBeVisible()
    await expect(page.getByRole('main').getByRole('heading', { level: 2 })).toHaveText(['Projects', 'Workflows', 'Tools', 'Jobs'])

    // With no exam in focus and nothing started: every tool, and no count of workflows.
    await expect(page.getByTestId('apply-tools-count')).toHaveText(/^\d+ tools$/)
    await expect(page.getByTestId('apply-workflows-count')).toHaveCount(0)
    await expect(page.getByTestId('apply-recent-tool')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-soon')).toContainText('Coming soon')

    await page.getByTestId('apply-tools-open').click()
    await expect(page).toHaveURL(/\/tools$/)
    await page.goBack()
    await page.getByTestId('apply-workflows-open').click()
    await expect(page).toHaveURL(/\/workflows$/)
    await expect(page.getByText('Something went wrong')).toHaveCount(0)
  })

  test('counts the tools of the exam in focus, and lists the tools used last with their level', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2026-12-03' }] })
    await page.goto('/tools/bond-price')
    await expect(page.getByTestId('tool-tile').first()).toHaveText('1,077.95')
    await page.goto('/apply')
    await expect(page.getByTestId('apply-tools-count')).toHaveText(/^\d+ for Exam FM$/)
    const recent = page.getByTestId('apply-recent-tool')
    await expect(recent).toHaveCount(1)
    await expect(recent).toContainText('Bond Price')
    await expect(recent.getByRole('img', { name: 'New' })).toBeVisible()
    await recent.click()
    await expect(page).toHaveURL(/\/tools\/bond-price$/)
  })

})

const PCPA = [{ exam_id: 'CAS-PCPA', status: 'in_progress', target_date: '2027-06-01' }]

test.describe('projects, on Apply', () => {
  test('is Coming soon on an exam with no project, previewing it with the way to Pro', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'SRM', status: 'in_progress', target_date: '2026-12-03' }] })
    await page.goto('/')
    await expect(page.getByTestId('practice-quiz')).toBeVisible()
    await expect(page.getByText('Projects', { exact: true })).toHaveCount(0)
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-soon')).toContainText('Coming soon')
    await page.getByTestId('apply-projects-soon-open').click()
    await expect(page.getByTestId('project-preview-exam')).toContainText('Notebook')
    await page.getByTestId('project-preview-upgrade').click()
    await expect(page).toHaveURL(/\/upgrade\?for=project$/)
  })

  test('plays a demo case through the four steps, and a step plays when pressed', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await page.getByTestId('apply-projects-soon-open').click()
    const scene = page.getByTestId('project-demo-scene')
    await expect(scene).toHaveAttribute('data-step', 'Brief')
    await expect(page.getByTestId('project-demo-step-1')).toHaveAttribute('aria-current', 'step')
    await expect(scene).toHaveAttribute('data-step', 'Work', { timeout: 5000 })
    await page.getByTestId('project-demo-step-4').click()
    await expect(scene).toHaveAttribute('data-step', 'Results')
    await expect(page.getByTestId('project-demo-step-4')).toHaveAttribute('aria-current', 'step')
    await page.getByTestId('project-demo-step-2').click()
    await expect(scene).toContainText('=PRODUCT(B6:F6) → 2.51')
  })

  test('plays the case for the exam in focus', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'MAS-II', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await page.getByTestId('apply-projects-soon-open').click()
    const scene = page.getByTestId('project-demo-scene')
    await expect(scene).toContainText('fleet_claims.csv')
    await page.getByTestId('project-demo-step-2').click()
    await expect(scene).toContainText('Posterior mean: (2 + 3) ÷ (4 + 3) → 0.71')
  })

  test('tells a Pro reader the preview is theirs when it opens', async ({ page }) => {
    await signIn(page, { pro: true, examProgress: [{ exam_id: 'CAS-5', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await page.getByTestId('apply-projects-soon-open').click()
    await expect(page.getByTestId('project-preview-pro')).toBeVisible()
    await expect(page.getByTestId('project-preview-upgrade')).toHaveCount(0)
    await expect(page.getByTestId('project-preview-exam')).toContainText('Triangle workbench')
  })

  test('shows the attempt in progress with its four steps, and opens its overview', async ({ page }) => {
    await signIn(page, { pro: true, examProgress: PCPA })
    await startAttempt(page)
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-count')).toHaveText('1 in progress')
    const attempt = page.getByTestId('apply-attempt')
    await expect(attempt).toContainText(BRIEF)
    await expect(attempt.getByTestId('step-bar')).toHaveAttribute('aria-label', 'Step 1 of 4: Brief')
    await attempt.click()
    await expect(page.getByTestId('attempt-overview')).toBeVisible()
  })

  test('shows Exam P\'s briefs, not Coming soon', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'P', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-soon')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
  })

  test('shows Exam FM\'s briefs, not Coming soon', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'FM', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-soon')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
  })

  test('shows MAS-I\'s briefs, not Coming soon', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'MAS-I', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-soon')).toHaveCount(0)
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
  })

  test('chooses the exam to do a project for from Exams, inside the Projects card', async ({ page }) => {
    await signIn(page, { examProgress: [{ exam_id: 'SRM', status: 'in_progress', target_date: '2027-05-01' }] })
    await page.goto('/apply')
    const exams = page.getByTestId('apply-projects-soon').getByTestId('apply-project-exams')
    await expect(exams).toContainText('4 exams')
    await exams.click()
    const menu = page.getByRole('dialog', { name: 'Choose an exam' })
    await expect(menu.getByTestId('apply-project-exam')).toHaveCount(4)
    await menu.getByTestId('apply-project-exam').filter({ hasText: 'Exam FM' }).click()
    await expect(page).toHaveURL(/\/project\?exam=exam-fm$/)
    await expect(page.getByTestId('projects-exam-scope')).toContainText('Exam FM projects')
    await expect(page.getByRole('region', { name: 'Exam P projects' })).toHaveCount(0)
    await page.getByTestId('projects-exam-scope').getByRole('link', { name: 'All exams' }).click()
    await expect(page.getByRole('region', { name: 'Exam P projects' })).toBeVisible()
  })

  test('keeps a reader without Pro to the briefs', async ({ page }) => {
    await signIn(page, { examProgress: PCPA })
    await page.goto('/apply')
    await expect(page.getByTestId('apply-projects-count')).toHaveText('3 briefs')
    await page.getByTestId('apply-projects-open').click()
    await expect(page.getByTestId('briefs-catalogue')).toBeVisible()
  })
})
