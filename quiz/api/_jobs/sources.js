// The sources of the Jobs map (api/jobs-feed.js), each read the way it
// publishes:
//
//   - employers' job boards on Greenhouse, Ashby and Lever, through their
//     public job board APIs;
//   - employers' own careers sites (Intact, Allianz, Munich Re, WTW, Swiss Re,
//     the health plans…), through the sitemap each publishes for search
//     engines and each posting page's schema.org JobPosting, or, on an SAP
//     SuccessFactors site, the page's meta tags;
//   - actuarial recruiters (DW Simpson, IPS Group, Eames, Star Actuarial), the
//     same way;
//   - Adzuna's search API, where the deployment holds a key.
//
// **Transcribed, never constructed**: a title, employer, link and date are
// passed through as the source states them; only a posting whose title says
// actuarial work is kept (`isActuarial`), from every source. Each posting's
// description is read for its tags (tags.js) and then dropped: the map keeps
// facts and a link, never the employer's text (docs/jobs.md).
//
// Not read: the CAS's and the Academy's career centres. Both publish RSS, but
// their terms bar using the site to find jobs for anyone but yourself, so a
// public feed of their postings waits for their permission (`permission:
// false`, skipped by api/jobs-feed.js; the parser stays for that day). Nor
// Workday's search, which answers anything but a browser with a bot check: an
// employer on Workday is read through the sitemaps its robots.txt publishes
// for search engines, the pages that file allows, and never past a refusal.
// SmartRecruiters' robots.txt bars its API, so it isn't read either.
//
// Workday's sitemaps list only an employer's newest hundred or so postings, and
// there are over a hundred employers: they are read by the daily job alone
// (`daily`, scripts/jobs-snapshot.mjs), which hands back the addresses it knew
// yesterday (`known`) so an older posting stays while its page is still up.
//
// The parsers are pure and tested (src/lib/jobsFeed.test.ts); the fetchers
// take `fetch` so the tests can hand them a page.

import { CITY_STATES, countryCode, parseAddress, parseLocation, regionOf } from './locate.js'
import { jobTags } from './tags.js'

// An employer's own careers site, read through the sitemap it publishes for
// search engines: the addresses that say actuarial work (`titled`), each page's
// schema.org JobPosting. `job` narrows the addresses where the sitemap also
// lists pages that are not postings.
const site = (id, employer, url, more = {}) => ({ id, name: employer, employer, kind: 'sitemap', url, titled: true, ...more })
// The same for a careers site on SAP SuccessFactors, which states a posting's facts as meta tags.
const rmk = (id, employer, host, more = {}) => ({ id, name: employer, employer, kind: 'rmk', url: `https://${host}/sitemap.xml`, job: '/job/', titled: true, ...more })

// An employer on Workday: `tenant` is its host ("travelers.wd5"), whose robots.txt names its sites' sitemaps.
const wd = (tenant, employer, area = null) => ({ id: `wd-${tenant.split('.')[0]}`, name: employer, employer, kind: 'workday', tenant, area, daily: true })
// An employer on Oracle Recruiting: its careers site's own public search, `host` less ".oraclecloud.com".
const oracle = (id, employer, host, siteNumber, area = null) => ({ id, name: employer, employer, kind: 'oracle', host: `${host}.oraclecloud.com`, siteNumber, area })

