#!/usr/bin/env node
// Head offices of insurers and other employers of actuaries, for the Jobs
// map's Head offices layer (lib/employerHqs.ts, docs/jobs.md). Never hand-edit
// the JSON: add a line to EMPLOYERS below and re-run this.
//
//   node scripts/employer-hqs.mjs            # read every source and write
//   node scripts/employer-hqs.mjs --only id  # check one entry, write nothing
//
// Each line names the employer, the city and where that city is read from.
// Nothing is written on the line's say-so: the script fetches the source and
// keeps the entry only if the source states the city.
//
//   sec(...)   the company's record at the SEC (data.sec.gov): the ticker must
//              be the record's, and the city its business address (or its
//              mailing address, named so, where the business address is an
//              older office). A company with no ticker there (a mutual, a
//              firm listed elsewhere) gives the record's name instead, as a
//              pattern (`entity`), and the record must carry it.
//   page(...)  a page of the employer's own site: the city must be printed
//              within 160 characters of a word for a head office. The words
//              round it are kept as `quote`.
//
// The coordinates are the gazetteer's (api/_jobs/gazetteer.json), so a head
// office sits on the same point as that city's postings. An entry whose source
// can't be read, doesn't state the city, or whose city the gazetteer lacks
// fails the run; the JSON is written only when every entry passes.

import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { foldName, locate } from '../api/_jobs/locate.js'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUT = resolve(HERE, '../src/data/employerHqs.json')
const GAZETTEER = JSON.parse(readFileSync(resolve(HERE, '../api/_jobs/gazetteer.json'), 'utf8')).places

const sec = (id, name, ticker, cik, city, region, country, more = {}) => ({ id, name, city, region, country, basis: 'sec', ticker, cik, ...more })
const page = (id, name, url, city, region, country, more = {}) => ({ id, name, city, region, country, basis: 'page', url, ...more })

/**
 * `place`: the gazetteer's name for the city, where it differs from the one printed.
 * `mailing`: read the SEC record's mailing address (the business address is an older office).
 * `printed`: the city as the page writes it, where that isn't the English name.
 * `word`: the page's own word for being based there, where it uses none of HQ_WORD's.
 */
