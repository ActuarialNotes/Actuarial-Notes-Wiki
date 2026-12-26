// Where a job posting is (api/jobs-feed.js): its location as written, read
// into a city, a region and a country, then looked up in the gazetteer
// (api/_jobs/gazetteer.json, scripts/jobs-gazetteer.mjs). A posting that says
// Remote, Nationwide or only a region, or whose city the gazetteer doesn't
// have, is placed nowhere: never guessed onto the map.

export const US_STATES = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut',
  DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois',
  IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana',
  NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York',
  NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania',
  RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah',
  VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', PR: 'Puerto Rico',
}

export const CA_PROVINCES = {
  AB: 'Alberta', BC: 'British Columbia', MB: 'Manitoba', NB: 'New Brunswick', NL: 'Newfoundland and Labrador',
  NS: 'Nova Scotia', NT: 'Northwest Territories', NU: 'Nunavut', ON: 'Ontario', PE: 'Prince Edward Island',
  QC: 'Quebec', SK: 'Saskatchewan', YT: 'Yukon',
}

/** A name folded for lookup: lower case, no accents or punctuation, "Saint" as "st". */
export function foldName(name) {
  return String(name)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[.'’]/g, '')
    .replace(/[-–]/g, ' ')
    .replace(/\bsaint\b/g, 'st')
    .replace(/\bsainte\b/g, 'ste')
    .replace(/\s+/g, ' ')
    .trim()
}

const STATE_BY_NAME = Object.fromEntries(Object.entries(US_STATES).map(([c, n]) => [foldName(n), c]))
const PROVINCE_BY_NAME = Object.fromEntries(Object.entries(CA_PROVINCES).map(([c, n]) => [foldName(n), c]))
PROVINCE_BY_NAME['quebec'] = 'QC'

/** Every country's English name (and a few common forms) to its ISO code. */
const COUNTRY_BY_NAME = (() => {
  const out = { 'hong kong': 'HK', 'macau': 'MO', 'macao': 'MO', 'viet nam': 'VN', 'turkey': 'TR', 'czech republic': 'CZ', 'korea republic of': 'KR', 'usa': 'US', 'us': 'US', 'united states of america': 'US', 'uk': 'GB', 'england': 'GB', 'scotland': 'GB' }
  let names
  try { names = new Intl.DisplayNames(['en'], { type: 'region' }) } catch { return out }
  for (let a = 65; a <= 90; a++) for (let b = 65; b <= 90; b++) {
    const code = String.fromCharCode(a, b)
    try {
      const name = names.of(code)
      // An old code shares its name with today's (FX and FR are both "France", UK and GB "United Kingdom"): keep today's.
      const now = Intl.getCanonicalLocales(`und-${code}`)[0].slice(4)
      if (name && name !== code) out[foldName(name)] = now
    } catch { /* not a region */ }
  }
  out['netherlands'] = 'NL'
  out['hong kong'] = 'HK'
  return out
})()

const NOWHERE = /\b(remote|nationwide|national|multiple|various|anywhere|virtual|hybrid within|work (?:from|at) home|home[- ]based|wfh|tbd)\b/i

/** A region as written ("Illinois", "IL", "Quebec") to its country and code, or null. */
export function regionOf(text, country = null) {
  const f = foldName(text)
  const up = String(text).trim().toUpperCase()
  if ((!country || country === 'US') && (US_STATES[up] || STATE_BY_NAME[f])) return { country: 'US', region: US_STATES[up] ? up : STATE_BY_NAME[f] }
  if ((!country || country === 'CA') && (CA_PROVINCES[up] || PROVINCE_BY_NAME[f])) return { country: 'CA', region: CA_PROVINCES[up] ? up : PROVINCE_BY_NAME[f] }
  return null
}

export function countryOf(text) {
  return COUNTRY_BY_NAME[foldName(text)] ?? null
}

/**
 * A location as a posting writes it ("Bloomington, Illinois", "Winnipeg,
 * Manitoba, Canada", "New York, New York, United States", "Toronto or
 * Mississauga, Ontario, Canada", "Amsterdam, Netherlands") read into its
 * parts, or null when it names no city: Remote, Nationwide, a state alone.
 */
export function parseLocation(text) {
  if (typeof text !== 'string') return null
  const raw = text.replace(/\s+/g, ' ').trim()
  if (!raw || NOWHERE.test(raw)) return null
  // State Farm's "US-IL-Bloomington".
  const coded = raw.match(/^([A-Z]{2})-([A-Z]{2})-([^;,]+)/)
  if (coded) return { city: coded[3].trim(), region: coded[2], country: coded[1] }
  const parts = raw.split(/\s*,\s*/).filter(Boolean)
  let country = null
  if (parts.length > 1 && countryOf(parts[parts.length - 1]) && !regionOf(parts[parts.length - 1])) country = countryOf(parts.pop())
  if (parts.length === 0) return null
  const city = parts[0].split(/\s+(?:or|and|\/)\s+|\s*\/\s*/)[0].trim()
  if (parts.length === 1) {
    // A state or a country alone names no city.
    if (regionOf(city) || countryOf(city) || !country) return null
    return { city, region: null, country }
  }
  const reg = regionOf(parts[1], country)
  if (reg) return { city, region: reg.region, country: reg.country }
  if (!country) return null
  return { city, region: foldName(parts[1]), country }
}

// Three-letter country codes a career site writes ("GBR", "USA"): Intl names only the two-letter ones.
const ISO3 = {
  USA: 'US', CAN: 'CA', GBR: 'GB', IRL: 'IE', DEU: 'DE', FRA: 'FR', ESP: 'ES', ITA: 'IT', PRT: 'PT', NLD: 'NL', BEL: 'BE',
  LUX: 'LU', CHE: 'CH', AUT: 'AT', POL: 'PL', SWE: 'SE', NOR: 'NO', DNK: 'DK', FIN: 'FI', AUS: 'AU', NZL: 'NZ', SGP: 'SG',
  HKG: 'HK', CHN: 'CN', JPN: 'JP', KOR: 'KR', IND: 'IN', MYS: 'MY', PHL: 'PH', THA: 'TH', IDN: 'ID', TWN: 'TW', ARE: 'AE',
  ISR: 'IL', ZAF: 'ZA', BMU: 'BM', MEX: 'MX', BRA: 'BR', COL: 'CO', CHL: 'CL', ARG: 'AR',
}

/** A country as an address writes it ("US", "UK", "GBR", "United Kingdom") to its two-letter code, or null. */
export function countryCode(country) {
  if (!country) return null
  const text = String(country).trim()
  const up = text.toUpperCase()
  if (up === 'UK') return 'GB'
  if (/^[A-Z]{2}$/.test(up)) return up
  return ISO3[up] ?? countryOf(text)
}

/** A structured address (Ashby's, schema.org's) read into the same parts. */
export function parseAddress(locality, region, country) {
  if (!locality || NOWHERE.test(locality)) return null
  const code = countryCode(country)
  // A region written with its country ("GB-LND", "US-NY") is read without it.
  if (region && code && String(region).toUpperCase().startsWith(`${code}-`)) region = String(region).slice(3)
  const reg = region ? regionOf(region, code) : null
  const c = code ?? reg?.country ?? null
  if (!c) return null
  return { city: String(locality).trim(), region: reg ? reg.region : (region ? foldName(region) : null), country: c }
}

function countryName(code) {
  try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code } catch { return code }
}

