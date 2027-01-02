# Jobs

Jobs is the fourth card of Apply (`/apply/jobs`, `pages/Jobs.tsx` over `lib/jobs.ts`). It shows
real actuarial postings on the Community globe, with **Where to look** listing the places that
publish postings. This page covers where the postings come from, what is kept of each one, and the
rules behind both. The research behind it is the doc *Actuarial job data sources* (2026-12-19).

## Where the postings come from

Once a day a GitHub workflow reads every source and the app serves that list ("The daily list",
below). The reading is `quiz/api/_jobs/sources.js` (`READ_SOURCES`): it keeps the titles that say
actuarial work (`isActuarial`: actuar-, and Actuaire, Aktuar, Attuario, Atuário), and `assemble` in `quiz/api/jobs-feed.js` places each posting in its city (`api/_jobs/locate.js`).

With no list from the last three days, `/api/jobs-feed` reads the sources itself, less the `daily`
ones, and caches the result at the edge for six hours. A read that ran out of time or lost a source
or some of its pages is cached for fifteen minutes instead (`cacheControl`), and still served stale while the next one runs.
A deployment empties that cache, so the first reader after one waits the read out: it stops at 12 seconds
(`BUDGET_MS`) with what it has, about 630 postings. At 45 seconds, until 2026-12-22, the page sat on its
loading mark for up to 38.

