#!/usr/bin/env node
/**
 * Load a team-projects seed into Supabase (docs/team-projects.md).
 *
 *   SUPABASE_URL=… SUPABASE_SERVICE_ROLE_KEY=… node quiz/scripts/team-seed.mjs <seed.json> [--dry-run]
 *
 * The seed is kept OUTSIDE this repository: briefs name partner staff and are
 * unsigned partner documents, and the repository is public. Its shape:
 *
 *   {
 *     "programs":  [{ "id", "name", "full_name", "host", "description" }],
 *     "cohorts":   [{ "id", "program_id", "term", "starts_on", "ends_on", "team_size", "hours_per_student", "milestones": [...] }],
 *     "projects":  [{ "id", "cohort_id", "title", "partner", "release_level", "sort", "brief": {...} }],
 *
 * (A brief's task may carry `readings`: resource pages' vault paths. Every
 * concept and reading a task names is checked against the vault first.)
 *     "invites":   [{ "code", "cohort_id", "role", "expires_at", "uses_left" }],
 *     "members":   [{ "email", "cohort_id", "role", "project_id"?, "display_name"? }]
 *   }
 *
 * A brief is what quiz/src/lib/teamProjects.ts `parseBrief` reads. Every row
 * is upserted, so running a seed again updates it. Members are looked up by
 * email among existing accounts (a mentor signs in once first); students join
 * with an invite code instead.
 *
 * Standard library only. The service-role key bypasses row-level security:
 * run this from your own machine, never from the app.
 */

import { existsSync, readFileSync } from 'node:fs'

const [file, ...flags] = process.argv.slice(2)
const dryRun = flags.includes('--dry-run')
const inVault = path => existsSync(new URL(`../../${path}`, import.meta.url))
const READING_PATH = /^Resources\/[^/]+\/[^/]+\.md$/
if (!file) {
  console.error('Usage: node quiz/scripts/team-seed.mjs <seed.json> [--dry-run]')
  process.exit(2)
}

const seed = JSON.parse(readFileSync(file, 'utf8'))
const url = process.env.SUPABASE_URL?.replace(/\/$/, '')
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

