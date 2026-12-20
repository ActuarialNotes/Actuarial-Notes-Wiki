# Jobs

Jobs is the fourth card of Apply (`/apply/jobs`, `pages/Jobs.tsx` over `lib/jobs.ts`). It shows
real actuarial postings on the Community globe, with **Where to look** listing the places that
publish postings. This page covers where the postings come from, what is kept of each one, and the
rules behind both. The research behind it is the doc *Actuarial job data sources* (2026-12-19).

## Where the postings come from

`quiz/api/jobs-feed.js` reads every source in `api/_jobs/sources.js` (`READ_SOURCES`), keeps the
titles that say actuarial work (`isActuarial`), places each posting in its city
(`api/_jobs/locate.js`) and caches the result at the edge for six hours. A read that ran out of
time (DW Simpson's postings are fetched a page at a time) or lost a source is cached for five
minutes instead (`cacheControl`), so a short list isn't served all afternoon.

| Source | How it is read | Notes |
| --- | --- | --- |
| Employers' Greenhouse boards (Oscar, Ethos, Pie, Clover, Coalition) | Public job board API, `?content=true` | The description is read for tags, then dropped |
| Employers' Ashby boards (Lemonade, Akur8, Kin, Steadily, Openly, Ladder, Bestow) | Public posting API | Same |
| DW Simpson | Sitemap, then each posting's schema.org `JobPosting` | A recruiter: rows say "Through DW Simpson" |

A board's `area` in `SOURCES` is the employer's own line of business. It is used for a posting only
when the posting's words name no area.

### What is not read, and why

- **The CAS's and the Academy's career centres.** Both publish RSS, but their terms bar using the
  site to find jobs for anyone but yourself. Their entries stay in `SOURCES` with `permission: false`
  (the parser and its test stay too). Change that only once the society has agreed in writing.
- **The CIA's board.** Its terms prohibit extraction and derivative use.
- **Employers' Workday sites** (Intact, Manulife, Sun Life, Travelers). Their search answers anything
  but a browser with a bot check. Don't work around it. They are rows under **Employers** in Where to
  look, each opening the employer's own search on "actuarial".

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

- **Near me** is the first floating button. One tap asks the browser for the reader's location and
  settles on the city with postings nearest it (`nearestJobCity`); the map zooms in on it with a
  250 km reach drawn round it, marks only the cities in reach and counts "12 jobs within 250 km of
  Toronto" (`jobsNear`, `citiesNear`, `nearLine`). A posting with no city (Remote) is kept, since it is
  open from anywhere. Once set, the button reads "Toronto · 250 km" and opens **Your city** (the
  Community `CitySheet`): Use my location, the reach (50, 250, 1,000 km; **Anywhere** lets the place
  go) and every city with a posting to search. Only the city and reach are kept, on this browser
  (`actuarial_jobs_near_v1`), never the location itself. A browser that won't share one opens the
  popup instead.
- **Set for you**: until the reader picks a filter themselves, the map opens on the one their exams
  suggest (`suggestedFilter`: the first of `readerLevels`, and the area when `readerAreas` names one),
  letting go of the area, then the level, rather than leave the map empty. The Filter popup says so
  ("Set from your exams: 2 passed, studying MAS-I"); once the reader changes it, their choice is kept
  (`actuarial_jobs_filter_v1`, an empty one included) and opens next time, the suggestion offered as
  *Use it*. A filter in the address always wins.
- **Filter** (a floating button) picks one level and one practice area, each choice showing how many
  postings it would leave (`filterCounts`). The filter rides the address (`?level=&area=`) and
  narrows the map, the city lists, Remote and Not on the map alike. A posting whose words name no area shows
  only with no area chosen. Its **Province or state** row (Canada's provinces and the US states the
  postings are in, read off a city's label by `regionOf`, `?region=CA-ON`) marks only that region's
  cities; a posting with no city (Remote) shows only with no region chosen. Its **Company** row lists the
  employers, the most postings first, each led by its logo (`companyCounts`, `?company=Intact`); a
  recruiter's posting that names no employer shows only with no company chosen.
- **Where to look**'s country is one row that unfolds every country with how many places serve it
  (`FoldPicker` in `pages/Jobs.tsx`, which the province row uses too).
- **The count** is every posting, the number the filter's Show button gives, then its cities and
  how many are remote: "17 jobs · 10 cities · 9 remote" (`postingsCount`).
- **Remote** (2026-12-20, was *Off the map*) lists the postings their source calls remote work:
  Ashby's `workplaceType` (its `isRemote` is true for hybrid roles too, so it counts only where no
  workplace type is given), schema.org's `TELECOMMUTE`, or a location written as remote ("Remote
  US", `saysRemote` in `api/_jobs/sources.js`), carried as the feed's `remote`. A title that says
  Hybrid and not Remote wins over the flag (`remoteUnlessHybrid`). Near me keeps every remote
  posting, wherever its office is. A
  remote posting may also be on the map at its office (Kin's, in St. Petersburg). A posting with no
  city that isn't called remote ("United States", a town the gazetteer lacks) is under **Not on the
  map**, a button drawn only when there is one (`notOnMapJobs`).
- **A country with none** (2026-12-20): when the reader's country (Get a copy's, guessed from the
  time zone) has no posting on the map and Where to look serves it, a line under the count says so
  ("None in Canada · Where to look") and opens Where to look on that country, with one sentence on
  why (`countryWithoutPostings`). Canada is the case today: its insurers post on Workday, behind a
  bot check, and the CIA's board answers 403; Job Bank's open data names no employer and no link.
- **Places**: a country name Intl gives an old code too (FX and FR both "France", UK and GB) is read
  as today's code, and a number after a city ("New York 17+") is dropped before the lookup
  (`api/_jobs/locate.js`).
- A city's popup opens on a **photo of the city**, its credit small under it (see *Pictures*). Each
  posting's row leads with **who it is from**, as a logo, then its title, its tags on one line
  (`tagPieces`): "Entry level · Life · 2+ exams · Exam P · ASA", and when it was posted.
- A row opens the **posting's page** (`?job=<id>`, so Back closes it and it can be shared): the
  city's photo, the logo and title, its facts as one outlined list (where, level, practice area,
  exams, credentials, posted), an exam opening its study guide and a credential its page, and the
  way out as the one filled button at the foot, **Open on <host>**. Nothing on the page is more
  than the feed keeps.