// A board's `area` is the employer's own line of business, used for a posting
// only when its words name none (tags.js, `jobArea`).
export const SOURCES = [
  { id: 'cas', name: 'CAS Career Center', kind: 'rss', url: 'https://careers.casact.org/jobs/?display=rss', permission: false },
  { id: 'academy', name: 'American Academy of Actuaries Career Center', kind: 'rss', url: 'https://careercenter.actuary.org/jobs/?display=rss', permission: false },
  {
    id: 'greenhouse', name: 'Greenhouse', kind: 'greenhouse',
    boards: { oscar: 'health', ethoslife: 'life', pieinsurance: 'pc', cloverhealth: 'health', coalition: 'pc', mavenclinic: 'health', waymo: null },
  },
  // Ashby's and Lever's job board APIs name no employer: each board's name as the employer writes it.
  {
    id: 'ashby', name: 'Ashby', kind: 'ashby',
    boards: {
      lemonade: { name: 'Lemonade', area: 'pc' }, akur8: { name: 'Akur8', area: 'pc' }, kin: { name: 'Kin Insurance', area: 'pc' },
      steadily: { name: 'Steadily', area: 'pc' }, openly: { name: 'Openly', area: 'pc' }, ladder: { name: 'Ladder', area: 'life' },
      shepherd: { name: 'Shepherd', area: 'pc' }, bestow: { name: 'Bestow', area: 'life' }, branchinsurance: { name: 'Branch', area: 'pc' }, standinsurance: { name: 'Stand Insurance', area: 'pc' },
      hyperexponential: { name: 'hyperexponential', area: 'pc' }, alan: { name: 'Alan', area: 'health' }, pearlhealth: { name: 'Pearl Health', area: 'health' },
    },
  },
  {
    id: 'lever', name: 'Lever', kind: 'lever',
    boards: {
      perrknight: { name: 'Perr&Knight', area: null }, protective: { name: 'Protective', area: 'life' },
      arcadia: { name: 'Arcadia', area: 'health' }, lyrahealth: { name: 'Lyra Health', area: 'health' },
    },
  },

  // Employers' own careers sites (found 2026-12-21 by reading the sitemap each names in its robots.txt).
  site('intact', 'Intact', 'https://careers.intactfc.com/sitemap.xml', { area: 'pc' }),
  site('allianz', 'Allianz', 'https://careers.allianz.com/global/en/sitemap_index.xml'),
  site('munichre', 'Munich Re', 'https://careers.munichre.com/sitemap.xml', { job: '/job/' }),
  site('marsh', 'Marsh McLennan', 'https://careers.marsh.com/global/en/sitemap_index.xml'),
  site('wtw', 'WTW', 'https://careers.wtwco.com/sitemap.xml', { job: '/jobs/' }),
  site('addactis', 'Addactis', 'https://careers.addactis.com/sitemap.xml', { job: '/annonce/', country: 'FR' }),
  site('wakam', 'Wakam', 'https://careers.wakam.com/sitemap.xml', { job: '/jobs/\\d', country: 'FR', area: 'pc' }),
  site('newyorklife', 'New York Life', 'https://careers.newyorklife.com/careers/sitemap.xml?domain=newyorklife.com&microsite=newyorklife.com', { job: '/careers/job/', area: 'life' }),
  site('tiaa', 'TIAA', 'https://careers.tiaa.org/sitemap.xml', { area: 'pension' }),
  site('qbe', 'QBE', 'https://careers.qbe.com/gb/en/sitemap.xml', { area: 'pc' }),
  site('pacificlife', 'Pacific Life', 'https://careers.pacificlife.com/us/en/sitemap.xml', { area: 'life' }),
  site('massmutual', 'MassMutual', 'https://careers.massmutual.com/jobs_sitemap.xml', { area: 'life' }),
  site('thrivent', 'Thrivent', 'https://careers.thrivent.com/sitemap.xml', { job: '/jobs/\\d', area: 'life' }),
  site('assurant', 'Assurant', 'https://jobs.assurant.com/sitemap.xml', { job: '/jobs/job/' }),
  site('uhg', 'UnitedHealth Group', 'https://careers.unitedhealthgroup.com/sitemap.xml', { job: '/job/', area: 'health' }),
  site('hcsc', 'HCSC', 'https://careers.hcsc.com/sitemap.xml', { job: '/job/', area: 'health' }),
  site('elevance', 'Elevance Health', 'https://careers.elevancehealth.com/sitemap.xml', { area: 'health' }),
  site('cigna', 'The Cigna Group', 'https://jobs.thecignagroup.com/us/en/sitemap.xml', { area: 'health' }),
  site('cvs', 'CVS Health', 'https://jobs.cvshealth.com/us/en/sitemap_index.xml', { area: 'health' }),
  site('humana', 'Humana', 'https://careers.humana.com/us/en/sitemap_index.xml', { area: 'health' }),
  site('excellus', 'Excellus BlueCross BlueShield', 'https://careers.excellusbcbs.com/us/en/sitemap.xml', { area: 'health' }),
  site('bcbsmn', 'Blue Cross and Blue Shield of Minnesota', 'https://careers.bluecrossmn.com/sitemap.xml', { job: '/job/', area: 'health' }),
  site('caresource', 'CareSource', 'https://careers.caresource.com/sitemap.xml', { job: '/job/', area: 'health' }),
  site('chenmed', 'ChenMed', 'https://careers.chenmed.com/us/en/sitemap_index.xml', { area: 'health' }),
  site('isio', 'Isio', 'https://careers.isio.com/sitemap.xml', { job: '/jobs/\\d', country: 'GB', area: 'pension' }),
  rmk('swissre', 'Swiss Re', 'careers.swissre.com'),
  rmk('hannoverre', 'Hannover Re', 'jobs.hannover-re.com'),
  rmk('partnerre', 'PartnerRe', 'careers.partnerre.com'),
  rmk('odyssey', 'Odyssey Group', 'careers.odysseygroup.com', { area: 'pc' }),
  rmk('wawanesa', 'Wawanesa', 'jobs.wawanesa.com', { area: 'pc' }),
  rmk('icbc', 'ICBC', 'careers.icbc.com', { area: 'pc' }),
  rmk('mapfre', 'MAPFRE', 'jobs.mapfre.com', { area: 'pc' }),
  rmk('farmers', 'Farmers Insurance', 'jobs.farmersinsurance.com'),
  rmk('erie', 'Erie Insurance', 'jobs.erieinsurance.com', { area: 'pc' }),
  rmk('lincoln', 'Lincoln Financial', 'jobs.lincolnfinancial.com', { area: 'life' }),
  rmk('aflac', 'Aflac', 'careers.aflac.com'),
  rmk('gjensidige', 'Gjensidige', 'jobs.gjensidige.com', { area: 'pc' }),
  rmk('discovery', 'Discovery', 'careers.discovery.co.za'),
  rmk('ey', 'EY', 'careers.ey.com'),

  // Found 2026-12-22, the same way.
  site('centene', 'Centene', 'https://jobs.centene.com/sitemap.xml', { job: '/jobs/\\d', area: 'health' }),
  site('icw', 'ICW Group', 'https://careers.icwgroup.com/sitemaps/index.xml', { job: '/job/$', area: 'pc' }),
  site('highmark', 'Highmark Health', 'https://careers.highmarkhealth.org/sitemap.xml', { job: '/job/', area: 'health' }),
  site('cdphp', 'CDPHP', 'https://careers.cdphp.com/us/en/sitemap.xml', { job: '/job/', area: 'health' }),
  site('bupauk', 'Bupa', 'https://careers.bupa.co.uk/sitemap.xml', { job: '/search-jobs/', country: 'GB', area: 'health' }),
  site('rbc', 'RBC', 'https://jobs.rbc.com/ca/en/sitemap.xml', { job: '/ca/en/job/', country: 'CA' }),
  site('bmo', 'BMO', 'https://jobs.bmo.com/ca/en/sitemap_index.xml', { job: '/ca/en/job/', country: 'CA' }),
  site('fidelity', 'Fidelity Investments', 'https://jobs.fidelity.com/sitemap.xml', { job: '/jobs/\\d' }),
  site('molina', 'Molina Healthcare', 'https://careers.molinahealthcare.com/sitemap.xml', { job: '/job/', area: 'health' }),
  site('amfam', 'American Family Insurance', 'https://careers.amfam.com/sitemap.xml', { job: '/jobs/r', area: 'pc' }),
  site('corewell', 'Corewell Health', 'https://careers.corewellhealth.org/us/en/sitemap_index.xml', { job: '/job/', area: 'health' }),
  site('societegenerale', 'Société Générale', 'https://careers.societegenerale.com/sitemap.xml', { job: '/offres-d-emploi/|/job-offers/', country: 'FR' }),
  site('pwcuk', 'PwC', 'https://jobs.pwc.co.uk/experienced/uk/en/sitemap_index.xml', { job: '/experienced/uk/en/job/', country: 'GB' }),
  site('fremtind', 'Fremtind', 'https://fremtind.teamtailor.com/sitemap.xml', { job: '/jobs/\\d', country: 'NO', area: 'pc' }),
  site('skandia', 'Skandia', 'https://skandia.teamtailor.com/sitemap.xml', { job: '/jobs/\\d', country: 'SE' }),
  site('ethias', 'Ethias', 'https://ethias.recruitee.com/sitemap.xml', { job: '/o/', country: 'BE' }),
  rmk('uniqa', 'UNIQA', 'careers.uniqagroup.com'),
  rmk('signaliduna', 'SIGNAL IDUNA', 'jobs.signal-iduna.de'),
  rmk('royallondon', 'Royal London', 'jobs.royallondon.com', { area: 'life' }),
  rmk('kofc', 'Knights of Columbus', 'careers.kofc.org', { area: 'life' }),

  // Employers on Oracle Recruiting.
  oracle('chubb', 'Chubb', 'fa-ewgu-saasfaprod1.fa.ocs', 'CX_2001', 'pc'),
  oracle('scor', 'SCOR', 'fa-errt-saasfaprod1.fa.ocs', 'CX_2001'),
  oracle('verisk', 'Verisk', 'fa-ewmy-saasfaprod1.fa.ocs', 'CX_1', 'pc'),
  oracle('gmfinancial', 'GM Financial', 'fa-exvu-saasfaprod1.fa.ocs', 'CX_1', 'pc'),
  oracle('afgroup', 'AF Group', 'ejko.fa.us2', 'CX_5', 'pc'),
  oracle('bcbsm', 'Blue Cross Blue Shield of Michigan', 'ejko.fa.us2', 'CX_3', 'health'),
  oracle('guidewell', 'GuideWell', 'fa-etum-saasfaprod1.fa.ocs', 'CX_1', 'health'),
  oracle('standardlife', 'Standard Life', 'fa-enor-saasfaprod1.fa.ocs', 'CX', 'life'),
  oracle('westfield', 'Westfield', 'fa-exdv-saasfaprod1.fa.ocs', 'careers', 'pc'),
  oracle('blueshieldca', 'Blue Shield of California', 'ecge.fa.us2', 'CX_1003', 'health'),
  oracle('income', 'Income Insurance', 'etvy.fa.ap2', 'CX_2001'),
  oracle('greateastern', 'Great Eastern', 'emnp.fa.ap2', 'gecareers', 'life'),
  oracle('exl', 'EXL', 'fa-ewjt-saasfaprod1.fa.ocs', 'CX_2'),
  oracle('definity', 'Definity', 'hdks.fa.ca2', 'CX_1', 'pc'),
  oracle('kpmggs', 'KPMG Global Services', 'ejgk.fa.em2', 'CX_3'),
  oracle('ascot', 'Ascot Group', 'fa-emkq-saasfaprod1.fa.ocs', 'CX', 'pc'),
  oracle('guardiangroup', 'Guardian Group', 'fa-eqnr-saasfaprod1.fa.ocs', 'CX_1020'),

  // Employers on Workday, read by the daily job. Not Assurant nor HCSC, whose own sites above list the same postings.
  wd('travelers.wd5', 'Travelers', 'pc'),
  wd('allstate.wd5', 'Allstate', 'pc'),
  wd('manulife.wd3', 'Manulife'),
  wd('aig.wd1', 'AIG', 'pc'),
  wd('sunlife.wd3', 'Sun Life'),
  wd('thehartford.wd5', 'The Hartford'),
  wd('cna.wd1', 'CNA', 'pc'),
  wd('kemper.wd5', 'Kemper', 'pc'),
  wd('gaig.wd1', 'Great American Insurance Group', 'pc'),
  wd('amfam.wd1', 'American Family Insurance', 'pc'),
  wd('pru.wd5', 'Prudential Financial', 'life'),
  wd('prudential.wd3', 'Prudential plc', 'life'),
  wd('unum.wd1', 'Unum'),
  wd('globelife.wd5', 'Globe Life', 'life'),
  wd('corebridgefinancial.wd1', 'Corebridge Financial', 'life'),
  wd('everestre.wd5', 'Everest', 'pc'),
  wd('archgroup.wd1', 'Arch', 'pc'),
  wd('axiscapital.wd1', 'AXIS Capital', 'pc'),
  wd('empower.wd12', 'Empower', 'pension'),
  wd('lloyds.wd3', 'Lloyd’s', 'pc'),
  wd('nationwide.wd1', 'Nationwide'),
  wd('usaa.wd1', 'USAA'),
  wd('geico.wd1', 'GEICO', 'pc'),
  wd('northwesternmutual.wd5', 'Northwestern Mutual', 'life'),
  wd('mutualofomaha.wd108', 'Mutual of Omaha'),
  wd('bcbsa.wd1', 'Blue Cross Blue Shield Association', 'health'),
  wd('guardianlife.wd5', 'Guardian Life', 'life'),
  wd('desjardins.wd10', 'Desjardins'),
  wd('aviva.wd1', 'Aviva'),
  wd('beneva.wd10', 'Beneva'),
  wd('ia.wd3', 'iA Financial Group'),
  wd('tmhcc.wd108', 'Tokio Marine HCC', 'pc'),
  wd('aia.wd3', 'AIA', 'life'),
  wd('pwc.wd3', 'PwC'),
  wd('hubinternational.wd1', 'HUB International'),
  wd('transre.wd1', 'TransRe', 'pc'),
  wd('countryfinancial.wd5', 'COUNTRY Financial'),
  wd('trustage.wd1', 'TruStage'),
  wd('sentryinsurance.wd1', 'Sentry', 'pc'),
  wd('encova.wd1', 'Encova', 'pc'),
  wd('njm.wd1', 'NJM', 'pc'),
  wd('pennmutual.wd1', 'Penn Mutual', 'life'),
  wd('athene.wd5', 'Athene', 'life'),
  wd('jackson.wd1', 'Jackson', 'life'),
  wd('transamerica.wd5', 'Transamerica', 'life'),
  wd('standard.wd1', 'The Standard'),
  wd('primerica.wd1', 'Primerica', 'life'),
  wd('cnoinc.wd5', 'CNO Financial Group'),
  wd('ameriprise.wd5', 'Ameriprise Financial', 'life'),
  wd('resolutionlife.wd5', 'Resolution Life', 'life'),
  wd('venerable.wd5', 'Venerable', 'life'),
  wd('bcbst.wd1', 'BlueCross BlueShield of Tennessee', 'health'),
  wd('bcbsaz.wd1', 'Blue Cross Blue Shield of Arizona', 'health'),
  wd('bcbsnc.wd5', 'Blue Cross NC', 'health'),
  wd('bcbsks.wd1', 'Blue Cross and Blue Shield of Kansas', 'health'),
  wd('bcbskc.wd1', 'Blue Cross and Blue Shield of Kansas City', 'health'),
  wd('bcbsri.wd1', 'Blue Cross & Blue Shield of Rhode Island', 'health'),
  wd('bcbsla.wd1', 'Blue Cross and Blue Shield of Louisiana', 'health'),
  wd('premera.wd5', 'Premera Blue Cross', 'health'),
  wd('point32health.wd5', 'Point32Health', 'health'),
  wd('devoted.wd1', 'Devoted Health', 'health'),
  wd('evolent.wd1', 'Evolent', 'health'),
  wd('primetherapeutics.wd1', 'Prime Therapeutics', 'health'),
  wd('fticonsulting.wd108', 'FTI Consulting'),
  wd('huron.wd1', 'Huron'),
  wd('crowe.wd12', 'Crowe'),
  wd('rsm.wd1', 'RSM'),
  wd('bdo.wd3', 'BDO'),
  wd('td.wd3', 'TD'),
  wd('foresters.wd3', 'Foresters Financial', 'life'),
  wd('hagerty.wd5', 'Hagerty', 'pc'),
  wd('uhaul.wd1', 'U-Haul'),
  wd('msamlin.wd3', 'MS Amlin', 'pc'),
  wd('challenger.wd3', 'Challenger', 'life'),
  wd('tal.wd3', 'TAL', 'life'),
  wd('fwd.wd3', 'FWD', 'life'),
  wd('oldmutual.wd3', 'Old Mutual'),
  wd('nngroup.wd3', 'NN Group'),
  wd('athora.wd3', 'Athora', 'life'),
  wd('swisslife.wd3', 'Swiss Life', 'life'),
  wd('genpact.wd108', 'Genpact'),
  wd('guidewire.wd5', 'Guidewire', 'pc'),
  wd('duckcreek.wd1', 'Duck Creek', 'pc'),
  wd('sedgwick.wd1', 'Sedgwick', 'pc'),
  wd('ryansg.wd5', 'Ryan Specialty', 'pc'),
  wd('acrisure.wd1', 'Acrisure'),
  wd('phsorg.wd1', 'Presbyterian Healthcare Services', 'health'),
  wd('frostbank.wd5', 'Frost'),
  wd('jeffersonhealth.wd5', 'Jefferson Health', 'health'),
  wd('porch.wd1', 'Porch', 'pc'),
  wd('godirect.wd5', 'Voya'),
  wd('aaaie.wd1', 'CSAA Insurance Group', 'pc'),
  wd('acg.wd1', 'The Auto Club Group', 'pc'),
  wd('markelcorp.wd5', 'Markel', 'pc'),
  wd('pacificsource.wd5', 'PacificSource', 'health'),
  wd('amica.wd503', 'Amica'),
  wd('gnw.wd1', 'Genworth', 'life'),
  wd('sentara.wd1', 'Sentara', 'health'),
  wd('fmr.wd1', 'Fidelity Investments'),
  wd('themutualgroup.wd108', 'The Mutual Group', 'pc'),
  wd('rlicorp.wd1', 'RLI', 'pc'),
  wd('ascensushr.wd1', 'Ascensus', 'pension'),
  wd('aoins.wd5', 'Auto-Owners Insurance', 'pc'),
  wd('chaucergroup.wd3', 'Chaucer', 'pc'),
  wd('just.wd3', 'Just Group', 'life'),
  wd('abeilleassurances.wd103', 'Abeille Assurances'),
  wd('ag2rlamondiale.wd3', 'AG2R La Mondiale'),
  wd('hyperiongrp.wd3', 'Howden'),
  wd('capita.wd3', 'Capita', 'pension'),
  wd('lifeworks.wd3', 'TELUS Health', 'pension'),
  wd('iatinsurancegroup.wd1', 'IAT Insurance Group', 'pc'),
  wd('hiscox.wd3', 'Hiscox', 'pc'),
  wd('hastingsdirect.wd3', 'Hastings Direct', 'pc'),
  wd('msreinsurance.wd502', 'MS Reinsurance', 'pc'),
  wd('willisre.wd107', 'Willis Re', 'pc'),
  wd('awac.wd108', 'Allied World', 'pc'),
  wd('sanford.wd5', 'Sanford Health', 'health'),
  wd('careoregon.wd12', 'CareOregon', 'health'),
  wd('lbg.wd3', 'Lloyds Banking Group'),
  wd('healthfirst.wd1', 'Healthfirst', 'health'),
  wd('geisinger.wd5', 'Geisinger', 'health'),
  wd('imh.wd108', 'Intermountain Health', 'health'),
  wd('nib.wd105', 'nib', 'health'),
  wd('absa.wd3', 'Absa'),
  wd('bupa.wd3', 'Bupa', 'health'),
  wd('deloitteie.wd3', 'Deloitte'),

  // Recruiters: a posting names the recruiter, never the client ("Through DW Simpson").
  { id: 'dwsimpson', name: 'DW Simpson', kind: 'sitemap', url: 'https://jobs.dwsimpson.com/sitemap/102685/sitemap.xml', recruiter: true, pace: 8 },
  { id: 'ipsgroup', name: 'IPS Group', kind: 'sitemap', url: 'https://www.ipsgroup.co.uk/job_listing-sitemap.xml', job: '/job/', titled: true, recruiter: true, country: 'GB' },
  { id: 'eames', name: 'Eames Consulting', kind: 'sitemap', url: 'https://www.eamesconsulting.com/sitemap.xml', job: '/jobs/\\d', titled: true, recruiter: true, country: 'GB' },
  { id: 'hfg', name: 'HFG', kind: 'sitemap', url: 'https://www.hfg.co.uk/sitemap.xml', job: '/job/', titled: true, recruiter: true, country: 'GB' },
  { id: 'oliverjames', name: 'Oliver James', kind: 'sitemap', url: 'https://www.oliverjames.com/en-gb/sitemap_index.xml', job: '/jobs/[^/]+-\\d+/?$', titled: true, recruiter: true },
  { id: 'staractuarial', name: 'Star Actuarial', kind: 'sitemap', url: 'https://www.staractuarial.com/api/sitemap.xml', job: '/job/', recruiter: true, country: 'GB' },

  // Adzuna, a job search engine whose API is made for showing its results elsewhere. Read only where
  // the deployment holds a key (ADZUNA_APP_ID, ADZUNA_APP_KEY); without one it is skipped.
  {
    // Its free key allows 25 calls a minute and 2,500 a month: 63 a day at most, one every two and a half seconds.
    // A search wants every word it is given, so the two English ones are two searches.
    id: 'adzuna', name: 'Adzuna', kind: 'adzuna', daily: true, pages: { us: 8, gb: 4, ca: 3, in: 2, au: 2, de: 2, fr: 2 },
    countries: ['us', 'ca', 'gb', 'au', 'nz', 'sg', 'in', 'za', 'de', 'fr', 'nl', 'it', 'es', 'ch', 'be', 'at', 'pl', 'br', 'mx'],
    words: { de: 'aktuar', at: 'aktuar', fr: 'actuaire', it: 'attuario', es: 'actuario', mx: 'actuario', br: 'atuario', nl: 'actuaris', pl: 'aktuariusz' },
  },
]