Widened 2026-12-21, from about 90 postings to about 570 (the day's count), by reading employers'
own careers sites; widened again 2026-12-22 to 211 sources (888 postings in the first full read, 628 to 670 in the daily one), by reading employers on Workday
and Oracle Recruiting and more careers sites.

### The daily list

`.github/workflows/jobs-snapshot.yml` runs every day at 08:23 UTC, on a push to main that changes a
source, and by hand (Actions → Jobs List → Run workflow). It runs `quiz/scripts/jobs-snapshot.mjs`,
which has the minutes a serverless function doesn't, and replaces `jobs-feed.json` on the
repository's `jobs-feed` release. The list is kept there so a day's update is neither a commit nor
a deployment. `/api/jobs-feed` hands it on (`freshSnapshot` in `api/_jobs/snapshot.js`), cached for an hour.

- **What couldn't be read is kept, for a week** (`keptPostings`): the postings of a source that was
  down, ran out of time or refused a page stay from the day before, until seven days after the
  source was last read. A posting whose source was read and no longer lists it is closed, and goes.
- **Workday is read a fifth a day** (since 2027-01-02, `workdayTurn`): 26 of its 126 employers, those
  asked longest ago first, three at a time and one request a second. Workday counts every employer's
  requests together: asked for all of them at once, from 2026-12-22 to 2027-01-01, it refused or ran out
  of time on over a hundred of them every day, and the list held 628 to 670 postings. An employer waiting its turn
  keeps its postings (`resting`), and they are kept twelve days rather than seven, so one missed turn
  doesn't empty it. A closed posting can therefore stay up to five days, or longer where a turn is missed.
- **A broken kind of source fails the run** (`brokenKinds`): when over half of the sources asked of one
  kind (Workday, sitemaps…, five or more of them) couldn't be read, the list is published and the run
  then fails, so GitHub shows it in red and says which.
- **A bad day publishes nothing.** With under half of the day before's postings the run fails and
  the last list stays up. After three days without a new one the app reads live.
- **The run's summary** counts each source's postings and names, with the reason, each one that couldn't be read.
- **Adzuna** is read when the repository has the secrets `ADZUNA_APP_ID` and `ADZUNA_APP_KEY`.

To run it here: `node scripts/jobs-snapshot.mjs --out jobs-feed.json` in `quiz/`, about five minutes.
`--seed <file>` adds Workday posting addresses, one a line.

| Source | How it is read | Notes |
| --- | --- | --- |
| Employers' Greenhouse boards (Oscar, Ethos, Pie, Clover, Coalition, Maven, Waymo) | Public job board API: the list, then each actuarial posting's own page for its description | The description is read for tags, then dropped |
| Employers' Ashby boards (Lemonade, Akur8, Kin, Steadily, Openly, Ladder, Bestow, Branch, Stand, hyperexponential, Alan, Pearl Health) | Public posting API | Same |
| Employers' Lever boards (Perr&Knight, Protective, Arcadia, Lyra Health) | Public postings API (`parseLever`) | Lever names no employer: the board's name is given |
| Employers' careers sites (Intact, Allianz, Munich Re, Marsh McLennan, WTW, QBE, Pacific Life, MassMutual, New York Life, TIAA, Thrivent, Assurant, UnitedHealth Group, HCSC, Elevance, Cigna, CVS Health, Humana, Excellus, BCBS Minnesota, CareSource, ChenMed, Isio, Addactis, Wakam) | The sitemap the site publishes for search engines (an index is followed down two levels), only the addresses that say actuarial work (`titled`), then each page's schema.org `JobPosting` | `kind: 'sitemap'` with an `employer` |
| Careers sites on SAP SuccessFactors (Swiss Re, Hannover Re, PartnerRe, Odyssey, Wawanesa, ICBC, MAPFRE, Farmers, Erie, Lincoln Financial, Aflac, Gjensidige, Discovery, EY) | The same sitemap, then the page's meta tags (`parseRmkPage`): these pages carry no `JobPosting` | `kind: 'rmk'` |
| Employers on Workday (some 125: Travelers, The Hartford, CNA, Everest, Prudential Financial, Aviva, PwC, Swiss Life, Manulife, Sun Life…) | The sitemaps the employer's `robots.txt` names, then each actuarial page's `JobPosting` (`parseWorkdayPage`) | `kind: 'workday'`, `daily`. A sitemap lists only the newest hundred or so postings, so the addresses known the day before are asked again. One request starts every second across all of them, and a 429 stops them all |
| Employers on Oracle Recruiting (Chubb, SCOR, EXL, GuideWell, BCBS Michigan, Blue Shield of California, Standard Life, Great Eastern…) | The careers site's own public search, then each posting's description for tags (`parseOracle`) | `kind: 'oracle'` |
| Recruiters (DW Simpson, IPS Group, Eames Consulting, HFG, Oliver James, Star Actuarial) | Sitemap, then each posting's `JobPosting` | Rows say "Through DW Simpson": a recruiter's page never names the client |
| Adzuna | Its search API, by country, titles only, at most 63 calls a day of the free key's 2,500 a month | `daily`. **Only where the workflow holds a key** (the repository secrets `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`); without one it is skipped and is no part of the answer. Its link is Adzuna's own, as its terms ask |

A board's or a site's `area` in `SOURCES` is the employer's own line of business. It is used for a
posting only when the posting's words name no area. A site's `country` stands in where a page's
address names none (a UK recruiter's form).

**Finding a careers site to add.** Read the site's `robots.txt` for its sitemap, check that the
posting addresses carry the title (so only actuarial pages are fetched), and that a posting page
carries a `JobPosting` block or SuccessFactors' meta tags. Then it is one line: `site(id, employer,
sitemap)` or `rmk(id, employer, host)`. A site that states neither is not read. An employer on
Workday is `wd(tenant, employer)` once `https://<tenant>.myworkdayjobs.com/robots.txt` answers with
sitemaps (422: no such employer; 401: refused, so not read); one on Oracle is `oracle(id, employer,
host, siteNumber)`, both off its careers site's address.

**A page still up half a year after it was posted is left out** (`STALE_DAYS`): a recruiter's
evergreen advertisement is not a vacancy.

**The gazetteer** (`api/_jobs/gazetteer.json`, `scripts/jobs-gazetteer.mjs`) is the US Census's
places and the Northeast's towns and townships (Warren, NJ), Natural Earth's populated places and, since 2026-12-21, GeoNames' cities of 5,000 or more
(CC BY 4.0): the suburbs and townships the first two leave out (Radnor, PA; North Vancouver;
Unterföhring) and a large city's names in other languages (München, Warszawa, Bangalore).

## Head offices

The building button in the globe's top right corner switches on a second layer (`?hq=1`): the head
offices of insurers, reinsurers and other employers of actuaries, each a diamond beside its city's
dot, named once the map is close. A diamond opens the city's head offices: each employer, a link to
where its city was read with the day, its postings on the map where it has any (a search on its
name), and the city's own postings.

Switching the layer on also turns the list to a **Head offices** tab, so they can be browsed
without hunting for diamonds: every head office a row (the employer, its city, how far it is from
the reader's city, and how many postings name the employer), the nearest first, or A to Z with no
city chosen. A search field matches a company, a city or a country, and a row of chips narrows to
one country. A row turns the globe to the city and opens its head offices. Choosing All, Saved or
Applied puts the postings back in the list and leaves the diamonds on the globe (`?hq=map`). The
rules are `hqCountries` and `browseHqs` in `lib/employerHqs.ts`.

The data is `quiz/src/data/employerHqs.json`, written by `quiz/scripts/employer-hqs.mjs` and
fetched the first time the layer is switched on. **Never hand-edit it.** Each line of the script's
`EMPLOYERS` names an employer, its city and a source, and the script keeps the entry only when the
source states the city:

- `sec(...)`: the company's record at the SEC (`data.sec.gov`). The ticker must be the record's and
  the city its business address. Travelers reads the mailing address (`mailing: true`): its business
  address there is its St. Paul office. Milliman's record was last filed to in 2018.
- `page(...)`: a page of the employer's own site, which must print the city within 160 characters
  of a word for a head office. The words round it are kept as `quote`.

The coordinates are the gazetteer's, so a head office sits on the point of that city's postings. A
run in which any entry fails writes nothing. A company with no ticker at the SEC (a mutual such as
MassMutual, or one listed elsewhere such as Intact) is read from its record there by name. Mercer
and Oliver Wyman are businesses of Marsh McLennan and are named on its entry. Left out on 2026-12-22
because no source that could be read states the city: Farmers, RBC Insurance, HCSC, Deloitte, PwC
and EY. The logic is `lib/employerHqs.ts` (tested); the map's side is `CommunityMap`'s `sites`.

### What is not read, and why

- **The CAS's and the Academy's career centres.** Both publish RSS, but their terms bar using the
  site to find jobs for anyone but yourself. Their entries stay in `SOURCES` with `permission: false`
  (the parser and its test stay too). Change that only once the society has agreed in writing.
- **The CIA's board.** Its terms prohibit extraction and derivative use.
- **Workday's search.** It answers anything but a browser with a bot check. Don't work around it. What
  is read instead (since 2026-12-22) is what each employer's `robots.txt` publishes for search engines:
  its sitemaps, and the posting pages that file allows, which answer our own named user agent with no
  check. If one starts to refuse, it is dropped, not disguised. A sitemap named confidential, private or
  internal is left alone. The searches stay as rows under **Employers** in Where to look.
- **SmartRecruiters** (its `robots.txt` bars its API) and **iCIMS** (couldn't be checked on 2026-12-22).
- **Job boards** (Indeed, LinkedIn, Actuary List, Actuarial Post, GreatInsuranceJobs): their terms
  bar reuse. Adzuna is the exception because its API exists for this.

Where to look (`data/jobPlaces.ts`) lists the career centres, the employers, the job boards, the
recruiters and government employers, with a search field (`matchesPlace`) and a **Students** switch
(the places that offer internships or entry-level roles in their own words). Each entry is transcribed from its own page with the day it was read.

### Outside North America

Since 2026-12-20, Where to look also lists the actuarial societies of the Philippines (its Careers
page), Singapore (Find a Job), Hong Kong (Career Resource and its internship portal), India (the
IAI's ActuJobs) and South Africa (its Job Board), Actuary List (a worldwide board) and SA3 (a South
African recruiter). The research doc *International actuarial job sources* (2026-12-19) is behind
the choice. They are links only. The big boards in those markets (SEEK's JobStreet and Jobsdb,
Naukri, MyCareersFuture) bar scraping and reuse in their terms, and the Chinese boards would need a
licence to republish, so none of them is read. A society's postings are read into the map only once
it agrees in writing, as for the CAS and the Academy.

Also on 2026-12-20, for the cities readers come from where the map had no postings, it lists
Independence Blue Cross (Philadelphia), Africa Re (Lagos head office) and Roojai (Bangkok) under
**Employers**, and Jobberman's searches in Nigeria and Ghana, MyJobMag, HotNigerianJobs and Cameroon
Desk under the boards. A probe of some 170 likely Greenhouse, Ashby, Lever, Workable and Breezy
boards found none with an actuarial posting in Philadelphia, Lagos, Accra, Douala or Bangkok, so
none was added to the feed. These are links only, like the rest.

The popup opens on the **reader's country**, the one Get a copy keeps (`useCopyCountry`, guessed
from the time zone), when some place names it, and else on **Everywhere**; a row of countries
changes it. A place that names no country shows under every country, after the ones that name it
(`placesCountry`, `placeCountries` and `visiblePlaces` in `lib/jobs.ts`).

## What is kept of a posting

Facts and a link: title, employer, place, posted date (as the source states it), the source's URL,
and the **tags**. The description is never stored or sent to the browser.

The tags are `api/_jobs/tags.js`, read off the title and description and never guessed:

| Tag | Read from |
| --- | --- |
| `level` | `student` (co-op, internship, stage), `entry` (analyst, assistant, associate, or "entry-level" / "new grad" in the text) or `experienced` |
| `area` | `pc`, `life`, `health` or `pension`: the title, then the employer's line, then a clear majority of the description |
| `exams` | Exam ids the words name: P, FM, FAM, SRM, PA, ALTAM, ASTAM, ATPA, MAS-I, MAS-II, the CAS's 5 to 9 |
| `designations` | ACAS, FCAS, ASA, FSA, ACIA, FCIA |
| `examCount` | The fewest exams asked for ("2+ exams", "at least three actuarial exams") |
| `french` | The title is in French |

`lib/jobs.ts` holds the app's half: `JOB_EXAMS` (each exam's label and study guide; Exam 6 is named
but not linked, since a posting rarely says which region's version) and `JOB_DESIGNATIONS` (each
credential page). `jobsTags.test.ts` holds the two tables together and checks every page exists.

One posting listed twice is kept once: the same id, the same employer and requisition (`reqId`,
dropped before the answer is sent), or the same title, employer and place.

## On screen

The globe is the screen, and **one list** sits beside it: a column on the right of a wide screen,
and on a phone a sheet over the globe's foot ("The sheet on a phone" below). Redesigned 2026-12-20, replacing a row of nine
floating buttons that each opened a popup; simplified the same day: nothing floats over the globe's
foot, the search is a button at the top right, and the reader's city is chosen at the top left.

**The sheet on a phone** (rebuilt 2026-12-22, `hooks/useStopSheet.ts` over `sheetStops` /
`stopOnRelease` / `springAt` in `lib/sheetDrag.ts`):

- **Three stops.** *Peek* is the list's own head, measured, so no row is ever cut through; *half* is
  half the screen, never less than about two rows; *full* stops under the title row. A posting has
  no peek: it opens full, and closing it puts the sheet and the list back where they were.
- **Anything on it pulls it.** The whole head, not only the handle; a pull up on the list raises the
  sheet until it is full and the same finger then goes on into the list; at the list's top a pull
  down lowers it. A flick goes on to the next stop, a hard one past it, and a moving sheet can be caught.
- **The page moves it only to show what was asked for.** Search: full, right under the field, since
  the keyboard covers the lower half; Enter: half, with the results on the globe. Head offices
  switched on, or one picked: half, so the map is seen. A city tapped: up from peek.
- **Nothing re-renders while a finger is down.** The hook writes the height to the element once a
  frame, and the map reads the same number (`foot` on `CommunityMap`) and stays centred in what the
  sheet leaves. The canvas is the whole screen and is never resized; under a full sheet the globe
  stops turning. The list is a page at a time (`usePagedList`).
- While the globe is on one city, **Back to <your city>** takes the city button's place, so nothing shifts.

- **The globe** marks every city with a posting **by its count**: a badge with the number of jobs
  there, after the filters, tapped to list them. Where two badges would overlap the busier city
  keeps its badge and the other is a dot, or waits under it until the map is closer (`countBadges`
  in `lib/community/map.ts`); a badge never adds cities together, so the list has as many jobs as
  it said. Where the reader has exams, a city is **filled**
  when one of its postings names only exams they have passed and **hollow** otherwise, with a key
  under the globe ("Jobs you're ready for"; `strong` on `CommunityMap`). A city tapped turns
  the globe to it and narrows the list to it, with **Every city** to widen it again. Its photo stands over its badge on the
  globe as a card, edge to edge, with the city's name and the credit on it (`CityPhotoCard`; `card` on
  `CommunityMap`, sized by `cardFit`: the map moves down to make room, and the zoom buttons step aside
  while the card lies over them). Its ✕ closes it and the badge tapped again brings it back;
  a row pointed at on a wide screen rings its city.
