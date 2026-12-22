// Jobs' places (`/apply/jobs`, lib/jobs.ts): where actuaries and students
// find work. **Transcribed, never constructed**: every name, link and
// sentence is read off the place's own page, named in `source` with the day
// it was read. `countries` is only what the page says it covers; empty with
// `worldwide` when it says the world, empty without it when it names none.
// `entryLevel` only where the page offers entry-level or internship roles in
// its own words. `jobPlaces.test.ts` holds every entry to the shape.
//
// The employers are their own Workday job searches, opened on actuarial roles
// (the research doc's "Where the jobs are", 2026-12-19). The map reads these
// employers off the sitemaps Workday publishes; the search itself answers
// anything but a browser with a bot check, so it is a link (docs/jobs.md).
//
// The societies outside North America (the Philippines, Singapore, Hong Kong,
// India, South Africa), Actuary List and SA3 were added on 2026-12-20 from the
// research doc *International actuarial job sources*: each is a link only.
// None of their postings is read into the map until the society agrees.
//
// Since 2026-12-20 the list aims to be complete: 76 more places, each read
// that day off its own page — societies abroad (the IFoA's The Actuary Jobs,
// the Actuaries Institute, the DAV…), actuarial and insurance job boards,
// general and graduate boards, recruiters, more employers' careers pages (not
// all Workday searches), and government employers (`kind: 'government'`:
// USAJOBS, PBGC, GAD, GC Jobs, OSFI, APS Jobs). Boards that couldn't be read
// that day (Indeed, Glassdoor, ZipRecruiter, SimplyHired, SEEK, Eluta,
// CareerBuilder, InsuranceJobs.com) are left out until they can be.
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
  },
  {
    "id": "ifoa-the-actuary-jobs",
    "name": "The Actuary Jobs",
    "kind": "society",
    "url": "https://www.theactuaryjobs.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Institute and Faculty of Actuaries' official jobsite, with actuarial jobs to browse by experience from graduate and part-qualified to qualified, job alerts and careers advice.",
    "source": "https://www.theactuaryjobs.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "actuaries-institute-jobs-board",
    "name": "Actuaries Institute Jobs Board",
    "kind": "society",
    "url": "https://www.actuaries.asn.au/careers/jobs-board",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Actuaries Institute's jobs board, connecting employers with actuaries across various levels and industries.",
    "source": "https://www.actuaries.asn.au/careers/jobs-board",
    "checked": "2026-12-20"
  },
  {
    "id": "nzsa-career-opportunities",
    "name": "NZ Society of Actuaries",
    "kind": "society",
    "url": "https://actuaries.org.nz/jobs/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "The New Zealand Society of Actuaries' list of career opportunities, searchable by keyword, location and job type.",
    "source": "https://actuaries.org.nz/jobs/",
    "checked": "2026-12-20"
  },
  {
    "id": "dav-actupool",
    "name": "DAV Jobbörse (actupool)",
    "kind": "society",
    "url": "https://aktuar.de/de/ueber-uns/berufsstand/jobboerse/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "The German Actuarial Association's job market, which since 2020 has been the actupool career portal, where national and international jobs for actuaries are listed with a job agent and a monthly career newsletter.",
    "source": "https://aktuar.de/de/ueber-uns/berufsstand/jobboerse/",
    "checked": "2026-12-20"
  },
  {
    "id": "iae-ofertas-de-empleo",
    "name": "Instituto de Actuarios Españoles",
    "kind": "society",
    "url": "https://actuarios.org/empleo/ofertas-de-empleo/",
    "countries": [
      "ES"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Spanish Institute of Actuaries' page of job offers, where employers can also publish an offer.",
    "source": "https://actuarios.org/empleo/ofertas-de-empleo/",
    "checked": "2026-12-20"
  },
  {
    "id": "sav-career",
    "name": "Swiss Association of Actuaries",
    "kind": "society",
    "url": "https://www.actuaries.ch/en/education/career",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Swiss Association of Actuaries' career page, which describes work for actuaries in insurance companies, pension funds, consulting firms and data science and lists job platforms for actuaries.",
    "source": "https://www.actuaries.ch/en/education/career",
    "checked": "2026-12-20"
  },
  {
    "id": "ola-jobs-internships",
    "name": "Organization of Latino Actuaries",
    "kind": "society",
    "url": "https://latinoactuaries.org/jobs-internship/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Organization of Latino Actuaries' jobs and internships page, pointing to actuarial careers with its sponsors and to its member Career Center, where sponsors post internship and full-time openings.",
    "source": "https://latinoactuaries.org/jobs-internship/",
    "checked": "2026-12-20"
  },
  {
    "id": "iaba-jobs-internships",
    "name": "International Association of Black Actuaries",
    "kind": "society",
    "url": "https://careers.blackactuaries.org/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "The International Association of Black Actuaries' jobs and internships board, linked from its Education and Careers menu.",
    "source": "https://www.blackactuaries.org/",
    "checked": "2026-12-20"
  },
  {
    "id": "milliman-careers",
    "name": "Milliman",
    "kind": "employer",
    "url": "https://careers.milliman.com/en",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Milliman's careers site, with career paths including actuarial consultant and a section on internships and entry-level positions.",
    "source": "https://careers.milliman.com/en",
    "checked": "2026-12-20"
  },
  {
    "id": "wtw-early-careers",
    "name": "WTW",
    "kind": "employer",
    "url": "https://careers.wtwco.com/early-careers",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "WTW's careers site for early careers, for interns, apprentices and graduates, beside its job search for experienced professionals.",
    "source": "https://careers.wtwco.com/early-careers",
    "checked": "2026-12-20"
  },
  {
    "id": "aon-careers",
    "name": "Aon",
    "kind": "employer",
    "url": "https://www.aon.com/en/about/careers",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Aon's careers page, with its job search.",
    "source": "https://www.aon.com/en/about/careers",
    "checked": "2026-12-20"
  },
  {
    "id": "mercer-marsh-careers",
    "name": "Mercer (Marsh)",
    "kind": "employer",
    "url": "https://careers.marsh.com/global/en/people-and-investments",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Marsh's careers page for its people and investments business, the page Mercer's own careers link now opens.",
    "source": "https://careers.marsh.com/global/en/people-and-investments",
    "checked": "2026-12-20"
  },
  {
    "id": "oliver-wyman-jobs",
    "name": "Oliver Wyman",
    "kind": "employer",
    "url": "https://careers.marsh.com/global/en/oliver-wyman-search",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Oliver Wyman's job search, on the careers site of Marsh, the business it is part of.",
    "source": "https://careers.marsh.com/global/en/oliver-wyman-search",
    "checked": "2026-12-20"
  },
  {
    "id": "deloitte-us-careers",
    "name": "Deloitte US",
    "kind": "employer",
    "url": "https://www.deloitte.com/us/en/careers/careers.html",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Deloitte US's careers page, where its careers and jobs are searched.",
    "source": "https://www.deloitte.com/us/en/careers/careers.html",
    "checked": "2026-12-20"
  },
  {
    "id": "ey-au-actuarial",
    "name": "EY Australia",
    "kind": "employer",
    "url": "https://www.ey.com/en_au/careers/actuarial-student-opportunities",
    "countries": [
      "AU"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "EY Australia's page of actuarial student opportunities, for starting a career in actuarial work with EY's clients.",
    "source": "https://www.ey.com/en_au/careers/actuarial-student-opportunities",
    "checked": "2026-12-20"
  },
  {
    "id": "kpmg-us-early-career",
    "name": "KPMG US",
    "kind": "employer",
    "url": "https://www.kpmguscareers.com/early-career/",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "KPMG US's early career page, with pre-internships, internships and full-time roles, including actuarial work in audit and assurance and advisory for actuarial science graduates.",
    "source": "https://www.kpmguscareers.com/early-career/",
    "checked": "2026-12-20"
  },
  {
    "id": "pinnacle-careers",
    "name": "Pinnacle Actuarial Resources",
    "kind": "employer",
    "url": "https://www.pinnacleactuaries.com/careers",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Pinnacle Actuarial Resources' careers page, describing roles such as associate actuary and bonuses for exam achievements.",
    "source": "https://www.pinnacleactuaries.com/careers",
    "checked": "2026-12-20"
  },
  {
    "id": "allstate-entry-level",
    "name": "Allstate",
    "kind": "employer",
    "url": "https://www.allstatecorporation.com/careers/entry-level-and-internships.aspx",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Allstate's page of internships, apprenticeships and development programs for current students and new graduates, beside its job search.",
    "source": "https://www.allstatecorporation.com/careers/entry-level-and-internships.aspx",
    "checked": "2026-12-20"
  },
  {
    "id": "liberty-mutual-actuarial",
    "name": "Liberty Mutual",
    "kind": "employer",
    "url": "https://jobs.libertymutualgroup.com/careers/early-talent/actuarial/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Liberty Mutual's actuarial careers page, with an 11-week summer actuarial internship that needs no prior exams and entry-level actuarial roles.",
    "source": "https://jobs.libertymutualgroup.com/careers/early-talent/actuarial/",
    "checked": "2026-12-20"
  },
  {
    "id": "nationwide-careers",
    "name": "Nationwide",
    "kind": "employer",
    "url": "https://www.nationwide.com/personal/about-us/careers/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Nationwide's careers page, with career tracks for experienced professionals and recent college graduates, including internships and data and analytics.",
    "source": "https://www.nationwide.com/personal/about-us/careers/",
    "checked": "2026-12-20"
  },
  {
    "id": "usaa-jobs",
    "name": "USAA",
    "kind": "employer",
    "url": "https://www.usaajobs.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "USAA's careers site, where its job openings are searched.",
    "source": "https://www.usaajobs.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "the-hartford-actuarial",
    "name": "The Hartford",
    "kind": "employer",
    "url": "https://www.thehartford.com/careers/actuary-analytics-jobs",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "The Hartford's actuarial and advanced analytics jobs page, with its actuarial student program, internships, company-sponsored study time and exam costs paid.",
    "source": "https://www.thehartford.com/careers/actuary-analytics-jobs",
    "checked": "2026-12-20"
  },
  {
    "id": "aig-students-graduates",
    "name": "AIG",
    "kind": "employer",
    "url": "https://www.aig.com/home/careers/students-and-graduates",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "AIG's careers page for students and graduates, including actuarial jobs and an actuarial job simulation.",
    "source": "https://www.aig.com/home/careers/students-and-graduates",
    "checked": "2026-12-20"
  },
  {
    "id": "prudential-actuarial",
    "name": "Prudential Financial",
    "kind": "employer",
    "url": "https://jobs.prudential.com/us-en/job-categories/actuarial",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "Prudential's actuarial careers page, for experienced actuaries and those just starting, beside its summer internships and full-time early careers.",
    "source": "https://jobs.prudential.com/us-en/job-categories/actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "new-york-life-internships",
    "name": "New York Life",
    "kind": "employer",
    "url": "https://www.newyorklife.com/careers/corporate/internships",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "New York Life's page of paid student internships, including actuarial internships on products, risk and pricing.",
    "source": "https://www.newyorklife.com/careers/corporate/internships",
    "checked": "2026-12-20"
  },
  {
    "id": "lincoln-financial-careers",
    "name": "Lincoln Financial",
    "kind": "employer",
    "url": "https://jobs.lincolnfinancial.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Lincoln Financial's job search, with an Actuarial Development Program, an Actuarial Internship Program and actuarial, quant and investment roles.",
    "source": "https://jobs.lincolnfinancial.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "rga-actuarial",
    "name": "RGA",
    "kind": "employer",
    "url": "https://www.rgarecareers.com/us/en/actuarial",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "RGA's actuarial careers page, with support for certifications and a global community of actuaries.",
    "source": "https://www.rgarecareers.com/us/en/actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "gen-re-careers",
    "name": "Gen Re",
    "kind": "employer",
    "url": "https://www.genre.com/us/careers",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Gen Re's careers page, whose actuarial career track starts post-university at the trainee or associate level in property and casualty or life and health.",
    "source": "https://www.genre.com/us/careers",
    "checked": "2026-12-20"
  },
  {
    "id": "swiss-re-early-talent",
    "name": "Swiss Re",
    "kind": "employer",
    "url": "https://www.swissre.com/careers/early-talent.html",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Swiss Re's early talent page, with graduate schemes, internships, apprenticeships and traineeships and a job search that filters by actuarial roles.",
    "source": "https://www.swissre.com/careers/early-talent.html",
    "checked": "2026-12-20"
  },
  {
    "id": "munich-re-careers",
    "name": "Munich Re",
    "kind": "employer",
    "url": "https://careers.munichre.com/en/munichre",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Munich Re's careers site, with a job category for actuarial and risk management and levels from internships to graduate and entry-level roles.",
    "source": "https://careers.munichre.com/en/munichre",
    "checked": "2026-12-20"
  },
  {
    "id": "desjardins-student-jobs",
    "name": "Desjardins",
    "kind": "employer",
    "url": "https://www.desjardins.com/en/careers/student-jobs-internships.html",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "Desjardins' student jobs and internships, including actuarial services internships subject to Quebec's actuarial internship recruitment rules.",
    "source": "https://www.desjardins.com/en/careers/student-jobs-internships.html",
    "checked": "2026-12-20"
  },
  {
    "id": "canada-life-careers",
    "name": "Canada Life",
    "kind": "employer",
    "url": "https://www.careers.canadalife.com/",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "Canada Life's careers site, with its job openings across Canada and internships, co-op placements and graduate opportunities.",
    "source": "https://www.careers.canadalife.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "aviva-canada-careers",
    "name": "Aviva Canada",
    "kind": "employer",
    "url": "https://www.aviva.ca/en/careers/",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Aviva Canada's careers page, with its job search.",
    "source": "https://www.aviva.ca/en/careers/",
    "checked": "2026-12-20"
  },
  {
    "id": "verisk-students",
    "name": "Verisk",
    "kind": "employer",
    "url": "https://www.verisk.com/company/careers/student-opportunities/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Verisk's student opportunities, with summer internships, co-op terms and entry-level roles in disciplines including actuarial science.",
    "source": "https://www.verisk.com/company/careers/student-opportunities/",
    "checked": "2026-12-20"
  },
  {
    "id": "ncci-careers",
    "name": "NCCI",
    "kind": "employer",
    "url": "https://www.ncci.com/careers/Pages/Career_LandingPage.aspx",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "NCCI's careers page, with its job openings and staff stories from teams including Actuarial and Economics Services.",
    "source": "https://www.ncci.com/careers/Pages/Career_LandingPage.aspx",
    "checked": "2026-12-20"
  },
  {
    "id": "linkedin-actuary-jobs",
    "name": "LinkedIn Jobs",
    "kind": "board",
    "url": "https://www.linkedin.com/jobs/actuary-jobs",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "LinkedIn's search of actuary jobs in the United States, with new jobs added daily and job alerts.",
    "source": "https://www.linkedin.com/jobs/actuary-jobs",
    "checked": "2026-12-20"
  },
  {
    "id": "handshake",
    "name": "Handshake",
    "kind": "board",
    "url": "https://joinhandshake.com/students/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A career network for starting or restarting a career, with jobs and internships and career events.",
    "source": "https://joinhandshake.com/students/",
    "checked": "2026-12-20"
  },
  {
    "id": "wayup-actuary-internships",
    "name": "WayUp",
    "kind": "board",
    "url": "https://www.wayup.com/s/internships/actuary/",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "WayUp's list of actuary internships for college students and recent graduates in the US.",
    "source": "https://www.wayup.com/s/internships/actuary/",
    "checked": "2026-12-20"
  },
  {
    "id": "ripplematch",
    "name": "RippleMatch",
    "kind": "board",
    "url": "https://ripplematch.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A job matching service for jobs and internships, with a resume optimizer and career advice.",
    "source": "https://ripplematch.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "monster",
    "name": "Monster",
    "kind": "board",
    "url": "https://www.monster.com/about",
    "countries": [],
    "worldwide": true,
    "entryLevel": false,
    "description": "A global employment marketplace for finding jobs, building resumes and connecting with employers.",
    "source": "https://www.monster.com/about",
    "checked": "2026-12-20"
  },
  {
    "id": "built-in-actuary",
    "name": "Built In",
    "kind": "board",
    "url": "https://builtin.com/jobs?search=actuary",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Built In's job search, opened on actuary roles at technology and startup companies, including entry-level ones.",
    "source": "https://builtin.com/jobs?search=actuary",
    "checked": "2026-12-20"
  },
  {
    "id": "efinancialcareers-actuarial",
    "name": "eFinancialCareers",
    "kind": "board",
    "url": "https://www.efinancialcareers.com/jobs/actuarial",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "The eFinancialCareers list of actuarial jobs, including actuarial internships and co-op roles, with job alerts.",
    "source": "https://www.efinancialcareers.com/jobs/actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "levels-fyi-actuary",
    "name": "Levels.fyi",
    "kind": "board",
    "url": "https://www.levels.fyi/jobs/title/actuary",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Levels.fyi's list of actuary jobs from hundreds of companies, with advertised pay, seniority and internships.",
    "source": "https://www.levels.fyi/jobs/title/actuary",
    "checked": "2026-12-20"
  },
  {
    "id": "acturhire",
    "name": "Acturhire",
    "kind": "board",
    "url": "https://www.acturhire.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "Actuarial jobs gathered from 11 sources and updated daily, from entry level to FSA, with sections for internships and actuarial development programs.",
    "source": "https://www.acturhire.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "actuarialcrossing",
    "name": "ActuarialCrossing",
    "kind": "board",
    "url": "https://www.actuarialcrossing.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A job site for actuarial jobs, searchable by job type, including actuarial analyst and entry-level actuarial roles, and by location.",
    "source": "https://www.actuarialcrossing.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "actuarial-post-jobs",
    "name": "Actuarial Post Jobs",
    "kind": "board",
    "url": "https://www.actuarialpostjobs.co.uk/",
    "countries": [],
    "worldwide": true,
    "entryLevel": true,
    "description": "Actuarial Post's job board of actuary jobs and actuarial vacancies across the UK and worldwide for qualified, part-qualified and student actuaries.",
    "source": "https://www.actuarialpostjobs.co.uk/",
    "checked": "2026-12-20"
  },
  {
    "id": "actuarial-careers-uk",
    "name": "Actuarial Careers",
    "kind": "board",
    "url": "https://www.actuarialcareers.co.uk/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A job board for actuaries, from school leaver schemes, undergraduate and graduate roles to experienced jobs, with careers advice and an employer directory.",
    "source": "https://www.actuarialcareers.co.uk/",
    "checked": "2026-12-20"
  },
  {
    "id": "actuary-com-recruiter-directory",
    "name": "Actuary.com Actuarial Recruiter Directory",
    "kind": "board",
    "url": "https://directory.actuary.com/directory/c/actuarial-recruiters/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Actuary.com's directory of actuarial recruiting firms to help with a job search.",
    "source": "https://directory.actuary.com/directory/c/actuarial-recruiters/",
    "checked": "2026-12-20"
  },
  {
    "id": "insurance-journal-jobs",
    "name": "Insurance Journal Jobs",
    "kind": "board",
    "url": "https://www.insurancejournal.com/jobs/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Insurance Journal's job board for the insurance industry, with jobs from small businesses to large corporations.",
    "source": "https://www.insurancejournal.com/jobs/",
    "checked": "2026-12-20"
  },
  {
    "id": "great-insurance-jobs",
    "name": "Great Insurance Jobs",
    "kind": "board",
    "url": "https://www.greatinsurancejobs.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "An insurance job board with jobs from insurance employers hiring for roles including actuarial, underwriting and claims.",
    "source": "https://www.greatinsurancejobs.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "ihireinsurance",
    "name": "iHireInsurance",
    "kind": "board",
    "url": "https://www.ihireinsurance.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "An insurance job board where job seekers search, register and apply for insurance jobs.",
    "source": "https://www.ihireinsurance.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "reed-actuarial",
    "name": "Reed",
    "kind": "board",
    "url": "https://www.reed.co.uk/jobs/actuarial-jobs",
    "countries": [
      "GB"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Reed's list of actuarial vacancies across the UK.",
    "source": "https://www.reed.co.uk/jobs/actuarial-jobs",
    "checked": "2026-12-20"
  },
  {
    "id": "totaljobs",
    "name": "Totaljobs",
    "kind": "board",
    "url": "https://www.totaljobs.com/about/about-us/",
    "countries": [
      "GB"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "One of the UK's largest online recruitment platforms, with live job vacancies across every industry and location.",
    "source": "https://www.totaljobs.com/about/about-us/",
    "checked": "2026-12-20"
  },
  {
    "id": "prospects-graduate-jobs",
    "name": "Prospects",
    "kind": "board",
    "url": "https://www.prospects.ac.uk/graduate-jobs",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A search of graduate jobs, graduate schemes, internships and work experience from graduate employers.",
    "source": "https://www.prospects.ac.uk/graduate-jobs",
    "checked": "2026-12-20"
  },
  {
    "id": "targetjobs",
    "name": "targetjobs",
    "kind": "board",
    "url": "https://targetjobs.co.uk/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "A graduate careers hub with graduate jobs, schemes and internships, and careers advice and events.",
    "source": "https://targetjobs.co.uk/",
    "checked": "2026-12-20"
  },
  {
    "id": "gradireland",
    "name": "gradireland",
    "kind": "board",
    "url": "https://gradireland.com/",
    "countries": [
      "IE"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "Graduate jobs, graduate programmes and internships in Ireland, with careers advice and events.",
    "source": "https://gradireland.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "stepstone-aktuar",
    "name": "StepStone",
    "kind": "board",
    "url": "https://www.stepstone.de/jobs/aktuar",
    "countries": [
      "DE"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "StepStone's list of actuary jobs in Germany.",
    "source": "https://www.stepstone.de/jobs/aktuar",
    "checked": "2026-12-20"
  },
  {
    "id": "job-bank-canada",
    "name": "Job Bank",
    "kind": "board",
    "url": "https://www.jobbank.gc.ca/findajob",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Government of Canada's job search, with thousands of jobs across Canada.",
    "source": "https://www.jobbank.gc.ca/findajob",
    "checked": "2026-12-20"
  },
  {
    "id": "mycareersfuture",
    "name": "MyCareersFuture",
    "kind": "board",
    "url": "https://www.mycareersfuture.gov.sg/",
    "countries": [
      "SG"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "Singapore's job portal for matching jobs to skills, exploring careers and finding jobs with government support.",
    "source": "https://www.mycareersfuture.gov.sg/",
    "checked": "2026-12-20"
  },
  {
    "id": "ctgoodjobs",
    "name": "CTgoodjobs",
    "kind": "board",
    "url": "https://www.ctgoodjobs.hk/",
    "countries": [
      "HK"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A Hong Kong job and recruitment platform for jobs across industries, with channels including finance and graduate jobs.",
    "source": "https://www.ctgoodjobs.hk/",
    "checked": "2026-12-20"
  },
  {
    "id": "hays-uk-actuary",
    "name": "Hays",
    "kind": "recruiter",
    "url": "https://www.hays.co.uk/jobs/actuary",
    "countries": [
      "GB"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A recruiter whose UK actuary jobs page places actuaries from graduate roles to experienced partners.",
    "source": "https://www.hays.co.uk/jobs/actuary",
    "checked": "2026-12-20"
  },
  {
    "id": "goodman-masson-actuarial",
    "name": "Goodman Masson",
    "kind": "recruiter",
    "url": "https://www.goodmanmasson.com/sectors/banking-financial-services-actuarial",
    "countries": [
      "GB",
      "BM"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A recruiter whose actuarial division places permanent, day-rate and contract actuaries across the UK, Bermuda and Europe, from graduate actuarial analysts to chief actuaries.",
    "source": "https://www.goodmanmasson.com/sectors/banking-financial-services-actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "gravitas-actuarial",
    "name": "Gravitas Recruitment Group",
    "kind": "recruiter",
    "url": "https://www.gravitasgroup.co.uk/specialisms/actuarial",
    "countries": [
      "GB"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "An actuarial recruitment specialist covering non-life insurance, life insurance, pensions and portfolio management across the UK.",
    "source": "https://www.gravitasgroup.co.uk/specialisms/actuarial",
    "checked": "2026-12-20"
  },
  {
    "id": "star-actuarial",
    "name": "Star Actuarial",
    "kind": "recruiter",
    "url": "https://www.staractuarial.com/jobs/",
    "countries": [],
    "worldwide": false,
    "entryLevel": true,
    "description": "An actuarial recruitment firm covering life, non-life, pensions, investments and healthcare, from graduate and analyst level to Chief Actuary.",
    "source": "https://www.staractuarial.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "pm-actuarial",
    "name": "pmactuarial",
    "kind": "recruiter",
    "url": "https://www.pmactuarial.com/",
    "countries": [
      "GB"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "A recruiter specialising in actuarial roles in the UK life insurance market, from student to board level.",
    "source": "https://www.pmactuarial.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "aptuary",
    "name": "Aptuary",
    "kind": "recruiter",
    "url": "https://www.aptuary.com/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "A specialist recruitment company for actuarial hires, in permanent and contract roles.",
    "source": "https://www.aptuary.com/",
    "checked": "2026-12-20"
  },
  {
    "id": "oliver-james-actuarial",
    "name": "Oliver James",
    "kind": "recruiter",
    "url": "https://www.oliverjames.com/en-gb/disciplines/actuarial/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "A specialist recruitment agency with an actuarial practice.",
    "source": "https://www.oliverjames.com/en-gb/disciplines/actuarial/",
    "checked": "2026-12-20"
  },
  {
    "id": "sellick-actuarial",
    "name": "Sellick Partnership",
    "kind": "recruiter",
    "url": "https://www.sellickpartnership.co.uk/specialisms/actuarial-recruitment/",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "A professional services recruiter with an actuarial, pricing and risk team and an actuarial job search.",
    "source": "https://www.sellickpartnership.co.uk/specialisms/actuarial-recruitment/",
    "checked": "2026-12-20"
  },
  {
    "id": "pgc-interims",
    "name": "PGC Interims",
    "kind": "recruiter",
    "url": "https://www.forvismazars.com/uk/en/industries/financial-services/insurance/actuarial/pgc-interims",
    "countries": [],
    "worldwide": false,
    "entryLevel": false,
    "description": "Forvis Mazars' specialists in actuarial, insurance and financial services recruitment.",
    "source": "https://www.forvismazars.com/uk/en/industries/financial-services/insurance/actuarial/pgc-interims",
    "checked": "2026-12-20"
  },
  {
    "id": "iq-partners",
    "name": "IQ PARTNERS",
    "kind": "recruiter",
    "url": "https://www.iqpartners.com/toronto-recruiters/financial-services-and-insurance",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "A Toronto recruiter for financial services and insurance whose roles include actuarial analyst, actuarial manager and chief actuary.",
    "source": "https://www.iqpartners.com/toronto-recruiters/financial-services-and-insurance",
    "checked": "2026-12-20"
  },
  {
    "id": "usajobs",
    "name": "USAJOBS",
    "kind": "government",
    "url": "https://www.usajobs.gov/",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "The US federal government's official employment site, with hiring paths for students and graduates.",
    "source": "https://www.usajobs.gov/",
    "checked": "2026-12-20"
  },
  {
    "id": "pbgc-careers",
    "name": "Pension Benefit Guaranty Corporation",
    "kind": "government",
    "url": "https://www.pbgc.gov/about/careers",
    "countries": [
      "US"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The careers page of the PBGC, a US federal agency whose staff includes actuaries.",
    "source": "https://www.pbgc.gov/about/careers",
    "checked": "2026-12-20"
  },
  {
    "id": "gad-careers",
    "name": "Government Actuary's Department",
    "kind": "government",
    "url": "https://www.gov.uk/government/organisations/government-actuarys-department/about/recruitment",
    "countries": [
      "GB"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "How to apply to the UK Government Actuary's Department, which recruits qualified actuaries, trainee actuaries and analysts through the Civil Service Jobs website.",
    "source": "https://www.gov.uk/government/organisations/government-actuarys-department/about/recruitment",
    "checked": "2026-12-20"
  },
  {
    "id": "gc-jobs",
    "name": "GC Jobs",
    "kind": "government",
    "url": "https://emploisfp-psjobs.cfp-psc.gc.ca/psrs-srfp/applicant/page2440?fromMenu=true&toggleLanguage=en",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The Government of Canada's job search.",
    "source": "https://emploisfp-psjobs.cfp-psc.gc.ca/psrs-srfp/applicant/page2440?fromMenu=true&toggleLanguage=en",
    "checked": "2026-12-20"
  },
  {
    "id": "osfi-careers",
    "name": "OSFI",
    "kind": "government",
    "url": "https://www.osfi-bsif.gc.ca/en/careers/explore-career-opportunities-osfi",
    "countries": [
      "CA"
    ],
    "worldwide": false,
    "entryLevel": true,
    "description": "The careers page of the Office of the Superintendent of Financial Institutions, home of the Office of the Chief Actuary, with its job openings and student work and co-op programs.",
    "source": "https://www.osfi-bsif.gc.ca/en/careers/explore-career-opportunities-osfi",
    "checked": "2026-12-20"
  },
  {
    "id": "aps-jobs",
    "name": "APS Jobs",
    "kind": "government",
    "url": "https://www.apsjobs.gov.au/s/",
    "countries": [
      "AU"
    ],
    "worldwide": false,
    "entryLevel": false,
    "description": "The job site of the Australian Public Service.",
    "source": "https://www.apsjobs.gov.au/s/",
    "checked": "2026-12-20"
  }
]
