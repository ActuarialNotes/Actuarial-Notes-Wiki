// The Read step of Today's card (lib/readingRoutes.ts): the readings for a
// day's new concepts, which of them the reader has ticked, and the way to open
// one in the reader.
//
// The routes are a build-time module fetched when Today first asks, so they
// stay out of first paint. The ticks are the browser's, keyed by account and
// exam: a division ticked once stays read on every later day.

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useConceptPopup } from '@/hooks/useConceptPopup'
import {
  dayReadings,
  readLogFromStored,
  withRowRead,
  type ExamReading,
  type ReadLog,
  type ReadRow,
  type ReadingRoutes,
} from '@/lib/readingRoutes'
import { headingSlug, pathToEntryRef, type WikiEntryRef } from '@/lib/wikiRoutes'

const READ_KEY = 'actuarial_readings_read_v1'

let routesPromise: Promise<ReadingRoutes> | null = null
function loadRoutes(): Promise<ReadingRoutes> {
  routesPromise ??= import('virtual:reading-routes').then(m => m.default)
  return routesPromise
}

function useExamReadings(examPage: string | null): readonly ExamReading[] {
  const [routes, setRoutes] = useState<ReadingRoutes | null>(null)
  useEffect(() => {
    let live = true
    void loadRoutes().then(r => { if (live) setRoutes(r) }).catch(() => { /* no Read step */ })
    return () => { live = false }
  }, [])
  return useMemo(() => (examPage && routes ? routes[examPage] ?? [] : []), [routes, examPage])
}

function readStoredLog(key: string | null): ReadLog {
  if (!key) return {}
  try {
    const raw = localStorage.getItem(key)
    return raw ? readLogFromStored(JSON.parse(raw)) : {}
  } catch { return {} }
}

/** Open a reading's page in the reader at the first division to read. */
export function openReading(row: ReadRow): void {
  const page = pathToEntryRef(row.path)
  if (!page) return
  const heading = row.sections[0] ? headingSlug(row.sections[0].heading) : undefined
  const ref: WikiEntryRef = heading ? { ...page, heading } : page
  const state = useConceptPopup.getState()
  if (state.open) state.pushPage(state.pageIndex, ref)
  else state.openAt([ref], 0, null, null, null, { walk: 'question' })
}

export interface DayReadings {
  /** The readings for `concepts` on `day`. */
  rowsFor: (concepts: readonly string[], day: string) => ReadRow[]
  /** Tick a row as read on `day`, or take the tick back. */
  setRead: (row: ReadRow, day: string, read: boolean) => void
}

export function useDayReadings(userId: string | null, examKey: string | null, examPage: string | null): DayReadings {
  const readings = useExamReadings(examPage)
  const key = examKey ? `${READ_KEY}:${userId ?? 'visitor'}:${examKey}` : null
  const [log, setLog] = useState<ReadLog>(() => readStoredLog(key))
  useEffect(() => { setLog(readStoredLog(key)) }, [key])

  const rowsFor = useCallback(
    (concepts: readonly string[], day: string) => dayReadings(readings, concepts, log, day),
    [readings, log],
  )
  const setRead = useCallback((row: ReadRow, day: string, read: boolean) => {
    setLog(current => {
      const next = withRowRead(current, row, day, read)
      if (key) {
        try { localStorage.setItem(key, JSON.stringify(next)) } catch { /* private window */ }
      }
      return next
    })
  }, [key])

  return useMemo(() => ({ rowsFor, setRead }), [rowsFor, setRead])
}
