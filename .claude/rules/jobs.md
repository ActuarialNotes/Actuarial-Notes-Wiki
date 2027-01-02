---
paths:
  - "quiz/src/pages/{Jobs,Resume}.tsx"
  - "quiz/src/components/jobs/**"
  - "quiz/src/lib/{job,employerHqs,resume}*"
  - "quiz/src/hooks/{useJobsFeed,useSavedJobs}.ts"
  - "quiz/src/data/{job,employerHqs}*"
  - "quiz/api/jobs-feed.js"
  - "quiz/api/_jobs/**"
  - "quiz/scripts/*job*.mjs"
  - "quiz/scripts/employer-hqs.mjs"
  - ".github/workflows/jobs-snapshot.yml"
  - "quiz/src/lib/zipRead.ts"
---

# Jobs and Resume

- The fourth card is **Jobs** (`/apply/jobs`, `pages/Jobs.tsx` over `lib/jobs.ts`, `JOBS_ENABLED`,
  open to every reader; `docs/jobs.md`): real actuarial postings on the Community globe (`CommunityMap`, `what="jobs"`),
  full screen, with **one list** beside it (a column on a wide screen, on a phone a sheet over the
  globe's foot that rests at three stops, `hooks/useStopSheet.ts`; redesigned 2026-12-20). A city is filled on the globe when one of its postings
  names only exams the reader has passed (`strong`); a city tapped narrows the list to it, and a row
  pointed at rings its city. **The reader's city** is the button at the top left, with its flag: any
  city, with a posting or not (`lib/jobCityList.ts` over `data/jobCities.json`, written by
  `scripts/job-cities.mjs`; never hand-edit it), or Use my location. It filters nothing: the list is
  every posting, the nearest first, each row with its distance (`jobDistance`). Under Nearest the list is two cards,
  **Near <city>** (within 25 km, `isNearby`, `splitNearby`) and **Further away**; the heading is the only mark.
  **It is drawn in the cover look** (2027-01-02): the globe stands for the cover (`CommunityMap`'s `glass`: a shade under the title, buttons in glass),
  postings and a posting's facts are filled cards, a missing logo is a soft tile in the exam's colour. **Every detail is led by its kind's icon** (`components/jobs/JobMeta.tsx`), a row's tags as soft capsules (`JobTag`) under a 60px logo. **The search** is a
  button in the globe's top right corner (`matchJobs`, `?q=`). **A posting is remote or it has a city**
  (`isRemote`: its source says remote, or it names no city): the list's head is **Remote N**
  (`?remote=1`) and **Filter** (a level, a practice area, a location —
  country, province or state, `regionCounts` — and a company, counted over the list it opens on, a tapped city's included, riding the address); then the tabs **All / Saved /
  Applied** (`?list=`, solid in the pick, a count on Saved and Applied only when there is one) and the sort, a label that opens Nearest / For you / Newest (`sortJobs`, `?sort=`). A row's bookmark
  saves it; a row opens the
  posting in the list's place (`?job=<id>`): its logo and title (`lib/jobMedia.ts`: `public/job-logos/`; the city photos,
  `public/job-photos/` by `scripts/job-city-photos.mjs`, are a card over the city's badge on the globe only, `CityPhotoCard`; the frame is `components/community/MapScreen.tsx`, shared with Community),
  its facts (never how many exams the reader has to go: removed 2027-01-02, the count was not reliable), and **Apply on <host>** at the foot, after which it asks *Did you apply?*. **Saved and Applied
  are kept on the account** (`lib/jobsSaved.ts`, `hooks/useSavedJobs.ts`, `user_saved_jobs`: one row a
  posting, the later change winning, a removal kept as a record). Each row prints the
  posting's **tags**, an exam linking to its study guide and a designation to its credential page
  (`tagPieces`, `tagGroups`, `JOB_EXAMS`, `JOB_DESIGNATIONS`). The postings are `quiz/api/jobs-feed.js` (about 570 since 2026-12-21): employers'
  Greenhouse, Ashby and Lever boards, some forty employers' own careers sites read through the sitemap
  each publishes (a page's schema.org JobPosting, or a SuccessFactors page's meta tags: `site(…)` and
  `rmk(…)` in `api/_jobs/sources.js`), four recruiters the same way, and Adzuna's API where the
  deployment holds `ADZUNA_APP_ID` / `ADZUNA_APP_KEY` (`READ_SOURCES`), actuarial titles only, tagged by `api/_jobs/tags.js` off the title and
  description (the description is never kept or sent), deduplicated on employer and requisition, each
  placed by `api/_jobs/locate.js` in `api/_jobs/gazetteer.json` (US Census places + Natural Earth + GeoNames,
  written by `scripts/jobs-gazetteer.mjs`; never hand-edit it). **The list is made once a day** (Workday's employers a fifth a day, `workdayTurn`; a kind of source mostly unread fails the run, `brokenKinds`) by `.github/workflows/jobs-snapshot.yml` (`scripts/jobs-snapshot.mjs`), which puts `jobs-feed.json` on the `jobs-feed` release; the function hands it on (`api/_jobs/snapshot.js`) and reads the sources live only when the list is over three days old. Employers on Workday (`wd(…)`, read off the sitemaps their `robots.txt` names) and Adzuna are read by that job alone (`daily`); employers on Oracle Recruiting are `oracle(…)`. **Not read**: the CAS's and the
  Academy's career centres (their terms bar it; `permission: false` until they agree), the CIA's
  board, job boards, and Workday's own search, which sits behind a bot check (never worked around: the searches
  are links under **Employers** in Where to look). One naming no city the gazetteer has (Remote,
  Nationwide) is never guessed onto it: it is **Remote** (`remoteJobs`). **Where to look** keeps the career centres,
  employers' own job searches, boards and recruiters, transcribed with the day read
  (`data/jobPlaces.ts`). **Head offices** (2026-12-22) is a layer the building button in the globe's top right corner switches on (`?hq=1`): insurers' and other
  actuarial employers' head offices as diamonds (`CommunityMap`'s `sites`), a diamond opening the city's employers with where each city was read
  (`lib/employerHqs.ts`; `data/employerHqs.json`, written by `scripts/employer-hqs.mjs` from each company's SEC record or its own page, kept only
  when the source states the city; never hand-edit it). Switching it on turns the list to a **Head offices** tab: every head office a row, the
  nearest first, with a search and country chips (`browseHqs`, `hqCountries`); a jobs tab keeps the diamonds and brings the postings back (`?hq=map`).
  **For you** (postings ranked by the reader's exams, level and area), **New** (postings not seen on this browser before), the search and the sorts are `lib/jobsDiscover.ts`; the **Resume** builder (`/apply/jobs/resume`, `pages/Resume.tsx` over `lib/resume.ts`; hidden for now behind `RESUME_ENABLED`, its address sent to Jobs, open only in the e2e build, `VITE_RESUME_PREVIEW=on`) reads the exams from the reader's record and a profile from LinkedIn's data export (a ZIP read in the browser, `lib/zipRead.ts`), and links each exam passed to LinkedIn's Add to profile form.
  Tests: `lib/jobs.test.ts`, `lib/jobsFeed.test.ts` (the function's parsers),
  `lib/jobsTags.test.ts`, `lib/jobsDiscover.test.ts`, `lib/jobCityList.test.ts`, `lib/jobsSaved.test.ts`, `supabase/tests/saved_jobs.sql`,
  `e2e/apply.spec.ts`.
