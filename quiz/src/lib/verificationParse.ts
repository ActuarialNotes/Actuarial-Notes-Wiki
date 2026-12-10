// Reading VERIFY's records out of raw text: a content file's `verification:`
// block and a sidecar log (docs/verification.md). Apart from `verification.ts`,
// which judges what is read, because both go through the YAML reader
// (front-matter → js-yaml), which the first paint has no use for.

import fm from 'front-matter'
import { verificationFromAttributes, type LogEntry, type LogEntryType, type LogEntrySeverity, type LogEntryStatus, type Verification, type VerificationLog } from './verification'

/** Parse the block straight out of a markdown file's raw text. */
export function parseVerification(markdown: string): Verification | null {
  try {
    return verificationFromAttributes(fm<Record<string, unknown>>(markdown).attributes)
  } catch {
    return null
  }
}

const ENTRY_HEADING = /^##\s+\[([^\]]+)\]\s*(.*)$/
const ENTRY_FIELD = /^-\s+([A-Za-z_][A-Za-z0-9_]*):\s?(.*)$/

/**
 * Parse a sidecar log. Tolerant on purpose — a human can open one of these in
 * Obsidian and append a comment by hand, and their entry has to survive the
 * round trip into the next agent sweep verbatim.
 */
export function parseVerificationLog(raw: string): VerificationLog {
  let attrs: Record<string, unknown> = {}
  let body = raw
  try {
    const parsed = fm<Record<string, unknown>>(raw)
    attrs = (parsed.attributes ?? {}) as Record<string, unknown>
    body = parsed.body
  } catch {
    body = raw.replace(/^---\n[\s\S]*?\n---\n?/, '')
  }

  const entries: LogEntry[] = []
  let current: LogEntry | null = null
  let lastField: string | null = null

  const setField = (key: string, value: string) => {
    if (!current) return
    const existing = current.fields.find((f) => f.key === key)
    if (existing) existing.value = value
    else current.fields.push({ key, value })
  }

  for (const line of body.split('\n')) {
    const heading = ENTRY_HEADING.exec(line)
    if (heading) {
      current = {
        id: heading[1].trim(),
        title: heading[2].trim(),
        entryType: '', author: '', date: '', severity: '', status: '', resolves: '',
        applied: false,
        fields: [],
      }
      entries.push(current)
      lastField = null
      continue
    }
    if (!current) continue
    const field = ENTRY_FIELD.exec(line)
    if (field) {
      lastField = field[1]
      setField(lastField, field[2].trim())
      continue
    }
    if (lastField && /^[ \t]/.test(line) && line.trim()) {
      // A wrapped value: `evidence:` prose routinely runs to several lines.
      const existing = current.fields.find((f) => f.key === lastField)
      if (existing) existing.value = `${existing.value} ${line.trim()}`.trim()
      continue
    }
    if (!line.trim()) lastField = null
  }

  for (const entry of entries) {
    const get = (key: string) => entry.fields.find((f) => f.key === key)?.value ?? ''
    entry.entryType = get('entry_type').toLowerCase() as LogEntryType | ''
    entry.author = get('author')
    entry.date = get('date')
    entry.severity = get('severity').toLowerCase() as LogEntrySeverity | ''
    entry.status = get('status').toLowerCase() as LogEntryStatus | ''
    entry.resolves = get('resolves')
    entry.applied = get('applied').toLowerCase() === 'true'
  }

  return {
    target: attrs.target == null ? '' : String(attrs.target),
    created: attrs.created instanceof Date
      ? attrs.created.toISOString().slice(0, 10)
      : String(attrs.created ?? ''),
    entries,
  }
}