/** The sources that are read: every one but those waiting for permission. The `daily` ones only by the daily job. */
export const READ_SOURCES = SOURCES.filter(s => s.permission !== false)

/** A location written as remote work: "Remote", "Remote US", "Remote - USA", "Work from home". */
export function saysRemote(text) {
  return typeof text === 'string' && /\b(remote|work (?:from|at) home|home[- ]based|wfh|telecommute|virtual)\b/i.test(text)
}

/**
 * Remote, as the source flags it, unless the title says the role is hybrid and
 * not remote: DW Simpson marks "Senior Actuary - Hybrid" as TELECOMMUTE, and the
 * posting's own words win.
 */
export function remoteUnlessHybrid(flagged, title) {
  return flagged && !(/\bhybrid\b/i.test(title) && !saysRemote(title))
}

/** A title that says actuarial work: "Actuary", "Actuarial Analyst", "Actuariat", "Actuaire", "Aktuar", "Attuario", "Atuário". */
export function isActuarial(title) {
  return /actuar|actuair|aktuar|attuar|atu[aá]ri/i.test(title)
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export function decodeEntities(text) {
  return String(text)
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\u00a0/g, ' ')
}

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))
  return m ? decodeEntities(m[1]).trim() : ''
}

const isoDate = value => {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10)
}