const EMPLOYERS = [
  // Property and casualty
  sec('allstate', 'Allstate', 'ALL', 899051, 'Northbrook', 'IL', 'US'),
  sec('progressive', 'Progressive', 'PGR', 80661, 'Mayfield Village', 'OH', 'US', { place: 'Mayfield' }),
  sec('travelers', 'Travelers', 'TRV', 86312, 'New York', 'NY', 'US', { mailing: true }),
  sec('aig', 'AIG', 'AIG', 5272, 'New York', 'NY', 'US'),
  sec('the-hartford', 'The Hartford', 'HIG', 874766, 'Hartford', 'CT', 'US'),
  sec('chubb', 'Chubb', 'CB', 896159, 'Zurich', '', 'CH'),
  sec('cna', 'CNA', 'CNA', 21175, 'Chicago', 'IL', 'US'),
  sec('markel', 'Markel', 'MKL', 1096343, 'Glen Allen', 'VA', 'US'),
  sec('w-r-berkley', 'W. R. Berkley', 'WRB', 11544, 'Greenwich', 'CT', 'US'),
  sec('cincinnati-financial', 'Cincinnati Financial', 'CINF', 20286, 'Fairfield', 'OH', 'US'),
  sec('the-hanover', 'The Hanover', 'THG', 944695, 'Worcester', 'MA', 'US'),
  sec('erie', 'Erie Insurance', 'ERIE', 922621, 'Erie', 'PA', 'US'),
  sec('kemper', 'Kemper', 'KMPR', 860748, 'Chicago', 'IL', 'US'),
  sec('selective', 'Selective', 'SIGI', 230557, 'Branchville', 'NJ', 'US'),
  sec('american-financial', 'American Financial Group', 'AFG', 1042046, 'Cincinnati', 'OH', 'US'),
  sec('mercury', 'Mercury Insurance', 'MCY', 64996, 'Los Angeles', 'CA', 'US'),
  sec('assurant', 'Assurant', 'AIZ', 1267238, 'Atlanta', 'GA', 'US'),
  // Life and annuities
  sec('metlife', 'MetLife', 'MET', 1099219, 'New York', 'NY', 'US'),
  sec('prudential-financial', 'Prudential Financial', 'PRU', 1137774, 'Newark', 'NJ', 'US'),
  sec('lincoln-financial', 'Lincoln Financial', 'LNC', 59558, 'Radnor', 'PA', 'US'),
  sec('principal', 'Principal', 'PFG', 1126328, 'Des Moines', 'IA', 'US'),
  sec('aflac', 'Aflac', 'AFL', 4977, 'Columbus', 'GA', 'US'),
  sec('unum', 'Unum', 'UNM', 5513, 'Chattanooga', 'TN', 'US'),
  sec('voya', 'Voya', 'VOYA', 1535929, 'New York', 'NY', 'US'),
  sec('equitable', 'Equitable', 'EQH', 1333986, 'New York', 'NY', 'US'),
  sec('globe-life', 'Globe Life', 'GL', 320335, 'McKinney', 'TX', 'US'),
  sec('genworth', 'Genworth', 'GNW', 1276520, 'Glen Allen', 'VA', 'US'),
  sec('brighthouse', 'Brighthouse Financial', 'BHF', 1685040, 'Charlotte', 'NC', 'US'),
  sec('corebridge', 'Corebridge Financial', 'CRBG', 1889539, 'Houston', 'TX', 'US'),
  sec('manulife', 'Manulife', 'MFC', 1086888, 'Toronto', 'ON', 'CA'),
  sec('sun-life', 'Sun Life', 'SLF', 1097362, 'Toronto', 'ON', 'CA'),
  sec('prudential-plc', 'Prudential plc', 'PUK', 1116578, 'London', '', 'GB'),
  // Health
  sec('unitedhealth', 'UnitedHealth Group', 'UNH', 731766, 'Eden Prairie', 'MN', 'US'),
  sec('elevance', 'Elevance Health', 'ELV', 1156039, 'Indianapolis', 'IN', 'US'),
  sec('cigna', 'Cigna', 'CI', 1739940, 'Bloomfield', 'CT', 'US'),
  sec('humana', 'Humana', 'HUM', 49071, 'Louisville', 'KY', 'US'),
  sec('cvs-health', 'CVS Health (Aetna)', 'CVS', 64803, 'Woonsocket', 'RI', 'US'),
  sec('centene', 'Centene', 'CNC', 1071739, 'St. Louis', 'MO', 'US'),
  // Reinsurance
  sec('rga', 'RGA', 'RGA', 898174, 'Chesterfield', 'MO', 'US'),
  sec('everest', 'Everest', 'EG', 1095073, 'Hamilton', '', 'BM'),
  sec('renaissancere', 'RenaissanceRe', 'RNR', 913144, 'Pembroke', '', 'BM', { place: 'Pembroke Parish' }),
  sec('arch', 'Arch Capital', 'ACGL', 947484, 'Pembroke', '', 'BM', { place: 'Pembroke Parish' }),
  sec('axis', 'AXIS Capital', 'AXS', 1214816, 'Pembroke', '', 'BM', { place: 'Pembroke Parish' }),
  // Consulting, brokers and data
  sec('aon', 'Aon', 'AON', 315293, 'Dublin', '', 'IE'),
  sec('wtw', 'WTW', 'WTW', 1140536, 'London', '', 'GB'),
  sec('verisk', 'Verisk', 'VRSK', 1442145, 'Jersey City', 'NJ', 'US'),
  // No ticker at the SEC: the record is known by its name
  sec('marsh-mclennan', 'Marsh McLennan (Mercer, Oliver Wyman)', 'MRSH', 62709, 'New York', 'NY', 'US'),
  sec('massmutual', 'MassMutual', null, 225602, 'Springfield', 'MA', 'US', { entity: /^MASSACHUSETTS MUTUAL LIFE INSURANCE CO$/ }),
  sec('new-york-life', 'New York Life', null, 71633, 'New York', 'NY', 'US', { entity: /^NEW YORK LIFE INSURANCE CO$/ }),
  sec('tiaa', 'TIAA', null, 315038, 'New York', 'NY', 'US', { entity: /^TEACHERS INSURANCE & ANNUITY ASSOCIATION OF AMERICA$/ }),
  sec('milliman', 'Milliman', null, 1064418, 'Seattle', 'WA', 'US', { entity: /^Milliman Inc\./ }),
  sec('intact', 'Intact', null, 1385426, 'Toronto', 'ON', 'CA', { entity: /^Intact Financial Corp$/ }),
  sec('canada-life', 'Canada Life (Great-West Lifeco)', null, 850918, 'Winnipeg', 'MB', 'CA', { entity: /^GREAT-WEST LIFECO INC\.$/ }),
  sec('legal-and-general', 'Legal & General', null, 764068, 'London', '', 'GB', { entity: /^Legal & General Group Plc$/ }),
  sec('sompo', 'Sompo', null, 1458205, 'Tokyo', '', 'JP', { entity: /^SOMPO HOLDINGS, INC\.$/ }),
  // Read off the employers' own pages
  page('lloyds', 'Lloyd’s', 'https://www.lloyds.com/about-lloyds/history/lloyds-buildings', 'London', '', 'GB', { word: 'is based in' }),
  page('state-farm', 'State Farm', 'https://goodneighborcenter.statefarm.com/', 'Bloomington', 'IL', 'US'),
  page('liberty-mutual', 'Liberty Mutual', 'https://www.libertymutual.com/customer-support', 'Boston', 'MA', 'US'),
  page('nationwide', 'Nationwide', 'https://news.nationwide.com/', 'Columbus', 'OH', 'US'),
  page('usaa', 'USAA', 'https://www.usaajobs.com/locations', 'San Antonio', 'TX', 'US'),
  page('american-family', 'American Family', 'https://newsroom.amfam.com/fast-facts/', 'Madison', 'WI', 'US'),
  page('geico', 'GEICO', 'https://www.geico.com/about/corporate/at-a-glance/', 'Bethesda', 'MD', 'US'),
  page('northwestern-mutual', 'Northwestern Mutual', 'https://www.northwesternmutual.com/contact-us/', 'Milwaukee', 'WI', 'US'),
  page('guardian', 'Guardian', 'https://www.guardianlife.com/contact-us', 'New York', 'NY', 'US'),
  page('pacific-life', 'Pacific Life', 'https://www.pacificlife.com/home/contact-us.html', 'Newport Beach', 'CA', 'US'),
  page('securian', 'Securian Financial', 'https://www.securian.com/about-us/our-company.html', 'St. Paul', 'MN', 'US'),
  page('mutual-of-omaha', 'Mutual of Omaha', 'https://www.mutualofomaha.com/about/newsroom/article/mutual-of-omaha-dedicates-new-downtown-omaha-headquarters', 'Omaha', 'NE', 'US'),
  page('bcbsa', 'Blue Cross Blue Shield Association', 'https://www.bcbs.com/contact-us', 'Chicago', 'IL', 'US'),
  page('kaiser-permanente', 'Kaiser Permanente', 'https://about.kaiserpermanente.org/who-we-are/fast-facts', 'Oakland', 'CA', 'US'),
  page('pinnacle', 'Pinnacle Actuarial Resources', 'https://pinnacleactuaries.com/locations', 'Bloomington', 'IL', 'US'),
  page('ncci', 'NCCI', 'https://www.ncci.com/pages/contactus.aspx', 'Boca Raton', 'FL', 'US'),
  page('gen-re', 'Gen Re', 'https://www.genre.com/aboutus/esg/social/dei', 'Stamford', 'CT', 'US'),
  page('desjardins', 'Desjardins', 'https://www.desjardins.com/en/contact-us/business-sectors.html', 'Lévis', 'QC', 'CA'),
  page('aviva-canada', 'Aviva Canada', 'https://www.aviva.ca/en/about-aviva/our-media-commitment', 'Markham', 'ON', 'CA'),
  page('co-operators', 'Co-operators', 'https://www.cooperators.ca/en/about-us/newsroom/2024-09-25', 'Guelph', 'ON', 'CA'),
  page('definity', 'Definity', 'https://www.definityfinancial.com/English/contact-us/default.aspx', 'Waterloo', 'ON', 'CA'),
  page('ia', 'iA Financial Group', 'https://ia.ca/business/office-space/1080-grande-allee-ouest', 'Quebec City', 'QC', 'CA'),
  page('beneva', 'Beneva', 'https://beneva.ca/en/newsroom/beneva-inaugurates-it-expertise-hub-saguenay', 'Quebec City', 'QC', 'CA'),
  page('wawanesa', 'Wawanesa', 'https://www.wawanesa.com/canada/about-us/', 'Winnipeg', 'MB', 'CA'),
  page('swiss-re', 'Swiss Re', 'https://www.swissre.com/about-us/office-locations.html', 'Zurich', '', 'CH'),
  page('zurich', 'Zurich Insurance', 'https://www.zurich.co.uk/about-us', 'Zurich', '', 'CH'),
  page('munich-re', 'Munich Re', 'https://www.munichre.com/landingpage/en/into-the-future.html', 'Munich', '', 'DE'),
  page('allianz', 'Allianz', 'https://careers.allianz.com/global/en/allianz-se', 'Munich', '', 'DE'),
  page('hannover-re', 'Hannover Re', 'https://www.hannover-re.com/en/directions/', 'Hannover', '', 'DE'),
  page('scor', 'SCOR', 'https://www.scor.com/en/contact-us', 'Paris', '', 'FR'),
  page('axa', 'AXA', 'https://www.axa.com/en/about-us/axa-contacts', 'Paris', '', 'FR'),
  page('generali', 'Generali', 'https://www.generali.com/info/legal-information', 'Trieste', '', 'IT'),
  page('aviva', 'Aviva', 'https://www.aviva.com/legal/', 'London', '', 'GB'),
  page('kpmg', 'KPMG', 'https://kpmg.com/xx/en/misc/governance.html', 'London', '', 'GB'),
  page('lcp', 'Lane Clark & Peacock', 'https://www.lcp.com/en/important-information-about-us-and-the-use-of-our-work', 'London', '', 'GB'),
  page('aia', 'AIA', 'https://www.aia.com/en/media-centre/photo-gallery', 'Hong Kong', '', 'HK'),
  page('tokio-marine', 'Tokio Marine', 'https://www.tokiomarinehd.com/en/company/information/', 'Tokyo', '', 'JP'),
  page('ping-an', 'Ping An', 'https://group.pingan.com/media/perspectives/Greater-Bay-Area-A-Connected-Future.html', 'Shenzhen', '', 'CN'),
  page('qbe', 'QBE', 'https://www.qbe.com/about-qbe', 'Sydney', '', 'AU'),
  page('africa-re', 'Africa Re', 'https://africa-re.com/leonidas-baragunzwa', 'Lagos', '', 'NG'),
]

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36'
const HQ_WORD = /(headquarter|head office|head-office|home office|corporate office|registered office|principal office|siège social|hauptsitz|hauptverwaltung)/i
const near = (a, b) => a === b || a.startsWith(`${b} `) || b.startsWith(`${a} `)

