// The Assumptions Bank at run time (docs/assumptions-bank.md §4.6): finding a
// published figure in the export's sets. Pure; tested by
// src/lib/mcpAssumptions.test.ts, which also pins the two things mirrored from
// src/lib/assumptionBank.ts (the kinds and what "in force" means).

import { normalizeTerm, tokenize } from './knowledgeBase.js'

/** Mirrors the keys of ASSUMPTION_KINDS in src/lib/assumptionBank.ts. */
export const ASSUMPTION_KINDS = [
  'trend', 'loss-ratio', 'fixed-expense', 'variable-expense', 'total-expense', 'profit-provision',
  'development-factor', 'ulae-factor', 'tail-factor', 'reform-factor', 'discount-rate',
  'capital-ratio', 'capital-factor', 'confidence-level', 'mortality-ratio', 'cat-load', 'fact',
]

const PLACES = {
  canada: 'CA', 'united states': 'US', usa: 'US',
  alberta: 'CA-AB', 'british columbia': 'CA-BC', manitoba: 'CA-MB', 'new brunswick': 'CA-NB',
  'newfoundland and labrador': 'CA-NL', newfoundland: 'CA-NL', 'nova scotia': 'CA-NS',
  'northwest territories': 'CA-NT', nunavut: 'CA-NU', ontario: 'CA-ON', 'prince edward island': 'CA-PE',
  quebec: 'CA-QC', saskatchewan: 'CA-SK', yukon: 'CA-YT',
}

const PLACE_NAMES = new Map(Object.entries(PLACES).map(([name, code]) => [code, name]))

/** "CA-AB", "ca-ab" or "Alberta" → `CA-AB`; null for anything else. */
export function jurisdictionCode(value) {
  const raw = String(value ?? '').trim()
  if (/^[a-z]{2}(-[a-z]{2})?$/i.test(raw)) return raw.toUpperCase()
  return PLACES[normalizeTerm(raw)] ?? null
}

/**
 * A province named in a query, taken out of it: "Quebec trend" asks for
 * Quebec's, so another province's is no near match for it.
 */
function placeInQuery(query) {
  const text = ` ${normalizeTerm(query)} `
  // Longest first, so "newfoundland and labrador" is taken whole.
  const name = Object.keys(PLACES)
    .filter(n => PLACES[n].includes('-') && text.includes(` ${n} `))
    .sort((a, b) => b.length - a.length)[0]
  return name ? { code: PLACES[name], rest: text.replace(` ${name} `, ' ').trim() } : null
}

/** Whether a set is in force on a date. Mirrors `inForce` in src/lib/assumptionBank.ts. */
export function inForce(set, asOf, sets) {
  if (set.effective > asOf) return false
  if (!set.supersededBy) return true
  const next = sets.find(s => s.id === set.supersededBy)
  return !next || next.effective > asOf
}

/**
 * The rows matching a search, best first. `match` is `all` when they hold every
 * word of the query, and `closest` when none does and these hold at least half.
 */
export function searchAssumptions(sets, { query, kind, publisher, jurisdiction, asOf }) {
  const named = jurisdiction ? null : placeInQuery(query)
  const place = jurisdiction ?? named?.code
  const words = named ? named.rest : query
  // A place covers itself and its country: Alberta's insurers keep OSFI's rules too.
  const places = place ? new Set([place, place.split('-')[0]]) : null
  const wantedPublisher = publisher ? normalizeTerm(publisher) : null
  const pool = sets
    .filter(s => inForce(s, asOf, sets))
    .filter(s => !places || places.has(s.jurisdiction))
    .filter(s => !wantedPublisher || normalizeTerm(s.shortName) === wantedPublisher || normalizeTerm(s.publisher).includes(wantedPublisher))
    .flatMap(set => set.rows.filter(r => !kind || r.kind === kind).map(row => ({ set, row })))

  const terms = [...new Set(tokenize(words))]
  // Words that carry nothing to look for ("what is the…") find nothing, not everything.
  if (!terms.length) return { match: words ? 'closest' : 'all', hits: words ? [] : pool }

  const scored = pool.map(hit => {
    const { set, row } = hit
    const own = new Set(tokenize(`${row.label} ${row.kind} ${row.basis}`))
    const around = new Set(tokenize([
      row.meaning, set.title, set.publisher, set.shortName, set.edition, set.line, set.jurisdiction,
      PLACE_NAMES.get(set.jurisdiction) ?? '',
    ].join(' ')))
    const inRow = terms.filter(t => own.has(t)).length
    const matched = terms.filter(t => own.has(t) || around.has(t)).length
    return { hit, inRow, matched }
  })
  const all = scored.filter(s => s.matched === terms.length)
  const kept = all.length ? all : scored.filter(s => s.matched > 0 && s.matched >= terms.length / 2)
  // An entered row leads a blank one that matches as well.
  kept.sort((a, b) => b.matched - a.matched || b.inRow - a.inRow || Number(!a.hit.row.printed) - Number(!b.hit.row.printed))
  return { match: all.length ? 'all' : 'closest', hits: kept.map(s => s.hit) }
}

/** A set by its id, or one row of it by `<set>#<row>`; the withheld entry for a set kept out; null for neither. */
export function assumptionSet(kb, id) {
  const [setId, row] = String(id ?? '').trim().toLowerCase().split('#')
  const withheld = kb.withheldAssumptions.find(w => w.id.toLowerCase() === setId)
  if (withheld) return { withheld }
  const set = kb.assumptions.find(s => s.id.toLowerCase() === setId)
  if (!set) return null
  if (row === undefined) return { set, rows: set.rows }
  const rows = set.rows.filter(r => r.id.toLowerCase() === `${setId}#${row}`)
  return rows.length ? { set, rows } : null
}

/** The sets read off one resource page (`resource/<name>`). */
export function assumptionsFor(kb, docId) {
  return kb.assumptions.filter(s => s.docId === docId)
}
