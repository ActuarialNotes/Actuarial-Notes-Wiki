// The Community tab's events — meetings coming up, transcribed from each
// organiser's own page (docs/community.md): title, dates, venue and city as
// the page states them, and nothing it doesn't (a page naming no venue leaves
// `venue` null). `hybrid` is true only where the page offers a way to attend
// online. Where a page lists a meeting by date and venue alone — SEAC's
// conferences, the Chicago Actuarial Association's spring workshop — the title
// is the organiser's own name for it. `host` is a place id, or the organiser's
// name. Re-read the sources and prune what has passed when refreshing; past
// events are dropped from every list on their own (`upcomingEvents`).

import type { CommunityEvent } from '@/lib/community/places'

export const COMMUNITY_EVENTS: readonly CommunityEvent[] = [
  {
    "id": "soa-impact-2026",
    "title": "2026 SOA ImpACT Conference",
    "host": "Society of Actuaries",
    "start": "2026-10-25",
    "end": "2026-10-28",
    "venue": "David L. Lawrence Convention Center",
    "location": {
      "city": "Pittsburgh",
      "region": "PA",
      "country": "US",
      "lat": 40.4406,
      "lng": -79.9959
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2026-annual-meeting/",
    "summary": "The SOA's annual conference for actuaries of every specialty and career stage, with sessions, networking and receptions.",
    "source": "https://www.soa.org/prof-dev/events/2026-annual-meeting/",
    "checked": "2026-10-19"
  },
  {
    "id": "cia-pension-investment-seminar-2026",
    "title": "2026 Pension and Investment Seminar",
    "host": "cia",
    "start": "2026-11-04",
    "end": "2026-11-05",
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://www.cia-ica.ca/events/",
    "summary": "An annual CIA seminar on trends and emerging issues for pension and investment professionals across Canada, held virtually.",
    "source": "https://www.cia-ica.ca/events/",
    "checked": "2026-10-19"
  },
  {
    "id": "cas-annual-2026",
    "title": "2026 CAS Annual Meeting",
    "host": "Casualty Actuarial Society",
    "start": "2026-11-08",
    "end": "2026-11-11",
    "venue": "Hilton Hawaiian Village Waikiki Beach Resort",
    "location": {
      "city": "Honolulu",
      "region": "HI",
      "country": "US",
      "lat": 21.3069,
      "lng": -157.8583
    },
    "virtual": false,
    "hybrid": true,
    "url": "https://annual.casact.org",
    "summary": "The CAS's annual meeting; in-person registration is sold out and a livestream is offered.",
    "source": "https://www.casact.org/article/plan-ahead-cas-2026-event-schedule-announced",
    "checked": "2026-10-19"
  },
  {
    "id": "seac-fall-2026",
    "title": "Southeastern Actuaries Conference",
    "host": "seac",
    "start": "2026-11-18",
    "end": "2026-11-20",
    "venue": "The Westin",
    "location": {
      "city": "Chattanooga",
      "region": "TN",
      "country": "US",
      "lat": 35.0456,
      "lng": -85.3097
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.seactuary.com/i4a/pages/index.cfm?pageid=1",
    "summary": "SEAC's next twice-yearly conference of education, discussion and networking.",
    "source": "https://www.seactuary.com/i4a/pages/index.cfm?pageid=1",
    "checked": "2026-10-19"
  },
  {
    "id": "achs-fall-2026",
    "title": "Fall 2026 ACHS Meeting",
    "host": "achs",
    "start": "2026-11-19",
    "end": null,
    "venue": "Connecticut Convention Center",
    "location": {
      "city": "Hartford",
      "region": "CT",
      "country": "US",
      "lat": 41.7658,
      "lng": -72.6734
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.achsmembers.com/fall-2026-meeting.html",
    "summary": "The Actuaries' Club of Hartford & Springfield's fall meeting, with a published agenda of sessions.",
    "source": "https://www.achsmembers.com/fall-2026-meeting.html",
    "checked": "2026-10-19"
  },
  {
    "id": "canw-fall-2026",
    "title": "2026 Casualty Actuaries of the Northwest (CANW) Fall Meeting",
    "host": "canw",
    "start": "2026-11-20",
    "end": null,
    "venue": null,
    "location": {
      "city": "Vancouver",
      "region": "BC",
      "country": "CA",
      "lat": 49.2827,
      "lng": -123.1207
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/2026-casualty-actuaries-northwest-canw-fall-meeting",
    "summary": "CANW's fall meeting in Vancouver; the page gives the location as TBD.",
    "source": "https://www.casact.org/event/2026-casualty-actuaries-northwest-canw-fall-meeting",
    "checked": "2026-10-19"
  },
  {
    "id": "bace-fall-2026",
    "title": "2026 Buckeye Actuarial Continuing Education (BACE) Fall Meeting",
    "host": "bace",
    "start": "2026-11-20",
    "end": null,
    "venue": "Encova Insurance",
    "location": {
      "city": "Columbus",
      "region": "OH",
      "country": "US",
      "lat": 39.9612,
      "lng": -82.9988
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/2026-buckeye-actuarial-continuing-education-bace-fall-meeting",
    "summary": "BACE's fall meeting, with registration through the CAS portal.",
    "source": "https://www.casact.org/event/2026-buckeye-actuarial-continuing-education-bace-fall-meeting",
    "checked": "2026-10-19"
  },
  {
    "id": "wac-winter-2026",
    "title": "Winter 2026 Semi-Annual Meeting",
    "host": "winnipeg-actuaries-club",
    "start": "2026-11-30",
    "end": null,
    "venue": "Winnipeg Art Gallery",
    "location": {
      "city": "Winnipeg",
      "region": "MB",
      "country": "CA",
      "lat": 49.8951,
      "lng": -97.1384
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.wpgactclub.com/",
    "summary": "The Winnipeg Actuaries Club's semi-annual meeting, 11:30 AM to 1:30 PM.",
    "source": "https://www.wpgactclub.com/",
    "checked": "2026-10-19"
  },
  {
    "id": "cas-ai-in-action-2026",
    "title": "2026 CAS AI in Action: Practical Innovations Transforming Actuarial Practice Seminar",
    "host": "Casualty Actuarial Society",
    "start": "2026-12-01",
    "end": null,
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://www.casact.org/event/2026-cas-ai-action-practical-innovations-transforming-actuarial-practice-seminar",
    "summary": "A one-day virtual seminar on GoToWebinar about how artificial intelligence is reshaping actuarial practice.",
    "source": "https://www.casact.org/event/2026-cas-ai-action-practical-innovations-transforming-actuarial-practice-seminar",
    "checked": "2026-10-19"
  },
  {
    "id": "camar-fall-2026",
    "title": "2026 Casualty Actuaries of the Mid-Atlantic Region (CAMAR) Virtual Fall Meeting",
    "host": "camar",
    "start": "2026-12-02",
    "end": null,
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://www.casact.org/event/2026-casualty-actuaries-mid-atlantic-region-camar-virtual-fall-meeting",
    "summary": "CAMAR's fall meeting, held virtually.",
    "source": "https://www.casact.org/event/2026-casualty-actuaries-mid-atlantic-region-camar-virtual-fall-meeting",
    "checked": "2026-10-19"
  },
  {
    "id": "soa-virtual-cpd-roundup-2026",
    "title": "2026 SOA Virtual CPD Roundup",
    "host": "Society of Actuaries",
    "start": "2026-12-02",
    "end": "2026-12-03",
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2026-cpd-virtual/",
    "summary": "Two half-days of virtual sessions to help actuaries complete their learning before year end.",
    "source": "https://www.soa.org/prof-dev/events/2026-cpd-virtual/",
    "checked": "2026-10-19"
  },
  {
    "id": "cas-canada-connection-2026",
    "title": "2026 CAS Canada Connection",
    "host": "Casualty Actuarial Society",
    "start": "2026-12-03",
    "end": null,
    "venue": "Vogue Hotel Montreal Downtown, Curio Collection by Hilton",
    "location": {
      "city": "Montréal",
      "region": "QC",
      "country": "CA",
      "lat": 45.5019,
      "lng": -73.5674
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/2026-cas-canada-connection",
    "summary": "A one-day in-person event celebrating new Canadian CAS members, with continuing education on Canada's P&C insurance landscape.",
    "source": "https://www.casact.org/event/2026-cas-canada-connection",
    "checked": "2026-10-19"
  },
  {
    "id": "soa-china-symposium-2026",
    "title": "2026 SOA China Symposium",
    "host": "Society of Actuaries",
    "start": "2026-12-11",
    "end": null,
    "venue": null,
    "location": {
      "city": "Beijing",
      "region": null,
      "country": "CN",
      "lat": 39.9042,
      "lng": 116.4074
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2026-china-symposium/",
    "summary": "Listed in the SOA's professional development calendar for Beijing, China.",
    "source": "https://www.soa.org/pdopportunities",
    "checked": "2026-10-19"
  },
  {
    "id": "asna-2027",
    "title": "ANÉA-ASNA 2027",
    "host": "asna",
    "start": "2027-01-15",
    "end": "2027-01-17",
    "venue": "Le Centre Sheraton Montreal Hotel",
    "location": {
      "city": "Montréal",
      "region": "QC",
      "country": "CA",
      "lat": 45.5019,
      "lng": -73.5674
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://anea-asna.ca/registration2027/",
    "summary": "The Actuarial Students' National Association's annual convention, with registration open.",
    "source": "https://anea-asna.ca/registration2027/",
    "checked": "2026-10-19"
  },
  {
    "id": "refocus-2027",
    "title": "2027 ReFocus Conference",
    "host": "Society of Actuaries",
    "start": "2027-03-07",
    "end": "2027-03-10",
    "venue": null,
    "location": {
      "city": "Las Vegas",
      "region": "NV",
      "country": "US",
      "lat": 36.1699,
      "lng": -115.1398
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2027-refocus/",
    "summary": "An annual global conference for senior life insurance and reinsurance executives, hosted jointly by ACLI and the SOA.",
    "audience": "Life insurance and reinsurance professionals",
    "cost": "Member and non-member rates on the SOA portal; early registration ends February 8, 2027. Group discount for five or more.",
    "registration": {
      "how": "Register through the SOA portal. ACLI members without an SOA account must create one to get member rates.",
      "url": "https://portal.soa.org/product/2027-refocus-conference/01tPL00000H2GA9YAN"
    },
    "source": "https://www.refocusconference.com/registration",
    "checked": "2026-12-15"
  },
  {
    "id": "cas-rpm-2027",
    "title": "Ratemaking, Product and Modeling Seminar",
    "host": "Casualty Actuarial Society",
    "start": "2027-03-15",
    "end": "2027-03-17",
    "venue": "Signia by Hilton Indianapolis",
    "location": {
      "city": "Indianapolis",
      "region": "IN",
      "country": "US",
      "lat": 39.7684,
      "lng": -86.1581
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://rpm.casact.org",
    "summary": "The CAS's ratemaking, product and modeling seminar; workshops begin March 14.",
    "audience": "Members, candidates, non-members and government employees, in person or by livestream",
    "cost": "In person: members US$1,475, non-members US$1,675 until January 9, 2027. Livestream from US$725. Workshops extra.",
    "registration": {
      "how": "Register on the CAS portal for the seminar and any workshops; livestream registration is separate. Each person must register individually to get CE credit.",
      "url": "https://portal.casact.org/Meetings/Registration/MeetingDetails.aspx?mid=95cddeaa-84a0-f111-b8dc-0022482f521c"
    },
    "source": "https://rpm.casact.org/attend",
    "checked": "2026-12-15"
  },
  {
    "id": "caa-spring-workshop-2027",
    "title": "Spring Workshop",
    "host": "chicago-actuarial-association",
    "start": "2027-05-11",
    "end": null,
    "venue": null,
    "location": {
      "city": "Chicago",
      "region": "IL",
      "country": "US",
      "lat": 41.8781,
      "lng": -87.6298
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.chicagoactuarialassociation.org/",
    "summary": "The Chicago Actuarial Association's spring workshop in downtown Chicago, for meeting local actuaries and earning continuing education credits.",
    "registration": {
      "how": "Not open yet. Join the association’s mailing list to hear when it opens."
    },
    "source": "https://www.chicagoactuarialassociation.org/",
    "checked": "2026-12-15"
  },
  {
    "id": "cas-spring-2027",
    "title": "2027 CAS Spring Meeting",
    "host": "Casualty Actuarial Society",
    "start": "2027-05-16",
    "end": "2027-05-19",
    "venue": "Sheraton Grand Chicago Riverwalk",
    "location": {
      "city": "Chicago",
      "region": "IL",
      "country": "US",
      "lat": 41.8781,
      "lng": -87.6298
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/2027-cas-spring-meeting",
    "summary": "The CAS's spring meeting.",
    "audience": "Members, active candidates, non-members and government employees, in person or online",
    "cost": "In person: members and active candidates US$1,625, non-members US$1,825 until March 13, 2027. Rates rise after.",
    "credits": "Up to 15.6 CE hours",
    "registration": {
      "how": "Register on the CAS portal from the meeting's Registration and Fees page.",
      "url": "https://portal.casact.org/Meetings/Registration/MeetingDetails.aspx?mid=58326448-56e7-f111-84e9-7c1e52162cef"
    },
    "source": "https://spring.casact.org/registration-fees/",
    "checked": "2026-12-15"
  },
  {
    "id": "cas-reinsurance-2027",
    "title": "Seminar on Reinsurance",
    "host": "Casualty Actuarial Society",
    "start": "2027-06-01",
    "end": "2027-06-03",
    "venue": "Fairmont Washington D.C. Georgetown",
    "location": {
      "city": "Washington",
      "region": "DC",
      "country": "US",
      "lat": 38.9072,
      "lng": -77.0369
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/seminar-reinsurance-0",
    "summary": "The CAS's seminar on reinsurance.",
    "source": "https://www.casact.org/event/seminar-reinsurance-0",
    "checked": "2026-10-19"
  },
  {
    "id": "cia-annual-2027",
    "title": "2027 CIA Annual Conference",
    "host": "cia",
    "start": "2027-06-16",
    "end": "2027-06-18",
    "venue": null,
    "location": {
      "city": "Charlottetown",
      "region": "PE",
      "country": "CA",
      "lat": 46.2382,
      "lng": -63.1311
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.cia-ica.ca/events/",
    "summary": "The CIA's premier professional development event, a two-and-a-half-day program; registration opens in February 2027.",
    "registration": {
      "how": "Registration opens in February 2027; no date or link yet."
    },
    "source": "https://www.cia-ica.ca/events/",
    "checked": "2026-12-15"
  },
  {
    "id": "seac-spring-2027",
    "title": "Southeastern Actuaries Conference",
    "host": "seac",
    "start": "2027-06-23",
    "end": "2027-06-25",
    "venue": "Sunseeker Resort",
    "location": {
      "city": "Punta Gorda",
      "region": "FL",
      "country": "US",
      "lat": 26.9298,
      "lng": -82.0454
    },
    "virtual": false,
    "hybrid": false,
    "url": "http://www.seactuary.com/i4a/pages/index.cfm?pageid=3294",
    "summary": "Listed among SEAC's future meetings.",
    "source": "http://www.seactuary.com/i4a/pages/index.cfm?pageid=3294",
    "checked": "2026-10-19"
  },
  {
    "id": "soa-health-2027",
    "title": "2027 SOA Health Meeting",
    "host": "Society of Actuaries",
    "start": "2027-06-27",
    "end": "2027-06-30",
    "venue": "JW Marriott Desert Ridge Resort & Spa",
    "location": {
      "city": "Phoenix",
      "region": "AZ",
      "country": "US",
      "lat": 33.4484,
      "lng": -112.074
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2027-health/",
    "summary": "The SOA's annual meeting where health actuaries gather on industry trends and exchange ideas.",
    "audience": "Members and non-members, in person or live online",
    "cost": "In person: members from US$1,700, non-members from US$1,900. Live online: members from US$1,295, non-members from US$1,395. Rates rise after May 26.",
    "credits": "Continuing education credit, in person or live online",
    "registration": {
      "how": "Register on the SOA portal to attend in person or live online. The retired, academic, unemployed and government rate is requested through a form.",
      "url": "https://portal.soa.org/product/2027-soa-health-meeting/01tPL00000J4VYYYA3",
      "closes": "2027-06-28"
    },
    "source": "https://www.soa.org/prof-dev/events/2027-health/",
    "checked": "2026-12-15"
  },
  {
    "id": "soa-valact-2027",
    "title": "2027 SOA Valuation Actuary Meeting",
    "host": "Society of Actuaries",
    "start": "2027-08-22",
    "end": "2027-08-25",
    "venue": "Marriott Marquis Washington, DC",
    "location": {
      "city": "Washington",
      "region": "DC",
      "country": "US",
      "lat": 38.9072,
      "lng": -77.0369
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2027-valact/",
    "summary": "The SOA's annual meeting for valuation actuaries on developments in valuation and financial reporting practice.",
    "registration": {
      "how": "Registration opens in February 2027."
    },
    "source": "https://www.soa.org/prof-dev/events/2027-valact/",
    "checked": "2026-12-15"
  },
  {
    "id": "cas-annual-2027",
    "title": "2027 CAS Annual Meeting",
    "host": "Casualty Actuarial Society",
    "start": "2027-11-07",
    "end": "2027-11-10",
    "venue": "Hilton Orlando",
    "location": {
      "city": "Orlando",
      "region": "FL",
      "country": "US",
      "lat": 28.5384,
      "lng": -81.3789
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/2027-cas-annual-meeting",
    "summary": "The CAS's annual meeting.",
    "source": "https://www.casact.org/event/2027-cas-annual-meeting",
    "checked": "2026-10-19"
  },
  {
    "id": "soa-impact-2027",
    "title": "2027 SOA ImpACT Conference",
    "host": "Society of Actuaries",
    "start": "2027-11-07",
    "end": "2027-11-10",
    "venue": null,
    "location": {
      "city": "Toronto",
      "region": "ON",
      "country": "CA",
      "lat": 43.6532,
      "lng": -79.3832
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.soa.org/prof-dev/events/2027-annual-meeting/",
    "summary": "Listed in the SOA's professional development calendar for Toronto, Canada.",
    "registration": {
      "how": "Registration opens in spring 2027."
    },
    "source": "https://www.soa.org/prof-dev/events/2027-annual-meeting/",
    "checked": "2026-12-15"
  },
  {
    "id": "seac-fall-2027",
    "title": "Southeastern Actuaries Conference",
    "host": "seac",
    "start": "2027-11-17",
    "end": "2027-11-19",
    "venue": "The Battle House Renaissance",
    "location": {
      "city": "Mobile",
      "region": "AL",
      "country": "US",
      "lat": 30.6954,
      "lng": -88.0399
    },
    "virtual": false,
    "hybrid": false,
    "url": "http://www.seactuary.com/i4a/pages/index.cfm?pageid=3294",
    "summary": "Listed among SEAC's future meetings.",
    "source": "http://www.seactuary.com/i4a/pages/index.cfm?pageid=3294",
    "checked": "2026-10-19"
  },
  // From the community repository sheet (researched 2026-12-14), each date as the organiser’s page gives it.
  {
    "id": "soa-srcsc-2027",
    "title": "2027 Student Research Case Study Challenge",
    "host": "Society of Actuaries",
    "start": "2027-01-15",
    "end": "2027-04-30",
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://www.soa.org/research/opportunities/2027-student-research-case-study-challenge/",
    "summary": "The SOA Research Institute’s yearly case competition for university teams of two to five; registration opens January 15 and is due February 26.",
    "audience": "Teams of two to five students; teams are encouraged to seek guidance from a faculty advisor.",
    "registration": {
      "how": "Submit the registration form; the link becomes available on January 15, 2027.",
      "opens": "2027-01-15",
      "closes": "2027-02-26"
    },
    "source": "https://www.soa.org/research/opportunities/2027-student-research-case-study-challenge/",
    "checked": "2026-12-15"
  },
  {
    "id": "cia-webcast-vehicle-fleet-2027",
    "title": "What a Changing Vehicle Fleet Means for Auto Safety and Insurance",
    "host": "cia",
    "start": "2027-01-13",
    "end": null,
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://www.cia-ica.ca/events/",
    "summary": "A CIA webcast with speakers from IIHS and HLDI, 2 to 3 pm Eastern.",
    "time": "2 to 3 pm Eastern",
    "cost": "Free for CIA members; $79 per webcast for non-members",
    "registration": {
      "how": "CIA members sign up to the Webcast Hub and join from there. Non-members register through the non-member webcast registration.",
      "url": "https://cia-ica.cventevents.com/event/webhub/summary"
    },
    "source": "https://www.cia-ica.ca/events/",
    "checked": "2026-12-15"
  },
  {
    "id": "sias-pub-quiz-2027",
    "title": "SIAS Pub Quiz",
    "host": "sias",
    "start": "2027-02-02",
    "end": null,
    "venue": "Steam Bar & Restaurant",
    "location": {
      "city": "London",
      "region": null,
      "country": "GB",
      "lat": 51.5101,
      "lng": -0.0832
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://sias.org.uk/",
    "summary": "The Staple Inn Actuarial Society’s yearly pub quiz; doors at 6 pm, quiz at 6:30.",
    "time": "Doors 6 pm, quiz 6:30 pm",
    "audience": "Members and non-members, in teams of four to six",
    "cost": "£15 for members; £22 for non-members",
    "registration": {
      "how": "Book on the event page under 'I want to go', logging in first. First come, first served.",
      "url": "https://sias.org.uk/events/2027-02-02-sias-pub-quiz-2027/"
    },
    "source": "https://sias.org.uk/events/2027-02-02-sias-pub-quiz-2027/",
    "checked": "2026-12-15"
  },
  {
    "id": "enrolled-actuaries-2027",
    "title": "2027 Enrolled Actuaries Conference",
    "host": "cca",
    "start": "2027-04-04",
    "end": "2027-04-07",
    "venue": "Omni Shoreham",
    "location": {
      "city": "Washington",
      "region": "DC",
      "country": "US",
      "lat": 38.9072,
      "lng": -77.0369
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://ccactuaries.org/membership/newsletter",
    "summary": "The conference for pension and enrolled actuaries.",
    "credits": "20 EA credits",
    "source": "https://www.ccactuaries.org/meetings-education/meetings/cca-enrolled-actuaries-conference/eac-2027",
    "checked": "2026-12-15"
  },
  {
    "id": "cca-healthcare-2027",
    "title": "2027 CCA Healthcare Meeting",
    "host": "cca",
    "start": "2027-05-04",
    "end": "2027-05-06",
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://ccactuaries.org/membership/newsletter",
    "summary": "The CCA’s virtual meeting for health consulting actuaries, held on May 4 and May 6.",
    "cost": "Members $425, non-members $700 until April 26, 2027; $525 and $800 after",
    "credits": "12 continuing education credits",
    "registration": {
      "how": "Register online through the CCA’s event registration page.",
      "url": "https://my.ccactuaries.org/Events/Calendar-Of-Events/Registration-Start?MeetingId=%7B05f42376-27da-f111-a05d-7ced8dce3f1c%7D"
    },
    "source": "https://www.ccactuaries.org/meetings-education/meetings/healthcare-meeting",
    "checked": "2026-12-15"
  },
  {
    "id": "all-actuaries-summit-2027",
    "title": "2027 All Actuaries Summit",
    "host": "actuaries-institute",
    "start": "2027-05-05",
    "end": "2027-05-07",
    "venue": "ICC Sydney",
    "location": {
      "city": "Sydney",
      "region": "NSW",
      "country": "AU",
      "lat": -33.8688,
      "lng": 151.2093
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.actuaries.asn.au/whats-on/all-actuaries-summit-2027/summit2027-general-info",
    "summary": "The Actuaries Institute’s summit for all actuaries, with one-, two- or three-day passes; early bird closes February 25, 2027.",
    "time": "About 8:30 am to 5 pm each day, Sydney time",
    "audience": "Open to anyone; Actuaries Institute members pay the member price",
    "cost": "Members from A$1,220, non-members from A$1,410 for one day in person, until February 25, 2027. Virtual from A$580.",
    "registration": {
      "how": "Log in or create an account with the Actuaries Institute and register online. Group registrations can be made by entering each person's account email or by sending the group spreadsheet to the events team.",
      "url": "https://your.actuaries.asn.au/account/events/event-registration/3981?hasSessions=true"
    },
    "source": "https://www.actuaries.asn.au/whats-on/all-actuaries-summit-2027/all-actuaries-summit-2027-pricing",
    "checked": "2026-12-15"
  },
  {
    "id": "iaa-joco-2027",
    "title": "IAA Joint Colloquium 2027",
    "host": "iaa",
    "start": "2027-05-19",
    "end": "2027-05-21",
    "venue": "European Convention Center Luxembourg",
    "location": {
      "city": "Luxembourg",
      "region": null,
      "country": "LU",
      "lat": 49.6116,
      "lng": 6.1319
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://actuaries.org/event/joco-2027/",
    "summary": "One joint colloquium of all six IAA sections, on “Actuarial Intelligence: Where Ethics Meets Expertise”.",
    "time": "8 am each day; ends 1 pm on May 21 (Luxembourg time)",
    "cost": "From EUR 900 (academics and students) to EUR 1,750 (non-members) until February 1, 2027, plus 3% VAT. Includes lunches and the gala dinner.",
    "registration": {
      "how": "Pick a registration tier on the colloquium's registration page. Early bird rates end February 1, 2027.",
      "url": "https://joco2027.org/registration/"
    },
    "source": "https://joco2027.org/",
    "checked": "2026-12-15"
  },
  {
    "id": "idsc-2027",
    "title": "Insurance Data Science Conference 2027",
    "host": "IDSC committee",
    "start": "2027-06-08",
    "end": "2027-06-09",
    "venue": "O’Brien Centre for Science, University College Dublin",
    "location": {
      "city": "Dublin",
      "region": null,
      "country": "IE",
      "lat": 53.3498,
      "lng": -6.2603
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://insurancedatascience.gitlab.io",
    "summary": "The ninth Insurance Data Science Conference, for academics and practitioners in data science, machine learning and InsurTech.",
    "audience": "Academics and practitioners in data science, analytics, machine learning, AI and InsurTech applied to insurance",
    "registration": {
      "how": "Registration will open in early 2027."
    },
    "source": "https://insurancedatascience.gitlab.io",
    "checked": "2026-12-15"
  },
  {
    "id": "clrs-2027",
    "title": "2027 Casualty Loss Reserve Seminar",
    "host": "cas",
    "start": "2027-09-13",
    "end": "2027-09-15",
    "venue": "Westin Bonaventure Hotel & Suites",
    "location": {
      "city": "Los Angeles",
      "region": "CA",
      "country": "US",
      "lat": 34.0522,
      "lng": -118.2437
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.casact.org/event/2027-casualty-loss-reserve-seminar",
    "summary": "The CAS’s signature seminar for reserving actuaries.",
    "source": "https://www.casact.org/event/2027-casualty-loss-reserve-seminar",
    "checked": "2026-12-14"
  },
  {
    "id": "gis-annual-2027",
    "title": "Gamma Iota Sigma Annual Conference",
    "host": "gamma-iota-sigma",
    "start": "2027-09-30",
    "end": "2027-10-01",
    "venue": null,
    "location": {
      "city": "Chicago",
      "region": "IL",
      "country": "US",
      "lat": 41.8781,
      "lng": -87.6298
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.gammaiotasigma.org/annual-conference",
    "summary": "Gamma Iota Sigma’s international conference for students, faculty and industry recruiters.",
    "audience": "Open only to Gamma Iota Sigma members",
    "registration": {
      "how": "Registration is marked as coming soon."
    },
    "source": "https://www.gammaiotasigma.org/annual-conference",
    "checked": "2026-12-15"
  },
  {
    "id": "ica-2029",
    "title": "International Congress of Actuaries 2029",
    "host": "iaa",
    "start": "2029-06-25",
    "end": "2029-06-29",
    "venue": null,
    "location": {
      "city": "Nairobi",
      "region": null,
      "country": "KE",
      "lat": -1.2921,
      "lng": 36.8219
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://actuaries.org/event/ica2029-nairobi/",
    "summary": "The 34th International Congress of Actuaries, hosted by the Actuarial Society of Kenya.",
    "source": "https://actuaries.org/event/ica2029-nairobi/",
    "checked": "2026-12-14"
  },
  {
    "id": "cca-annual-meeting-2027",
    "title": "2027 CCA Annual Meeting",
    "host": "cca",
    "start": "2027-10-24",
    "end": "2027-10-27",
    "venue": "JW Marriott Orlando Grande Lakes",
    "location": {
      "city": "Orlando",
      "region": "FL",
      "country": "US",
      "lat": 28.5384,
      "lng": -81.3789
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://my.ccactuaries.org/Events/Calendar-of-Events",
    "summary": "The Conference of Consulting Actuaries' annual meeting for consulting actuaries.",
    "audience": "Consulting actuaries",
    "registration": {
      "how": "Register through the CCA."
    },
    "source": "https://my.ccactuaries.org/Events/Calendar-of-Events",
    "checked": "2026-12-15"
  },
  {
    "id": "iaba-annual-meeting-2027",
    "title": "2027 IABA Annual Meeting",
    "host": "iaba",
    "start": "2027-07-29",
    "end": "2027-08-01",
    "venue": null,
    "location": {
      "city": "Las Vegas",
      "region": "NV",
      "country": "US",
      "lat": 36.1699,
      "lng": -115.1398
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.blackactuaries.org/events/2027-annual-meeting/",
    "summary": "The International Association of Black Actuaries' annual meeting, which includes a career networking event.",
    "audience": "Members, students and employers",
    "registration": {
      "how": "Register on the meeting’s EventMobi site."
    },
    "source": "https://www.blackactuaries.org/annual-meeting/",
    "checked": "2026-12-15"
  },
  {
    "id": "ifoa-finance-investment-symposium-2027",
    "title": "IFoA Finance and Investment Symposium",
    "host": "ifoa",
    "start": "2027-03-04",
    "end": null,
    "venue": "Staple Inn",
    "location": {
      "city": "London",
      "region": null,
      "country": "GB",
      "lat": 51.5072,
      "lng": -0.1276
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://actuaries.org.uk/learn/events/events-calendar/",
    "summary": "The IFoA's annual symposium for actuaries working in finance and investment.",
    "audience": "Investment and finance actuaries",
    "source": "https://actuaries.org.uk/learn/events/events-calendar/",
    "checked": "2026-12-15"
  },
  {
    "id": "iaa-council-committee-may-2027",
    "title": "IAA Council and Committee Meetings",
    "host": "iaa",
    "start": "2027-05-12",
    "end": "2027-05-16",
    "venue": "Sheraton Rome Parco de' Medici",
    "location": {
      "city": "Rome",
      "region": null,
      "country": "IT",
      "lat": 41.9028,
      "lng": 12.4964
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://actuaries.org/council-committee-meetings/",
    "summary": "The International Actuarial Association's twice-yearly council and committee meetings, for the delegates of its member associations.",
    "audience": "Delegates of member associations",
    "registration": {
      "how": "Through your member association’s delegation."
    },
    "source": "https://actuaries.org/events/",
    "checked": "2026-12-15"
  },
  {
    "id": "actuaries-institute-sydney-graduation-dinner-2027",
    "title": "Sydney Graduation Dinner",
    "host": "actuaries-institute",
    "start": "2027-02-16",
    "end": null,
    "venue": null,
    "location": {
      "city": "Sydney",
      "region": "NSW",
      "country": "AU",
      "lat": -33.8688,
      "lng": 151.2093
    },
    "virtual": false,
    "hybrid": false,
    "url": "https://www.actuaries.asn.au/event-listing",
    "summary": "The Actuaries Institute's annual graduation dinner in Sydney for new graduates and members.",
    "audience": "New graduates and members",
    "registration": {
      "how": "RSVP to the Actuaries Institute.",
      "closes": "2027-01-29"
    },
    "source": "https://www.actuaries.asn.au/event-listing",
    "checked": "2026-12-15"
  },
  {
    "id": "ifoa-greater-china-webinar-2027-01",
    "title": "IFoA Greater China webinar: T-copula credit risk",
    "host": "ifoa",
    "start": "2027-01-07",
    "end": null,
    "venue": null,
    "location": null,
    "virtual": true,
    "hybrid": false,
    "url": "https://actuaries.org.uk/learn/events/events-calendar/",
    "summary": "A webinar in the IFoA's Greater China series, on T-copula credit risk.",
    "audience": "Greater China members",
    "registration": {
      "how": "Register online."
    },
    "source": "https://actuaries.org.uk/learn/events/events-calendar/",
    "checked": "2026-12-15"
  }
]
