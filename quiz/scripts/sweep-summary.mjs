// Gathers the route sweep's per-page results (sweep-report/results/*.json,
// written by sweep/sweep.spec.ts) into sweep-report/report.json and
// sweep-report/report.md, grouped by issue so one bug on forty pages reads as
// one line. Exits 1 when anything was found, 2 when there are no results.
import fs from 'node:fs'
import path from 'node:path'

const dir = path.resolve('sweep-report')
const resultsDir = path.join(dir, 'results')
const files = fs.existsSync(resultsDir) ? fs.readdirSync(resultsDir).filter((f) => f.endsWith('.json')) : []
if (!files.length) {
  console.error('No sweep results: run `npm run sweep` (the pages write them as they are checked).')
  process.exit(2)
}

const pages = files.map((f) => JSON.parse(fs.readFileSync(path.join(resultsDir, f), 'utf8')))
// One issue, many pages: key by kind and the message with numbers and slugs taken out.
const groups = new Map()
for (const p of pages) {
  for (const issue of p.issues) {
    const key = `${issue.kind}|${issue.detail.split('\n')[0].replace(/\d+/g, 'N').replace(/\/wiki\/\w+\/[^\s)]+/g, '/wiki/…')}`
    const g = groups.get(key) ?? { kind: issue.kind, detail: issue.detail, pages: [] }
    g.pages.push(`${p.project} ${p.path}`)
    groups.set(key, g)
  }
}
const sorted = [...groups.values()].sort((a, b) => b.pages.length - a.pages.length)
const seed = pages[0]?.seed
const clean = pages.filter((p) => !p.issues.length).length

fs.writeFileSync(path.join(dir, 'report.json'), JSON.stringify({ seed, pages: pages.length, clean, issues: sorted }, null, 2))

const lines = [
  `# Route sweep`,
  '',
  `Seed \`${seed}\` · ${pages.length} page loads · ${clean} clean · ${sorted.length} distinct issues`,
  '',
]
for (const g of sorted) {
  lines.push(`## ${g.kind} — ${g.pages.length} page load${g.pages.length === 1 ? '' : 's'}`, '', '```', g.detail, '```', '')
  for (const p of g.pages.slice(0, 12)) lines.push(`- ${p}`)
  if (g.pages.length > 12) lines.push(`- … and ${g.pages.length - 12} more`)
  lines.push('')
}
fs.writeFileSync(path.join(dir, 'report.md'), lines.join('\n'))
console.log(lines.slice(0, 3).join('\n'))
console.log(`Report: ${path.join(dir, 'report.md')}`)
process.exit(sorted.length ? 1 : 0)