- **Your city** is the button under the title, at the top left: "Choose your city", then the city
  with its country's flag. It opens a popup with a search over **any city**, with a posting or not
  (`lib/jobCityList.ts`: the cities with postings first, each with its count, then Natural Earth's
  populated places from `data/jobCities.json`, written by `scripts/job-cities.mjs` and fetched when
  the popup opens; never hand-edit it), **Use my location** (the nearest city to where the browser
  says the reader is; only the city is kept) and **Clear my city**. Choosing a city filters nothing:
  the globe turns to it, the list is still every posting, sorted **Nearest** (`sortChoices` puts it
  first), and each row says how far its nearest city is ("620 km", `jobDistance`, `distanceLabel`). Under Nearest the list is
  **two cards** (2027-01-02, `splitNearby`): **Near <city>**, the postings within 25 km of the reader's
  city (`NEARBY_KM`, `isNearby`), then **Further away**. The heading is the only mark (a bar, a wash and
  a filled distance said it three times before), and a row under one leaves out "Here" (`isHere`).
  Under another sort, or with no posting nearby, the list is one card.
  Remote postings have no distance and come after every posting with a city. The city is kept on
  this browser (`actuarial_jobs_near_v1`).
- **A posting is remote or it has a city** (`isRemote`). Remote is what its source calls remote
  work: Ashby's `workplaceType` (its `isRemote` is true for hybrid roles too, so it counts only where
  no workplace type is given), schema.org's `TELECOMMUTE`, or a location written as remote ("Remote
  US", `saysRemote` in `api/_jobs/sources.js`), carried as the feed's `remote`; a title that says
  Hybrid and not Remote wins over the flag (`remoteUnlessHybrid`). A posting that names no city the
  gazetteer has ("United States", Nationwide) is counted as remote too: there is no third group. A
  remote posting may also be on the map at its office (Kin's, in St. Petersburg). None is ever
  guessed onto the globe. The **Remote N** chip in the list's head shows only these (`?remote=1`).
- **The count** (every posting the list holds, its cities and how many are remote: "17 jobs · 10
  cities · 9 remote", `postingsCount`) is no longer drawn under the city button (2026-12-21); the
  tabs and the Remote chip carry the numbers. A screen reader still hears it.
- **A country with none** (2026-12-20): when the reader's country (Get a copy's, guessed from the
  time zone, or their chosen city's) has no posting on the map and Where to look serves it, a row at
  the head of the list says so ("None in Canada · Where to look") and opens Where to look on that country, with one sentence on
  why (`countryWithoutPostings`). Canada was the case until 2026-12-21, when Intact's, Wawanesa's
  and ICBC's own careers sites were read; a country with no source still gets the row.
- **Places**: a country name Intl gives an old code too (FX and FR both "France", UK and GB) is read
  as today's code, and a number after a city ("New York 17+") is dropped before the lookup
  (`api/_jobs/locate.js`).
- **The search** is a round button in the globe's top right corner, beside its full-screen button;
  it opens into a field across the top (title, company, city, level, area, exam or credential;
  every word must be found, accents and case aside: `matchJobs`, `?q=`), and its ✕ clears and closes it.
- **The list's head**, under the tabs, is two outlined chips: **Remote N** and **Filter** (a third, *Ready for me*, was
  removed on 2026-12-28; the globe still fills the cities it would have kept, `readyJobs`). The
  count under the title counts what the globe marks after all of them.
- **The cover look** (2027-01-02, style guide §14.7). The frame (where the globe and the list lie, the tabs and
  chips, the sheet's handle, the city button and the photo card) is shared with Community:
  `components/community/MapScreen.tsx`. The globe stands for the place's cover:
  `CommunityMap`'s `glass` lays a shade in the ground's colour under the title (34px, a cover's size)
  and draws the map's buttons, and the page's own, in a cover's glass. The postings are filled cards
  on the sheet's grey, and an employer with no logo has its initials on a soft tile in the colour of
  the exam in focus (`SellerLogo`'s `monogramClassName`). A row is its logo at 60px
  (`row` in `lib/logoTile.ts`; 84px, `page`, on a posting) beside the title, who it is from, and where,
  with the distance and the day posted ("Dec 28", `postedShort`); under them, across the card, its tags as
  soft capsules (`JobTag`), New and Applied solid. The tabs are one segmented control (`MAP_TABS`), and the
  chips a soft fill with no outline (the maintainer's request, 2027-01-02: larger logos, a more Apple look). A posting's facts
  are a filled card.
- **An icon for each detail** (2027-01-02). Every detail Jobs prints is led by the icon of its kind
  (`components/jobs/JobMeta.tsx`), the same one in a row, a posting's facts, the filter, the head
  offices and Where to look: a pin for a place, a house for remote, a route for a distance, then
  level, practice area, exams, credentials, language and the day posted. The icons part a row's
  details, so no dots do; the tags are grouped by kind (`tagGroups`), one icon a group. A new kind of detail gets its icon there.
- **All, Saved, Applied** are the list's tabs (`?list=saved`), the one shown solid in the pick; All
  has its count always, Saved and Applied only once there is one. **The sort** under them is a label
  with a chevron that opens its choices (it cycled on a tap until 2027-01-02): **Nearest** (only with a city chosen, and then first), **For you** (only with
  exams: `recommendJobs`' score) and **Newest** (`sortJobs`, `sortChoices`, `?sort=`). With no city
  and no exams the list is Newest and there is no sort button.
- **Set for you**: until the reader picks a filter themselves, the list opens on the one their
  exams suggest (`suggestedFilter`: the first of `readerLevels`, and the area when `readerAreas`
  names one), letting go of the area, then the level, rather than leave the list empty. The Filter
  popup says so ("Set from your exams: 2 passed, studying MAS-I"), the list doesn't; once the
  reader changes it, their choice is kept (`actuarial_jobs_filter_v1`, an empty one included) and
  opens next time, the suggestion offered as *Use it*. A filter in the address always wins.
- **Filter** picks one level and one practice area, each choice showing how many postings it would
  leave (`filterCounts`). The filter rides the address (`?level=&area=`). A posting whose words name
  no area shows only with no area chosen. **It is about the list it opens over**: every count, and
  the Show button, is of what Remote and the search leave, and with a city tapped on the
  globe the level, area and company are that city's own. A level or area none of those postings has
  isn't offered (`choicesIn`). Its **Location** row says that city, and choosing anything else there leaves
  it; its choices are the countries the postings are in and Canada's provinces and the US states
  (`regionCounts`, `?region=DE`, `?region=CA-ON`), the country being looked at first, its provinces or
  states under it. A location marks only its own cities; a posting with no city shows only with no region chosen. Its **Company** row lists
  the employers, the most postings first, each led by its logo (`companyCounts`, `?company=Intact`);
  a recruiter's posting that names no employer shows only with no company chosen.
- **A row** leads with **who it is from**, as a logo, then its title, employer and place, its tags
  (`tagGroups`): Entry level, Life, "2+ exams, Exam P", ASA,
  and New, Applied or when it was posted. Its **bookmark** saves it.
- A row opens the **posting** in the list's place (`?job=<id>`, so Back closes it and it can be
  shared): the logo and title (no city photo: that is the city's, on the globe), its facts as one
  outlined list (where, level, practice area, exams, credentials, posted), *Make a resume for this
  job*, and the way out as the one filled button at the foot, **Apply on <host>** (a host too long for the button is said as whose site it is, "Apply on SCOR’s site": `applyPlace`). After it is
  pressed the foot asks **Did you apply?**: Yes puts the posting under Applied, Not yet saves it.
  Nothing on the page is more than the feed keeps. **Neither a row nor a posting says how many exams
  the reader has to go** (the Your exams card and the fit line, removed 2027-01-02: the count was
  not reliable); the fit only ranks For you and fills the globe's cities.
- **Where to look** and **Your resume** (while `RESUME_ENABLED` is on) are the rows at the foot of the list. With a city
  chosen, Where to look opens on that city's country. Its country is one row that unfolds every
  country with how many places serve it (`FoldPicker` in `pages/Jobs.tsx`, which the location and
  company rows use too).

### Saved and Applied

A reader's **Saved** and **Applied** postings are theirs across devices
(`lib/jobsSaved.ts`, `hooks/useSavedJobs.ts`). One record per posting: its status (`saved`,
`applied`, or `removed` once taken off), when that last changed, and the posting's title,
employer, place and link as they were then, so a posting that leaves the feed still shows under its
tab ("No longer listed") and still opens. Applied is the stronger record: the bookmark never takes a
posting off it; the posting's page does (*Take it off Applied*).

The records are kept in the browser (`actuarial_jobs_saved_v1`) and, signed in, in
`user_saved_jobs` (`supabase/migrations/20261223_saved_jobs.sql`, one row a posting, RLS to the
account's own rows, tested by `supabase/tests/saved_jobs.sql`). Each change is written as it is
made; the account's rows are read on sign-in and whenever the page comes back into view, and the
two copies are joined posting by posting, the later change winning (`mergeSavedJobs`). A removal is
a record, not a deleted row, so it reaches the other devices rather than the posting coming back
from one that still had it. A write that failed is sent again at the next join (`newerThan`).
Signing out keeps the browser's copy. Nothing about a reader's applications is read in aggregate.

### Discovering

`lib/jobsDiscover.ts` (pure and tested, in the Jobs chunk only):

- **For you** ranks the postings by the reader's own exams (`recommendJobs`): its **fit** scores 3
  when every exam the posting names is passed (exam progress: `completed` is passed, `in_progress`
  studying; `jobExamId` maps `CAS-5` to `5`), 2 with one to go (a half more when the reader is
  studying that one); a posting that names only a count ("2+ exams") is held to how many exams are
  passed. Its **level** scores 1 when it suits how far along the reader is (`readerLevels`: up to
  one exam passed, co-op or entry; two to four, entry or co-op; five or a designation held,
  experienced or entry), its **practice area** 1 when the reader's exams point to it (`readerAreas`:
  a CAS exam or ASTAM to P&C, FAM or ALTAM to life; P and FM to none), and being new a half. As a
  sort it keeps every posting, ties newest first.
- **New** marks the postings not seen on this browser before (`actuarial_jobs_seen_v1`, the ids of
  the last visit, read once and rewritten when the feed arrives), tagged New in the list and counted
  under the title. A first visit marks nothing.

### Resume

**Hidden for now** (2026-12-20): `RESUME_ENABLED` in `lib/featureFlags.ts` is off, so neither way in
below is drawn and `/apply/jobs/resume` redirects to Jobs. The e2e build opens it
(`VITE_RESUME_PREVIEW=on`). Nothing is deleted.

`/apply/jobs/resume` (`pages/Resume.tsx` over `lib/resume.ts`), the **Your resume** row at the foot of the list and
**Make a resume for this job** on a posting's page (`?job=<id>`). A one-page resume kept in the
browser alone (`actuarial_resume_v1`), started with the account's name and email.

- **Actuarial exams are read, never typed** (`examLines`): designations held (the credit record),
  then requirements passed ("Passed"), then those being studied ("Sitting May 2027" from the exam date,
  else "Studying"). Opened from a posting, the exams it names go first and a card says which are passed.
- **LinkedIn.** LinkedIn's API gives a third-party app only a member's name, email and photo, so a
  profile comes in through LinkedIn's own **data export** (Settings, *Get a copy of your data*): the
  ZIP is read in the browser (`lib/zipRead.ts`, the browser's DecompressionStream) and its Profile,
  Positions, Education, Skills and Certifications CSVs fill the resume (`readLinkedInExport`), only
  fields that are empty and only entries not already there (`mergeImport`). Nothing is sent. The other
  way, each exam passed or designation held has **Add to LinkedIn**: LinkedIn's public *Add to profile*
  link (`linkedInAddUrl`), which opens LinkedIn's own certification form filled in.
- **Print or save as PDF** prints the sheet alone (`body.printing-resume` in `index.css`); **Copy as
  text** writes it plain (`resumeText`) for an application form.

### Pictures

`lib/jobMedia.ts`, kept out of `lib/jobs.ts` (which Apply's home reads) so the photo table rides
only in the Jobs chunk. Both are local copies in `public/`, never hotlinks.

- **City photos** (`public/job-photos/`, `data/jobCityPhotos.json`): the lead photo of each city's
  Wikipedia article, kept only when it is freely licensed on Wikimedia Commons and is a photo (not
  a map, seal or flag), credited with its author and licence and linked to the file. Written by
  `scripts/job-city-photos.mjs`, which reuses Community's lookup (`scripts/community-photos.mjs`);
  never hand-edit the JSON. The map's cities change with the postings, so the script covers the
  cities actuaries work in most plus, with `--feed <url>`, every city the feed names: re-run it now
  and then. A city with no photo shows none.
- **Logos** (`public/job-logos/`): each employer's own site icon, and the recruiter's for a recruiter's
  posting, which names no employer. Written by `scripts/job_logos.py` from its table of employers'
  sites (`SITES`), keyed by the source's id or, for Greenhouse, Ashby and Lever, the board's;
  `data/jobLogos.json` is the keys that have one and `scripts/job_logos.json` where each was read
  (never hand-edit either). **A new source needs a line in `SITES`**: `jobMedia.test.ts` fails until it
  has a logo or is listed there as having none, and its postings show the employer's initials. Look at
  a new logo before committing it: Protective's site answers with the icon of the software it runs on.

## Rules

1. Keep facts and a link. Never a description, never pay the employer doesn't state.
2. Read a source only where its terms allow it, and never past a bot check.
3. A tag is set only where the posting's words support it.
4. A posting that names no city is never guessed onto the globe: it is **Remote**.
5. Don't add Google's `JobPosting` markup to these pages: it requires the full description.

## Next

- Ask the CAS, the Academy, the SOA and the CIA for permission to show their postings.
- Ask the ASP, the Singapore Actuarial Society, the ASHK, the IAI and ASSA for permission to show
  their postings, and look for Manulife's, Sun Life's and AIA's Asian roles on a source the map can
  read.
- Grow the employer boards: find more actuarial employers on Greenhouse, Ashby, Lever and
  SmartRecruiters, each checked by hand first.
- Let employers post directly, with consent and the full text.

Tests: `src/lib/jobs.test.ts`, `src/lib/jobsFeed.test.ts`, `src/lib/jobsTags.test.ts`,
`src/lib/jobsDiscover.test.ts`, `src/lib/jobsSaved.test.ts`, `supabase/tests/saved_jobs.sql`,
`src/data/jobPlaces.test.ts`, `e2e/apply.spec.ts`.
