// Jobs' places (`/apply/jobs`, lib/jobs.ts): where actuaries and students
// find work. **Transcribed, never constructed**: every name, link and
// sentence is read off the place's own page, named in `source` with the day
// it was read. `countries` is only what the page says it covers; empty with
// `worldwide` when it says the world, empty without it when it names none.
// `entryLevel` only where the page offers entry-level or internship roles in
// its own words. `jobPlaces.test.ts` holds every entry to the shape.
//
// The employers are their own Workday job searches, opened on actuarial roles
// (the research doc's "Where the jobs are", 2026-12-19); the map can't read
// them, since Workday answers anything but a browser with a bot check, so they
// are links (docs/jobs.md).
//
// The societies outside North America (the Philippines, Singapore, Hong Kong,
// India, South Africa), Actuary List and SA3 were added on 2026-12-20 from the
// research doc *International actuarial job sources*: each is a link only.
// None of their postings is read into the map until the society agrees.
//
// Philadelphia, Lagos, Accra, Douala and Bangkok were added on 2026-12-20,
// where readers come from and the map had no postings: Independence Blue Cross,
// Africa Re and Roojai (employers' own pages), Jobberman's Nigerian and
// Ghanaian searches, MyJobMag, HotNigerianJobs and Cameroon Desk. Left out that
// day: JobsDB Thailand (it refuses servers), Allianz Ayudhya (no careers page
// found), GhanaCareers (now another site) and Activa (its site didn't answer).
//
// Left out on 2026-12-19: the SOA's Jobs Center (the SOA's page says it has
// closed), Actuary.com (none of its pages could be read), and The Jacobson
// Group (its pages say nothing of actuarial work).

import type { JobPlace } from '@/lib/jobs'