function check() {
  const problems = []
  const ids = kind => new Set((seed[kind] ?? []).map(r => r.id))
  const programs = ids('programs')
  const cohorts = ids('cohorts')
  const projects = ids('projects')
  for (const c of seed.cohorts ?? []) if (!programs.has(c.program_id)) problems.push(`cohort ${c.id}: no program ${c.program_id}`)
  for (const p of seed.projects ?? []) {
    if (!cohorts.has(p.cohort_id)) problems.push(`project ${p.id}: no cohort ${p.cohort_id}`)
    if (!Array.isArray(p.brief?.objectives) || p.brief.objectives.length === 0) problems.push(`project ${p.id}: a brief needs objectives`)
    // A task's due milestone and what it needs must each name something the seed defines.
    const cohort = (seed.cohorts ?? []).find(c => c.id === p.cohort_id)
    const milestoneIds = new Set([...(cohort?.milestones ?? []), ...(p.brief?.milestones ?? [])].map(m => m.id))
    const objectives = Array.isArray(p.brief?.objectives) ? p.brief.objectives : []
    const taskIds = new Set(objectives.flatMap(o => (o.tasks ?? []).map(t => t.id)))
    const sourceIds = new Set((p.brief?.dataSources ?? []).map(d => d.id))
    for (const o of objectives) {
      if (o.dueAt && !milestoneIds.has(o.dueAt)) problems.push(`project ${p.id}: objective ${o.id} is due at ${o.dueAt}, which is no milestone`)
      for (const t of o.tasks ?? []) {
        // A concept chip opens Concepts/<name>.md, and a reading a resource page: both must exist.
        for (const c of t.concepts ?? []) if (!inVault(`Concepts/${c}.md`)) problems.push(`project ${p.id}: task ${t.id} names concept "${c}", which has no page`)
        for (const r of t.readings ?? []) {
          if (!READING_PATH.test(r) || r.split('/').includes('..')) problems.push(`project ${p.id}: task ${t.id} reading ${r} is not a resource page's path`)
          else if (!inVault(r)) problems.push(`project ${p.id}: task ${t.id} reading ${r} is not in the vault`)
        }
        if (t.dueAt && !milestoneIds.has(t.dueAt)) problems.push(`project ${p.id}: task ${t.id} is due at ${t.dueAt}, which is no milestone`)
        for (const n of t.needs ?? []) {
          if (n === t.id) problems.push(`project ${p.id}: task ${t.id} needs itself`)
          else if (!taskIds.has(n) && !sourceIds.has(n)) problems.push(`project ${p.id}: task ${t.id} needs ${n}, which is no task or data source`)
        }
      }
    }
    for (const d of p.brief?.dataSources ?? []) {
      if (d.tier !== 'public' && d.url) problems.push(`project ${p.id}: ${d.id} is not public and must carry no link`)
      if (d.page && d.tier !== 'public') problems.push(`project ${p.id}: ${d.id} is not public and must name no vault page`)
      // The page a public source opens in the reader: a vault file that exists.
      if (d.page && !inVault(d.page)) problems.push(`project ${p.id}: ${d.id}'s page ${d.page} is not in the vault`)
    }
  }
  for (const i of seed.invites ?? []) if (!cohorts.has(i.cohort_id)) problems.push(`invite ${i.code}: no cohort ${i.cohort_id}`)
  for (const m of seed.members ?? []) {
    if (!cohorts.has(m.cohort_id)) problems.push(`member ${m.email}: no cohort ${m.cohort_id}`)
    if (m.project_id && !projects.has(m.project_id)) problems.push(`member ${m.email}: no project ${m.project_id}`)
  }
  return problems
}

async function rest(path, init = {}) {
  const res = await fetch(`${url}${path}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...init.headers },
  })
  const text = await res.text()
  if (!res.ok) throw new Error(`${init.method ?? 'GET'} ${path}: ${res.status} ${text}`)
  return text ? JSON.parse(text) : null
}

const upsert = (table, rows, onConflict) => rows.length === 0 ? null : rest(
  `/rest/v1/${table}${onConflict ? `?on_conflict=${onConflict}` : ''}`,
  { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) },
)

async function userIdByEmail(email) {
  for (let page = 1; page < 50; page++) {
    const { users } = await rest(`/auth/v1/admin/users?page=${page}&per_page=200`)
    const hit = users.find(u => u.email?.toLowerCase() === email.toLowerCase())
    if (hit) return hit.id
    if (users.length < 200) return null
  }
  return null
}

const problems = check()
if (problems.length) {
  console.error(problems.map(p => `  ${p}`).join('\n'))
  process.exit(1)
}
const counts = ['programs', 'cohorts', 'projects', 'invites', 'members'].map(k => `${(seed[k] ?? []).length} ${k}`).join(', ')
if (dryRun) {
  console.log(`The seed reads: ${counts}.`)
  process.exit(0)
}
if (!url || !key) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.')
  process.exit(2)
}

await upsert('team_programs', seed.programs ?? [])
await upsert('team_cohorts', seed.cohorts ?? [])
await upsert('team_projects', seed.projects ?? [])
await upsert('team_invites', (seed.invites ?? []).map(i => ({ ...i, code: i.code.trim().toUpperCase() })))
for (const m of seed.members ?? []) {
  const userId = await userIdByEmail(m.email)
  if (!userId) {
    console.warn(`  ${m.email}: no account yet; sign in once, then run the seed again.`)
    continue
  }
  await upsert('team_memberships', [{
    user_id: userId, cohort_id: m.cohort_id, role: m.role, project_id: m.project_id ?? null, display_name: m.display_name ?? '',
  }], 'user_id,cohort_id,role')
}
console.log(`Loaded ${counts}.`)
