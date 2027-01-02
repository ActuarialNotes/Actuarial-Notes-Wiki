# Actuarial bodies and their exams

**Read 2027-01-02.** Every actuarial body found in the world, how its members qualify, and every exam
it sets. It is the research behind roadmap C25: which examining body, if any, the vault covers after
the SOA, the CAS and the CIA (decision D65).

The data is `scripts/actuarial_bodies.json`. Everything from *The four tests* down is built from it
by `python3 scripts/actuarial_bodies.py build`: change the JSON, never the tables.
`scripts/test_actuarial_bodies.py` holds the two together.

## What was found

- **No other body clearly allows reuse.** None was found whose terms allow its syllabus or papers
  on a site like ours. Each one below needs written permission, or a bank written by the vault.
- **Few bodies set their own exams in English.** Elsewhere, actuaries qualify by a university degree, by
  an exam in the national language, or by the exams of the SOA, CAS or IFoA.
- **The IFoA's subjects reach furthest.** India keeps its codes, South Africa outsources six exams
  to it, and Israel sits its papers. Work on one of these serves the others.

## Which body could be next

A proposal for D65. Nothing starts until the maintainer decides, and the three bodies' exams come first.

| | Body | For | Against |
|---|---|---|---|
| 1 | **US Joint Board** (Enrolled Actuary exams) | Three exams, in English, for readers we have. It waives EA-1 for SOA Exams FM, FAM and ALTAM, so banks we hold cover that material. An open syllabus and 18 open papers, 2020 to 2026 | The papers name ASPPA and the SOA beside the Board, and carry no copyright notice, so permission is unsettled. Answer keys only, no worked solutions. EA-2 is US pension law that changes every year |
| 2 | **Institute of Actuaries of India** | A full system in English. Every syllabus is open, and papers run from 2005 to 2026, many with solutions | All rights reserved. The subjects change in 2027: CS3 is new, and CB3 and CP3 merge |
| 3 | **Actuarial Society of South Africa** | A full system in English, with open syllabuses and about 1,000 papers and examiners' reports | The terms bar commercial use and automated collection without written consent. Six exams are the IFoA's |
| 4 | **IFoA** | The most qualified members of any body but the SOA (18,406 in the IAA's directory) | The terms bar commercial use, scraping and putting its material into AI services without permission. Papers are behind a login, except CM1 and CS1 |

**The next step is a letter, not a page.** Ask the Joint Board (with the SOA and ASPPA), India and South
Africa for written permission to transcribe syllabuses and convert papers. Until one says yes, a
fourth body means a bank we write ourselves.

## How it was read

- **The list of bodies** starts from the IAA's own directories of full (74) and associate (23) members
  and the Actuarial Association of Europe's list, both read on the date above. State exam boards,
  regulators and bodies outside the IAA were then searched for country by country.
- **Nothing is invented.** Names, codes and addresses are transcribed from the pages under each
  body's `sources`. What wasn't found is blank or *unknown*, and `not_confirmed` says why.
- **Read** says how far to trust a row. *High*: the body's own pages were read. *Medium*: partly, or
  from another source. *Low*: little was found.
- **The IFoA's row is medium on purpose.** Its site bars automated collection, so reading stopped when
  its terms were found. Most subject names come from its tuition provider, ActEd.
- **English** is *partly* when the body examines in another language too.
- **Terms allow use** is a reading of the published words, not legal advice. *Ask* means rights are
  reserved or the use is limited.
- **"No body found" means a short search found none**, not that none exists.
- About one address in ten didn't open to a script. Some of those sites block scripts, and others were
  down. `python3 scripts/actuarial_bodies.py links` lists them.

<!-- generated: actuarial_bodies.py build -->

**154 bodies in 104 countries and territories** (74 full and 23 associate members of the International Actuarial Association). 50 set at least one exam, and 709 exams and requirements are listed.

## The four tests, for every body that sets exams

| Body | Country | Syllabus open | Questions open | English | Terms allow use | Exams listed | Read |
|---|---|---|---|---|---|---:|---|
| [Institute of Actuaries of India (IAI)](https://actuariesindia.org/) | India | yes | yes | yes | ask | 29 | high |
| [Actuarial Society of South Africa (ASSA)](https://www.actuarialsociety.org.za/) | South Africa | yes | yes | yes | ask | 32 | high |
| [Joint Board for the Enrollment of Actuaries (JBEA)](https://www.irs.gov/tax-professionals/enrolled-actuaries) | United States | yes | yes | yes | ask | 4 | high |
| [Actuarial Society of Hong Kong (ASHK)](https://www.actuaries.org.hk) | Hong Kong | yes | partly | yes | ask | 3 | high |
| [Institute and Faculty of Actuaries (IFoA)](https://actuaries.org.uk/) | United Kingdom | yes | partly | yes | ask | 28 | medium |
| [Actuaries Institute Australia (Actuaries Institute)](https://www.actuaries.asn.au/) | Australia | yes | no | yes | ask | 22 | high |
| [Actuarial Society of Ghana (ASG)](https://www.asg.org.gh) | Ghana | yes | partly | yes | unknown | 16 | high |
| [Actuarial Society of the Philippines (ASP)](https://www.actuary.org.ph/) | Philippines | yes | no | yes | ask | 5 | high |
| [German Association of Actuaries (DAV)](https://aktuar.de) | Germany | yes | yes | partly | ask | 37 | high |
| [Brazilian Institute of Actuaries (IBA)](https://atuarios.org.br) | Brazil | yes | yes | no | ask | 2 | high |
| [Institute of Pension Actuaries (IVS)](https://aktuar.de/de/ueber-uns/qualifizierung/ivs-ausbildung/) | Germany | yes | yes | no | ask | 5 | high |
| [Hellenic Actuarial Society (HAS)](https://www.actuaries.org.gr) | Greece | yes | yes | no | ask | 10 | high |
| [The Institute of Actuaries of Japan (IAJ)](https://www.actuaries.jp) | Japan | yes | yes | no | ask | 23 | high |
| [European Actuarial Academy (EAA)](https://actuarial-academy.com/en/) | Europe | yes | no | partly | ask | 4 | high |
| [Board of Examiners for Insurance Mathematicians (SHV examination) (SHV)](https://www.actuary.fi/aktuaarit/shv-tutkinto) | Finland | yes | yes | no | unknown | 6 | high |
| [French Institute of Actuaries (IA)](https://www.institutdesactuaires.com) | France | yes | partly | no | ask | 5+ | high |
| [The Society of Actuaries of Indonesia (PAI)](https://www.aktuaris.or.id/) | Indonesia | yes | yes | no | unknown | 18 | high |
| [Israel Association of Actuaries (ILAA)](https://www.actuaries.org.il/) | Israel | partly | partly | partly | ask | 23 | high |
| [National Order of Actuaries: State Examination for Actuaries](https://ordineattuari.it) | Italy | yes | yes | no | unknown | 8 | high |
| [The Japanese Society of Certified Pension Actuaries (JSCPA)](https://www.jscpa.or.jp) | Japan | partly | yes | no | ask | 3 | high |
| [Polish state actuarial examination (Egzamin aktuarialny) (KNF)](https://www.knf.gov.pl) | Poland | yes | yes | no | unknown | 9 | medium |
| [Swiss Association of Actuaries (SAV / ASA / SAA)](https://www.actuaries.ch) | Switzerland | yes | no | partly | ask | 14 | high |
| [Actuarial Exams of Türkiye (SEDDK and SEGEM) (SEGEM)](https://segem.org.tr/) | Turkey | yes | partly | no | ask | 15 | high |
| [National Insurance and Surety Commission (CNSF)](https://www.gob.mx/cnsf) | Mexico | yes | no | no | ask | 20 | high |
| [Bank of Russia: qualification exam for actuaries (CBR)](https://www.cbr.ru) | Russia | yes | partly | no | unknown | 1 | high |
| [Financial Supervision Commission: responsible actuary exam (FSC)](https://www.fsc.bg) | Bulgaria | yes | unknown | no | unknown | 4 | high |
| [Actuarial Institute of Chinese Taipei (AICT)](https://www.airc.org.tw) | Chinese Taipei (Taiwan) | partly | partly | no | unknown | 27 | high |
| [Association of Actuaries and Financial Analysts (AAFA)](https://aafa.ge/en/) | Georgia | partly | partly | no | unknown | 8+ | medium |
| [Actuarial Society of Kazakhstan (ОАК)](https://actuary.kz/) | Kazakhstan | yes | no | no | unknown | 10 | high |
| [Actuarial licence of Kazakhstan (financial market regulator) (ARDFM)](https://zakon.uchet.kz/eng/docs/V1800017618) | Kazakhstan | yes | unknown | unknown | unknown | 1 | high |
| [Latvian Actuarial Association (LAA)](https://www.aktuars.lv) | Latvia | yes | no | no | unknown | 25 | high |
| [National Bank of Moldova: actuary certificate (BNM)](https://www.bnm.md) | Moldova | yes | no | no | unknown | 1 | high |
| [Bulgarian Actuarial Society (BAS)](https://www.actuarybg.org) | Bulgaria | partly | no | no | unknown | 13 | high |
| [China Association of Actuaries (CAA)](https://www.e-caa.org.cn) | China | partly | no | no | unknown | 25 | high |
| [National Bank of Serbia: certified actuary exam (NBS)](https://www.nbs.rs) | Serbia | partly | unknown | no | unknown | 1 | high |
| [Korean Insurance Actuary Examination (Financial Supervisory Service) (FSS / KIDI)](https://www.kidi.or.kr) | South Korea | partly | unknown | no | unknown | 11 | medium |
| [Society of Actuaries of Thailand (SOAT)](https://soat.or.th/en) | Thailand | unknown | unknown | partly | unknown | 1+ | medium |
| [Actuarial qualification certificate (Uzbekistan)](https://lex.uz/docs/5170890) | Uzbekistan | partly | unknown | unknown | unknown | 2 | medium |
| [Responsible actuary qualification exam (Central Bank of Armenia)](https://uba.am/) | Armenia | unknown | unknown | unknown | unknown | 1+ | low |
| [Actuarial certificate exam (Central Bank of Azerbaijan)](https://www.cbar.az/) | Azerbaijan | unknown | unknown | unknown | unknown | 1+ | medium |
| [Insurance Supervisory Agency of the Federation of Bosnia and Herzegovina: certified actuary programme](https://www.ano.ba) | Bosnia and Herzegovina | unknown | unknown | no | unknown | 12 | high |
| [Croatian Financial Services Supervisory Agency: certified actuary exams (HANFA)](https://www.hanfa.hr) | Croatia | unknown | unknown | no | unknown | 18 | high |
| [Financial Regulatory Authority (FRA)](https://fra.gov.eg/en/) | Egypt | unknown | unknown | unknown | unknown | 1 | high |
| [National College of Actuaries (CONAC)](https://www.conacmexico.org.mx) | Mexico | no | no | no | unknown | 10+ | high |
| [Insurance Supervision Agency: professional exam for actuaries (ASO)](https://aso.mk) | North Macedonia | unknown | unknown | no | unknown | 15 | high |
| [Insurance Superintendency, Central Bank of Paraguay (Register of Actuaries)](https://www.bcp.gov.py) | Paraguay | unknown | unknown | no | unknown | 1+ | low |
| [National Bank of Ukraine: authorisation of actuaries (NBU)](https://bank.gov.ua) | Ukraine | unknown | unknown | no | unknown | 2 | high |

A `+` means the list may be short: the body's own full list wasn't seen.

## Every body, by country

| Country | Body | IAA | How members qualify | |
|---|---|---|---|---|
| Albania | [Albanian Actuarial Association (SHASH)](https://www.actuaries.org.al) | associate | Not found | An associate member of the IAA. The financial supervisor's 2020 training regulation names it as a partner for actuaries' professional education. |
| Albania | [Albanian Financial Supervisory Authority (AMF)](https://amf.gov.al) | — | Not found | The authority licenses actuaries. Its 2020 training regulation describes long-term actuarial qualification as a separate project with the actuarial association, and names no exam. |
| Algeria | Association des actuaires algériens | — | Not found | Described in July 2025 as recently created. The insurers' union, UAR, has accredited seven actuarial experts. |
| Argentina | Argentine Actuarial Institute | associate | Not found | IAA associate member (300 members on the IAA's list) that has organised actuarial congresses with CPCECABA. No exam found; practice itself is licensed by the councils of economic sciences. |
| Argentina | [Professional Council of Economic Sciences of the Autonomous City of Buenos Aires (CPCECABA)](https://www.consejo.org.ar) | full | University | Statutory registration body. Under national Law 20.488 an actuary must hold a university title of Actuary or equivalent and register with the council of the jurisdiction where they practise; no exam was found. |
| Armenia | [Actuarial Society of Armenia](https://www.actuaries.am/) | associate | Not found | An IAA associate member. How its members qualify was not found. |
| Armenia | [Responsible actuary qualification exam (Central Bank of Armenia)](https://uba.am/) | — | State exam | Search results show a qualification exam for the responsible actuary of an insurer, held at the Union of Banks of Armenia since 2015 under a central bank decision. |
| Australia | [Actuaries Institute Australia (Actuaries Institute)](https://www.actuaries.asn.au/) | full | Mixed | The six Foundation subjects are covered by an accredited degree or by sitting the IFoA's exams through the Institute. Two Actuary Program subjects are studied at a university and two with the Institute, then Fellowship takes two Principles subjects, one Applications subject and a further year of work. Institute exams move to in-person test centres from Semester 1 2027. |
| Austria | [Actuarial Association of Austria (AVÖ)](https://avoe.at) | full | University | The association fixes a catalogue of subjects, which candidates prove with university course exams or the part-time actuarial programme offered with Austrian universities. They also attend a professionalism seminar and need three to four years of practice. |
| Azerbaijan | [Actuarial Association of Azerbaijan](https://www.actuary.az/) | associate | State exam | Actuaries qualify through a state exam and join an official roster. Any exams of the association itself were not found. |
| Azerbaijan | [Actuarial certificate exam (Central Bank of Azerbaijan)](https://www.cbar.az/) | — | State exam | The law requires actuaries to pass an exam to join the official roster. Search results show the central bank's 2020 certification regulation setting a pass mark of 70 points. |
| Bangladesh | Actuarial Society of Bangladesh | — | Not found | There is no domestic certification; students sit overseas bodies' exams. The insurance regulator (IDRA) published a draft Bangladesh Actuary Ordinance, 2025, which would create an Actuarial Institute of Bangladesh with its own syllabus and exams and dissolve the existing society. |
| Belgium | [Institute of Actuaries in Belgium (IA\|BE)](https://iabe.be) | full | University | A Belgian Master in Actuarial Sciences meets the theory requirement. Applicants also show practical experience and accept the ethical rules; the institute runs no qualifying exam. |
| Benin | Association pour la Promotion des Sciences Actuarielles (APSA) | associate | Not found | A national association founded in December 2023. It organised the 7th African Actuarial Congress in Cotonou in March 2026 with the IAA. |
| Bosnia and Herzegovina | [Actuarial Association of the Republic of Srpska (UARS)](https://www.uars.rs.ba) | associate | Not found | An associate member of the IAA. How its members qualify was not found. |
| Bosnia and Herzegovina | [Aktuarsko društvo u Bosni i Hercegovini (ADuBiH)](https://www.aktuari.ba) | full | State exam | The society points future certified actuaries to the insurance supervisor of the Federation of Bosnia and Herzegovina, whose education and exams lead to the licence. |
| Bosnia and Herzegovina | [Insurance Supervisory Agency of the Federation of Bosnia and Herzegovina: certified actuary programme](https://www.ano.ba) | — | State exam | The agency runs a 12-subject education and exam programme for certified actuaries with the University of Sarajevo's School of Economics and Business; the current cycle is 2026/2027. Subjects can be taken singly, and 80% attendance is required. |
| Brazil | [Brazilian Institute of Actuaries (IBA)](https://atuarios.org.br) | full | Mixed | Members (MIBA) need a degree in actuarial science and a pass in IBA's admission exam, open to graduates and students. The exam runs once a year online over two days: 60 five-option multiple-choice questions in Portuguese, 50% overall to pass, valid two years. The 20th edition was held on 5 and 6 November 2026. IBA's later Technical and Auditor certifications rest on experience and CPD points, not exams. |
| Brunei | Brunei Actuarial Society (BAS) | — | Not found | A national society set up in 2017, according to an archived IFoA page. No exam of its own was found. |
| Bulgaria | [Bulgarian Actuarial Society (BAS)](https://www.actuarybg.org) | full | Own exams | The society runs its own exams of 120 to 180 minutes in spring and autumn sessions, held when at least five people apply. The supervisor's ordinance lets an exam before a professional organisation of actuaries count towards the responsible actuary licence. |
| Bulgaria | [Financial Supervision Commission: responsible actuary exam (FSC)](https://www.fsc.bg) | — | State exam | The Commission's exam for responsible actuaries has one base module and three specialised modules, which can be taken separately. The ordinance also allows an exam before a professional organisation of actuaries. |
| Cameroon | Maison des Actuaires du Cameroun (MAC) | — | Not found | A national association created on 12 February 2014; it elected a new committee in September 2018. |
| Canada | [Canadian Institute of Actuaries (CIA)](https://www.cia-ica.ca) | full | Own exams | Covered by the vault. |
| Chile | [Institute of Mathematical Actuaries of Chile (IAMCH)](http://iamch.cl/) | associate | University | Membership by grade under its statutes, with no exam named. An adjunct member needs an actuarial or related university degree (or related work), the minimum courses set by its regulation and a year as aspirant; a full member needs two years as adjunct and at least two actuarial studies judged by a committee. |
| China | [China Association of Actuaries (CAA)](https://www.e-caa.org.cn) | full | Own exams | The CAA runs the national actuary qualification exam set up by the financial regulator and the human resources ministry in 2023. Associate: 5 exams, law and ethics courses, and work experience by degree level. Fellow: the associate certificate, 5 more exams in one of 7 specialties (1 common, 3 specialist, 1 elective taken from another specialty), 5 years of work and an ethics course. |
| Chinese Taipei (Taiwan) | [Actuarial Institute of Chinese Taipei (AICT)](https://www.airc.org.tw) | full | Mixed | The institute has its own life, non-life and pension subjects, but members can also come in by another body: life from the SOA, IFoA, Australia or Japan; non-life from the CAS, the SOA (general insurance track) or Australia. CAS and SOA exams give credit subject by subject: for example CAS Exam 6 with DISC IA for 6GA3 and 6GB3, and Exams 7, 8 and 9 for 7G4, 8G4, and 9GA4 with 9GB4. Applying for non-life membership on the institute's own exams closes at the end of 2027. |
| Colombia | [Colombian Association of Actuaries (ACA)](https://actuarios.org.co) | full | Mixed | Runs no exams. Its syllabus (six core modules and four electives, based on the IAA's) is proved by actuarial degrees, by associate-level exams of the SOA, CAS or any full IAA member, or by courses of at least 40 hours with a final exam, plus two years' experience and two member references. |
| Costa Rica | [College of Professionals in Economic Sciences of Costa Rica (CCECR)](https://www.colegiocienciaseconomicas.cr) | — | University | Statutory college for economics professions, with an Insurance and Actuarial discipline whose profile calls for an actuarial degree and active membership. No exam found. |
| Croatia | [Croatian Actuarial Association (HAD)](https://www.aktuari.hr) | full | University | Actuaries qualify through the postgraduate specialist study in actuarial mathematics at the University of Zagreb's Faculty of Science; the licence to practise comes from HANFA. |
| Croatia | [Croatian Financial Services Supervisory Agency: certified actuary exams (HANFA)](https://www.hanfa.hr) | — | Mixed | A certified actuary passes 12 subjects in the University of Zagreb's postgraduate actuarial study, then six additional exams. HANFA holds the six only when no one else in Croatia runs a programme that meets its rules. |
| Cyprus | [Cyprus Association of Actuaries (CAA)](https://www.actuaries.org.cy) | full | Another body's exams | Membership rests on the professional exams of other associations that are full members of the AAE or IAA. |
| Czechia | [Czech Society of Actuaries (ČSpA)](https://www.actuaria.cz) | full | University | The society issues a certificate of competence to people with university study covering the AAE Core Syllabus, at least three years of practice and a public presentation at the Actuarial Seminar. It runs no written exams. |
| Côte d'Ivoire | Institut des actuaires de Côte d'Ivoire (IACI) | — | Not found | A national institute that hosted a regional congress of African actuaries in Abidjan with the IAA. |
| Denmark | [Danish Society of Actuaries](https://www.aktuarforeningen.dk) | full | University | Members hold the University of Copenhagen's actuarial master's (cand.act.) or an equivalent background, scored on points for education and experience. The society sets no exam. |
| Dominican Republic | [Superintendency of Insurance (National Register of Actuaries) (SIS)](https://presidencia.gob.do/noticias/superintendencia-de-seguros-lanza-su-oficina-virtual-y-pone-en-marcha-el-registro-nacional) | — | Not found | The insurance regulator has opened a national register of actuaries, described as an official census of those practising in the country. No exam is mentioned. |
| Ecuador | [Ecuadorian Actuarial Association](https://aeact.org.ec/) | full | Not found | Small IAA full member (7 members on the IAA's list); no exam found. Separately, two regulators qualify actuaries on paper, without an exam in their listed requirements: the Superintendency of Companies, Securities and Insurance (degree plus three years' experience) and the Superintendency of Banks (actuarial degree plus 40 hours' recent training, for social-security work). |
| Egypt | [Egyptian Society of Actuaries](https://www.facebook.com/Egyptian-Society-of-Actuaries-648343795206924/) | full | Not found | The professional society, with 23 members in the IAA directory. Practice is licensed by the Financial Regulatory Authority, listed separately. |
| Egypt | [Financial Regulatory Authority (FRA)](https://fra.gov.eg/en/) | — | Mixed | Under Board Decree 56 of 2026, an actuary must be on the FRA's register, which requires Associate or Fellow status of the IFoA or the SOA, or a professional qualification the FRA board accepts as equivalent, and a pass in a test the FRA holds. Non-resident foreign actuaries need fellowship and ten years' experience after it. |
| Estonia | [Eesti Aktuaaride Liit (EAL)](https://www.aktuaar.ee) | full | University | The society's education requirements follow the AAE Core Syllabus. No exams of its own were found. |
| Europe | [European Actuarial Academy (EAA)](https://actuarial-academy.com/en/) | — | Mixed | A training company owned by actuarial associations. It teaches the four CERA modules, which the DAV examines, and runs its own exams for the EAA Certificate in Actuarial Data Science for people who are not DAV or AVÖ members. |
| Europe (Brussels) | [Actuarial Association of Europe (AAE)](https://actuary.eu) | — | Membership only | Sets a minimum core syllabus that every full member association must meet, and a Mutual Recognition Agreement under which qualified members can join each other's associations. It examines no one. |
| Finland | [Actuarial Society of Finland](https://www.actuary.fi) | full | Another body's exams | Members are SHV actuaries or people doing actuarial work with enough education or experience. The society sets no qualifying exam; it awards CERA to SHV actuaries who pass the DAV/EAA modules. |
| Finland | [Board of Examiners for Insurance Mathematicians (SHV examination) (SHV)](https://www.actuary.fi/aktuaarit/shv-tutkinto) | — | State exam | A board appointed by the Ministry of Social Affairs and Health grants the SHV title. Candidates need a master's degree with set university courses, four board exams, a written project presented orally and three years' practice. |
| France | Association des actuaires africains (AAA) | — | Membership only | A Paris-based association, founded on 22 March 2014, that promotes actuarial work in Africa and holds an annual conference. It sets no exams. |
| France | [French Institute of Actuaries (IA)](https://www.institutdesactuaires.com) | full | Mixed | Eight initial programmes are recognised (Collège des Ingénieurs, ENSAE, ESSEC, EURIA, ISFA, ISUP, Strasbourg, Paris-Dauphine), with IRA Le Mans accredited on probation, plus two routes for working people: the CNAM master's and the Certificat d'Expertise Actuarielle. Every route ends with an actuarial thesis defended before the Institute's jury. |
| Georgia | [Association of Actuaries and Financial Analysts (AAFA)](https://aafa.ge/en/) | associate | Own exams | AAFA certifies actuaries at two levels, in life and pensions or in general insurance. Category B comes first; category A also needs five years' experience. |
| Germany | [German Actuarial Academy (DAA)](https://aktuar.de/de/ueber-uns/qualifizierung/daa-weiterbildung/) | — | Another body's exams | A training company, not an examiner. It runs the preparatory and mandatory seminars for the DAV and IVS exams and continuing education; the DAV and IVS set the exams. |
| Germany | [German Association of Actuaries (DAV)](https://aktuar.de) | full | Own exams | Candidates pass six foundation exams, attend two mandatory seminars, pass both exams of one chosen specialisation and show professional experience. Exams last 180 minutes, are held in May and October, and some university exams are recognised instead of the DAV's. |
| Germany | [Institute of Pension Actuaries (IVS)](https://aktuar.de/de/ueber-uns/qualifizierung/ivs-ausbildung/) | — | Own exams | A branch association of the DAV for occupational pensions. The IVS examination is four mandatory seminars and four 180-minute exams; Pensions 1 and 2 are credited from the DAV's Pensions specialisation. |
| Ghana | [Actuarial Society of Ghana (ASG)](https://www.asg.org.gh) | full | Mixed | ASG runs Levels 1 and 2 as the ASSA-ASG Joint Examination Programme, whose syllabi are ASSA's own (A111, A112, A113, A211, A212); passes from other full IAA associations and accredited university courses also count. Level 3 is taught through the ASG-GIC Actuarial Programme, and fellowship is by ASSA's fellowship exams. |
| Greece | [Hellenic Actuarial Society (HAS)](https://www.actuaries.org.gr) | full | Own exams | The society is the accredited body that certifies actuaries in Greece: candidates pass all six A subjects and two of the four B subjects, each a two-hour multiple-choice paper and a two-hour written paper. Exams are held twice a year, and the Ministry of Finance keeps the licence register; until 2014 the exams were run jointly with the ministry. |
| Guernsey | [Channel Islands Actuarial Association (CIAA)](https://actuaries.org.uk/learn/regional-societies/channel-islands-actuarial-association/) | associate | Membership only | A regional society of the IFoA for actuaries and students in Guernsey and Jersey; no exams of its own were found. Guernsey's regulator requires actuarial reports for insurers to be prepared by a member of a body that is a full member of the IAA. |
| Hong Kong | [Actuarial Society of Hong Kong (ASHK)](https://www.actuaries.org.hk) | full | Mixed | A Fellow is already a fellow of the Actuaries Institute (Australia), CAS, IFoA or SOA, and also passes the ASHK Certificate: the Core paper and one of two electives, Life or General Insurance. Chartered Members need no certificate. Each paper is 30 open-book multiple-choice questions in 45 minutes, held twice a year. |
| Hungary | [Hungarian Actuarial Society (MAT)](https://actuary.hu/weblap3/) | full | Mixed | Technical knowledge comes from actuarial degrees at Corvinus University and ELTE or equivalent study, plus at least three years of practice. The society itself runs one exam, on professionalism: a case study presentation and a situational exercise. |
| Iceland | [Icelandic Society of Actuaries (FÍT)](https://actuaries.is) | full | University | Voting members hold a recognised actuarial degree from a university or similar institution and meet the international and European associations' requirements. The society sets no exam and had 12 members in the international directory. |
| India | [Institute of Actuaries of India (IAI)](https://actuariesindia.org/) | full | Own exams | A statutory body under the Actuaries Act, 2006. Entry is by the ACET entrance exam or direct entry with a listed qualification. Associates pass the Core Principles and Core Practices subjects; Fellows add two Specialist Principles and one Specialist Advanced subject, three years' work, the Professionalism MCQ Examination and the India Fellowship Seminar. Subject-wise exemptions from IFoA exams end for passes after 31 July 2027. |
| Indonesia | [The Society of Actuaries of Indonesia (PAI)](https://www.aktuaris.or.id/) | full | Own exams | PAI runs its own full exam series, three sittings a year, for the associate (ASAI) and fellow (FSAI) titles. Some universities' courses earn exam credits. |
| International | [CERA Global Association (CGA)](https://ceraglobal.org) | — | Another body's exams | Sets one global CERA syllabus (2024: 3 sections, 42 learning objectives) but runs no exams. Candidates must be fully qualified under the IAA syllabus and then meet the ERM standard by their own association's route: some use the IFoA's SP9, some the DAV/EAA modules, some the SOA route, and the Institut des Actuaires has its own. Its 30 member associations award CERA, except three Acceding Parties (Croatia, Italy, Lithuania): Chinese Taipei, South Africa, Austria, CIA, Czech Republic, Catalonia, Denmark, Norway, Germany, Greece, Croatia, France, Belgium, IFoA, Australia, India, Spain, Israel, Italy, Netherlands, Lithuania, Indonesia, Switzerland, Slovenia, SOA, Ireland, Finland, Sweden, CAS, Japan. |
| International | [International Actuarial Association (IAA)](https://actuaries.org) | — | Membership only | The worldwide association of actuarial associations. Its education syllabus, revised in May 2025, is the minimum its full members' programmes must meet; it examines no one. |
| Iran | Iran Actuarial Society | associate | Not found | An IAA associate member based at a university in Tehran. No exam of its own was found. |
| Iran | [Official insurance actuary licence (Central Insurance of Iran)](https://www.centinsur.ir/) | — | State exam | A search summary of a 2016 notice says the licence needs a master's degree, four years' experience, and written and oral specialist exams. |
| Ireland | [Society of Actuaries in Ireland (SAI)](https://web.actuaries.ie/) | full | Another body's exams | There is no Irish examining body; most students qualify through the IFoA exams. Fellowship of the Society is granted to people who complete the IFoA Fellowship requirements and commit to a professionalism course, or by mutual recognition. |
| Israel | [Israel Association of Actuaries (ILAA)](https://www.actuaries.org.il/) | full | Mixed | The association holds its own sittings of the IFoA papers: questions in English by arrangement with the IFoA, answers in Hebrew, marked locally. Passes in the IFoA's own exams also count. |
| Italy | [Italian Society of Actuaries (ISOA)](https://www.actuary-isoa.com) | full | Another body's exams | Founded by the National Actuarial Council to represent Italian actuaries in the European and international associations. It sets no exam; qualification is by the Italian state examination. |
| Italy | [National Order of Actuaries: State Examination for Actuaries](https://ordineattuari.it) | — | State exam | Registration as an actuary needs a state examination held twice a year at Sapienza in Rome, in Trieste and, since 2025, at the Cattolica in Milan. Section A needs a relevant master's degree and section B a bachelor's; each has two written papers, a practical and an oral. |
| Jamaica | [Caribbean Actuarial Association (CAA)](https://www.caribbeanactuaries.com/) | full | Another body's exams | Regional membership body with no exams of its own. Associate Members need the ASA or an equivalent (holders of the Dutch AAAG may also apply); Ordinary Members must be qualified actuaries working or living in the Caribbean, recommended by a current Ordinary Member. |
| Japan | [The Institute of Actuaries of Japan (IAJ)](https://www.actuaries.jp) | full | Own exams | Fellowship takes 7 exams, held once a year each December: 5 first-stage subjects (which make an Associate) and the 2 second-stage subjects of one course (life, non-life or pension), plus professionalism and specific-area training. From the 2027 fiscal year the first stage is regrouped into 5 new subjects; the second stage stays the same. The optional CERA exam is based on the IFoA's SP9. |
| Japan | [The Japanese Society of Certified Pension Actuaries (JSCPA)](https://www.jscpa.or.jp) | full | Mixed | A certified pension actuary (年金数理人) needs every JSCPA exam (2 subjects) or every IAJ exam, 5 years of pension actuarial work, 2 of them as the person responsible, and good standing. Pension Law and Plan Administration can only be sat after Pension Mathematics and the other four IAJ first-stage subjects, so the JSCPA route still needs IAJ exams. |
| Kazakhstan | [Actuarial Society of Kazakhstan (ОАК)](https://actuary.kz/) | full | Own exams | The society teaches and examines the minimum programme the state sets for actuaries: ten exams over six levels, all compulsory. Passing them leads to the state licence; international exams covering the same content can also count. |
| Kazakhstan | [Actuarial licence of Kazakhstan (financial market regulator) (ARDFM)](https://zakon.uchet.kz/eng/docs/V1800017618) | — | State exam | The licence needs exams covering the state's minimum training programme, a year's experience, and a 30-minute computer test on insurance law with 30 questions and a 70% pass mark. |
| Kenya | [The Actuarial Society of Kenya (TASK)](https://www.actuarieskenya.or.ke) | full | Another body's exams | TASK's site describes no exams of its own. The Insurance Act defines an actuary as a Fellow of the IFoA's predecessor bodies or of the SOA, or another person the Commissioner approves. |
| Kosovo | [Central Bank of the Republic of Kosovo: approval of insurance actuaries (CBK)](https://bqk-kos.org) | — | Another body's exams | The central bank approves actuaries who hold an actuarial science degree or a certificate that they completed a recognised body's full actuarial qualification. It sets no exam. |
| Latvia | [Latvian Actuarial Association (LAA)](https://www.aktuars.lv) | full | Mixed | Members cover nine core subjects, usually at university, two specialist principles subjects and one specialist advanced subject whose content follows the IFoA's. The association's own final exam is the public defence of a product's technical plan, with a 70% pass mark. |
| Lebanon | Lebanese Association of Actuaries (LAA) | full | Not found | Founded in 2001. How its members qualify was not found. |
| Liechtenstein | [Financial Market Authority Liechtenstein (responsible actuary) (FMA)](https://www.fma-li.li) | — | Another body's exams | Not an actuarial association and sets no actuarial exam. Insurers naming a responsible actuary must prove membership of an actuarial association such as the DAV, SAV or AVÖ. |
| Lithuania | [Lithuanian Actuarial Society (LAD)](https://www.aktuarai.lt) | full | Mixed | Members qualify through university study at Vilnius University or Kaunas University of Technology, or through IFoA exams. The society runs one test of its own, on professionalism: ethics, actuarial standards and its internal documents. |
| Luxembourg | [Luxembourg Institute of Actuaries (ILAC)](https://www.ilac.lu) | full | University | Members qualify with a recognised university degree in actuarial science. The University of Luxembourg has run a 120-credit master's in English, built on the European core syllabus, since September 2026. |
| Macau | [Monetary Authority of Macao (insurance supervisor) (AMCM)](https://www.amcm.gov.mo) | — | Not found | No actuarial body was found in Macao. The insurance law (Decree-Law 27/97/M) has an insurer's actuary certify its mathematical and unexpired-risk reserves, and leaves the rules for the actuarial valuation report to the AMCM. The text read names no exam or qualification for that actuary. |
| Malaysia | [Actuarial Society of Malaysia (ASM)](https://www.actuaries.org.my/) | full | Another body's exams | ASM sets no exams. A Fellow must be a Fellow of the SOA, CAS, IFoA, the Australian institute or the CIA, with a year's experience in Malaysia. |
| Malta | Malta Actuarial Society | — | Not found | No official page for a Maltese actuarial society was found. |
| Mauritius | Actuarial Society of Mauritius | — | Not found | A national society, known only from mentions of its president on an IFoA page. |
| Mexico | [Mexican Association of Actuaries (AMA)](https://www.ama.org.mx) | associate | Not found | IAA associate member with 451 members on the IAA's list. Its website showed only "En construcción" when checked; no exam found. |
| Mexico | [Mexican Association of Consulting Actuaries (AMAC)](https://www.amac.mx/) | — | Membership only | Describes itself as CONAC's pensions and employee-liabilities arm. It writes and administers the contingent employment liabilities exam; CONAC awards the certificate, so the exam is listed under conac. |
| Mexico | [National College of Actuaries (CONAC)](https://www.conacmexico.org.mx) | full | Mixed | Membership rests on a Mexican actuarial degree and professional licence (cédula). To sign technical notes, reserves or solvency tests for insurers, an actuary needs CONAC's certification exam (EXC) in a field, or the regulator's own exam (see cnsf). The EXC needs three years' experience (five for actuarial audit), runs at least twice a year, and passes at 70% overall with at least 67.5% in both technical notes and reserves. |
| Mexico | [National Insurance and Surety Commission (CNSF)](https://www.gob.mx/cnsf) | — | State exam | Insurance regulator whose "acreditación de conocimientos" exams are the state alternative to CONAC certification for signing technical notes, reserves, dynamic solvency tests and reserve opinions. Candidates must already hold the actuarial licence (cédula); each exam covers one category in one of five fields, is open book, lasts up to six hours and passes at 70%. Accreditation lasts two years and renews with 80 hours of CPD. |
| Moldova | [Asociația de Actuariat din Moldova](https://www.actuariat.org.md) | associate | Membership only | Membership is by application, with no exam. The right to work as an actuary comes from the state actuary certificate. |
| Moldova | [National Bank of Moldova: actuary certificate (BNM)](https://www.bnm.md) | — | State exam | A state commission holds a written attestation test and grants the actuary certificate under a 2008 regulation. The published topic list has ten areas, from civil law to life, general and pension actuarial work. |
| Mongolia | The Society of Actuaries of Mongolia | associate | Another body's exams | A 2017 newsletter article by the society says it treats the IFoA's exams as the local professional exams, and that students must pass all the Certified Actuarial Analyst exams plus one more exam. The IAA directory gives it 18 members. |
| Montenegro | [Actuarial Association of Montenegro](https://www.aktuari.me) | associate | Not found | An associate member of the IAA. How its members qualify was not found. |
| Morocco | [Association Marocaine des Actuaires (AMA)](https://www.ama.ma/) | full | University | Associate members need an actuarial degree from a recognised Moroccan or foreign institution, or full membership of a foreign IAA association. Qualified members need 10 years' experience, or 3 years plus an actuarial thesis, or qualification by a foreign association with a mutual recognition agreement. AMA says the INSEA Actuariat-Finance engineering degree is the only course accredited so far. |
| Namibia | [Society of Actuaries of Namibia (SAN)](https://www.san.org.na) | associate | Not found | A membership society started in October 2010; the IAA directory lists 42 members. No exams of its own were found. |
| Nepal | Actuarial Society of Nepal (ASN) | associate | Another body's exams | Founded in 2019 and admitted to the IAA in November 2025; no exams of its own were found. A 2024 draft guideline from the Nepal Insurance Authority asks an appointed actuary to be a Fellow of the IFoA, IAI, SOA, CAS, CIA, Actuaries Institute Australia or another worldwide-recognised body. |
| Netherlands | [Dutch Actuarial Institute (AI)](https://www.actuarieelinstituut.nl) | — | Own exams | The education arm of the Dutch association. Its 60-credit Executive Master leads to the AAG title and its post-bachelor programme to Actuarieel Analist AG; each module ends with a written test, a paper or a practical assignment. |
| Netherlands | [Royal Dutch Actuarial Association (AG)](https://www.actuarieelgenootschap.nl) | full | Mixed | The association sets the learning outcomes; the AAG title comes through an accredited programme, either the Executive Master of Actuarial Science of its institute or the post-master Actuarial Practice Cycle at the University of Amsterdam, plus at least two years' relevant experience. |
| New Zealand | [New Zealand Society of Actuaries (NZSA)](https://actuaries.org.nz/) | full | Another body's exams | The Society "does not offer its own education programme"; students qualify through an overseas body, most often the Actuaries Institute (Australia) or the IFoA. Fellows also need practical experience and a recognised professionalism course. |
| Nigeria | [Nigeria Actuarial Society (NAS)](https://actuaries.org.ng/) | full | Another body's exams | Fellows and Associates must already hold that grade from a body NAS recognises: IFoA, SOA, CAS, CIA or ASSA; Analysts need any four papers from one of them. NAS says it "does not directly certify actuaries". |
| North Macedonia | [Insurance Supervision Agency: professional exam for actuaries (ASO)](https://aso.mk) | — | State exam | The agency runs training and a professional exam in 15 subjects for the certified actuary licence. |
| North Macedonia | [Macedonian Actuarial Association (MAA)](https://www.aktuar.mk) | full | State exam | Certified actuaries qualify through the Insurance Supervision Agency's professional exam. |
| Norway | [Norwegian Society of Actuaries (DNA)](https://www.aktfor.no) | full | University | Members hold an actuarial master's from the universities of Oslo or Bergen, or show equivalent study: 200 credits across mathematics, statistics, data science, life, non-life, financial mathematics, accounting, economics and risk management. A programme at BI Norwegian Business School is under review. |
| Pakistan | [Pakistan Society of Actuaries (PSOA)](https://www.psoa.org.pk/) | full | Another body's exams | No exams of its own were found. News reports say the regulator (SECP) requires the head of an insurer's actuarial function to be a PSOA member and at least an Associate of the IFoA, SOA, CAS or another specified body. |
| Panama | Association of Actuaries of Panama | associate | Not found | IAA associate member with 20 members on the IAA's list. No exam found. |
| Panama | [Central American Association of Actuaries (ACEA)](https://www.aceactuarios.org/) | full | Not found | Regional association, IAA full member since 2017 with 13 members. No exam found. |
| Paraguay | [Insurance Superintendency, Central Bank of Paraguay (Register of Actuaries)](https://www.bcp.gov.py) | — | Mixed | Keeps the register of actuaries and suitably qualified professionals who may work for insurers (Resolution SS.SG. 093/18, April 2018). Paraguay had no actuarial degree, so non-resident actuaries may register, and graduates in mathematics, economics, econometrics or computer engineering must pass an evaluation. |
| Philippines | [Actuarial Society of the Philippines (ASP)](https://www.actuary.org.ph/) | full | Mixed | Associates qualify through SOA exams plus a local session; IFoA and CAS routes are also approved. Fellows add SOA or CAS fellowship exams and two ASP exams on Philippine practice and regulation. |
| Poland | [Polish Society of Actuaries (PSA)](https://www.actuary.org.pl) | full | State exam | Full membership needs the nine KNF state exam parts and the society's own Professionalism course. |
| Poland | [Polish state actuarial examination (Egzamin aktuarialny) (KNF)](https://www.knf.gov.pl) | — | State exam | The Examination Board for Actuaries at the financial supervisor (KNF) sets nine written parts over two sessions, at least twice a year; passes count within a five-year window and accredited degrees can exempt. Most parts are 10 single-choice problems in 100 minutes; Modelling and Risk Management are 120-minute descriptive papers, and Accounting and Law are 40 questions in 60 minutes. |
| Portugal | [Portuguese Institute of Actuaries (IAP)](https://atuarios.pt) | full | University | Applicants document that their studies meet the European core syllabus; two Portuguese masters do (Actuarial Science at ISEG and Actuarial Mathematics at NOVA FCT). An accreditation committee decides; there is no exam. |
| Regional (Arab countries) | [Arab Actuarial Society (AAS)](https://actuaries.org.uk/learn/regional-societies/arab-actuarial-society-aas/) | — | Membership only | A regional society listed by the IFoA. It sets no exams that could be found. |
| Regional (Arab countries) | Association of Arab Actuaries | — | Membership only | An association announced in Lebanon in March 2023 by the General Arab Insurance Federation. No exams were found. |
| Regional (CIMA zone, based in Cameroon) | [Institut International des Assurances (IIA)](https://www.iiayaounde.com) | — | University | The CIMA zone's insurance school in Yaoundé. Its two-year Master en Actuariat is open to holders of a degree in mathematics or in statistics and probability. An undated notice says the course is run with ISFA Lyon 1, is entered by competition, and lets graduates become associate members of the French Institut des Actuaires. |
| Regional (French-speaking Africa) | Fédération des Actuaires de la FANAF (FAF) | — | Membership only | A grouping of actuaries in the CIMA zone and in FANAF's member insurers, with a new president named in 2025 to revive it. It sets no exams. |
| Regional (six Gulf states) | [Gulf Actuarial Society](https://actuaries.org.uk/learn/regional-societies/gulf-actuarial-society/) | — | Membership only | A society for IFoA members in the Gulf. It sets no exams that could be found. |
| Romania | [Romanian Actuarial Association (ARA)](https://www.actuariat.ro) | full | Mixed | Full membership has three routes: a partner master's degree plus the association's three courses, IFoA exams plus the same courses, or an IFoA or SOA qualification. All need five years of experience. |
| Russia | [Association of Professional Actuaries](https://www.actuary.ru) | associate | State exam | A self-regulatory organisation. By law its members must first pass the Bank of Russia's qualification exam. |
| Russia | [Bank of Russia: qualification exam for actuaries (CBR)](https://www.cbr.ru) | — | State exam | Anyone who wants to join a self-regulatory organisation of actuaries must pass the Bank of Russia's single qualification exam. A new programme in force from 13 November 2026 has five sections: financial mathematics, actuarial mathematics, risk theory, investments, and actuarial practice and regulation. |
| Russia | [Russian Guild of Actuaries](https://www.guildofactuaries.ru) | full | State exam | A self-regulatory organisation. By law its members must first pass the Bank of Russia's qualification exam. |
| Senegal | Institut National des Actuaires Au Sénégal (INAS) | associate | Not found | A small national institute founded in 2011, with 10 members in the IAA directory. |
| Serbia | [National Bank of Serbia: certified actuary exam (NBS)](https://www.nbs.rs) | — | State exam | One 90-minute exam of 40 multiple-choice questions, held in June and November with a pass mark of 75 out of 100, covers insurance regulation, actuarial standards and ethics. Candidates first need a master's degree in actuarial studies from a faculty that has an agreement with the bank, and three years of experience. |
| Serbia | [Udruženje aktuara Srbije (UAS)](https://www.aktuar.rs) | full | Not found | The association is a full member of the IAA. The title of certified actuary in Serbia is granted through the National Bank of Serbia's exam. |
| Singapore | [Singapore Actuarial Society (SAS)](https://actuaries.org.sg/) | full | Another body's exams | SAS sets no exams. Fellows and Associates qualify through the SOA, CAS, IFoA, CIA or Australian institute, or another IAA full member with extra conditions. |
| Slovakia | [Slovak Society of Actuaries (SSA)](https://www.aktuar.sk) | full | University | A qualified actuary must show knowledge set out in the society's own education syllabuses, five years of practice, a public presentation and professionalism education. No written exams set by the society were found. |
| Slovenia | [Insurance Supervision Agency (AZN)](https://www.a-zn.si) | — | University | A 2024 decision sets the knowledge needed by the holder of the actuarial function, shown by certificates from the training institution. An earlier rule had the agency hold written exams once a year for appointed actuaries. |
| Slovenia | [Slovensko aktuarsko društvo (SAD)](https://slovenski-aktuarji.org) | full | University | Full members show knowledge in line with the IAA and AAE syllabuses and three years of experience, one of them in Slovenia. The association says Slovenia has no regular actuarial degree, and it runs no exams. |
| South Africa | [Actuarial Society of South Africa (ASSA)](https://www.actuarialsociety.org.za/) | full | Own exams | ASSA runs its own exams but outsources A111 (CS1), A112 (CB2), A113 (CB1), A212 (CS2), A214 (CM2) and F106 (SP9) to the IFoA. TASSA needs the A1 and A2 subjects and N111; AMASSA adds A311, N211 and N311 with work-based learning; FASSA adds two F1 subjects, one F2 subject and N411. Accredited South African universities can give exemptions, and CERA needs AMASSA or FASSA plus F106 and the C100 course. |
| South Korea | [Korean Insurance Actuary Examination (Financial Supervisory Service) (FSS / KIDI)](https://www.kidi.or.kr) | — | State exam | Under the Insurance Business Act, an insurance actuary (보험계리사) passes the exam of the Financial Supervisory Service, which the Korea Insurance Development Institute runs for it, completes practical training and registers. First round: 4 subjects and an English test score. Second round: 5 written subjects, each at 60 or more, within 5 years. |
| South Korea | [The Institute of Actuaries of Korea (IAK)](https://www.actuary.or.kr) | full | State exam | Sets no exam. A full member must be qualified as an insurance actuary (보험계리사) under the Insurance Business Act, which means passing the state exam. Passing its first round, or working in product or actuarial work, is enough for associate membership. |
| Spain | [College of Actuaries of Catalonia (CAC)](https://actuaris.org) | full | University | Members hold a Spanish degree or master's in actuarial and financial sciences, or a recognised foreign qualification; membership is compulsory to practise. A register of Qualified Actuaries follows the European association's rules. |
| Spain | [Spanish Institute of Actuaries](https://actuarios.org) | full | University | A regulated profession with compulsory membership. Candidates hold a master's in actuarial and financial sciences of at least 120 credits that the Institute has verified, offered at public universities including Complutense, Carlos III, Alcalá, Rey Juan Carlos, Barcelona, the Basque Country, Valencia, Málaga and León with Oviedo. |
| Sri Lanka | [Actuarial Association of Sri Lanka (AASL)](https://www.actuaries.org.lk/) | full | Another body's exams | A member-led association set up in 2008. Search results say it runs no credentialing exams and asks members to hold at least student membership of an international actuarial body. |
| Sudan | Sudan Actuarial Society (SAS) | — | Not found | A 2018 SOA newsletter said the society had been set up but was not yet officially registered, and that most of its members were students. |
| Sweden | [Swedish Society of Actuaries (SAf)](https://aktuarieforeningen.se) | full | University | A diploma member holds a master's in insurance mathematics or equivalent, covers eight course areas, completes an independent paper, has three years' practice (one in Swedish insurance) and attends the society's diploma seminar. A diploma committee decides which courses count. |
| Switzerland | [Swiss Association of Actuaries (SAV / ASA / SAA)](https://www.actuaries.ch) | full | Mixed | The association sets the syllabus and an exam committee draws up each candidate's list of course exams, taken at ETH Zurich or the universities of Basel, Bern or Lausanne. The association itself holds a one-hour oral colloquium and a professionalism course, and asks for three years of practice. |
| Tanzania | [Actuarial Society of Tanzania (AST)](https://www.ast.or.tz/) | associate | Not found | A membership society, launched in 2008, for qualified and trainee actuaries; its site mentions no exams of its own. |
| Thailand | [Society of Actuaries of Thailand (SOAT)](https://soat.or.th/en) | full | Another body's exams | A Fellow must already be a Fellow of a recognised actuarial association by exam, and pass an exam or training set by the SOAT board. The OIC licence application asks for SOAT Fellow membership. |
| Togo | Association Actuarielle Au Togo (AAT) | associate | Not found | A small national association founded in 2012, with 8 members in the IAA directory. |
| Tunisia | Association Tunisienne des Experts Actuaires (ATEA) | — | Membership only | An association founded in 2018 to promote and organise the profession. It keeps its own directory of people working in actuarial science, actuaires.tn. |
| Tunisia | [Fédération Tunisienne des Sociétés d'Assurances (register of actuaries) (FTUSA)](https://www.ftusanet.org/) | — | University | The insurers' federation keeps the register of actuaries who may certify life insurance tariffs. Registration needs Tunisian nationality, a maîtrise in actuarial science or an equivalent degree, and five years' experience; there is no exam. |
| Turkey | [Actuarial Exams of Türkiye (SEDDK and SEGEM) (SEGEM)](https://segem.org.tr/) | — | State exam | The state exams for licensed actuaries, run by the insurance regulator (SEDDK) with the training centre SEGEM. Level 1 makes a trainee actuary, Level 2 an assistant actuary, and Level 3 with three years' experience an actuary. |
| Turkey | [Actuarial Society of Türkiye](https://www.aktuerlerdernegi.org/) | full | State exam | The society sets no exams that could be found. The title of actuary comes from the state exams run by the insurance regulator with SEGEM. |
| Uganda | The Actuarial Association of Uganda (TAAU) | — | Not found | A professional association formed in 2007. |
| Ukraine | [National Bank of Ukraine: authorisation of actuaries (NBU)](https://bank.gov.ua) | — | Mixed | To become a responsible actuary for life or non-life, a person qualifies by an actuarial or financial mathematics degree, full membership of a recognised association, or listed exams of the IFoA (CS1, CS2, CM1), SOA (P, FM, LTAM, STAM) or CAA Global (Modules 0 to 4). They must then pass the bank's test and an interview. |
| Ukraine | [Society of Actuaries of Ukraine (ТАУ)](https://www.actuary.in.ua) | associate | Not found | An associate member of the IAA. The right to act as a responsible actuary is granted by the National Bank of Ukraine. |
| United Kingdom | [CAA Global (Certified Actuarial Analyst) (CAA Global)](https://www.caa-global.org/) | — | Membership only | Closed. CAA Global was a joint venture of the IFoA and the SOA; the SOA's page says "The educational pathway to achieve the CAA qualification is now closed." People who already hold the CAA keep it through membership of the IFoA or the SOA. |
| United Kingdom | [Institute and Faculty of Actuaries (IFoA)](https://actuaries.org.uk/) | full | Own exams | Associates pass the seven Core Principles and three Core Practices subjects and meet professional-development and professionalism requirements. Fellows add two Specialist Principles and one Specialist Advanced subject. The banking subjects SP10 and SA10 are sat with the Actuarial Society of South Africa. |
| United States | [American Academy of Actuaries (the Academy)](https://actuary.org) | — | Another body's exams | Sets no exams. Since 16 October 2026 members need a recognised credential (its May 2026 list: FCIA, ACAS, FCAS, FIAI, FIA, EA, ASA, FSA), compliance with its Competency Framework including US law and professionalism, and three years' responsible experience, one of them in the US. |
| United States | [American Society of Enrolled Actuaries (ASEA)](https://www.asppa-net.org/asea/) | full | Another body's exams | Membership body within ASPPA for actuaries enrolled by the Joint Board; no exams of its own found. New members since 2020 are MSEA or FSEA; earlier members could keep MSPA or FSPA. FSEA has an Experience Track (15 years as an enrolled actuary) and an Education Track announced in October 2026. |
| United States | [Casualty Actuarial Society (CAS)](https://www.casact.org) | full | Own exams | Covered by the vault. |
| United States | [Conference of Consulting Actuaries (CCA)](https://www.ccactuaries.org) | full | Another body's exams | Membership body for consulting actuaries; members qualify through a credential from another body (SOA, CAS, enrolled actuary, or an accepted international equivalent). Fellows with an associate-level credential need six years of responsible work, three of them in consulting. |
| United States | [Joint Board for the Enrollment of Actuaries (JBEA)](https://www.irs.gov/tax-professionals/enrolled-actuaries) | — | State exam | Federal board that enrols actuaries for pension work under ERISA: EA-1, EA-2F and EA-2L plus responsible pension actuarial experience. EA-1 is waived for SOA Exam FM plus FAM and ALTAM (or LTAM, or MLC), for approved coursework, or for a mix of the two; both EA-2 segments must be passed within 10 years before applying. The Joint Board sets the exams jointly with the SOA and ASPPA, and the SOA does all exam administration (Prometric computer-based testing). |
| United States | [Society of Actuaries (SOA)](https://www.soa.org) | full | Own exams | Covered by the vault. |
| United States | [The Institutes](https://www.theinstitutes.org) | — | Membership only | US insurance education provider, not an actuarial body. Its only actuarial requirement is the three CAS Data and Insurance Series Courses, which it delivers for the CAS; they are already covered under the CAS. |
| Uzbekistan | [Actuarial qualification certificate (Uzbekistan)](https://lex.uz/docs/5170890) | — | State exam | A state exam for a certificate valid for five years: a 40-question test, then a paper of four theory questions and four practical problems. Both cover the same four subjects. No professional society was found. |
| Zambia | [Actuarial Society of Zambia (ASZ)](https://www.aszam.com) | associate | Another body's exams | Fellows and Associates must be fully qualified Fellows or qualified Associates of a recognised body that is a full IAA member. The society sets no exams; working students take a recognised body's exams. |
| Zimbabwe | [Actuarial Society of Zimbabwe (ASZ)](https://www.zimactuarialsociety.org.zw) | full | Not found | Represents actuaries and students in Zimbabwe; most of its members also belong to the IFoA or ASSA. It has been working on an Actuaries Bill to regulate the profession. |

## Where no body was found

| Country | What was found |
|---|---|
| Andorra | Searched briefly; no actuarial body found. |
| Angola | Searched briefly; no actuarial body found. |
| Bahrain | No local exam. The central bank accepts Fellows of the SOA, the IFoA, members of the American Academy of Actuaries, or similar. No Bahraini society was found. The rulebook page opened once and refused a later check (403). |
| Belarus | Searched briefly; no actuarial body found. |
| Bolivia | No body or register found |
| Botswana | Searched briefly; no actuarial body found. |
| Burkina Faso | Searched briefly; no actuarial body found. |
| Cambodia | No national actuarial society or actuarial exam was found. Only brief searches were made. A search result mentions a Cambodia Actuarial Working Group. |
| Congo | Searched briefly; no actuarial body found. |
| Cuba | No body found |
| Eswatini | Searched briefly; no actuarial body found. |
| Ethiopia | Searched briefly; no actuarial body found. |
| Gabon | Searched briefly; no actuarial body found. |
| Guatemala | No national body found; ACEA is regional |
| Honduras | Not assigned. The banking and insurance commission (CNBS) requires actuaries to register, per a search extract |
| Iraq | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| Jordan | No national society or exam was found. Search results say the central bank registers actuaries. The registration criteria were not found. |
| Kuwait | No national society or exam was found. Search results say the Insurance Regulatory Unit licenses actuaries. The licensing criteria were not found. |
| Kyrgyzstan | No society or exam was found. Search results say the state keeps a register of actuaries and sets qualification requirements. The requirements themselves were not found, so an exam cannot be ruled out. |
| Laos | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| Lesotho | Searched briefly; no actuarial body found. |
| Libya | Searched briefly; no actuarial body found. |
| Madagascar | Searched briefly; no actuarial body found. |
| Malawi | Searched briefly; no actuarial body found. |
| Mali | Searched briefly; no actuarial body found. |
| Monaco | Searched briefly; no actuarial body found. |
| Mozambique | Searched briefly; no actuarial body found. |
| Myanmar | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| Oman | No local exam was found. The regulator licenses actuarial firms and expects internationally recognised qualifications. Read in a law firm's summary; the list of accepted qualifications was not seen. |
| Peru | No body or actuary register found |
| Puerto Rico | No dedicated association found; US bodies apply |
| Qatar | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| Rwanda | Searched briefly; no actuarial body found. |
| Saudi Arabia | No local society or exam was found. Search results show the Financial Academy preparing candidates for SOA Exam P and IFoA CB1. The Insurance Authority's site could not be opened, so its actuary requirements are not recorded. |
| Syria | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| Tajikistan | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| Turkmenistan | No national actuarial society or actuarial exam was found. Only brief searches were made. |
| United Arab Emirates | No local exam. To register, an actuary needs a Fellowship, or an Associateship with two years' supervised experience, earned by passing an approved institute's exams. No Emirates actuarial association was found, nor the list of approved institutes. The rulebook page opened once and refused a later check (403). |
| Uruguay | No body found |
| Venezuela | No body found; the insurance law covers independent actuaries |
| Vietnam | No national society or exam was found. Appointed actuaries must be Fellows of a widely recognised foreign association. The state insurance certificate exams exclude actuarial work according to a summary of Circular 65/2019. An informal local group site could not be reached. |

## Every exam

### Responsible actuary qualification exam (Central Bank of Armenia) (Armenia)

Not confirmed: The exam page returned a server error, so the topics, format and language are not recorded.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | Qualification exam for the responsible actuary of an insurance company | Licence | exam | current |

### Actuaries Institute (Australia)

Papers: Past assignments and exam papers are for members, in the Canvas learning site.

Terms: Without written permission you may not "adapt, reproduce, store, distribute, print, display, perform, publish or create derivative works from any part of this website". Access is "only for your personal use".

Not confirmed: Syllabus PDFs were matched to subjects by their order on the page and tested, not read. PCAI was called Communication, Modelling and Professionalism (CMP) before Semester 2, 2026. The Institute also sells microcredentials, which are not listed here.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| CS1 | [Actuarial Statistics](https://www.actuaries.asn.au/learning/foundation-program) | Foundation Program | exam | current |
| CS2 | [Risk Modelling and Survival Analysis](https://www.actuaries.asn.au/learning/foundation-program) | Foundation Program | exam | current |
| CM1 | [Actuarial Mathematics for Modelling](https://www.actuaries.asn.au/learning/foundation-program) | Foundation Program | exam | current |
| CM2 | [Economic Modelling](https://www.actuaries.asn.au/learning/foundation-program) | Foundation Program | exam | current |
| CB1 | [Business Finance](https://www.actuaries.asn.au/learning/foundation-program) | Foundation Program | exam | current |
| CB2 | [Business Economics](https://www.actuaries.asn.au/learning/foundation-program) | Foundation Program | exam | current |
| ACC | [Actuarial Control Cycle](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-2093352434-61464) | Actuary Program | course | current |
| DSP | [Data Science Principles](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-2093352434-61465) | Actuary Program | course | current |
| ALM | [Asset Liability Management](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16378) | Actuary Program | exam | current |
| PCAI | [Professionalism, Communication and AI in Practice](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16669) | Actuary Program | exam | current |
| LIRV | [Life Insurance and Retirement Valuation](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16392) | Fellowship Program: Principles | exam | current |
| GIHV | [General Insurance and Health Valuation](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16389) | Fellowship Program: Principles | exam | current |
| BANK | [Banking](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16387) | Fellowship Program: Principles | exam | current |
| ERM | [Enterprise Risk Management](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16393) | Fellowship Program: Principles | exam | current |
| LIRPD | [Life Insurance and Retirement Product Development](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-2093352434-60855) | Fellowship Program: Principles | exam | current |
| GIHPPA | [General Insurance and Health Pricing and Portfolio Analytics](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-2093352434-60854) | Fellowship Program: Principles | exam | current |
| INV | [Investment](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16390) | Fellowship Program: Principles | exam | current |
| GIA | [General Insurance Applications](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16388) | Fellowship Program: Applications | exam | current |
| LIA | [Life Insurance Applications](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16391) | Fellowship Program: Applications | exam | current |
| SRA | [Superannuation and Retirement Applications](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16385) | Fellowship Program: Applications | exam | current |
| DSA | [Data Science Applications](https://content.actuaries.asn.au/resources/resource-ce6yyqn64sx3-786882053-16383) | Fellowship Program: Applications | exam | current |
| — | [Practical experience requirement](https://www.actuaries.asn.au/learning/practical-experience-requirement) | One year for Associate, one further year for Fellow | experience | current |

### Actuarial certificate exam (Central Bank of Azerbaijan) (Azerbaijan)

Not confirmed: The regulation could not be opened, so the subjects and exam language are not recorded.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | Actuarial certificate exam | Licence | exam | current |

### Insurance Supervisory Agency of the Federation of Bosnia and Herzegovina: certified actuary programme (Bosnia and Herzegovina)

Not confirmed: No syllabus or sample questions were found.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Statistika (Statistics)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Finansijska i aktuarska matematika (Financial and actuarial mathematics)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Modeli doživljenja (Survival models)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Stohastičko modeliranje i modeli rizika (Stochastic modelling and risk models)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Podaci, sistemi i mašinsko učenje (Data, systems and machine learning)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Aktuarsko upravljanje rizicima (Actuarial risk management)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Investiranje i upravljanje imovinom i obavezama (Investment and asset-liability management)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Aktuarstvo u praksi (životno, neživotno, zdravstveno i penziono osiguranje) (Actuarial work in practice (life, non-life, health and pension insurance))](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Modeliranje u praksi (životno, neživotno, zdravstveno i penziono osiguranje) (Modelling in practice (life, non-life, health and pension insurance))](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Ekonomija (Economics)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Finansijski sistemi i računovodstvo osiguranja (Financial systems and insurance accounting)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |
| — | [Pravo i profesionalizam osiguranja (Insurance law and professionalism)](https://www.ano.ba/dokumenti/novosti/Prijava%20Aktuarstvo%20DIGITALNA.pdf) | Certified actuary programme | exam | current |

### IBA (Brazil)

Papers: Papers for the editions from 2005 to 2026, nearly all with an official answer key, as free PDFs (two are ZIP files). Recent files hold the whole paper with the key. Answers only, no worked solutions.

Terms: Site footer: "IBA © 2020. Todos direitos reservados." No reuse terms found, and none on the papers checked (2024, 2025, 2026).

Not confirmed: Permission to reuse past questions. Individual archive files before 2024 were not opened.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| P1 | [Exame de Admissão, Prova 1: Gestão Atuarial, Probabilidade e Estatística, Modelagem Estatística (Admission exam, paper 1: Actuarial management, Probability and statistics, Statistical modelling)](https://atuarios.org.br/exame-de-admissao-miba/) | Exame de Admissão (day 1, 30 questions) | exam | current |
| P2 | [Exame de Admissão, Prova 2: Matemática Atuarial, Matemática Financeira, Contabilidade e Economia, Profissionalismo e Ética (Admission exam, paper 2: Actuarial mathematics, Financial mathematics, Accounting and economics, Professionalism and ethics)](https://atuarios.org.br/exame-de-admissao-miba/) | Exame de Admissão (day 2, 30 questions) | exam | current |

### BAS (Bulgaria)

Not confirmed: No open syllabus was found for M105, M108 or M109, no past papers, and no reuse terms.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| M101 | [Financial mathematics](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_M101_Financial-Mathematics.pdf) | Main exams | exam | current |
| M102 | [Probability and mathematical statistics](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_M102_Probabilities-and-Statistics.pdf) | Main exams | exam | current |
| M103 | [Statistical Methods](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_M103_Statistical-Methods.pdf) | Main exams | exam | current |
| M104 | [Modeling](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_M104_Modeling.pdf) | Main exams | exam | current |
| M105 | Actuarial mathematics | Main exams | exam | current |
| M106 | [Economics](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_M106_Economics.pdf) | Main exams | exam | current |
| M107 | [Finance and Financial reporting](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_M107_Finance-and-financial-reporting.pdf) | Main exams | exam | current |
| M108 | Investment and asset management | Main exams | exam | current |
| M109 | Professionalism | Main exams | professionalism | current |
| M110 | [Actuarial risk management](http://actuarybg.org/wp-content/uploads/2021/11/Syllabus_M110_EnterpriseRiskManagement.pdf) | Main exams | exam | current |
| P101 | [Принципи и практики на пенсионното осигуряване (Principles and practices of pension insurance)](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_P101_Pension-insurance.pdf) | Professional exams | exam | current |
| P102 | [Принципи и практики на общото застраховане (Principles and practices of general insurance)](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_P102_General-insurance.pdf) | Professional exams | exam | current |
| P103 | [Принципи и практики на животозастраховането (Principles and practices of life insurance)](http://actuarybg.org/wp-content/uploads/2019/01/Syllabus_P103_Life-insurance.pdf) | Professional exams | exam | current |

### FSC (Bulgaria)

Not confirmed: The last session listed is October 2022. No past questions were found.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Базов модул: Актюерски принципи и практики в застраховането, пенсионното осигуряване и инвестициите (Base module: Actuarial principles and practices in insurance, pension insurance and investments)](https://www.fsc.bg/zastrahovatelna-deynost/izpiti-za-pravosposobnost/izpiti-za-aktyueri/) | Base module | exam | current |
| — | [Животозастраховане (Life insurance)](https://www.fsc.bg/zastrahovatelna-deynost/izpiti-za-pravosposobnost/izpiti-za-aktyueri/) | Specialised module | exam | current |
| — | [Рискови модели и общо застраховане (Risk models and general insurance)](https://www.fsc.bg/zastrahovatelna-deynost/izpiti-za-pravosposobnost/izpiti-za-aktyueri/) | Specialised module | exam | current |
| — | [Пенсионно осигуряване (Pension insurance)](https://www.fsc.bg/zastrahovatelna-deynost/izpiti-za-pravosposobnost/izpiti-za-aktyueri/) | Specialised module | exam | current |

### CIA

29 requirements, in `scripts/exam_catalog.json`.

### CAA (China)

Papers: No past or sample paper found on the exam pages (exam documents, syllabuses, notices). Before each sitting a mock system opens for a few weeks to show how the computer test works.

Not confirmed: The 9 subjects marked "announced" are in the 2023 regulation but have no syllabus on the CAA site, and no evidence was found that they have been sat (the 2026 timetable is an image that did not load). Foreign exams can be credited (there is an application form, which names the CAS as its example), but no table of which exams count was found. No terms of reuse were found beyond a copyright line. English subject names are our translations.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [概率论与数理统计 (Probability Theory and Mathematical Statistics)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e8488d15f0586) | Associate actuary (准精算师) | exam | current |
| — | [经济金融综合 (Economics and Finance (combined))](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e849b9f18058e) | Associate actuary (准精算师) | exam | current |
| — | [精算数学 (Actuarial Mathematics)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84a34a3a05a2) | Associate actuary (准精算师) | exam | current |
| — | [精算模型与数据分析 (Actuarial Models and Data Analysis)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84aa317305b5) | Associate actuary (准精算师) | exam | current |
| — | [精算风险管理 (Actuarial Risk Management)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84aeb22705c2) | Associate actuary (准精算师) | exam | current |
| — | [资产负债管理与价值评估 (Asset-Liability Management and Valuation)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd0190cb7f93c90896) | Fellow actuary (正精算师): common subject | exam | current |
| — | [寿险产品开发与管理 (Life Insurance Product Development and Management)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84b5533305cf) | Fellow actuary (正精算师): life | exam | current |
| — | [寿险精算评估实务 (Life Insurance Actuarial Valuation Practice)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84b8140105d3) | Fellow actuary (正精算师): life | exam | current |
| — | [非寿险定价 (Non-Life Insurance Pricing)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84b8c7d605d7) | Fellow actuary (正精算师): non-life | exam | current |
| — | [非寿险精算评估 (Non-Life Insurance Actuarial Valuation)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84b97a7d05db) | Fellow actuary (正精算师): non-life | exam | current |
| — | [健康保险精算实务 (Health Insurance Actuarial Practice)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd0190cb81abec0898) | Fellow actuary (正精算师): health | exam | current |
| — | [健康保险实务 (Health Insurance Practice)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd0190cb833983089c) | Fellow actuary (正精算师): health | exam | current |
| — | [财务管理 (Financial Management)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd0190cb7d13a80891) | Fellow actuary (正精算师): life, non-life, health, and social insurance and pensions | exam | current |
| — | [投资学 (Investments)](https://www.e-caa.org.cn/systemNews/show/8a7dccc18a0ed8bd018e84ba2ca505df) | Fellow actuary (正精算师): asset management | exam | current |
| — | 养老金计划 (Pension Plans) | Fellow actuary (正精算师): social insurance and pensions | exam | announced |
| — | 社会保险精算 (Social Insurance Actuarial Science) | Fellow actuary (正精算师): social insurance and pensions | exam | announced |
| — | 金融风险管理基础 (Foundations of Financial Risk Management) | Fellow actuary (正精算师): financial risk management | exam | announced |
| — | 风险管理与计量 (Risk Management and Measurement) | Fellow actuary (正精算师): financial risk management, and asset management | exam | announced |
| — | 风险管理法规与实践 (Risk Management Regulation and Practice) | Fellow actuary (正精算师): financial risk management | exam | announced |
| — | 金融工程与量化投资 (Financial Engineering and Quantitative Investment) | Fellow actuary (正精算师): asset management | exam | announced |
| — | 数据科学综合 (Data Science (comprehensive)) | Fellow actuary (正精算师): data science | exam | announced |
| — | 数据分析基础 (Foundations of Data Analysis) | Fellow actuary (正精算师): data science | exam | announced |
| — | 数据分析实践 (Data Analysis in Practice) | Fellow actuary (正精算师): data science | exam | announced |
| — | [法律和监管规定教育 (Law and regulation education)](https://www.e-caa.org.cn/systemNews/show/8a7dccc1a0255f5601a23132f04301a5) | Associate actuary (准精算师) | course | current |
| — | [职业道德教育 (Professional ethics education)](https://www.e-caa.org.cn/systemNews/show/8a7dccc1a0255f5601a23132f04301a5) | Associate and fellow | professionalism | current |

### AICT (Chinese Taipei (Taiwan))

Papers: 6GA3 and 6GB3 only: spring and autumn from 2015 to 2026, questions with answers, free PDFs in Chinese. Nothing for the other subjects.

Not confirmed: The subjects are all listed as current, but only some are known to be held now: 6GA3 and 6GB3 twice a year, and 7G4, 9GA4 and 9GB4 in 2026 as courses with a test. The last life sitting on the site is spring 2016, and no sitting of 1G3 to 5G3 or the pension papers was seen. What happens to the non-life exams after 2027 was not found. The site carries only a copyright line, with no terms of reuse. Its English pages for the subjects are empty, so the English names are our translations.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| 1A | [基礎數學：微積分，或然率 (Basic Mathematics: calculus and probability)](https://www.airc.org.tw/exam/201) | Associate, life (AAICT/Life) | exam | current |
| 1B | [基礎數學：複利數學 (Basic Mathematics: theory of interest)](https://www.airc.org.tw/exam/201) | Associate, life (AAICT/Life); also pension | exam | current |
| 2 | [數理統計、危險理論 (Mathematical Statistics; Risk Theory)](https://www.airc.org.tw/exam/201) | Associate, life (AAICT/Life) | exam | current |
| 3L | [保險理論(1) (Insurance Theory (1))](https://www.airc.org.tw/exam/201) | Associate, life (AAICT/Life) | exam | current |
| 4L | [保險數學(1) (Insurance Mathematics (1))](https://www.airc.org.tw/exam/201) | Associate, life (AAICT/Life); also pension | exam | current |
| 7L | [保險數學(2)、退休金數學 (Insurance Mathematics (2); Pension Mathematics)](https://www.airc.org.tw/exam/201) | Associate, life (AAICT/Life) | exam | current |
| 5L | [保險理論(2) (Insurance Theory (2))](https://www.airc.org.tw/exam/201) | Fellow, life (FAICT/Life) | exam | current |
| 6L | [保險會計 (Insurance Accounting)](https://www.airc.org.tw/exam/201) | Fellow, life (FAICT/Life) | exam | current |
| 8L | [保險經營 (Insurance Management)](https://www.airc.org.tw/exam/201) | Fellow, life (FAICT/Life) | exam | current |
| — | [精算實務處理準則及會計實務（壽險類） (Actuarial Standards of Practice and Accounting Practice (life))](https://www.airc.org.tw/exam/201) | Fellow, life (FAICT/Life) | exam | current |
| — | [保險法規與紀律規範（壽險類） (Insurance Regulation and Professional Discipline (life))](https://www.airc.org.tw/exam/201) | Fellow, life (FAICT/Life) | exam | current |
| 1G3 | [機率學 (Probability)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 2G3 | [財務數學、經濟學、會計學與金融學 (Financial Mathematics; Economics; Accounting and Finance)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 3G3 | [資料與分析導論、財產和意外傷害預測分析 (Introduction to Data and Analytics; Property and Casualty Predictive Analytics)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 4G3 | [現代精算統計 (Modern Actuarial Statistics)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 5G3 | [費率釐訂與理賠負債估計之基本技巧、風險管理與產險實務 (Basic Techniques for Ratemaking and Estimating Claim Liabilities; Risk Management and Non-Life Insurance Practice)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 6GA3 | [精算實務處理準則及會計實務 (Actuarial Standards of Practice and Accounting Practice)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 6GB3 | [保險法規與紀律規範 (Insurance Regulation and Professional Discipline)](https://www.airc.org.tw/exam/202) | Associate, non-life (AAICT/Non-Life) | exam | current |
| 7G4 | [保單負債估計 (Estimation of Policy Liabilities)](https://www.airc.org.tw/exam/202) | Fellow, non-life (FAICT/Non-Life), required | exam | current |
| 8G4 | [高等費率釐訂 (Advanced Ratemaking)](https://www.airc.org.tw/exam/202) | Fellow, non-life (FAICT/Non-Life) | exam | current |
| 9GA4 | [再保定價、巨災風險管理與費率釐訂 (Reinsurance Pricing; Catastrophe Risk Management and Ratemaking)](https://www.airc.org.tw/exam/202) | Fellow, non-life (FAICT/Non-Life) | exam | current |
| 9GB4 | [企業風險管理 (Enterprise Risk Management)](https://www.airc.org.tw/exam/202) | Fellow, non-life (FAICT/Non-Life) | exam | current |
| 7P | [退休金數學 (Pension Mathematics)](https://www.airc.org.tw/exam/203) | Pension | exam | current |
| 6P | [退休金會計 (Pension Accounting)](https://www.airc.org.tw/exam/203) | Pension | exam | current |
| — | [職業道德課程 (Professional ethics course)](https://www.airc.org.tw/page/107) | Associate and fellow | professionalism | current |
| SP9 | [SP9考試（IFoA） (The IFoA's SP9 exam, sat through the institute)](https://www.airc.org.tw/exam/402) | CERA (optional) | exam | current |
| — | [CERA研討會 (Two-day CERA seminar)](https://www.airc.org.tw/exam/405) | CERA (optional) | course | current |

### HANFA (Croatia)

Not confirmed: HANFA's own exam page refused automated requests, so sitting dates, reading lists and sample questions were not checked.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Vjerojatnost i matematička statistika (Probability and mathematical statistics)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Financijska matematika (Financial mathematics)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Stohastičko modeliranje (Stochastic modelling)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Ekonomija (Economics)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Modeli doživljenja (Survival models)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Aktuarska matematika I (Actuarial mathematics I)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Aktuarska matematika II (Actuarial mathematics II)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Investiranje i upravljanje imovinom (Investment and asset management)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Životno osiguranje (Life insurance)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Neživotno osiguranje (Non-life insurance)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Mirovinsko osiguranje (Pension insurance)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Zdravstveno osiguranje (Health insurance)](https://www.zakon.hr/cms.htm?id=539887) | University of Zagreb study | exam | current |
| — | [Praksa osiguranja i mirovinskog osiguranja u Republici Hrvatskoj (Insurance and pension insurance practice in Croatia)](https://www.zakon.hr/cms.htm?id=539887) | Additional exams | exam | current |
| — | [Profesionalizam aktuarske struke (Professionalism of the actuarial profession)](https://www.zakon.hr/cms.htm?id=539887) | Additional exams | professionalism | current |
| — | [Pravo osiguranja i mirovinskog osiguranja u Republici Hrvatskoj (Insurance and pension insurance law in Croatia)](https://www.zakon.hr/cms.htm?id=539887) | Additional exams | exam | current |
| — | [Računovodstvo osiguranja i mirovinskog osiguranja u Republici Hrvatskoj (Insurance and pension insurance accounting in Croatia)](https://www.zakon.hr/cms.htm?id=539887) | Additional exams | exam | current |
| — | [Aktuarsko modeliranje i upravljanje rizicima (Actuarial modelling and risk management)](https://www.zakon.hr/cms.htm?id=539887) | Additional exams | exam | current |
| — | [Podaci i sustavi (Data and systems)](https://www.zakon.hr/cms.htm?id=539887) | Additional exams | exam | current |

### FRA (Egypt)

Not confirmed: No syllabus, format, language or sample for the test was found. The decree names conditions in Arabic; the English here is our translation. The FRA site shows a robot check to some tools, so its links may not open by script.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [الاختبار الذي تعقده الهيئة (Test held by the Authority)](https://fra.gov.eg/wp-content/uploads/2026/04/alamiria_2026_56.pdf) | Registration of actuarial experts | exam | current |

### EAA (Europe)

Papers: No papers on its site; the DAV publishes the matching papers in German.

Terms: "The contents of actuarial-academy.com/ are - unless otherwise stated - protected by copyright."

Not confirmed: The CERA modules are listed under dav, which sets the exams. Ownership is inferred from the four associations shown on its site (Germany, the Netherlands, Switzerland, Austria).

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Actuarial Data Science Basic](https://actuarial-academy.com/en/qualifications/eaa-certificate-in-actuarial-data-science/) | EAA Certificate in Actuarial Data Science | exam | current |
| — | [Actuarial Data Science Advanced](https://actuarial-academy.com/en/qualifications/eaa-certificate-in-actuarial-data-science/) | EAA Certificate in Actuarial Data Science | exam | current |
| — | [Actuarial Data Science Immersion](https://actuarial-academy.com/en/qualifications/eaa-certificate-in-actuarial-data-science/) | EAA Certificate in Actuarial Data Science | project | current |
| — | [Actuarial Data Science Completion](https://actuarial-academy.com/en/qualifications/eaa-certificate-in-actuarial-data-science/) | EAA Certificate in Actuarial Data Science | project | current |

### SHV (Finland)

Papers: All four subjects, 2015 to 2026, with model answers, in Finnish. The November 2026 applications paper is listed without a link.

Not confirmed: No reuse terms were found. The pages are hosted by the Actuarial Society; the ministry's own page was not read. The English name is a translation.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Vakuutuslainsäädäntö (Insurance legislation)](https://www.actuary.fi/uutiset/tapahtumat/vakuutuslainsaadanto-2026/Vakuutuslainsaadanto_-tentti_tutkintovaatimukset_vuodelle_2026.pdf) | Board exam (once a year) | exam | current |
| — | [Kirjanpito ja laskentatoimi (Bookkeeping and accounting)](https://www.actuary.fi/uutiset/tapahtumat/kirjanpito-ja-laskentatoimi-2026/Kirjanpito_ja_laskentatoimi-tentin_tenttivaatimukset_vuodelle_2026.pdf) | Board exam (once a year) | exam | current |
| — | [Vakavaraisuus (Solvency)](https://www.actuary.fi/uutiset/tapahtumat/vakavaraisuus-2026/Vakavaraisuus_-tentin_vaatimukset_2026.pdf) | Board exam (once a year) | exam | current |
| — | [Vakuutusmatematiikan sovellukset (Applications of insurance mathematics)](https://www.actuary.fi/uutiset/tapahtumat/vakuutusmatematiikan-sovellukset-2026/Vakuutusmatematiikan_sovellukset_-tentin_tutkintovaatimukset_2026.pdf) | Board exam (once a year) | exam | current |
| — | Harjoitustyö (Written project of up to 20 pages, with an oral presentation) | SHV requirement | project | current |
| — | Työkokemus (Three years of practice) | SHV requirement | experience | current |

### IA (France)

Papers: Only the multiple-choice selection test for the Certificat d'Expertise Actuarielle: 2023, 2024 and 2025 papers, without solutions, on the site of its training arm, Institut du Risk Management.

Terms: "Aucune exploitation commerciale, reproduction, … partielle ou intégrale des éléments de ce site ne pourra en être faite sans l'accord préalable et écrit de l'Institut des actuaires."

Not confirmed: How the Institute awards CERA, and whether CERA modules are open: no page with the details was found. The CEA's own internal module exams were not seen. A separate university entrance competition (BECEAS, ceas.fr) is an admission test, not an Institute exam.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| CEA | [Certificat d'Expertise Actuarielle: test de sélection (QCM) (Selection test: a three-hour online multiple-choice paper in life and non-life insurance mathematics, basic financial mathematics, and statistics and data analysis)](https://www.institut-du-risk-management.fr/les-formations/formations-longues/certificat-dexpertise-actuarielle/) | Entry to the working professionals' route | exam | current |
| CEA | [Certificat d'Expertise Actuarielle (Certificate of Actuarial Expertise)](https://www.institut-du-risk-management.fr/les-formations/formations-longues/certificat-dexpertise-actuarielle/) | Working professionals' route | course | current |
| — | Mémoire d'actuariat (Actuarial thesis, defended before the Institute's jury) | Required for Actuaire Associé | project | current |
| — | Formation au professionnalisme (Professionalism training (e-learning)) | Required for Actuaire Qualifié | professionalism | current |
| — | Expérience professionnelle (Three years of professional experience) | Required for Actuaire Qualifié | experience | current |

### AAFA (Georgia)

Papers: A file of sample exam problems for the basic life and pension course is open.

Not confirmed: Whether exams are being held now, and the exact list of papers, were not confirmed.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Actuarial accounting basic course in life and pension insurance](https://aafa.ge/en/education/) | Basic | course | current |
| — | [Actuarial accounting basic course in non-life insurance](https://aafa.ge/en/education/) | Basic | course | current |
| — | [Actuarial accounting advanced course in life and pension insurance](https://aafa.ge/en/education/) | Advanced | course | current |
| — | [Actuarial accounting advanced course in non-life insurance](https://aafa.ge/en/education/) | Advanced | course | current |
| — | [Life and Pension Insurance Actuary certification, category B](https://aafa.ge/sertiphitsireba/) | Certification | exam | current |
| — | [General Insurance Actuary certification, category B](https://aafa.ge/sertiphitsireba/) | Certification | exam | current |
| — | [Life and Pension Insurance Actuary certification, category A](https://aafa.ge/sertiphitsireba/) | Certification | exam | current |
| — | [General Insurance Actuary certification, category A](https://aafa.ge/sertiphitsireba/) | Certification | exam | current |

### DAV (Germany)

Papers: German PDFs with model answers on the public page: foundation and specialist subjects from about 2021 to 2026; new 2026 subjects have a sample exam and a 2026 paper. CERA C and D 2018-2026, CADS Immersion 2022-2026 and Completion 2021-2025, with solutions, are on the CERA and CADS pages.

Terms: "– soweit nicht abweichend angegeben – urheberrechtlich geschützt" (protected by copyright unless stated otherwise)

Not confirmed: Whether past papers may be reused beyond the general copyright notice. Foundation and specialist exams are taken to be in German from the published papers. CADS Basic and Advanced use the same learning objectives as the specialist data science subject, and the CERA page credits Enterprise Risk Management 1/2 as modules A/B, so these may be the same papers.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Economic and Legal Environment](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_GW_PO_6_ab_1.1.26.pdf) | Foundation (Grundwissen), Examination Regulations 6 | exam | current |
| — | [Applied Stochastics](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_GW_PO_6_ab_1.1.26.pdf) | Foundation (Grundwissen), Examination Regulations 6 | exam | current |
| — | [Data Science and Artificial Intelligence](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_GW_PO_6_ab_1.1.26.pdf) | Foundation (Grundwissen), Examination Regulations 6 | exam | current |
| — | [Financial Mathematics and Risk Assessment](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_GW_PO_6_ab_1.1.26.pdf) | Foundation (Grundwissen), Examination Regulations 6 | exam | current |
| — | [Actuarial Mathematics](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_GW_PO_6_ab_1.1.26.pdf) | Foundation (Grundwissen), Examination Regulations 6 | exam | current |
| — | [Accounting, ERM, and Modelling](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_GW_PO_6_ab_1.1.26.pdf) | Foundation (Grundwissen), Examination Regulations 6 | exam | current |
| — | Professionalism | Foundation: mandatory seminar without exam | professionalism | current |
| — | Communication | Foundation: mandatory seminar without exam | professionalism | current |
| — | Modelling and ERM | Foundation, Examination Regulations 5 (offered until 2030) | exam | retiring |
| — | Corporate Management | Foundation, Examination Regulations 5 (offered until 2030) | exam | retiring |
| — | [Actuarial Data Science 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_ADS_05_Fassung_09-2023.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Actuarial Data Science 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_ADS_05_Fassung_09-2023.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Home Savings 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Bausparen_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Home Savings 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Bausparen_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Enterprise Risk Management 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/2019_CERA_New_Syllabus.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Enterprise Risk Management 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/2019_CERA_New_Syllabus.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Investment and Financial Mathematics 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Finanzmathematik_und_Investment_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Investment and Financial Mathematics 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Finanzmathematik_und_Investment_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Health Insurance 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Krankenversicherung_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Health Insurance 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Krankenversicherung_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Life Insurance 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Lebensversicherung_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Life Insurance 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Lebensversicherung_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Pensions 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Pensionen_1_2_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Pensions 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Pensionen_1_2_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Accounting 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_SW_Rechnungslegung_1_und_2_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Accounting 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_SW_Rechnungslegung_1_und_2_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Property and Casualty Insurance 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Schadenversicherung_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| — | [Property and Casualty Insurance 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Schadenversicherung_Fassung_2026.pdf) | Specialist (Spezialwissen): both modules of one chosen specialisation | exam | current |
| CERA A | [CERA Module A: Quantitative Methods of ERM](https://actuarial-academy.com/en/qualifications/cera/) | CERA (additional qualification) | exam | current |
| CERA B | [CERA Module B: Taxonomy, Modelling and Mitigation of Risks](https://actuarial-academy.com/en/qualifications/cera/) | CERA (additional qualification) | exam | current |
| CERA C | [CERA Module C: Processes in ERM](https://actuarial-academy.com/en/qualifications/cera/) | CERA (additional qualification) | exam | current |
| CERA D | [CERA Module D: ERM – Economic Capital](https://actuarial-academy.com/en/qualifications/cera/) | CERA (additional qualification) | exam | current |
| — | [Actuarial Data Science Basic](https://aktuar.de/de/ueber-uns/qualifizierung/cads-ausbildung/) | CADS (additional qualification) | exam | current |
| — | [Actuarial Data Science Advanced](https://aktuar.de/de/ueber-uns/qualifizierung/cads-ausbildung/) | CADS (additional qualification) | exam | current |
| — | [Actuarial Data Science Immersion](https://aktuar.de/de/ueber-uns/qualifizierung/cads-ausbildung/) | CADS (additional qualification) | project | current |
| — | [Actuarial Data Science Completion](https://aktuar.de/de/ueber-uns/qualifizierung/cads-ausbildung/) | CADS (additional qualification) | project | current |
| — | [Berufspraxis (Professional experience)](https://aktuar.de/content/PDF/Regularien/2023-01-01-DAV-IVS-Berufspraxisordnung.pdf) | Membership requirement | experience | current |

### IVS (Germany)

Papers: Pensions 3 from 2018 to 2026 and Pensions 4 from 2018 to 2025, with solutions, in German. Pensions 1 and 2 are on the DAV page.

Terms: "– soweit nicht abweichend angegeben – urheberrechtlich geschützt" (protected by copyright unless stated otherwise)

Not confirmed: Exact wording of the title awarded and the names of the four seminars.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Pensions 1](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Pensionen_1_Fassung_2022.pdf) | IVS examination (credited from the DAV specialisation) | exam | current |
| — | [Pensions 2](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Pensionen_2_Fassung_2024.pdf) | IVS examination (credited from the DAV specialisation) | exam | current |
| — | [Pensions 3](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Pensionen_3_Fassung_2022.pdf) | IVS examination | exam | current |
| — | [Pensions 4](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Lernziele/Lernziele_Spezialwissen_Pensionen_4_Fassung_2022.pdf) | IVS examination | exam | current |
| — | [Four mandatory seminars](https://aktuar.de/content/PDF/Ausbildung_Pr%C3%BCfung/Pr%C3%BCfungsordnungen/ENG_2026-01-01-DAV-IVS-PO6.pdf) | IVS examination | course | current |

### ASG (Ghana)

Papers: L2-FM and L1-AFR papers for 2023 and 2024 open, with solutions for most sittings 2020-2024. Links for L1-PAS, L1-AE and L2-RSS return 404. The papers are not ASG's own: the 2024 S1 FM paper is ASSA's A211, and the 2024 S1 AFR paper is the IFoA's CB1, marked (c) Institute and Faculty of Actuaries.

Not confirmed: No copyright or reuse notice found. The newest syllabi, papers and timetable on the site are for 2025, so the 2026-2027 offer is not confirmed. How Level 3 is assessed is not stated.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| L1-PAS | [Probability & Actuarial Statistics](https://asg.org.gh/Past-Questions/Syllabus/ASG%20L1-PAS%20Probability%20%26%20Actuarial%20Stats%202025.pdf) | Level 1 | exam | current |
| L1-AE | [Actuarial Economics](https://asg.org.gh/Past-Questions/Syllabus/ASG%20L1-AE%20Actuarial%20Economic%202025.pdf) | Level 1 | exam | current |
| L1-AFR | [Actuarial Financial Reporting](https://asg.org.gh/Past-Questions/Syllabus/ASG%20L1-AFR%20Actuarial%20Financial%20Reporting%202025.pdf) | Level 1 | exam | current |
| L2-FM | [Financial Mathematics](https://asg.org.gh/Past-Questions/Syllabus/ASG%20L2-FM%20Financial%20Mathematics%202025.pdf) | Level 2 | exam | current |
| L2-RSS | [Risk & Survival Statistics](https://asg.org.gh/Past-Questions/Syllabus/ASG%20L2-RSS%20Risk%20%26%20Survival%20Statistics%202025.pdf) | Level 2 | exam | current |
| C | Contingencies | Level 3 (ASG-GIC Actuarial Programme) | course | current |
| Com | Communications | Level 3 (ASG-GIC Actuarial Programme) | course | current |
| LRFE | Loss Reserving & Financial Engineering | Level 3 (ASG-GIC Actuarial Programme) | course | current |
| ARM | Actuarial Risk Management | Level 3 (ASG-GIC Actuarial Programme) | course | current |
| LER | Legal Environment & Regulation | Level 3 (ASG-GIC Actuarial Programme) | course | current |
| N1 | Modelling Fundamentals | Level 4 - Normative Skills | module | current |
| N2 | Model Documentation, Analysis & Reporting | Level 4 - Normative Skills | module | current |
| N3 | General Practice | Level 4 - Normative Skills | module | current |
| — | Professionalism Seminar | Level 4 - Normative Skills | professionalism | current |
| WBL | Work-Based Learning | Level 4 - Normative Skills | experience | current |
| — | Fellowship Exam of ASSA | Level 4 - Fellowship Pathway | exam | current |

### HAS (Greece)

Papers: All ten subjects, with papers from 2001 to February 2026 (the years differ by subject). Morning multiple-choice papers often have published answers; afternoon papers do not.

Terms: Πνευματικά δικαιώματα Actuaries © 2018 Με επιφύλαξη κάθε νόμιμου δικαιώματος.

Not confirmed: The separate copyright page the terms refer to was not found, so the conditions for reusing the papers are not settled.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| Αα | [Αρχές Οικονομίας & Χρηματοοικονομικά Μαθηματικά (Principles of Economics and Financial Mathematics)](https://www.actuaries.org.gr/images/ΕK_Αα_03.pdf) | A subjects (all six) | exam | current |
| Αβ | [Αρχές Αναλογιστικής Προτυποποίησης, Κατασκευή & Αξιολόγηση Αναλογιστικών Προτύπων (Principles of Actuarial Modelling, Construction and Evaluation of Actuarial Models)](https://www.actuaries.org.gr/images/ΕK_Αβ_03.pdf) | A subjects (all six) | exam | current |
| Αγ | [Αναλογιστικά Πρότυπα Συμβάντων Ζωής & Θανάτου (Actuarial Models of Life and Death Contingencies)](https://www.actuaries.org.gr/images/ΕK_Αγ_03.pdf) | A subjects (all six) | exam | current |
| Αδ | [Αναλογιστικά Πρότυπα Επιβίωσης (Actuarial Survival Models)](https://www.actuaries.org.gr/images/ΕK_Αδ_03.pdf) | A subjects (all six) | exam | current |
| Αε | [Χρηματοοικονομικά Πρότυπα (Financial Models)](https://www.actuaries.org.gr/images/ΕK_Αε_03.pdf) | A subjects (all six) | exam | current |
| Αστ | [Ποσοτικοποίηση & Αναλογιστική Διαχείριση των Κινδύνων & Φερεγγυότητα (Quantification and Actuarial Management of Risks, and Solvency)](https://www.actuaries.org.gr/images/ΕK_Αστ_03.pdf) | A subjects (all six) | exam | current |
| Βα | [Συνταξιοδοτικά Σχήματα & Κοινωνική Ασφάλιση (Pension Schemes and Social Insurance)](https://www.actuaries.org.gr/images/ΕK_Βα_03.pdf) | B subjects (two of four) | exam | current |
| Ββ | [Ασφαλίσεις Ζωής (Life Insurance)](https://www.actuaries.org.gr/images/ΕK_Ββ_03.pdf) | B subjects (two of four) | exam | current |
| Βγ | [Ασφαλίσεις κατά Ζημιών (Non-life Insurance)](https://www.actuaries.org.gr/images/ΕK_Βγ_03.pdf) | B subjects (two of four) | exam | current |
| Βδ | [Ασφαλίσεις Υγείας (Health Insurance)](https://www.actuaries.org.gr/images/ΕK_Βδ_03.pdf) | B subjects (two of four) | exam | current |

### ASHK (Hong Kong)

Papers: Free sample question booklets with answers for all three papers (2025 editions). They state that they are not past papers. Study guides for 2026 are free too.

Terms: "User is granted a limited permission to print, download, and use the information contained in the website for non-commercial, personal, or educational purposes only. No other reproduction, redistribution and transmission are allowed without the written permission of the ASHK."

Not confirmed: The certificate page still says "one of the three Elective papers"; the 2026 brochure, syllabus and sample papers have two. Exam questions are confidential under the exam regulations.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Core Paper](https://www.actuaries.org.hk/storage/download/2026%20ASHK%20Exam%20Syllabus_Final.pdf) | ASHK Certificate | exam | current |
| — | [Life Insurance Paper (elective)](https://www.actuaries.org.hk/storage/download/2026%20ASHK%20Exam%20Syllabus_Final.pdf) | ASHK Certificate | exam | current |
| — | [General Insurance Paper (elective)](https://www.actuaries.org.hk/storage/download/2026%20ASHK%20Exam%20Syllabus_Final.pdf) | ASHK Certificate | exam | current |

### IAI (India)

Papers: The archive's menu runs from June 2005 to November 2026: the 2019 curriculum (CS, CM, CB, CP, SP, SA) and the older CT, CA, ST and SA series. The November 2026 papers cover every current subject, with no solutions posted yet; The May 2026 set has solutions for every subject. CB3 starts in November 2024 and SP9 in May 2024. CS1B, CS2B, CM1B, CM2B and CP2 papers are zip files. ACET papers and solutions run from May 2016 to December 2026 at https://actuariesindia.org/question-papers-solutions. Use the address without www: the www one was reported to fail its certificate check, though it answered normally through the proxy used here.

Terms: "All contents of the IAI: The Institute of Actuaries of India Web Site is: Copyright @ IAI, 2007. All rights Reserved and/or its suppliers. All rights reserved." No licence to reuse papers was found.

Not confirmed: CS3 starts with the May 2027 exams and the merged CP3 with the November 2027 exams; the policy says further subjects (banking, ESG, climate risk) may follow around November 2028. The archive menus show which years and subjects exist, but not every year was checked for every subject. CERA through the IAI also needs an enterprise risk management seminar run by the IFoA or the Australian institute.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| ACET | [Actuarial Common Entrance Test](https://actuariesindia.org/acet-exam-structure) | Entrance | exam | current |
| CS1 | [Actuarial Statistics](https://actuariesindia.org/sites/default/files/inline-files/IAI-CS1-Syllabus-2026.pdf) | Core Principles | exam | current |
| CS2 | [Risk Modeling and Survival Analysis](https://actuariesindia.org/sites/default/files/inline-files/IAI-CS2-Syllabus-2026.pdf) | Core Principles | exam | current |
| CS3 | [Data Science: Tools, Techniques and Applications](https://actuariesindia.org/sites/default/files/2026-11/Syllabus%20of%20CS3_Data%20Science-%20Tools%2C%20Techniques%20and%20Applications.pdf) | Core Principles | exam | announced |
| CM1 | [Actuarial Mathematics for Modelling](https://actuariesindia.org/sites/default/files/inline-files/IAI-CM1-Syllabus_2026.pdf) | Core Principles | exam | current |
| CM2 | [Economic Modelling](https://actuariesindia.org/sites/default/files/inline-files/IAI-CM2-Syllabus-2026.pdf) | Core Principles | exam | current |
| CB1 | [Business Finance](https://actuariesindia.org/sites/default/files/inline-files/IAI-CB1-Syllabus-2026.pdf) | Core Principles | exam | current |
| CB2 | [Business Economics](https://actuariesindia.org/sites/default/files/inline-files/IAI-CB2-Syllabus_2026.pdf) | Core Principles | exam | current |
| CB3 | [Business Management](https://actuariesindia.org/sites/default/files/inline-files/IAI-CB3-Syllabus_2026.pdf) | Core Principles | exam | retiring |
| CP1 | [Actuarial Practice](https://actuariesindia.org/sites/default/files/inline-files/IAI-CP1-Syllabus-2026.pdf) | Core Practices | exam | current |
| CP2 | [Modelling Practice](https://actuariesindia.org/sites/default/files/inline-files/IAI-CP2-Syllabus-2026.pdf) | Core Practices | exam | current |
| CP3 | [Communications Practice](https://actuariesindia.org/sites/default/files/inline-files/IAI-CP3-Syllabus-2026.pdf) | Core Practices | exam | retiring |
| CP3 | [Strategic Management and Communication](https://actuariesindia.org/education-policy-2026) | Core Practices | exam | announced |
| SP1 | [Health and Care](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP1-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP2 | [Life Insurance](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP2-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP4 | [Pension and Other Benefits](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP4-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP5 | [Investment and Finance](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP5-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP6 | [Financial Derivatives](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP6-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP7 | [General Insurance Reserving and Capital Modelling](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP7-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP8 | [General Insurance - Pricing](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP8-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SP9 | [Enterprise Risk Management](https://actuariesindia.org/sites/default/files/inline-files/IAI-SP9-Syllabus_2026.pdf) | Specialist Principles | exam | current |
| SA1 | [Health and Care](https://actuariesindia.org/sites/default/files/inline-files/IAI_SA1-Syllabus-2026.pdf) | Specialist Advanced | exam | current |
| SA2 | [Life Insurance](https://actuariesindia.org/sites/default/files/inline-files/SA2_Syllabus-2026.pdf) | Specialist Advanced | exam | current |
| SA3 | [General Insurance](https://actuariesindia.org/sites/default/files/inline-files/IAI_SA3_Syllabus-2026.pdf) | Specialist Advanced | exam | current |
| SA4 | [Pension and Other Benefits](https://actuariesindia.org/sites/default/files/inline-files/SA4_Syllabus_2026.pdf) | Specialist Advanced | exam | current |
| SA7 | [Investment and Finance](https://actuariesindia.org/sites/default/files/inline-files/IAI_SA7_Syllabus-2026_.pdf) | Specialist Advanced | exam | current |
| — | [Professionalism MCQ Examination](https://actuariesindia.org/India-Fellowship-Seminar) | Fellowship | professionalism | current |
| IFS | [India Fellowship Seminar](https://actuariesindia.org/India-Fellowship-Seminar) | Fellowship | professionalism | current |
| — | [Actuarial work experience (3 years)](https://actuariesindia.org/fellow) | Fellowship | experience | current |

### PAI (Indonesia)

Papers: Free zip files for ASAI and FSAI sessions from November 2014 to November 2026; answer keys from November 2016 on a separate page (/237/kunci-jawaban). FSAI papers are at /31/fsai, older CNLA papers at /30/cnla.

Not confirmed: Some older pages on the site still use the old codes (A10 to A80, F10 to F50). No reuse terms were found in the syllabus or papers.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| CF1 | [Financial Mathematics](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | exam | current |
| CF2 | [Probability and Statistics](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | exam | current |
| CF3 | [Economics and Financial Market (E-Learning)](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | module | current |
| CF4 | [Accounting and Corporate Finance](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | exam | current |
| TA1 | [Statistical Method](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | exam | current |
| TA2 | [Risk Theory](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | exam | current |
| TA3 | [Actuarial Mathematics](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | exam | current |
| PM1 | [Professionalism](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Associate (ASAI) | professionalism | current |
| BA1 | [Investment](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI) | exam | current |
| BA2 | [Enterprise Risk Management (ERM)](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI) | exam | current |
| BA3 | [Data Analysis](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI) | exam | current |
| PM2 | [Actuarial Management](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI) | exam | current |
| PM3 | [Communications](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI) | professionalism | current |
| BA4L | [Life Insurance](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI), choose at least one BA4 | exam | current |
| BA4R | [Pension Fund & Other Employee Benefits](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI), choose at least one BA4 | exam | current |
| BA4G | [General Insurance](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI), choose at least one BA4 | exam | current |
| BA4H | [Health Insurance](https://www.aktuaris.or.id/page/content/146/ujian-reguler) | Fellow (FSAI), choose at least one BA4 | exam | current |
| — | [Pelatihan Analis Aktuaria Asuransi Umum (General Insurance Actuarial Analyst Training)](https://www.aktuaris.or.id/page/content/220/pedoman-ujian) | CNLA, with CF1, CF2 and CF4 | course | current |

### ILAA (Israel)

Papers: A 2020 slide deck of sample past questions is on the exam page; no full archive was found.

Terms: ©2026 ACTUAR (ISRAEL) LTD. ALL RIGHTS RESERVED

Not confirmed: The Hebrew-answer arrangement is described in a 2020 student guide; whether it is unchanged today was not confirmed. The site uses some older IFoA exam names.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| CS1 | [Actuarial Statistics](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CS2 | [Risk Modelling and Survival Analysis](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CM1 | [Actuarial Mathematics](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CM2 | [Financial Engineering and Loss Reserving](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CB1 | [Business Finance](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CB2 | [Business Economics](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CB3 | [Business Management](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Principles | exam | current |
| CP1 | [Actuarial Practice](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Practices | exam | current |
| CP2 | [Modelling Practice](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Practices | exam | current |
| CP3 | [Communications Practice](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Core Practices | exam | current |
| SP1 | [Health and Care](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP2 | [Life Insurance](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP4 | [Pensions](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP5 | [Investment and Finance](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP6 | [Financial Derivatives](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP7 | [General Insurance: Reserving](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP8 | [General Insurance: Pricing](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SP9 | [Enterprise Risk Management](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Principles | exam | current |
| SA1 | [Health and Care](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Advanced | exam | current |
| SA2 | [Life Insurance](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Advanced | exam | current |
| SA3 | [General Insurance](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Advanced | exam | current |
| SA4 | [Pensions](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Advanced | exam | current |
| SA7 | [Investment and Finance](https://www.actuaries.org.il/%d7%9e%d7%91%d7%97%d7%a0%d7%99-%d7%94%d7%90%d7%92%d7%95%d7%93%d7%94/) | Specialist Advanced | exam | current |

### National Order of Actuaries: State Examination for Actuaries (Italy)

Papers: Questions only, in Italian; no solutions seen. Sapienza: section A June 2017 to November 2019, June and November 2024, November 2025 and July 2026; section B 2017 to 2019 and 2024 (first session).

Not confirmed: Reuse terms were not found. Papers set at Trieste and Milan were not checked. The English name is a translation.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| A1 | [Prima prova scritta (First written paper: probability and statistics; financial mathematics and quantitative finance; actuarial statistics and data analytics; actuarial mathematics)](https://ordineattuari.it/media/42soixw4/programma_a_esame_di_stato_per_la_professione_di_attuario_.pdf) | Section A (Attuario) | exam | current |
| A2 | [Seconda prova scritta (Second written paper: life and personal insurance, non-life, group insurance and pensions technique; valuation, management and accounts of insurers)](https://ordineattuari.it/media/42soixw4/programma_a_esame_di_stato_per_la_professione_di_attuario_.pdf) | Section A (Attuario) | exam | current |
| A3 | [Prova pratica (Practical paper on one of the second paper's subjects)](https://ordineattuari.it/media/42soixw4/programma_a_esame_di_stato_per_la_professione_di_attuario_.pdf) | Section A (Attuario) | exam | current |
| A4 | [Prova orale (Oral exam, adding European and Italian law and professional legislation)](https://ordineattuari.it/media/42soixw4/programma_a_esame_di_stato_per_la_professione_di_attuario_.pdf) | Section A (Attuario) | exam | current |
| — | [Prima prova scritta (First written paper: basic quantitative methods)](https://ordineattuari.it/documenti/2020/esame-di-stato/programma-esame-di-stato-sez-b/) | Section B (Attuario iunior) | exam | current |
| — | [Seconda prova scritta (Second written paper: insurance, pension and financial products)](https://ordineattuari.it/documenti/2020/esame-di-stato/programma-esame-di-stato-sez-b/) | Section B (Attuario iunior) | exam | current |
| — | [Prova pratica (Practical paper: statistical approach or database processing)](https://ordineattuari.it/documenti/2020/esame-di-stato/programma-esame-di-stato-sez-b/) | Section B (Attuario iunior) | exam | current |
| — | [Prova orale (Oral exam)](https://ordineattuari.it/documenti/2020/esame-di-stato/programma-esame-di-stato-sez-b/) | Section B (Attuario iunior) | exam | current |

### IAJ (Japan)

Papers: All subjects as free PDFs for every year from 1962 (Showa 37) to 2025, as books of questions with answers. The December 2026 questions are posted on the exam information page; first-stage answers (letters only) are due on 14 January 2027. The IFoA SP9 papers used for CERA are behind the member login.

Terms: "当ウェブサイト上に掲載されている全ての情報については、事前に当会の文書による承諾が無い限り、複製・改変をはじめ、第三者への転送、営利目的での使用…を行うことを禁止します" (no copying, changing, passing on or commercial use without prior written consent)

Not confirmed: The past-paper index was read and a few files checked (oldest and newest), not every file. Whether the oldest books hold answers was not checked. English names of the subjects new in 2027, and of the trainings new in 2027, are our translations; the others are the IAJ's.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [数学 (Mathematics)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | First-stage exam (第1次試験) | exam | current |
| — | [生保数理 (Life Insurance Mathematics)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | First-stage exam (第1次試験) | exam | retiring |
| — | [損保数理 (Non-Life Insurance Mathematics)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | First-stage exam (第1次試験) | exam | retiring |
| — | [年金数理 (Pension Mathematics)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | First-stage exam (第1次試験) | exam | retiring |
| — | [会計・経済・投資理論 (Accounting, Economics and Investment Theory)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | First-stage exam (第1次試験) | exam | retiring |
| — | [専門数理１ (Specialist Mathematics 1)](https://www.actuaries.jp/info/pdf/20260401.pdf) | First-stage exam (第1次試験), from the 2027 fiscal year | exam | announced |
| — | [専門数理２ (Specialist Mathematics 2)](https://www.actuaries.jp/info/pdf/20260401.pdf) | First-stage exam (第1次試験), from the 2027 fiscal year | exam | announced |
| — | [会計・経済・金融システム (Accounting, Economics and Financial Systems)](https://www.actuaries.jp/info/pdf/20260401.pdf) | First-stage exam (第1次試験), from the 2027 fiscal year | exam | announced |
| — | [リスクマネジメント・投資理論 (Risk Management and Investment Theory)](https://www.actuaries.jp/info/pdf/20260401.pdf) | First-stage exam (第1次試験), from the 2027 fiscal year | exam | announced |
| — | [生保１ (Life Insurance 1)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | Second-stage exam (第2次試験): life course | exam | current |
| — | [生保２ (Life Insurance 2)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | Second-stage exam (第2次試験): life course | exam | current |
| — | [損保１ (Non-Life Insurance 1)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | Second-stage exam (第2次試験): non-life course | exam | current |
| — | [損保２ (Non-Life Insurance 2)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | Second-stage exam (第2次試験): non-life course | exam | current |
| — | [年金１ (Pension 1)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | Second-stage exam (第2次試験): pension course | exam | current |
| — | [年金２ (Pension 2)](https://www.actuaries.jp/examin/2026exam/2026-B1.html) | Second-stage exam (第2次試験): pension course | exam | current |
| — | [プロフェッショナリズム研修（初期教育） (Professionalism Training (introductory training))](https://www.actuaries.jp/info/pdf/20260401.pdf) | Fellow | professionalism | retiring |
| — | [特定分野研修（初期教育） (Specific Area Training (introductory training))](https://www.actuaries.jp/info/pdf/20260401.pdf) | Fellow | course | retiring |
| — | [第１次プロフェッショナリズム研修（初期教育） (First Professionalism Training (introductory))](https://www.actuaries.jp/info/pdf/20260401.pdf) | Associate, from the 2027 fiscal year | professionalism | announced |
| — | [アクチュアリー行動規範とアクチュアリー行動基準 (Actuarial Code of Conduct and Conduct Standards (e-learning))](https://www.actuaries.jp/info/pdf/20260401.pdf) | Associate, from the 2027 fiscal year | professionalism | announced |
| — | [第２次プロフェッショナリズム研修（初期教育） (Second Professionalism Training (introductory))](https://www.actuaries.jp/info/pdf/20260401.pdf) | Fellow, from the 2027 fiscal year | professionalism | announced |
| — | [データとシステム研修 (Data and Systems Training)](https://www.actuaries.jp/info/pdf/20260401.pdf) | Fellow | course | current |
| — | [CERA試験 (CERA exam (based on the IFoA's SP9))](https://www.actuaries.jp/cera/goal.html) | CERA (optional) | exam | current |
| — | [CERA研修 (CERA training)](https://www.actuaries.jp/cera/goal.html) | CERA (optional) | course | current |

### JSCPA (Japan)

Papers: Free PDFs for 2002 to 2026, except 2006, when no exam was held. Answers are posted for 2022 to 2026 at least; the 2002 page has questions only.

Terms: "本ウェブサイトに掲載されている全ての情報については、事前に本会の文書による承諾が無い限り、複製・改変をはじめ、第三者への転送、営利目的での使用…を行うことを禁止します" (no copying, changing, passing on or commercial use without prior written consent)

Not confirmed: The rules page gives subjects and formats; a detailed syllabus by topic was not seen. Membership rules from April 2028 are a draft until the general meeting votes. www.jscpa.or.jp refuses curl (403) and the http address leads to general.jscpa.or.jp, which was read. English exam names are our translations.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [年金数理 (Pension Mathematics)](https://general.jscpa.or.jp/become/test/point.html) | JSCPA exam (日本年金数理人会試験) | exam | current |
| — | [年金法令・制度運営 (Pension Law and Plan Administration)](https://general.jscpa.or.jp/become/test/point.html) | JSCPA exam (日本年金数理人会試験) | exam | current |
| — | [職業専門性研修 (Professionalism training)](https://general.jscpa.or.jp/download/files/1277/202611youken.pdf) | Full membership | professionalism | current |

### ОАК (Kazakhstan)

Papers: No past papers of its own were found. The course pages point candidates to the SOA and CAS archives.

Not confirmed: The exam language is not stated; the site and course pages are in Russian.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| 1 | [Теория процентных ставок и случайных процессов в страховании жизни (Theory of Interest Rates and Random Processes in Life Insurance)](https://actuary.kz/kurs-1-ekzamen-1/) | Level 1 | exam | current |
| 2 | [Актуарные принципы и их приложения (Actuarial Principles and Their Applications)](https://actuary.kz/kurs-2-ekzamen-2/) | Level 2 | exam | current |
| 3А | [Актуарные модели в общем страховании (Actuarial Models in General Insurance)](https://actuary.kz/kurs-3-ekzamen-3a/) | Level 3 | exam | current |
| 3Б | [Общее страхование и перестрахование (General Insurance and Reinsurance)](https://actuary.kz/kurs-3-ekzamen-3b/) | Level 3 | exam | current |
| 4А | [Актуарные модели в страховании жизни (Actuarial Models in Life Insurance)](https://actuary.kz/kurs-4-ekzamen-4a/) | Level 4 | exam | current |
| 4Б | [Оценка резервов и требования по капиталу в страховании жизни, коллективное страхование жизни, медицинское страхование (Reserve Valuation and Capital Requirements in Life Insurance, Group Life Insurance, Medical Insurance)](https://actuary.kz/kurs-4b-ekzamen-4b/) | Level 4 | exam | current |
| 5А | [Актуарные методы оценки пенсионных программ и программ социального обеспечения (Actuarial Valuation Methods for Pension and Social Security Programmes)](https://actuary.kz/kurs-5-ekzamen-5a/) | Level 5 | exam | current |
| 5Б | [Макроэкономическое прогнозирование параметров, используемых в актуарной оценке, на основе эконометрического моделирования (Macroeconomic Forecasting of Parameters Used in Actuarial Valuation, Based on Econometric Modelling)](https://actuary.kz/kurs-5-ekzamen-5b/) | Level 5 | exam | current |
| 6А | [Страховые организации и пенсионные фонды: финансирование и инвестирование (Insurance Organisations and Pension Funds: Financing and Investment)](https://actuary.kz/kurs-6-ekzamen-6a/) | Level 6 | exam | current |
| 6Б | [Государственное регулирование и финансовая отчетность в страховании (Government Regulation and Financial Reporting in Insurance)](https://actuary.kz/kurs-6-ekzamen-6b/) | Level 6 | exam | current |

### ARDFM (Kazakhstan)

Not confirmed: The website given is an English translation on a legal database; the regulator's own site could not be opened.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Computer testing for knowledge of the legislation of the Republic of Kazakhstan on insurance and insurance activities](https://zakon.uchet.kz/eng/docs/V1800017618) | Licence | exam | current |

### LAA (Latvia)

Not confirmed: It was not confirmed whether the association itself examines the SP and SA subjects or only recognises IFoA and university passes.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Statistics](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Economics](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Finance](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Financial Systems](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Assets](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Data and Systems](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Actuarial Models](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Actuarial Risk Management](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| — | [Personal and Actuarial Professional Practice](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Core Principles | module | current |
| SP0 | [Master's Level Thesis](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | project | current |
| SP1 | [Health and Care](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP2 | [Life Insurance](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP4 | [Pensions and Other Benefits](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP5 | [Investment and Finance](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP6 | [Financial Derivatives](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP7 | [General Insurance: Reserving](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP8 | [General Insurance: Pricing](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SP9 | [Enterprise Risk Management](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Principles (two) | module | current |
| SA0 | [Zinātniskais projekts vai Promocijas darbs doktora grādam (Research project or doctoral thesis)](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Advanced (one) | project | current |
| SA1 | [Health and Care](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Advanced (one) | module | current |
| SA2 | [Life Insurance](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Advanced (one) | module | current |
| SA3 | [General Insurance](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Advanced (one) | module | current |
| SA4 | [Pensions and Other Benefits](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Advanced (one) | module | current |
| SA7 | [Investment and Finance](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Specialist Advanced (one) | module | current |
| — | [Profesionālās kvalifikācijas eksāmens (Professional qualification exam)](https://www.aktuars.lv/_files/ugd/0c2339_d6ff73ad8b3d4b3da2a16cbb3984e3ba.pdf) | Final | exam | current |

### CONAC (Mexico)

Papers: No exam papers or study guides found open on its site; the site's FAQ mentions study guides, and rules require candidates to keep the pensions exam confidential.

Not confirmed: The EXC topic list (temario) and exam calendar were not found open. The joint SOA-CONAC credential will use existing SOA exams plus a Spanish professionalism component; only a memorandum and pilot are announced, with no date.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Examen de Certificación (EXC) - Vida (Certification exam: Life)](https://www.conacmexico.org.mx/certificacion) | Certificación básica | exam | current |
| — | [Examen de Certificación (EXC) - Rentas Vitalicias (Pensiones) (Certification exam: Life annuities (pensions))](https://www.conacmexico.org.mx/certificacion) | Certificación básica | exam | current |
| — | [Examen de Certificación (EXC) - Accidentes, Enfermedades y Salud (Certification exam: Accident, sickness and health)](https://www.conacmexico.org.mx/certificacion) | Certificación básica | exam | current |
| — | [Examen de Certificación (EXC) - Daños (Certification exam: Property and casualty)](https://www.conacmexico.org.mx/certificacion) | Certificación básica | exam | current |
| — | [Examen de Certificación (EXC) - Fianzas (Certification exam: Surety)](https://www.conacmexico.org.mx/certificacion) | Certificación básica | exam | current |
| — | [Examen de Certificación (EXC) - Prueba de Solvencia Dinámica (Certification exam: Dynamic solvency testing)](https://www.conacmexico.org.mx/certificacion) | Certificación | exam | current |
| — | [Pasivos Laborales Contingentes, Componente I: legislación y normatividad contable (Contingent employment liabilities, Component I: pension law and accounting rules (1.5 hours))](https://www.conacmexico.org.mx/s/Reglamento-de-Examen-de-Certificacion-de-Pasivos-Laborales-Contingentes.pdf) | ACPLC | exam | current |
| — | [Pasivos Laborales Contingentes, Componente II (Contingent employment liabilities, Component II (4 hours))](https://www.conacmexico.org.mx/s/Reglamento-de-Examen-de-Certificacion-de-Pasivos-Laborales-Contingentes.pdf) | ACPLC | exam | current |
| — | [Certificación de Auditoría Actuarial (Actuario Independiente) (Actuarial audit certification (independent actuary))](https://www.conacmexico.org.mx/s/CONAC-CPCS-R-001-02_REGLAMENTO-CERTIFICACION-PROFESIONAL-DE-ACTUARIOS.pdf) | Auditoría | exam | current |
| — | [SOA-CONAC International Credential in Actuarial Foundations and Professionalism](https://www.soa.org/resources/announcements/press-releases/2026/2026-soa-cnap-create-cred/) | Joint with the SOA | professionalism | announced |

### CNSF (Mexico)

Papers: No official past or sample questions found. OpenExamPrep, an independent site, offers its own free English practice questions for all five fields.

Terms: gob.mx: users may view and download materials "solamente para su uso personal y no para un uso comercial".

Not confirmed: Exam rows are the regulation's 4 categories by 5 fields; names are shortened from the regulation. CNSF's own accreditation page and 2026 exam calendar returned 404 on the day, so which combinations are offered each year was not seen. One official topic list exists per field, not per category.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| Campo I | [Notas técnicas - Vida (Technical notes (pricing filings): Life)](https://www.gob.mx/cms/uploads/attachment/file/708988/Contenido_tematico_Vida_2022.pdf) | Notas técnicas | exam | current |
| Campo II | [Notas técnicas - Seguros de Pensiones (Technical notes (pricing filings): Pension insurance)](https://www.gob.mx/cms/uploads/attachment/file/708987/Contenido_tematico_pensiones2022.pdf) | Notas técnicas | exam | current |
| Campo III | [Notas técnicas - Accidentes y Enfermedades (Technical notes (pricing filings): Accident and sickness)](https://www.gob.mx/cms/uploads/attachment/file/708985/Contenido_tematico_Accidentes_y_Enfermedades_2022.pdf) | Notas técnicas | exam | current |
| Campo IV | [Notas técnicas - Daños (Technical notes (pricing filings): Property and casualty)](https://www.gob.mx/cms/uploads/attachment/file/708986/Contenido_tematico_Da_os_2022.pdf) | Notas técnicas | exam | current |
| Campo V | [Notas técnicas - Fianzas (Technical notes (pricing filings): Surety)](https://www.cnsf.gob.mx/Sistemas/Acreditacion%20de%20conocimientos%20actuarios/Temarios/05.%20Contenido_tem%C3%A1tico_Fianzas.pdf) | Notas técnicas | exam | current |
| Campo I | [Métodos y valuación de reservas técnicas - Vida (Reserving methods and valuation: Life)](https://www.gob.mx/cms/uploads/attachment/file/708988/Contenido_tematico_Vida_2022.pdf) | Métodos y valuación de reservas técnicas | exam | current |
| Campo II | [Métodos y valuación de reservas técnicas - Seguros de Pensiones (Reserving methods and valuation: Pension insurance)](https://www.gob.mx/cms/uploads/attachment/file/708987/Contenido_tematico_pensiones2022.pdf) | Métodos y valuación de reservas técnicas | exam | current |
| Campo III | [Métodos y valuación de reservas técnicas - Accidentes y Enfermedades (Reserving methods and valuation: Accident and sickness)](https://www.gob.mx/cms/uploads/attachment/file/708985/Contenido_tematico_Accidentes_y_Enfermedades_2022.pdf) | Métodos y valuación de reservas técnicas | exam | current |
| Campo IV | [Métodos y valuación de reservas técnicas - Daños (Reserving methods and valuation: Property and casualty)](https://www.gob.mx/cms/uploads/attachment/file/708986/Contenido_tematico_Da_os_2022.pdf) | Métodos y valuación de reservas técnicas | exam | current |
| Campo V | [Métodos y valuación de reservas técnicas - Fianzas (Reserving methods and valuation: Surety)](https://www.cnsf.gob.mx/Sistemas/Acreditacion%20de%20conocimientos%20actuarios/Temarios/05.%20Contenido_tem%C3%A1tico_Fianzas.pdf) | Métodos y valuación de reservas técnicas | exam | current |
| Campo I | [Prueba de Solvencia Dinámica - Vida (Dynamic solvency test: Life)](https://www.gob.mx/cms/uploads/attachment/file/708988/Contenido_tematico_Vida_2022.pdf) | Prueba de Solvencia Dinámica | exam | current |
| Campo II | [Prueba de Solvencia Dinámica - Seguros de Pensiones (Dynamic solvency test: Pension insurance)](https://www.gob.mx/cms/uploads/attachment/file/708987/Contenido_tematico_pensiones2022.pdf) | Prueba de Solvencia Dinámica | exam | current |
| Campo III | [Prueba de Solvencia Dinámica - Accidentes y Enfermedades (Dynamic solvency test: Accident and sickness)](https://www.gob.mx/cms/uploads/attachment/file/708985/Contenido_tematico_Accidentes_y_Enfermedades_2022.pdf) | Prueba de Solvencia Dinámica | exam | current |
| Campo IV | [Prueba de Solvencia Dinámica - Daños (Dynamic solvency test: Property and casualty)](https://www.gob.mx/cms/uploads/attachment/file/708986/Contenido_tematico_Da_os_2022.pdf) | Prueba de Solvencia Dinámica | exam | current |
| Campo V | [Prueba de Solvencia Dinámica - Fianzas (Dynamic solvency test: Surety)](https://www.cnsf.gob.mx/Sistemas/Acreditacion%20de%20conocimientos%20actuarios/Temarios/05.%20Contenido_tem%C3%A1tico_Fianzas.pdf) | Prueba de Solvencia Dinámica | exam | current |
| Campo I | [Dictamen de reservas técnicas - Vida (Opinion on reserve adequacy (two-part exam): Life)](https://www.gob.mx/cms/uploads/attachment/file/708988/Contenido_tematico_Vida_2022.pdf) | Dictamen de reservas técnicas | exam | current |
| Campo II | [Dictamen de reservas técnicas - Seguros de Pensiones (Opinion on reserve adequacy (two-part exam): Pension insurance)](https://www.gob.mx/cms/uploads/attachment/file/708987/Contenido_tematico_pensiones2022.pdf) | Dictamen de reservas técnicas | exam | current |
| Campo III | [Dictamen de reservas técnicas - Accidentes y Enfermedades (Opinion on reserve adequacy (two-part exam): Accident and sickness)](https://www.gob.mx/cms/uploads/attachment/file/708985/Contenido_tematico_Accidentes_y_Enfermedades_2022.pdf) | Dictamen de reservas técnicas | exam | current |
| Campo IV | [Dictamen de reservas técnicas - Daños (Opinion on reserve adequacy (two-part exam): Property and casualty)](https://www.gob.mx/cms/uploads/attachment/file/708986/Contenido_tematico_Da_os_2022.pdf) | Dictamen de reservas técnicas | exam | current |
| Campo V | [Dictamen de reservas técnicas - Fianzas (Opinion on reserve adequacy (two-part exam): Surety)](https://www.cnsf.gob.mx/Sistemas/Acreditacion%20de%20conocimientos%20actuarios/Temarios/05.%20Contenido_tem%C3%A1tico_Fianzas.pdf) | Dictamen de reservas técnicas | exam | current |

### BNM (Moldova)

Not confirmed: Recent test dates were not found; the linked list of certified actuaries dates from 2021. The open question set on the same page is for general insurance certificates, not for actuaries.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Proba de atestare pentru obţinerea certificatului de actuar (Attestation test for the actuary certificate)](https://www.bnm.md/files/Subiecte_atestare_actuari.pdf) | Certificate | exam | current |

### ASO (North Macedonia)

Not confirmed: The last cycle seen ran from March 2023 to June 2025; no newer call was found. The 2020 exam rulebook is a scan and was not read. No past questions were found.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Веројатност и статистика (Probability and statistics)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Финансиска математика (Financial mathematics)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Стохастичко моделирање (Stochastic modelling)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Економија (Economics)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Модели на доживување (Survival models)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Актуарска математика I (Actuarial mathematics I)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Актуарска математика II (Actuarial mathematics II)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Управување со инвестиции и средства (Investment and asset management)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Осигурување на живот (Life insurance)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Неживотно осигурување (Non-life insurance)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Социјално и пензиско осигурување (Social and pension insurance)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Здравствено осигурување (Health insurance)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Сметководство во осигурувањето (Insurance accounting)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Регулатива од областа на осигурувањето (Insurance regulation)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | exam | current |
| — | [Професионализам и етика (Professionalism and ethics)](https://aso.mk/obuka/obuka-za-aktuari/) | Professional exam | professionalism | current |

### Insurance Superintendency, Central Bank of Paraguay (Register of Actuaries) (Paraguay)

Not confirmed: The page blocks automated reading, so this rests on search extracts. The evaluation's syllabus, format and frequency are unknown. No professional association was found in Paraguay.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Evaluación para incorporación al Registro (Evaluation for entry to the register)](https://www.bcp.gov.py/requisitos-para-la-incorporaci%C3%B3n-al-registro-de-actuarios-y-profesionales-id%C3%B3neos-en-matem%C3%A1tica-actuarial) | Registro de Actuarios y Profesionales Idóneos en Matemática Actuarial | exam | current |

### ASP (Philippines)

Papers: The exam catalogue and study readings are free to download; no past papers were found in the download listing.

Terms: All Rights Reserved. Copyright 2012-2015 Actuarial Society of the Philippines

Not confirmed: The Insurance Commission accredits actuaries, and search results mention a non-life insurance course and exam for that; its circulars could not be opened.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Associateship Admission Session (AAS)](https://www.actuary.org.ph/education-membership/asp-membership-information/documents/asp-seminars/) | Associate (AASP) | professionalism | current |
| — | [ASP Integrated Exam I](https://www.actuary.org.ph/education-membership/asp-membership-information/documents/asp-fellowship-exams/) | Fellow (FASP) | exam | current |
| — | [ASP Integrated Exam II](https://www.actuary.org.ph/education-membership/asp-membership-information/documents/asp-fellowship-exams/) | Fellow (FASP) | exam | current |
| — | [ASP ECPSDM Module (Effective Communication, Problem Solving and Decision Making)](https://www.actuary.org.ph/education-membership/asp-membership-information/documents/asp-seminars/) | Fellow (FASP) | module | current |
| — | [Fellowship Admission Session (FAS)](https://www.actuary.org.ph/education-membership/asp-membership-information/documents/asp-seminars/) | Fellow (FASP) | professionalism | current |

### KNF (Poland)

Papers: Each part is a separate PDF on KNF's site. Search results show papers from the 30th session to the 96th (May 2026), including all parts of October 2025 and eight of the nine for May 2026. The 2012 life paper read from a University of Warsaw copy ends with an answer key (letters, no worked solutions).

Not confirmed: The KNF sites reset or refused automated requests, so the paper links below come from search results and were not opened. The full list of years online, whether every paper carries an answer key, and KNF's reuse terms for exam papers were not confirmed.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| 1 | [Matematyka finansowa (Financial mathematics)](https://intranet.knf.gov.pl/knf/pl/komponenty/img/96_Matematyka_finansowa_98612.pdf) | KNF exam | exam | current |
| 2 | [Prawdopodobieństwo i statystyka (Probability and statistics)](https://www.knf.gov.pl/knf/pl/komponenty/img/96_Prawdopodobienstwo_i_statystyka_98717.pdf) | KNF exam | exam | current |
| 3 | [Matematyka ubezpieczeń na życie (Life insurance mathematics)](https://www.knf.gov.pl/knf/pl/komponenty/img/96_Matematyka_ubezpieczen_na_zycie_98613.pdf) | KNF exam | exam | current |
| 4 | [Matematyka pozostałych ubezpieczeń osobowych i majątkowych (Mathematics of other personal and property insurance)](https://knf.gov.pl/knf/pl/komponenty/img/Matematyka_pozostalych_ubezpieczen_osobowych_i_majatkowych_95790.pdf) | KNF exam | exam | current |
| 5 | [Ekonomia (Economics)](https://intranet.knf.gov.pl/knf/pl/komponenty/img/96_Ekonomia_98618.pdf) | KNF exam | exam | current |
| 6 | [Rachunkowość i sprawozdawczość finansowa w zakładzie ubezpieczeń (Accounting and financial reporting in an insurer)](https://intranet.knf.gov.pl/knf/pl/komponenty/img/96_Rachunkowosc_i_sprawozdawczosc_finansowa_zakladu_ubezpieczen_98619.pdf) | KNF exam | exam | current |
| 7 | [Modelowanie (Modelling)](https://www.knf.gov.pl/knf/pl/komponenty/img/96_Modelowanie_98614.pdf) | KNF exam | exam | current |
| 8 | [Zarządzanie ryzykiem zakładu ubezpieczeń (Insurer risk management)](https://www.knf.gov.pl/knf/pl/komponenty/img/96_Zarzadzanie_ryzykiem_zakladu_ubezpieczen_98615.pdf) | KNF exam | exam | current |
| 9 | [Prawo ubezpieczeniowe i prawo podatkowe (Insurance law and tax law)](https://intranet.knf.gov.pl/knf/pl/komponenty/img/96_Prawo_ubezpieczeniowe_i_prawo_podatkowe_98620.pdf) | KNF exam | exam | current |

### CBR (Russia)

Papers: One 2019 set of sample multiple-choice problems with answers and worked solutions, written for the earlier programme.

Not confirmed: The bank's exam page refused automated requests; a search result shows a sitting in September 2026. No sample problems for the new programme were found, and no reuse terms were read.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Квалификационный экзамен для лиц, желающих вступить в саморегулируемую организацию актуариев (Qualification exam for people wishing to join a self-regulatory organisation of actuaries)](https://pravo.ppt.ru/ukazaniye-ukazaniya/359433) | Entry to a self-regulatory organisation | exam | current |

### NBS (Serbia)

Not confirmed: No past or sample questions were found.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Стручни испит за стицање звања овлашћеног актуара (Professional exam for the title of certified actuary)](https://nbs.rs/export/sites/NBS_site/documents/osiguranje/aktuari-info/obavestenje_ispit_ovlasceni_aktuar.pdf) | Licence | exam | current |

### ASSA (South Africa)

Papers: About 1,000 open PDFs, nearly every paper with an examiner's report, up to the November 2026 sitting. First years: A211 and A213 2019; A311 2016; F102, F103, F105 and N211 2010; F107/B100 2022; F108 2024; F201-F205 2008; F207/B200 (formerly F206) 2015. The retired F101 and F104 papers, 2010-2024, are still up. Papers for the IFoA-run subjects (A111, A112, A113, A212, A214, F106) are open only to members behind the login.

Terms: Personal, non-commercial use only. Website: "Any redistribution or reproduction of part or all of the contents and/or products in any form is prohibited" other than to "print or download to a local hard disk extracts for your personal and non-commercial use only"; "You may not, except with our express written permission, distribute or commercially exploit the content. Nor may you transmit it or store it in any other website". Papers are marked (c) Actuarial Society of South Africa.

Not confirmed: The exact requirements for AMASSA and FASSA are stated in summary, not as one checklist. The site says N311 has 6 modules in one place and lists 7 in another. F201 is titled 'Health Insurance Applications' in the 2027 syllabus and 'Health & Care Applications' on the roadmap.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| A111 | [Actuarial Statistics](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A111-Actuarial-Statistics-2027.pdf) | Part A1 - Foundation Technical | exam | current |
| A112 | [Business Economics](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A112-Business-Economics-2027.pdf) | Part A1 - Foundation Technical | exam | current |
| A113 | [Business Finance](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A113-Business-Finance-2027.pdf) | Part A1 - Foundation Technical | exam | current |
| A211 | [Financial Mathematics](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A211-Financial-Mathematics-syllabus-2027.pdf) | Part A2 - Intermediate Technical | exam | current |
| A212 | [Risk Modelling & Survival Analysis](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A212-Risk-Modelling-and-Survival-Analysis-2027.pdf) | Part A2 - Intermediate Technical | exam | current |
| A213 | [Contingencies](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A213-Contingencies-2027.pdf) | Part A2 - Intermediate Technical | exam | current |
| A214 | [Actuarial Economic Modelling](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A214-Actuarial-Economic-Modelling_2027.pdf) | Part A2 - Intermediate Technical | exam | current |
| A311 | [Actuarial Risk Management](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-A311-Actuarial-Risk-Management-2027.pdf) | Part A3 - Core Principles | exam | current |
| F102 | [Life Insurance Principles](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F102-Life-Insurance-Principles-2027.pdf) | Part F1 - Fellowship Principles | exam | current |
| F103 | [General Insurance Principles](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F103-General-Insurance-Pirnciples-2027.pdf) | Part F1 - Fellowship Principles | exam | current |
| F105 | [Finance & Investment Principles](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F105-Finance-and-Investments-Principles-2027.pdf) | Part F1 - Fellowship Principles | exam | current |
| F106 | [Enterprise Risk Management](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F106-Enterprise-Riks-Management-2027.pdf) | Part F1 - Fellowship Principles | exam | current |
| F107/B100 | [Banking Principles](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F107_B100-Banking-Principles-_2027.pdf) | Part F1 - Fellowship Principles | exam | current |
| F108 | [Health, Social & Employee Benefits Principles](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F108-Health-Social-and-Employee-Benefits-2027.pdf) | Part F1 - Fellowship Principles | exam | current |
| F201 | [Health & Care Applications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F201-Health-Insurance-Applications-2027.pdf) | Part F2 - Fellowship Applications | exam | current |
| F202 | [Life Insurance Applications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F202-Life-Insurance-Applications-2027.pdf) | Part F2 - Fellowship Applications | exam | current |
| F203 | [General Insurance Applications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F203-General-Insurance-Applications-2027.pdf) | Part F2 - Fellowship Applications | exam | current |
| F204 | [Retirement & Related Benefits Applications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F204-Retirement-and-Related-Benefits-Applications-2027.pdf) | Part F2 - Fellowship Applications | exam | current |
| F205 | [Investment & Finance Applications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F205-Finance-and-Investements-Applications-2027.pdf) | Part F2 - Fellowship Applications | exam | current |
| F207/B200 | [Banking Applications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-F207_B200-Banking-Applications-2027.pdf) | Part F2 - Fellowship Applications | exam | current |
| N111 | [Foundation Actuarial Professional Practice (3 eLearning modules)](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N111-Foundation-Actuarial-Professional-Practice-2027.pdf) | Normative Skills | module | current |
| N211 | [Communications](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N211-Communication-2027.pdf) | Normative Skills | exam | current |
| N311.01 | [Work Based Learning for Associates](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | experience | current |
| N311.02 | [Actuarial Business & Legal Awareness](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | course | current |
| N311.03C / N311.03E | [Model Documentation, Analysis & Reporting (workshop and full-day examination)](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | exam | current |
| N311.04 | [Presentation Skills & Communication](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | course | current |
| N311.05 | [General Practice Module (GPM)](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | exam | current |
| N311.06 | [Strategic Thinking & Interpersonal Skills](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | course | current |
| N311.07 | [Professionalism for Associates](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N311-Core-Actuarial-Practice-2027.pdf) | N311 Core Actuarial Professional Practice | professionalism | current |
| N411.01 | [Work Based Learning for Fellows](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N411-Fellowship-Actuarial-Professional-Practice-2027.pdf) | N411 Fellowship Actuarial Professional Practice | experience | current |
| N411.02 | [Professionalism for Fellows](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-N411-Fellowship-Actuarial-Professional-Practice-2027.pdf) | N411 Fellowship Actuarial Professional Practice | professionalism | current |
| C100 | [Enterprise Risk Management Course](https://www.actuarialsociety.org.za/wp-content/uploads/2026/12/Subject-C100-Enterprise-Risk-Management-Course-2027.pdf) | CERA - Chartered Enterprise Risk Actuary | course | current |

### FSS / KIDI (South Korea)

Papers: The Institute of Actuaries of Korea links KIDI's exam library as the place for past papers (기출문제). That site refused our connection, so the years, subjects and answers on it are not known.

Not confirmed: www.kidi.or.kr and certi.kidi.or.kr could not be reached from here (connection refused or reset), so past papers, terms of use and the regulator's own announcement were not read. Subjects come from the Institute of Actuaries of Korea. Its syllabuses cover 6 actuarial subjects and are its own guide, not the regulator's; none was found for insurance law, economics or accounting. No credit for foreign exams was seen.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [보험계약법(상법 보험편), 보험업법 및 근로자퇴직급여 보장법 (Insurance Act)](https://www.actuary.or.kr/iak/examSystem.do) | First round (1차 시험), multiple choice | exam | current |
| — | [경제학원론 (Economics)](https://www.actuary.or.kr/iak/examSystem.do) | First round (1차 시험), multiple choice | exam | current |
| — | [보험수학 (Actuarial mathematics (1))](https://www.actuary.or.kr/iak/examFirst.do) | First round (1차 시험), multiple choice | exam | current |
| — | [회계원리 (Accounting)](https://www.actuary.or.kr/iak/examSystem.do) | First round (1차 시험), multiple choice | exam | current |
| — | [영어(공인시험으로 대체) (English (met by a recognised test score: TOEFL, TOEIC, TEPS, G-TELP or FLEX))](https://www.actuary.or.kr/iak/examReplace.do) | First round (1차 시험), multiple choice | experience | current |
| — | [계리리스크 관리 (Actuarial risk management)](https://www.actuary.or.kr/iak/examSecond.do) | Second round (2차 시험), written | exam | current |
| — | [보험수리학 (Actuarial mathematics (2))](https://www.actuary.or.kr/iak/examSecond.do) | Second round (2차 시험), written | exam | current |
| — | [연금수리학 (Pension mathematics)](https://www.actuary.or.kr/iak/examSecond.do) | Second round (2차 시험), written | exam | current |
| — | [계리모형론 (Actuarial model)](https://www.actuary.or.kr/iak/examSecond.do) | Second round (2차 시험), written | exam | current |
| — | [재무관리 및 금융공학 (Corporate finance and financial mathematics)](https://www.actuary.or.kr/iak/examSecond.do) | Second round (2차 시험), written | exam | current |
| — | [실무실습 (Practical training (at least 6 months of actuarial work))](https://www.actuary.or.kr/eng/iak/examSystem.do) | Registration | experience | current |

### SAV / ASA / SAA (Switzerland)

Papers: Sample colloquium presentations are open. No course exam papers were found.

Terms: "Für die Reproduktion jeglicher Elemente ist die schriftliche Zustimmung des Urheberrechtsträgers im Voraus einzuholen." (written consent needed before reproducing anything)

Not confirmed: The languages of the colloquium; those listed are the languages of the association's documents. The learning areas are syllabus headings, not separately named exams.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| 1 | [Statistics](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 2 | [Economics](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 3 | [Finance](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 4 | [Financial Systems](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 5 | [Assets](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 6 | [Data and Systems](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 7 | [Actuarial Models](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 8 | [Actuarial Risk Management](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| 9 | [Personal and Actuarial Professional Practice](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| — | [Advanced Skills](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| — | [Foundation Mathematics](https://www.actuaries.ch/media/pdf/Ausbildung/Syllabus_Aktuar_SAV_2023.pdf) | Syllabus SAV 2023 (university exams) | course | current |
| — | [Prüfungskolloquium Aktuar:in SAV (Examination colloquium)](https://www.actuaries.ch/de/bildung/ausbildung/pruefungskolloquium) | Final oral exam set by the association | exam | current |
| — | Professionalismus (Professionalism course) | Membership requirement | professionalism | current |
| — | [Berufspraxis (Three years of professional practice)](https://www.actuaries.ch/document-link/download/4327/Pruefungsreglement%20SAV_29082025_DE.pdf) | Membership requirement | experience | current |

### SOAT (Thailand)

Not confirmed: What the board-prescribed exam or training covers is not published on the pages read. No separate OIC exam was found.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Examination or training in courses or subjects prescribed by the Board of Directors](https://soat.or.th/en/how-to-become-a-member) | Fellow | exam | current |

### SEGEM (Turkey)

Papers: By regulation, papers and answer keys go on SEGEM's site for 15 days after each level. On 2 January 2027 the 2026 Level 2 and Level 3 question files, with answers, still opened; the 2026 Level 1 and 2025 files did not.

Terms: Bütün soruların her hakkı sakldır. Herhangi bir amaçla soruların tamamının veya bir kısmının Sigortacılık Eğitim Merkezi'nin yazılı izni olmadan kopya edilmesi, [...] yayımlanması ya da kullanılması yasaktır.

Not confirmed: How many Level 3 subjects a candidate must pass was not established. SEDDK's own site could not be opened.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Temel Sigortacılık ve Ekonomi (Basic Insurance and Economics)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 1 | exam | current |
| — | [Matematik (Mathematics)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 1 | exam | current |
| — | [İstatistik ve Olasılık (Statistics and Probability)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 1 | exam | current |
| — | [Finansal Matematik (Financial Mathematics)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 1 | exam | current |
| — | [Muhasebe ve Finansal Raporlama (Accounting and Financial Reporting)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 2 | exam | current |
| — | [Sigorta Matematiği (Hayat ve Hayatdışı) (Insurance Mathematics (Life and Non-life))](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 2 | exam | current |
| — | [Risk Analizi ve Aktüeryal Modelleme (Risk Analysis and Actuarial Modelling)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 2 | exam | current |
| — | [Finans Teorisi ve Uygulamaları (Finance Theory and Applications)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 2 | exam | current |
| — | [Finans, Yatırım ve Risk Yönetimi (Finance, Investment and Risk Management)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 3 | exam | current |
| — | [Hayatdışı Sigortalar (Non-life Insurance)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 3 | exam | current |
| — | [Hayat Sigortaları (Life Insurance)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 3 | exam | current |
| — | [Sağlık Sigortaları (Health Insurance)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 3 | exam | current |
| — | [Emeklilik Sistemleri (Pension Systems)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 3 | exam | current |
| — | [Türk Sigortacılık Uygulamaları ve Yasal Çerçeve (Turkish Insurance Practice and Legal Framework)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 4, for actuaries qualified abroad | exam | current |
| — | [Özel Alan Sınavları (Special Field Exams)](https://segem.org.tr/files/kilavuzlar/aktuer/2026/2026aktkapsam.pdf) | Level 4, opened when needed | exam | current |

### NBU (Ukraine)

Not confirmed: The regulation says the bank publishes the topics for the test, but that list was not found. No sample questions were found, and the annex had not been updated for the SOA's newer exam codes in the version read.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Тестування (Test (theory, practical tasks and insurance law))](https://bank.gov.ua/admin_uploads/law/25122023_187.pdf?v=7) | Responsible actuary | exam | current |
| — | [Співбесіда (Interview)](https://bank.gov.ua/admin_uploads/law/25122023_187.pdf?v=7) | Responsible actuary | professionalism | current |

### IFoA (United Kingdom)

Papers: Past papers and examiners' reports have been on the members' learning site (VLE) since 15 October 2025. Non-members have guest access for CM1 and CS1 only. Pre-2019 papers are in the VLE archive and follow the old syllabus. No open specimen papers were found.

Terms: "All rights are reserved." Material may be reproduced free if unmodified, in context, acknowledged, and "Used solely for your personal reference or non-commercial internal reference within your company or organisation." "You must not use any part of the materials on our website for commercial purposes without obtaining permission". "You must not enter any part of the materials on our website into any artificial intelligence (AI) application or service." Web scraping "is not permitted".

Not confirmed: Once the terms page showed a ban on automated extraction and on putting site material into AI services, no more IFoA pages were opened. So subject names other than CM1 and CM2 come from ActEd; the professionalism, PPD, banking, AFA, C.Act and CERA details come from search results; most module-page links were taken from the curriculum page without being tested. Search results also mention an SP0 (research-route) subject, which the curriculum page text does not list. On changes: the curriculum page says "For the 2027 syllabi no significant changes were made"; no replacement curriculum was found. CB1 and CB2 have been planned to move to objective-based assessment since before 2024, with no confirmed date found.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| CS1 | [Actuarial Statistics](https://actuaries.org.uk/qualify/curriculum/actuarial-statistics/) | Core Principles | exam | current |
| CS2 | [Risk Modelling and Survival Analysis](https://actuaries.org.uk/qualify/curriculum/actuarial-statistics/) | Core Principles | exam | current |
| CM1 | [Actuarial Mathematics for Modelling](https://actuaries.org.uk/qualify/curriculum/actuarial-mathematics/) | Core Principles | exam | current |
| CM2 | [Economic Modelling](https://actuaries.org.uk/qualify/curriculum/actuarial-mathematics/) | Core Principles | exam | current |
| CB1 | [Business Finance](https://actuaries.org.uk/qualify/curriculum/business/) | Core Principles | exam | current |
| CB2 | [Business Economics](https://actuaries.org.uk/qualify/curriculum/business/) | Core Principles | exam | current |
| CB3 | [Business Management](https://actuaries.org.uk/qualify/curriculum/business/) | Core Principles | exam | current |
| CP1 | [Actuarial Practice](https://actuaries.org.uk/qualify/curriculum/actuarial-practice/) | Core Practices | exam | current |
| CP2 | [Modelling Practice](https://actuaries.org.uk/qualify/curriculum/modelling-practice/) | Core Practices | exam | current |
| CP3 | [Communications Practice](https://actuaries.org.uk/qualify/curriculum/communications-practice/) | Core Practices | exam | current |
| SP1 | [Health and Care](https://actuaries.org.uk/qualify/curriculum/health-and-care/) | Specialist Principles | exam | current |
| SP2 | [Life Insurance](https://actuaries.org.uk/qualify/curriculum/life-insurance/) | Specialist Principles | exam | current |
| SP4 | [Pensions and Other Benefits](https://actuaries.org.uk/qualify/curriculum/pensions-and-other-benefits/) | Specialist Principles | exam | current |
| SP5 | [Investment and Finance](https://actuaries.org.uk/qualify/curriculum/investment-and-finance/) | Specialist Principles | exam | current |
| SP6 | [Financial Derivatives](https://actuaries.org.uk/qualify/curriculum/investment-and-finance/) | Specialist Principles | exam | current |
| SP7 | [General Insurance Reserving and Capital Modelling](https://actuaries.org.uk/qualify/curriculum/general-insurance/) | Specialist Principles | exam | current |
| SP8 | [General Insurance Pricing](https://actuaries.org.uk/qualify/curriculum/general-insurance/) | Specialist Principles | exam | current |
| SP9 | [Enterprise Risk Management](https://actuaries.org.uk/qualify/curriculum/enterprise-and-risk-management/) | Specialist Principles | exam | current |
| SP10 | [Banking (ASSA B100/F107)](https://actuaries.org.uk/qualify/curriculum/banking/) | Specialist Principles | exam | current |
| SA1 | [Health and Care](https://actuaries.org.uk/qualify/curriculum/health-and-care/) | Specialist Advanced | exam | current |
| SA2 | [Life Insurance](https://actuaries.org.uk/qualify/curriculum/life-insurance/) | Specialist Advanced | exam | current |
| SA3 | [General Insurance](https://actuaries.org.uk/qualify/curriculum/general-insurance/) | Specialist Advanced | exam | current |
| SA4 | [Pensions and Other Benefits](https://actuaries.org.uk/qualify/curriculum/pensions-and-other-benefits/) | Specialist Advanced | exam | current |
| SA7 | [Investment and Finance](https://actuaries.org.uk/qualify/curriculum/investment-and-finance/) | Specialist Advanced | exam | current |
| SA10 | [Banking (ASSA B200/F207)](https://actuaries.org.uk/qualify/curriculum/banking/) | Specialist Advanced | exam | current |
| SA0 | [SA0 Research Route](https://actuaries.org.uk/qualify/curriculum/sa0-research-route/) | Specialist Advanced | project | current |
| — | [Personal and Professional Development (PPD)](https://actuaries.org.uk/qualify/personal-and-professional-development/) | Work-based requirement | experience | current |
| — | [Stage 1 Professionalism Course](https://actuaries.org.uk/learn/professional-skills-training/stage-1-professionalism-course/) | Professional Skills Training | professionalism | current |

### CAS

15 requirements, in `scripts/exam_catalog.json`.

### JBEA (United States)

Papers: 18 full papers with official answer keys linked on the page: EA-2F Nov 2020 to Nov 2025 (every year), EA-1 May 2021 to May 2026, EA-2L May 2021 to May 2026. Answer keys only, no worked solutions. All multiple choice; May 2026 EA-1 had 32 questions worth 100 points. Older papers still resolve at unlinked irs.gov addresses (May 2016 EA-1 opened). A new booklet and syllabus appear each cycle because the law cut-off moves.

Terms: No copyright notice on the 2025 and 2026 exam PDFs or the Fall 2026 booklet. The papers name three authors on the cover: ASPPA, the Joint Board and the Society of Actuaries. USA.gov: "Text, images, and logos you see on federal websites may be subject to copyright or other restrictions."

Not confirmed: Copyright is unsettled: the exams are jointly authored with the SOA and ASPPA, which are not federal agencies, so they cannot be assumed to be public-domain government works. No notice or licence was found either way; ask the Joint Board (and SOA) before converting papers. ASPPA's site blocks automated reading, so its position was not read.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| EA-1 | [Basic (EA-1) Examination](https://www.irs.gov/tax-professionals/enrolled-actuaries/joint-board-examination-program) | Basic | exam | current |
| EA-2F | [Pension EA-2 (Segment F) Examination](https://www.irs.gov/tax-professionals/enrolled-actuaries/joint-board-examination-program) | Pension (funding) | exam | current |
| EA-2L | [Pension EA-2 (Segment L) Examination](https://www.irs.gov/tax-professionals/enrolled-actuaries/joint-board-examination-program) | Pension (law) | exam | current |
| — | [Responsible pension actuarial experience](https://www.irs.gov/pub/irs-procure/enrollment-examination-program-booklet-fall-2026.pdf) | — | experience | current |

### SOA

40 requirements, in `scripts/exam_catalog.json`.

### Actuarial qualification certificate (Uzbekistan) (Uzbekistan)

Papers: No past questions were found.

Not confirmed: The website given is the official text of the rules. A related 2022 decision was replaced in December 2025, and which agency now runs the exam was not confirmed.

| Code | Name | Stage | Kind | Status |
|---|---|---|---|---|
| — | [Тест (Test: actuarial mathematics; statistics and probability; insurance and risk theory; investment and financial management)](https://lex.uz/docs/5170890) | Stage 1 | exam | current |
| — | [Имтиҳон билети (Exam paper: theory questions and practical problems in the same four subjects)](https://lex.uz/docs/5170890) | Stage 2 | exam | current |

<!-- /generated -->