async function readSec(e) {
  const res = await fetch(`https://data.sec.gov/submissions/CIK${String(e.cik).padStart(10, '0')}.json`, { headers: { 'User-Agent': 'employer-hq-script/1.0 (data transcription)' } })
  if (!res.ok) throw new Error(`SEC answered ${res.status}`)
  const record = await res.json()
  if (e.ticker === null) {
    if (!e.entity.test(record.name)) throw new Error(`CIK ${e.cik} is ${record.name}, which isn't ${e.entity}`)
  } else if (!record.tickers.includes(e.ticker)) throw new Error(`CIK ${e.cik} is ${record.name} (${record.tickers.join(', ')}), not ${e.ticker}`)
  const address = record.addresses[e.mailing ? 'mailing' : 'business']
  if (!near(foldName(address.city), foldName(e.city))) throw new Error(`the SEC's ${e.mailing ? 'mailing' : 'business'} address says ${address.city}, not ${e.city}`)
  return {
    source: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${String(e.cik).padStart(10, '0')}`,
    stated: `${e.mailing ? 'Mailing' : 'Business'} address in the company’s record at the SEC`,
  }
}

function pageText(html) {
  return html
    .replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;|&#039;|&rsquo;/g, '’').replace(/&mdash;/g, '—').replace(/&#xD;|&#xA;/g, ' ')
    .replace(/\s+/g, ' ')
}

async function readPage(e) {
  const res = await fetch(e.url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' }, signal: AbortSignal.timeout(30000) })
  if (!res.ok) throw new Error(`${e.url} answered ${res.status}`)
  const text = pageText(await res.text())
  const city = e.printed ?? e.city
  const re = new RegExp(`\\b${city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi')
  for (let m; (m = re.exec(text));) {
    const around = text.slice(Math.max(0, m.index - 160), m.index + city.length + 160)
    if (!(e.word ? around.includes(e.word) : HQ_WORD.test(around))) continue
    // The quote: from the word boundary before to the one after, at most 200 characters round the city.
    const quote = text.slice(Math.max(0, m.index - 100), m.index + city.length + 100).replace(/^\S*\s/, '').replace(/\s\S*$/, '').trim()
    return { source: e.url, stated: 'The employer’s own page', quote }
  }
  throw new Error(`${e.url} doesn't print ${city} beside a word for a head office`)
}

const countryName = code => new Intl.DisplayNames(['en'], { type: 'region' }).of(code)

async function build(e, checked) {
  const read = e.basis === 'sec' ? await readSec(e) : await readPage(e)
  const at = locate({ city: e.place ?? e.city, region: e.region || null, country: e.country }, GAZETTEER)
  if (!at) throw new Error(`the gazetteer has no ${e.place ?? e.city} in ${e.country}`)
  return {
    id: e.id,
    name: e.name,
    city: e.region ? `${e.city}, ${e.region}` : `${e.city}, ${countryName(e.country)}`,
    country: e.country,
    lat: at.lat,
    lng: at.lng,
    ...read,
    checked,
  }
}

const only = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null
const checked = new Date().toISOString().slice(0, 10)
const out = []
let failed = 0
for (const e of EMPLOYERS) {
  if (only && e.id !== only) continue
  try {
    out.push(await build(e, checked))
    if (only) console.log(out.at(-1))
  } catch (err) {
    failed++
    console.error(`FAIL ${e.id}: ${err.message}`)
  }
  if (e.basis === 'sec') await new Promise(r => setTimeout(r, 120))
}
if (new Set(EMPLOYERS.map(e => e.id)).size !== EMPLOYERS.length) { console.error('FAIL: an id is used twice'); failed++ }
if (failed) process.exit(1)
if (!only) {
  writeFileSync(OUT, `${JSON.stringify({ note: 'Generated by scripts/employer-hqs.mjs. Never hand-edit.', employers: out }, null, 1)}\n`)
  console.log(`${out.length} head offices → ${OUT}`)
}