const clean = text => String(text).replace(/\s+/g, ' ').trim()

/**
 * A YM Careers RSS feed's postings. The title is "Job title | Employer", the
 * description opens with the location ("Bloomington, Illinois, …"), and the
 * link is the posting's page, its number the job's id on the network.
 */
export function parseYmRss(xml, source) {
  const out = []
  for (const [, item] of String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const full = clean(tag(item, 'title'))
    const cut = full.lastIndexOf(' | ')
    const title = cut > 0 ? full.slice(0, cut).trim() : full
    const employer = cut > 0 ? full.slice(cut + 3).trim() : null
    if (!title || !isActuarial(title)) continue
    const url = tag(item, 'link')
    if (!/^https:\/\//.test(url)) continue
    const id = url.match(/\/jobs\/(?:rss\/)?(\d+)/)?.[1] ?? url
    const description = clean(tag(item, 'description'))
    // The location is what comes before the text: the description's first two or three comma parts.
    const lead = description.match(/^((?:[^,]{1,60},\s*){1,3})/)?.[1] ?? ''
    const location = lead.split(',').map(s => s.trim()).filter(Boolean)
    const place = bestParts(location)
    const written = place ? location.slice(0, place.n).join(', ') : (location[0] ?? '')
    out.push({
      id: `ym:${id}`,
      title,
      employer: employer && /^https?:\/\//.test(employer) ? new URL(employer).hostname.replace(/^www\./, '') : employer,
      source: source.id,
      url,
      posted: isoDate(tag(item, 'pubDate')),
      location: written || null,
      remote: saysRemote(written),
      parts: place ? [place.parts] : [],
      tags: jobTags({ title, description }),
    })
  }
  return out
}

// The description's leading parts run into its text ("Moorestown, New Jersey, As a
// Summer Intern…"): the shortest run of them that reads as a place.
function bestParts(parts) {
  for (let n = 1; n <= Math.min(3, parts.length); n++) {
    const read = parseLocation(parts.slice(0, n).join(', '))
    if (read) return { parts: read, n }
  }
  return null
}

/** A Greenhouse board's postings (`/v1/boards/<board>/jobs`). */
export function parseGreenhouse(json, board, area = null) {
  const jobs = Array.isArray(json?.jobs) ? json.jobs : []
  return jobs.flatMap(j => {
    const title = clean(j?.title ?? '')
    const url = j?.absolute_url
    if (!title || !isActuarial(title) || typeof url !== 'string' || !/^https:\/\//.test(url)) return []
    const location = typeof j?.location?.name === 'string' ? clean(j.location.name) : null
    return [{
      id: `gh:${board}:${j.id}`,
      title,
      employer: typeof j.company_name === 'string' ? j.company_name : null,
      source: 'greenhouse',
      url,
      posted: isoDate(j.first_published ?? j.updated_at),
      location,
      reqId: typeof j.requisition_id === 'string' && j.requisition_id.trim() ? j.requisition_id.trim() : null,
      // Greenhouse has no remote field: the location as the employer writes it says so or not.
      remote: remoteUnlessHybrid(saysRemote(location), title),
      parts: [parseLocation(location ?? '')].filter(Boolean),
      // Greenhouse sends the description as escaped HTML: decoded once into HTML, read by tags.js.
      tags: jobTags({ title, description: decodeEntities(j.content ?? ''), employerArea: area }),
    }]
  })
}

/** An Ashby board's postings (`posting-api/job-board/<board>`): the main address and every other one. */
export function parseAshby(json, board, employer, area = null) {
  const jobs = Array.isArray(json?.jobs) ? json.jobs : []
  return jobs.flatMap(j => {
    const title = clean(j?.title ?? '')
    const url = j?.jobUrl
    if (!title || !isActuarial(title) || j?.isListed === false || typeof url !== 'string' || !/^https:\/\//.test(url)) return []
    const addresses = [j.address, ...(Array.isArray(j.secondaryLocations) ? j.secondaryLocations.map(s => s?.address) : [])]
    const parts = addresses
      .map(a => a?.postalAddress)
      .filter(Boolean)
      .map(p => parseAddress(p.addressLocality, p.addressRegion, p.addressCountry))
      .filter(Boolean)
    const written = [j.location, ...(Array.isArray(j.secondaryLocations) ? j.secondaryLocations.map(s => s?.location) : [])].filter(Boolean)
    return [{
      id: `ashby:${board}:${j.id}`,
      title,
      employer,
      source: 'ashby',
      url,
      posted: isoDate(j.publishedAt),
      location: written.length ? written.join(' · ') : null,
      // Ashby's `workplaceType` says so (Remote, Hybrid or OnSite); its `isRemote` is true for a hybrid
      // role too, so it counts only where no workplace type is given, as a written "Remote" does.
      remote: remoteUnlessHybrid(j.workplaceType ? j.workplaceType === 'Remote' : j.isRemote === true || written.some(saysRemote), title),
      parts,
      tags: jobTags({ title, description: j.descriptionPlain ?? j.descriptionHtml ?? '', employerArea: area }),
    }]
  })
}

/** A Lever board's postings (`/v0/postings/<board>?mode=json`); Lever names no employer, so the board's own name is given. */
export function parseLever(json, board, employer, area = null) {
  const jobs = Array.isArray(json) ? json : []
  return jobs.flatMap(j => {
    const title = clean(j?.text ?? '')
    const url = j?.hostedUrl
    if (!title || !isActuarial(title) || typeof url !== 'string' || !/^https:\/\//.test(url)) return []
    const all = Array.isArray(j.categories?.allLocations) && j.categories.allLocations.length ? j.categories.allLocations : [j.categories?.location]
    const written = all.filter(l => typeof l === 'string' && l.trim()).map(clean)
    const lists = Array.isArray(j.lists) ? j.lists.map(l => `${l?.text ?? ''} ${l?.content ?? ''}`).join(' ') : ''
    return [{
      id: `lever:${board}:${j.id}`,
      title,
      employer,
      source: 'lever',
      url,
      posted: typeof j.createdAt === 'number' ? isoDate(j.createdAt) : null,
      location: written.length ? written.join(' · ') : null,
      // Lever's `workplaceType` says so (remote, hybrid or on-site); without one, the location as written.
      remote: remoteUnlessHybrid(j.workplaceType && j.workplaceType !== 'unspecified' ? j.workplaceType === 'remote' : written.some(saysRemote), title),
      parts: written.map(l => parseLocation(l)).filter(Boolean),
      tags: jobTags({ title, description: `${j.description ?? j.descriptionPlain ?? ''} ${lists}`, employerArea: area }),
    }]
  })
}

/**
 * The posting pages a site's sitemap lists: the addresses matching the
 * source's `job` pattern (DW Simpson's `/jb/` when it gives none), and, where
 * the address carries the title (`titled`), only those that say actuarial work,
 * so a large employer's other postings are never fetched.
 */
export function sitemapJobUrls(xml, source = {}) {
  const job = source.job ? new RegExp(source.job) : source.titled ? /./ : /^https:\/\/[^/]+\/jb\//
  const urls = [...String(xml).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => decodeEntities(m[1])).filter(u => /^https:\/\//.test(u) && job.test(u))
  if (!source.titled) return urls
  return urls.filter(u => { try { return isActuarial(decodeURIComponent(u)) } catch { return isActuarial(u) } })
}

/** The sitemaps a sitemap index names. */
export function sitemapIndexUrls(xml) {
  return [...String(xml).matchAll(/<sitemap>[\s\S]*?<loc>\s*([^<\s]+)\s*<\/loc>/g)].map(m => decodeEntities(m[1])).filter(u => /^https:\/\//.test(u))
}

// A page still up long after it was posted is an advertisement, not a vacancy: half a year is the limit.
const STALE_DAYS = 183
function tooOld(posted, now) {
  const d = new Date(posted)
  return !Number.isNaN(d.getTime()) && now - d > STALE_DAYS * 86400000
}

// A short, stable id for a posting page whose address ends in no number.
function pageId(url) {
  const tail = url.match(/(\d{4,})\/?(?:[?#].*)?$/)?.[1]
  if (tail) return tail
  let h = 5381
  for (let i = 0; i < url.length; i++) h = ((h << 5) + h + url.charCodeAt(i)) >>> 0
  return h.toString(36)
}

// The city out of a form's field: less its aside and a state written into it ("North York - Toronto, ON (Hybr" is Toronto).
const formCity = text => clean(String(text).replace(/\s*\(.*$/, '').replace(/,\s*[A-Z]{2}\s*$/, '')).split(/\s+[-–]\s+/).pop()

// A country that is one city: an address naming only the country names the city.

const meta = (html, prop) => {
  const m = String(html).match(new RegExp(`<meta[^>]*(?:itemprop|property|name)="${prop}"[^>]*content="([^"]*)"`, 'i'))
  return m ? clean(decodeEntities(m[1])) : ''
}

/**
 * A posting page of an SAP SuccessFactors career site (Swiss Re, Hannover Re,
 * Aflac): it carries no JobPosting block, but states the same facts as meta
 * tags. The address is "City, ST, CC", "City, CC" or "ST, CC"; a state alone
 * names no city.
 */
export function parseRmkPage(html, url, source, now = new Date()) {
  const title = meta(html, 'og:title')
  if (!title || !isActuarial(title)) return null
  const posted = meta(html, 'datePosted')
  if (tooOld(posted, now)) return null
  let parts = null
  let written = ''
  const locality = meta(html, 'addressLocality')
  if (locality) {
    const region = meta(html, 'addressRegion'), country = meta(html, 'addressCountry')
    const city = formCity(locality)
    parts = parseAddress(city, region, country)
    written = [city, region, country].filter(Boolean).join(', ')
  } else {
    const bits = meta(html, 'streetAddress').split(/\s*,\s*/).filter(Boolean)
    // A postal code after the country ("OSLO, NO, 0191") is no part of the place.
    while (bits.length > 1 && /\d/.test(bits[bits.length - 1])) bits.pop()
    const last = bits[bits.length - 1] ?? ''
    const country = /^[A-Za-z]{2}$/.test(last) && (bits.length > 1 || CITY_STATES[last.toUpperCase()]) ? countryCode(last) : null
    if (country) {
      const rest = bits.slice(0, -1)
      const region = rest.length > 1 ? rest[rest.length - 1] : null
      const city = rest.length === 0 ? CITY_STATES[country] ?? null
        : rest.length === 1 && regionOf(rest[0], country) ? null
        : formCity(rest[0])
      if (city) parts = parseAddress(city, region, country)
      written = [city, region && regionOf(region, country) ? region : null, city ? null : rest[0], country].filter(Boolean).join(', ')
    } else written = bits.join(', ')
  }
  // A page that states neither a place nor a date is not read as a posting: nothing would say where or when.
  if (!written && !posted) return null
  // The description sits after the page's own marker; the page's menus before it are not the posting's words.
  const at = String(html).indexOf('jobdescription')
  return {
    id: `${source.id}:${pageId(url)}`,
    title,
    employer: source.employer ?? null,
    source: source.id,
    url,
    posted: isoDate(posted),
    location: written || null,
    remote: remoteUnlessHybrid(saysRemote(written) || saysRemote(title), title),
    parts: parts ? [parts] : [],
    tags: jobTags({ title, description: at >= 0 ? String(html).slice(at, at + 30000).replace(/^[^>]*>/, '') : '', employerArea: source.area ?? null }),
  }
}

/** A posting page's schema.org JobPosting, or null (one past its `validThrough` too). */
export function parseJobPostingPage(html, url, source, now = new Date()) {
  for (const [, block] of String(html).matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    let data
    try { data = JSON.parse(block) } catch { continue }
    const posting = [data].flat().find(d => d && d['@type'] === 'JobPosting')
    if (!posting) continue
    const title = clean(decodeEntities(posting.title ?? ''))
    if (!title || !isActuarial(title)) return null
    if (posting.validThrough && new Date(posting.validThrough) < now) return null
    const places = [posting.jobLocation].flat().filter(Boolean)
    // A recruiter's form may leave the city blank and write it as the region ("London"), and the
    // country not at all: the site's own country (`source.country`) stands in for it.
    // (Assurant writes the address as a list and the city as its `name`.)
    const addresses = places.flatMap(l => [l.address].flat()).filter(a => a && typeof a === 'object').map(a => {
      const country = (typeof a.addressCountry === 'object' ? a.addressCountry?.name : a.addressCountry) || source.country || null
      const city = a.addressLocality || a.name
      const locality = city || (a.addressRegion && !regionOf(a.addressRegion, countryCode(country)) ? a.addressRegion : null)
      return { locality, region: city ? a.addressRegion : null, country }
    })
    const parts = addresses.map(a => parseAddress(a.locality, a.region, a.country)).filter(Boolean)
    // As written: the city, and its state or province where the region is one ("London Jobs" is a form's word, not a region).
    const written = addresses.map(a => [a.locality, a.region && regionOf(String(a.region).replace(/^[A-Z]{2}-/, ''), countryCode(a.country)) ? String(a.region).replace(/^[A-Z]{2}-/, '') : null].filter(Boolean).join(', ')).filter(Boolean)
    const listed = [...new Set(written)]
    if (tooOld(posting.datePosted, now)) return null
    return {
      id: `${source.id}:${url.match(/\/(\d+)\/?$/)?.[1] ?? pageId(url)}`,
      title,
      // A recruiter's page names the recruiter as the organisation, never the client; an employer's own site is the employer's.
      employer: source.employer ?? null,
      source: source.id,
      url,
      posted: isoDate(posting.datePosted),
      location: listed.join(' · ') || null,
      // schema.org's own word for remote work, or the address written as remote.
      remote: remoteUnlessHybrid([posting.jobLocationType].flat().includes('TELECOMMUTE') || written.some(saysRemote), title),
      reqId: typeof posting.identifier?.value === 'string' ? posting.identifier.value : null,
      parts,
      tags: jobTags({ title, description: decodeEntities(posting.description ?? ''), employerArea: source.area ?? null }),
    }
  }
  return null
}

/**
 * A Workday posting page: a schema.org JobPosting whose place is the office as
 * the employer names it ("Hartford - Tower", "Puteaux Bellini") with only a
 * country, and whose address carries the city as a slug ("CT---Hartford"). Both
 * go on as `find`, read against the gazetteer when the posting is placed
 * (locate.js, `findCity`). Workday writes TELECOMMUTE on hybrid roles too, so
 * remote is only what the office's name, the slug or the title says.
 */
export function parseWorkdayPage(html, url, source, now = new Date()) {
  const job = parseJobPostingPage(html, url, source, now)
  if (!job) return null
  const block = String(html).match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/)
  const posting = JSON.parse(block[1])
  const slug = decodeSlug(url.match(/\/job\/([^/]+)\/[^/]+$/)?.[1] ?? '')
  const find = [posting.jobLocation].flat().map(l => l?.address).filter(Boolean)
    .map(a => ({ office: clean(decodeEntities(a.addressLocality ?? '')), slug, country: countryCode(a.addressCountry) }))
    .filter(f => f.country)
  const written = find.map(f => f.office).filter(Boolean)
  return {
    ...job,
    // The requisition ends the address ("…_R-54106"), its copies numbered after it ("-1").
    id: `${source.id}:${url.match(/_([^_/]+?)(?:-\d)?$/)?.[1] ?? pageId(url)}`,
    title: job.title.replace(/^XMLNAME[- ]/, ''),
    location: [...new Set(written)].join(' · ') || null,
    remote: remoteUnlessHybrid([written[0], slug.replace(/-/g, ' '), job.title].some(saysRemote), job.title),
    parts: [],
    find,
  }
}

const decodeSlug = slug => { try { return decodeURIComponent(slug) } catch { return slug } }

/** The sitemaps a robots.txt names, less any its employer marks as not for the public. */
export function robotsSitemaps(text) {
  return [...String(text).matchAll(/^\s*sitemap:\s*(https:\/\/\S+)/gim)].map(m => m[1]).filter(u => !/confidential|private|internal/i.test(u))
}

/** One posting of an Oracle Recruiting site's search, with its own page's description where that was read. */
export function parseOracle(req, detail, source, now = new Date()) {
  const title = clean(req?.Title ?? '')
  if (!title || !req.Id || !isActuarial(title) || tooOld(req.PostedDate, now)) return null
  const all = [{ Name: req.PrimaryLocation }, ...(Array.isArray(req.secondaryLocations) ? req.secondaryLocations : [])].map(l => clean(l?.Name ?? '')).filter(Boolean)
  // A city that is its own country is written alone or twice ("Singapore, Singapore").
  const parts = all.map(l => {
    const own = countryCode(l.split(',').pop().trim())
    return CITY_STATES[own] ? { city: CITY_STATES[own], region: null, country: own } : parseLocation(l)
  }).filter(Boolean)
  return {
    id: `${source.id}:${req.Id}`,
    title,
    employer: source.employer,
    source: source.id,
    url: `https://${source.host}/hcmUI/CandidateExperience/en/sites/${source.siteNumber}/job/${encodeURIComponent(req.Id)}`,
    posted: isoDate(req.PostedDate),
    location: [...new Set(all)].join(' · ') || null,
    remote: remoteUnlessHybrid(req.WorkplaceTypeCode ? req.WorkplaceTypeCode === 'ORA_REMOTE' : saysRemote(title), title),
    parts,
    tags: jobTags({ title, description: [detail?.ExternalDescriptionStr, detail?.ExternalQualificationsStr, detail?.ExternalResponsibilitiesStr].filter(Boolean).join(' ') || req.ShortDescriptionStr || '', employerArea: source.area ?? null }),
  }
}

/**
 * One page of Adzuna's search (`/v1/api/jobs/<country>/search/<page>`), a job
 * search engine with an API made for showing its results elsewhere: the title,
 * employer and date as it states them, its own link (its terms ask for it), and
 * the place its `area` names, from the country down ("US", "Illinois", "Cook
 * County", "Chicago"). Its description is a snippet, read for tags like any other.
 */
export function parseAdzuna(json, country, source) {
  const results = Array.isArray(json?.results) ? json.results : []
  return results.flatMap(r => {
    const title = clean(String(r?.title ?? '').replace(/<[^>]+>/g, ''))
    const url = r?.redirect_url
    if (!title || !isActuarial(title) || typeof url !== 'string' || !/^https:\/\//.test(url)) return []
    const area = Array.isArray(r.location?.area) ? r.location.area.filter(a => typeof a === 'string') : []
    const code = country.toUpperCase() === 'UK' ? 'GB' : country.toUpperCase()
    // The city is the last of the area, unless that is a county or the region itself.
    const city = area.length > 2 ? area[area.length - 1] : null
    const parts = city && !/\bcounty\b/i.test(city) ? parseAddress(city, area[1], code) : null
    const written = typeof r.location?.display_name === 'string' ? clean(r.location.display_name) : null
    // Where the area ends at a county, Adzuna's own coordinates for the posting place it, under the name Adzuna gives.
    const region = regionOf(area[1] ?? '', code)
    const named = area.length > 2 ? area[area.length - 1] : null
    const at = !parts && named && Number.isFinite(r.latitude) && Number.isFinite(r.longitude)
      ? { lat: r.latitude, lng: r.longitude, label: region ? `${named}, ${region.region}` : `${named}, ${area[0]}`, country: code }
      : null
    const employer = typeof r.company?.display_name === 'string' ? clean(r.company.display_name) : null
    return [{
      id: `adzuna:${r.id}`,
      title,
      employer,
      source: source.id,
      url,
      posted: isoDate(r.created),
      location: written,
      remote: remoteUnlessHybrid(saysRemote(written) || saysRemote(title), title),
      parts: parts ? [parts] : [],
      ...(at ? { at } : {}),
      tags: jobTags({ title, description: r.description ?? '' }),
    }]
  })
}

// ── Fetching ────────────────────────────────────────────────────────────────

const HEADERS = { 'user-agent': 'ActuarialNotes/1.0 (+https://quiz.actuarialnotes.com)', accept: '*/*' }

async function get(fetchFn, url, ms) {
  const ctl = new AbortController()
  const timer = setTimeout(() => ctl.abort(), ms)
  try {
    const res = await fetchFn(url, { headers: HEADERS, signal: ctl.signal })
    if (!res.ok) throw Object.assign(new Error(`${res.status}`), { status: res.status, retryAfter: res.headers?.get?.('retry-after') })
    return await res.text()
  } finally { clearTimeout(timer) }
}

// Workday serves every employer from the same hosts and counts them together: one request starts every
// second across all of them, and a 429 stops them all for as long as it asks (a minute at most)
// before that address is tried again.
let nextAt = 0
const WORKDAY_GAP = 1000
const sleep = ms => new Promise(go => setTimeout(go, ms))
async function getWorkday(fetchFn, url, left, gap = WORKDAY_GAP) {
  for (let attempt = 0; ; attempt++) {
    for (;;) {
      const now = Date.now()
      if (now >= nextAt) { nextAt = now + gap; break }
      if (nextAt - now > left()) throw new Error('out of time')
      await sleep(nextAt - now)
    }
    try { return await get(fetchFn, url, Math.min(left(), 20000)) } catch (e) {
      if (attempt === 2 || (e.status !== 429 && !(e.status >= 500))) throw e
      if (e.status === 429) nextAt = Math.max(nextAt, Date.now() + gap * 10 * (attempt + 1), Date.now() + Math.min(60, Number(e.retryAfter) || 0) * 1000)
    }
  }
}

// A few at a time, until the list or the time runs out; `partial` says the time did, `failed` collects what wasn't read.
async function each(items, limit, deadline, fn, failed = null) {
  let next = 0
  const worker = async () => {
    while (next < items.length && Date.now() < deadline - 300) {
      const item = items[next++]
      // One missing leaves the rest; a page that is gone is no failure.
      try { await fn(item) } catch (e) { if (e?.status !== 404 && e?.status !== 410) failed?.push(item) }
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  failed?.push(...items.slice(next))
  return next < items.length
}

// A board API's boards, each read on its own: one board failing leaves the others.
async function boards(source, read) {
  const lists = await Promise.allSettled(Object.entries(source.boards).map(([b, about]) => read(b, about)))
  return { jobs: lists.flatMap(r => (r.status === 'fulfilled' ? r.value : [])), ok: lists.some(r => r.status === 'fulfilled') }
}

/** The posting pages of a site's sitemap, following a sitemap index down two levels. */
async function sitemapUrls(source, fetchFn, left) {
  const queue = [source.url].flat().map(u => [u, 0])
  const seen = new Set()
  const urls = new Set()
  while (queue.length && seen.size < 40) {
    const [u, depth] = queue.shift()
    if (seen.has(u)) continue
    seen.add(u)
    let xml
    // The first sitemap must be read; one of an index's many may be missing.
    try { xml = await get(fetchFn, u, left()) } catch (e) { if (depth === 0 && seen.size === 1) throw e; continue }
    if (/<sitemapindex/i.test(xml)) { if (depth < 2) for (const c of sitemapIndexUrls(xml)) queue.push([c, depth + 1]) } else for (const j of sitemapJobUrls(xml, source)) urls.add(j)
  }
  return [...urls]
}

/**
 * One source's postings; a source that can't be read gives none, and says so.
 * A source that needs a key the deployment doesn't hold is `skipped`. `known` is
 * the addresses read last time, asked again where a sitemap lists only the newest
 * (Workday); `failed`, the pages that couldn't be read, whose postings may still be up.
 */
export async function readSource(source, { fetchFn = fetch, deadline = Date.now() + 8000, env = {}, known = [] } = {}) {
  const left = () => Math.max(500, deadline - Date.now())
  try {
    if (source.kind === 'rss') return { jobs: parseYmRss(await get(fetchFn, source.url, left()), source), ok: true }
    if (source.kind === 'greenhouse') {
      // The list without descriptions (a large employer's is megabytes with them), then only the actuarial postings' own.
      return boards(source, async (b, area) => {
        const list = JSON.parse(await get(fetchFn, `https://boards-api.greenhouse.io/v1/boards/${b}/jobs`, left()))
        const wanted = (Array.isArray(list?.jobs) ? list.jobs : []).filter(j => isActuarial(j?.title ?? ''))
        const full = await Promise.all(wanted.map(async j => {
          try { return { ...j, ...JSON.parse(await get(fetchFn, `https://boards-api.greenhouse.io/v1/boards/${b}/jobs/${j.id}`, left())) } } catch { return j }
        }))
        return parseGreenhouse({ jobs: full }, b, area)
      })
    }
    if (source.kind === 'ashby') return boards(source, async (b, { name, area }) => parseAshby(JSON.parse(await get(fetchFn, `https://api.ashbyhq.com/posting-api/job-board/${b}`, left())), b, name, area))
    if (source.kind === 'lever') return boards(source, async (b, { name, area }) => parseLever(JSON.parse(await get(fetchFn, `https://api.lever.co/v0/postings/${b}?mode=json`, left())), b, name, area))
    if (source.kind === 'sitemap' || source.kind === 'rmk') {
      const urls = await sitemapUrls(source, fetchFn, left)
      const parse = source.kind === 'rmk' ? parseRmkPage : parseJobPostingPage
      const jobs = [], failed = []
      const partial = await each(urls, source.pace ?? 6, deadline, async url => {
        const job = parse(await get(fetchFn, url, left()), url, source)
        if (job) jobs.push(job)
      }, failed)
      return { jobs, ok: true, partial, failed }
    }
    if (source.kind === 'workday') {
      const maps = robotsSitemaps(await getWorkday(fetchFn, `https://${source.tenant}.myworkdayjobs.com/robots.txt`, left, source.gap))
      const urls = new Set(), jobs = [], failed = [], lost = []
      let why = 'out of time'
      let partial = await each(maps, 4, deadline, async map => {
        try {
          for (const u of sitemapJobUrls(await getWorkday(fetchFn, map, left, source.gap), { job: '/job/', titled: true })) urls.add(u)
        } catch (e) { why = e?.message ?? why; throw e }
      }, lost)
      for (const u of known) urls.add(u)
      partial = await each([...urls], 4, deadline, async url => {
        const job = parseWorkdayPage(await getWorkday(fetchFn, url, left, source.gap), url, source)
        if (job) jobs.push(job)
      }, failed) || partial
      const ok = maps.length === 0 || lost.length < maps.length
      return { jobs, ok, partial, failed, ...(ok ? {} : { error: why }) }
    }
    if (source.kind === 'oracle') {
      const api = `https://${source.host}/hcmRestApi/resources/latest`
      const found = new Map()
      for (const word of ['actuarial', 'actuary', 'aktuar']) for (let offset = 0; offset < 400; offset += 100) {
        const list = JSON.parse(await get(fetchFn, `${api}/recruitingCEJobRequisitions?onlyData=true&expand=requisitionList.secondaryLocations&finder=findReqs;siteNumber=${source.siteNumber},limit=100,offset=${offset},keyword=${word},sortBy=RELEVANCY`, left())).items?.[0]?.requisitionList ?? []
        for (const r of list) if (isActuarial(r?.Title ?? '')) found.set(r.Id, r)
        if (list.length < 100) break
      }
      const jobs = []
      const partial = await each([...found.values()], 4, deadline, async r => {
        let detail = null
        // The description is only read for tags: a posting whose page fails is still a posting.
        try { detail = JSON.parse(await get(fetchFn, `${api}/recruitingCEJobRequisitionDetails?expand=all&onlyData=true&finder=ById;Id=%22${encodeURIComponent(r.Id)}%22,siteNumber=${source.siteNumber}`, left())).items?.[0] ?? null } catch { /* tagged off its title */ }
        const job = parseOracle(r, detail, source)
        if (job) jobs.push(job)
      })
      return { jobs, ok: true, partial }
    }
    if (source.kind === 'adzuna') {
      const id = env.ADZUNA_APP_ID, key = env.ADZUNA_APP_KEY
      if (!id || !key) return { jobs: [], ok: true, skipped: true }
      const jobs = []
      let read = 0
      const pages = source.countries.flatMap(c => [source.words[c] ?? ['actuary', 'actuarial']].flat()
        .flatMap(word => Array.from({ length: source.pages?.[c] ?? 1 }, (_, i) => [c, word, i + 1])))
      const done = new Set() // searches whose last page was read
      const partial = await each(pages, 1, deadline, async ([country, word, page]) => {
        if (done.has(country + word)) return
        const url = `https://api.adzuna.com/v1/api/jobs/${country}/search/${page}?app_id=${encodeURIComponent(id)}&app_key=${encodeURIComponent(key)}&results_per_page=50&title_only=${encodeURIComponent(word)}&sort_by=date&content-type=application/json`
        const json = JSON.parse(await get(fetchFn, url, left()))
        jobs.push(...parseAdzuna(json, country, source))
        read++
        if ((json.results?.length ?? 0) < 50) done.add(country + word)
        await sleep(source.wait ?? 2500)
      })
      return { jobs, ok: read > 0, partial }
    }
  } catch (e) {
    return { jobs: [], ok: false, error: e?.message ?? 'failed' }
  }
  return { jobs: [], ok: false }
}