/**
 * Where the parts are: the city's coordinates (degrees) and its label
 * ("Bloomington, IL", "Toronto, ON", "Amsterdam, Netherlands"), or null.
 */
export function locate(parts, gazetteer) {
  if (!parts) return null
  const { country } = parts
  const region = parts.region ?? ''
  // A number after the name, as a recruiter's form writes it ("New York 17+"), is not part of it.
  const written = parts.city.replace(/\s*\d+\+?$/, '') || parts.city
  const names = [foldName(written)]
  // A form's aside is not part of the name: "Unterföhring (bei München)", "Antwerpen / Berchem".
  const bare = foldName(written.replace(/\s*\(.*$/, '').split(/\s+\/\s+/)[0])
  if (bare && bare !== names[0]) names.push(bare)
  if (names[0].endsWith(' city')) names.push(names[0].slice(0, -5))
  if (names[0] === 'nyc') names.push('new york')
  for (const name of names) {
    const keys = [`${country}|${region}|${name}`]
    // A region the gazetteer spells differently: elsewhere than the US, the country's largest place of the name.
    if (country !== 'US') keys.push(`${country}||${name}`)
    for (const key of keys) {
      const at = gazetteer[key]
      if (!at) continue
      const city = written.replace(/ city$/i, c => (name === names[0] ? c : ''))
      const label = country === 'US' || country === 'CA' ? `${city}, ${parts.region}` : `${city}, ${countryName(country)}`
      return { lat: at[0] / 100, lng: at[1] / 100, label, country }
    }
  }
  return null
}

// The state or province a text names: a code in capitals ("CT---Hartford", "Newark, NJ"), the last of them
// ("Boulevard NE, Atlanta, GA"), else a name in full ("Ohio - Columbus").
function regionIn(text, country) {
  const names = country === 'US' ? US_STATES : country === 'CA' ? CA_PROVINCES : null
  if (!names) return null
  const code = (String(text).match(/(?<![A-Za-z])[A-Z]{2}(?![A-Za-z])/g) ?? []).filter(c => names[c]).pop()
  if (code) return code
  const f = ` ${foldName(text).replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ')} `
  // The longest first: "West Virginia" holds "Virginia".
  return Object.entries(names).sort((a, b) => b[1].length - a[1].length).find(([, n]) => f.includes(` ${foldName(n)} `))?.[0] ?? null
}

// Which regions of the US and Canada have a place of each name, so a city written without its state
// ("Toronto - 18 York Street") can be told when only one does. Made once per gazetteer.
const REGIONS_OF = new WeakMap()
function regionsOf(name, country, gazetteer) {
  let index = REGIONS_OF.get(gazetteer)
  if (!index) {
    index = new Map()
    for (const key of Object.keys(gazetteer)) {
      const [c, region, n] = key.split('|')
      if ((c !== 'US' && c !== 'CA') || !region) continue
      const at = `${c}|${n}`
      index.set(at, [...(index.get(at) ?? []), region])
    }
    REGIONS_OF.set(gazetteer, index)
  }
  return index.get(`${country}|${foldName(name)}`) ?? []
}

// Countries and territories that are one city, whose name is the city's.
export const CITY_STATES = { SG: 'Singapore', HK: 'Hong Kong', LU: 'Luxembourg', MC: 'Monaco', GI: 'Gibraltar' }
const NO_OFFICE = /\b(remote|virtual|anywhere|work (?:from|at) home|home[- ]based|wfh)\b/i

/**
 * The city of an office named the employer's way ("Hartford - Tower", "Puteaux
 * Bellini", "1271 Avenue of the Americas, New York, NY, USA"), helped by the
 * posting's address slug ("CT---Hartford"), or null. Only a name the gazetteer
 * has in that country, and in the US and Canada in the state or province the
 * office or the slug names, or the only one with a place of that name. A piece
 * that is a city's whole name comes before a city's name inside other words,
 * and an office written as remote has no city.
 */
export function findCity({ office, slug, country }, gazetteer) {
  if (!country || !office || NO_OFFICE.test(office)) return null
  const states = country === 'US' || country === 'CA'
  const path = String(slug ?? '').replace(/-{2,}/g, ' , ').replace(/-/g, ' ')
  if (NO_OFFICE.test(path)) return null
  if (country === 'MY') office = office.replace(/\bKL\b/, 'Kuala Lumpur')
  // Each is read in the state it names itself: the "LA" of "CA LA-515 Flower Street" is not Louisiana to the slug "Los-Angeles-CA".
  const inOffice = regionIn(office, country), inPath = regionIn(path, country)
  const officeRegion = inOffice ?? inPath, pathRegion = inPath ?? inOffice
  const stateNames = states ? Object.values(country === 'US' ? US_STATES : CA_PROVINCES).map(foldName) : []
  const at = (name, reg) => {
    if (name.length < 3 || /\d/.test(name) || countryOf(name)) return null
    if (states && !gazetteer[`${country}|${reg}|${foldName(name)}`]) return null
    const found = locate({ city: name === name.toUpperCase() ? name.toLowerCase().replace(/(^|[\s'-])\p{L}/gu, c => c.toUpperCase()) : name, region: reg, country }, gazetteer)
    return found && { ...found, label: found.label.replace(/^Washington D\.?C\.?,/i, 'Washington,') }
  }
  const pieces = text => text.split(/\s*[,|/()·:]\s*|\s+[-–]\s*|[-–]\s+/).map(p => p.trim()).filter(Boolean)
  const runs = text => pieces(text).flatMap(p => {
    const words = p.split(/[\s-]+/), whole = ` ${foldName(p)} `
    const out = []
    for (let n = Math.min(4, words.length); n >= 1; n--) for (let i = 0; i + n <= words.length; i++) out.push(words.slice(i, i + n).join(' '))
    // A word of a state's name is not a city: the "York" of "New York Office".
    return out.filter(r => r.length > 3 && !stateNames.some(s => s !== foldName(r) && whole.includes(` ${s} `) && ` ${s} `.includes(` ${foldName(r)} `)))
  }).sort((a, b) => b.split(' ').length - a.split(' ').length)
  const tries = [[pieces(office), officeRegion], [pieces(path), pathRegion], [runs(path), pathRegion], [runs(office), officeRegion]]
  if (states && !officeRegion) {
    // In the US only a whole piece: a street's or a building's word is a town somewhere.
    for (const name of (country === 'CA' ? tries : tries.slice(0, 2)).flatMap(t => t[0])) {
      const only = regionsOf(name, country, gazetteer)
      if (only.length === 1) return at(name, only[0])
    }
    return null
  }
  // A name that is a state's too ("New York", "Quebec") only when nothing else is a city.
  for (const asState of [false, true]) for (const [names, region] of tries) for (const name of names) {
    if (states && stateNames.includes(foldName(name)) !== asState) continue
    const found = at(name, region)
    if (found) return found
  }
  return CITY_STATES[country] ? locate({ city: CITY_STATES[country], region: null, country }, gazetteer) : null
}