export const JOB_PLACES: readonly JobPlace[] = [
  {
    "id": "cas-career-center",
    "name": "CAS Career Center",
    "kind": "society",
    "body": "CAS",
    "url": "https://careers.casact.org/",
    "countries": [
      "US",
      "CA"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Casualty Actuarial Society's career center lists actuarial jobs and internships, and lets job seekers post a resume, apply for jobs and get job matches.",
    "source": "https://careers.casact.org/jobseekers/internships/",
    "checked": "2026-12-19"
  },
  {
    "id": "cia-actuarial-jobs",
    "name": "Actuarial Jobs",
    "kind": "society",
    "body": "CIA",
    "url": "https://actuarialjobs.cia-ica.ca/?locale=en",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Canadian Institute of Actuaries' job board for actuarial positions in Canada.",
    "source": "https://www.cia-ica.ca/the-cia/work-at-the-cia/",
    "checked": "2026-12-19"
  },
  {
    "id": "academy-career-center",
    "name": "American Academy of Actuaries Career Center",
    "kind": "society",
    "url": "https://careercenter.actuary.org/",
    "countries": [
      "US",
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The American Academy of Actuaries' career center lists actuarial jobs and lets job seekers post a resume, apply for jobs and get job matches.",
    "source": "https://careercenter.actuary.org/",
    "checked": "2026-12-19"
  },
  {
    "id": "be-an-actuary",
    "name": "Be An Actuary",
    "kind": "society",
    "url": "https://www.beanactuary.org/jobs-and-internships/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A guide from the Society of Actuaries and the Casualty Actuarial Society on finding actuarial internships and first jobs, linking to the actuarial organizations' job boards.",
    "source": "https://www.beanactuary.org/jobs-and-internships/actuarial-internships/",
    "checked": "2026-12-19"
  },
  {
    "id": "asp-careers",
    "name": "Actuarial Society of the Philippines",
    "kind": "society",
    "url": "https://www.actuary.org.ph/careers/",
    "countries": [
      "PH"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Actuarial Society of the Philippines' page of actuarial job postings that employers send to the society.",
    "source": "https://www.actuary.org.ph/careers/",
    "checked": "2026-12-20"
  },
  {
    "id": "sas-find-a-job",
    "name": "Singapore Actuarial Society",
    "kind": "society",
    "url": "https://actuaries.org.sg/find-a-job/",
    "countries": [
      "SG"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Singapore Actuarial Society's list of job opportunities and internships for actuarial positions.",
    "source": "https://actuaries.org.sg/find-a-job/",
    "checked": "2026-12-20"
  },
  {
    "id": "ashk-career-resource",
    "name": "Actuarial Society of Hong Kong",
    "kind": "society",
    "url": "https://www.actuaries.org.hk/pages/11/Career%20Resource",
    "countries": [
      "HK"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Actuarial Society of Hong Kong's list of actuarial employers in Hong Kong and its Actuary Internship Portal, which matches employers with actuarial students for internships.",
    "source": "https://www.actuaries.org.hk/pages/11/Career%20Resource",
    "checked": "2026-12-20"
  },
  {
    "id": "iai-actujobs",
    "name": "ActuJobs",
    "kind": "society",
    "url": "https://member.actuariesindia.org/actujobs/home",
    "countries": [
      "IN"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Institute of Actuaries of India's actuarial career and recruitment platform, with internships, entry-level and experienced roles searchable by the papers a candidate has cleared.",
    "source": "https://member.actuariesindia.org/actujobs/home",
    "checked": "2026-12-20"
  },
  {
    "id": "assa-job-board",
    "name": "Actuarial Society of South Africa",
    "kind": "society",
    "url": "https://www.actuarialsociety.org.za/job-board/",
    "countries": [
      "ZA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Actuarial Society of South Africa's job board, where employers publish job ads to the society's actuarial community and members.",
    "source": "https://www.actuarialsociety.org.za/job-board/",
    "checked": "2026-12-20"
  },
  {
    "id": "intact-careers",
    "name": "Intact",
    "kind": "employer",
    "url": "https://intactfc.wd3.myworkdayjobs.com/intactfc?q=actuarial",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "Intact Financial Corporation's own job search, opened on actuarial roles, including co-op terms in English and French.",
    "source": "https://intactfc.wd3.myworkdayjobs.com/intactfc?q=actuarial",
    "checked": "2026-12-19"
  },
  {
    "id": "manulife-careers",
    "name": "Manulife / John Hancock",
    "kind": "employer",
    "url": "https://manulife.wd3.myworkdayjobs.com/MFCJH_Jobs?q=actuarial",
    "countries": [
      "CA",
      "US"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Manulife's and John Hancock's own job search, opened on actuarial roles in Canada, the US and Asia.",
    "source": "https://manulife.wd3.myworkdayjobs.com/MFCJH_Jobs?q=actuarial",
    "checked": "2026-12-19"
  },
  {
    "id": "sunlife-careers",
    "name": "Sun Life",
    "kind": "employer",
    "url": "https://sunlife.wd3.myworkdayjobs.com/en-US/Experienced-Jobs?q=actuarial",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Sun Life's own job search for experienced hires, opened on actuarial roles in Canada and Asia.",
    "source": "https://sunlife.wd3.myworkdayjobs.com/en-US/Experienced-Jobs?q=actuarial",
    "checked": "2026-12-19"
  },
  {
    "id": "travelers-careers",
    "name": "Travelers",
    "kind": "employer",
    "url": "https://travelers.wd5.myworkdayjobs.com/External?q=actuarial",
    "countries": [
      "US",
      "GB"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Travelers' own job search, opened on actuarial roles in the US and the UK.",
    "source": "https://travelers.wd5.myworkdayjobs.com/External?q=actuarial",
    "checked": "2026-12-19"
  },
  {
    "id": "ibx-actuarial",
    "name": "Independence Blue Cross",
    "kind": "employer",
    "url": "https://www.ibx.com/careers/early-career-talent-programs/actuarial-development-program",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "Independence Blue Cross's Actuarial Development Program in Philadelphia, with rotations through its actuarial department, and its 10-week paid actuarial summer internship.",
    "source": "https://www.ibx.com/careers/early-career-talent-programs/actuarial-development-program",
    "checked": "2026-12-20"
  },
  {
    "id": "africa-re-careers",
    "name": "Africa Re",
    "kind": "employer",
    "url": "https://africa-re.com/career",
    "countries": [
      "NG",
      "CI",
      "ET",
      "EG",
      "MA",
      "AE",
      "MU",
      "ZA",
      "KE"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The African Reinsurance Corporation's career page, listing openings at its head office in Lagos and its offices in eight other cities.",
    "source": "https://africa-re.com/career",
    "checked": "2026-12-20"
  },
  {
    "id": "roojai-jobs",
    "name": "Roojai",
    "kind": "employer",
    "url": "https://www.roojai.com/jobs",
    "countries": [
      "TH"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Thai insurer Roojai's own job page, whose openings in Bangkok have included actuarial analyst and assistant actuarial manager roles.",
    "source": "https://www.roojai.com/jobs",
    "checked": "2026-12-20"
  },
  {
    "id": "actuary-info",
    "name": "actuary.info",
    "kind": "board",
    "url": "https://actuary.info/careers/jobs/",
    "countries": [],
    "worldwide": true,
    "entryLevel": true,
    "description": "A list of open actuarial roles read each morning from employers' own careers pages, with a section for entry-level jobs.",
    "source": "https://actuary.info/careers/jobs/",
    "checked": "2026-12-19"
  },
  {
    "id": "actuary-list",
    "name": "Actuary List",
    "kind": "board",
    "url": "https://www.actuarylist.com/",
    "countries": [],
    "worldwide": true,
    "entryLevel": true,
    "description": "A job board of handpicked actuarial roles around the world, searchable by country, experience and sector, from entry-level analysts to senior actuaries.",
    "source": "https://www.actuarylist.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "jobberman-nigeria",
    "name": "Jobberman Nigeria",
    "kind": "board",
    "url": "https://www.jobberman.com/jobs?q=actuarial",
    "countries": [
      "NG"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Jobberman's job search in Nigeria, opened on actuarial roles.",
    "source": "https://www.jobberman.com/jobs?q=actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "jobberman-ghana",
    "name": "Jobberman Ghana",
    "kind": "board",
    "url": "https://www.jobberman.com.gh/jobs?q=actuarial",
    "countries": [
      "GH"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Jobberman's job search in Ghana, opened on actuarial roles.",
    "source": "https://www.jobberman.com.gh/jobs?q=actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "myjobmag",
    "name": "MyJobMag",
    "kind": "board",
    "url": "https://www.myjobmag.com/",
    "countries": [
      "NG"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A job site for Nigeria, based in Lagos, with sections for graduate jobs and internships.",
    "source": "https://www.myjobmag.com/about",
    "checked": "2026-12-20"
  },
  {
    "id": "hot-nigerian-jobs",
    "name": "HotNigerianJobs",
    "kind": "board",
    "url": "https://www.hotnigerianjobs.com/",
    "countries": [
      "NG"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A Nigerian job site whose listings can be filtered by discipline, actuarial science among them, with entry-level, graduate trainee and internship jobs.",
    "source": "https://www.hotnigerianjobs.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "cameroon-desk",
    "name": "Cameroon Desk",
    "kind": "board",
    "url": "https://www.cameroondesks.com/",
    "countries": [
      "CM"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A site of job offers, competitions, scholarships and internships in Cameroon, in French.",
    "source": "https://www.cameroondesks.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "dw-simpson",
    "name": "DW Simpson",
    "kind": "recruiter",
    "url": "https://jobs.dwsimpson.com/",
    "countries": [],
    "worldwide": true,
    "entryLevel": true,
    "description": "An actuarial and analytics recruiting firm whose job board lists actuarial jobs in property and casualty, life, health, pension and non-traditional work, from entry level through fellowship.",
    "source": "https://jobs.dwsimpson.com/",
    "checked": "2026-12-19"
  },
  {
    "id": "ezra-penland",
    "name": "Ezra Penland",
    "kind": "recruiter",
    "url": "https://www.ezrapenland.com/jobs/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "An actuarial recruiting firm that places actuaries from junior analyst roles up to Chief Actuary, with a section of entry-level resources and actuarial salary surveys.",
    "source": "https://www.ezrapenland.com/jobs/",
    "checked": "2026-12-19"
  },
  {
    "id": "actuarial-careers-inc",
    "name": "Actuarial Careers, Inc.",
    "kind": "recruiter",
    "url": "https://www.actuarialcareers.com/available-actuary-jobs/",
    "countries": [],
    "worldwide": true,
    "entryLevel": true,
    "description": "A recruiting firm that places only actuaries, from students through Chief Actuaries, with job listings by region, including sections for pre-ASA and pre-ACAS candidates.",
    "source": "https://www.actuarialcareers.com/available-actuary-jobs/",
    "checked": "2026-12-19"
  },
  {
    "id": "smith-hanley",
    "name": "Smith Hanley Associates",
    "kind": "recruiter",
    "url": "https://www.smithhanley.com/our-specialties/actuarial-recruiting-company/",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A recruiting firm whose actuarial practice places credentialed and student actuaries across the US.",
    "source": "https://www.smithhanley.com/our-specialties/actuarial-recruiting-company/",
    "checked": "2026-12-19"
  },
  {
    "id": "pryor-associates",
    "name": "Pryor Associates Executive Search",
    "kind": "recruiter",
    "url": "https://www.ppryor.com/job-postings/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "An insurance and financial services recruiting firm with a division for actuaries, modelers and risk professionals, whose job postings include life, annuity and property and casualty actuarial work.",
    "source": "https://www.ppryor.com/",
    "checked": "2026-12-19"
  },
  {
    "id": "andover-research",
    "name": "Andover Research, Ltd.",
    "kind": "recruiter",
    "url": "https://andoverresearch.com/jobs/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "A recruiting firm that places actuaries and investment professionals.",
    "source": "https://www.andoverresearch.com/",
    "checked": "2026-12-19"
  },
  {
    "id": "sa3",
    "name": "SA3",
    "kind": "recruiter",
    "url": "https://sa3.co.za/vacancies/",
    "countries": [
      "ZA",
      "BW",
      "NA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "An actuarial recruitment firm in South Africa whose vacancies, in South Africa, Botswana and Namibia, are listed by industry, qualification and location.",
    "source": "https://sa3.co.za/vacancies/",
    "checked": "2026-12-20"
  }
]
