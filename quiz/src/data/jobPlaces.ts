// Jobs' places (`/apply/jobs`, lib/jobs.ts): where actuaries and students
// find work. **Transcribed, never constructed**: every name, link and
// sentence is read off the place's own page, named in `source` with the day
// it was read. `countries` is only what the page says it covers; empty with
// `worldwide` when it says the world, empty without it when it names none.
// `entryLevel` only where the page offers entry-level or internship roles in
// its own words. `jobPlaces.test.ts` holds every entry to the shape.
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
  }
]