### Discovering

`lib/jobsDiscover.ts` (pure and tested, in the Jobs chunk only) adds three ways in, each a floating
button beside Filter:

- **Spin** flies the globe to a city with postings, picked at random and never the one just shown
  (`spinCity`), through the map's `focus`, then opens it. Closing the city flies back out.
- **For you** (*Recommended for you*) ranks the postings by the reader's own exams
  (`recommendJobs`): its **fit** scores 3 when every exam the posting names is passed (exam progress:
  `completed` is passed, `in_progress` studying; `jobExamId` maps `CAS-5` to `5`), 2 with one to go
  (a half more when the reader is studying that one); a posting that names only a count ("2+ exams")
  is held to how many exams are passed. Its **level** scores 1 when it suits how far along the reader
  is (`readerLevels`: up to one exam passed, co-op or entry; two to four, entry or co-op; five or a
  designation held, experienced or entry), its **practice area** 1 when the reader's exams point to it
  (`readerAreas`: a CAS exam or ASTAM to P&C, FAM or ALTAM to life; P and FM to none), and being new a
  half. A posting is recommended at 2 or more, and each says why. Every row anywhere also says its fit
  (`fitLine`). The button shows only for a reader with exams.
- **New** lists the postings not seen on this browser before (`actuarial_jobs_seen_v1`, the ids of
  the last visit, read once and rewritten when the feed arrives). Each is tagged New in every list and
  counted under the title. A first visit marks nothing.

### Resume

`/apply/jobs/resume` (`pages/Resume.tsx` over `lib/resume.ts`), the **Resume** button on the map and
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
- **Logos** (`public/job-logos/`): each employer's own site icon, keyed by the board it is read from
  (`BOARD_LOGOS`, held to `SOURCES` by `jobMedia.test.ts`), and the recruiter's for a recruiter's
  posting, which names no employer. A new board needs its logo, or it gets a monogram.

## Rules

1. Keep facts and a link. Never a description, never pay the employer doesn't state.
2. Read a source only where its terms allow it, and never past a bot check.
3. A tag is set only where the posting's words support it.
4. A posting that names no city is never guessed onto the globe: it is under **Remote** when its
   source says so, else **Not on the map**.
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
`src/data/jobPlaces.test.ts`, `e2e/apply.spec.ts`.
