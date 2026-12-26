// Hands the reader an iCalendar file (lib/community/calendar.ts): a download
// that Apple Calendar, Outlook and the rest open, and that iOS offers to add.

import { eventsIcs, icsFileName } from './calendar'
import type { CommunityEvent } from './places'

/** Hand the reader an iCalendar file: Apple Calendar, Outlook and the rest open it. */
export function downloadIcs(events: readonly CommunityEvent[], name: string) {
  const blob = new Blob([eventsIcs(events, new Date(), name)], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = icsFileName(name)
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
