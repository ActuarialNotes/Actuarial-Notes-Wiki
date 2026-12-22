// What the app says it has changed (docs/notifications.md). Newest first. Each
// entry is shown once in the reader's notifications, from its date on, and
// kept there; `audience: 'existing'` shows it only to a reader who started
// before that date, for a change that only matters to someone used to the old
// way. Words follow docs/writing-style.md: say what changed and what it means
// for the reader, with the app's real figures.
//
// An id is never reused or changed: the reader's read marks are kept by id.

import { LEVELS_HELP_PATH } from '@/lib/about'
import type { Announcement } from '@/lib/notifications'

export const ANNOUNCEMENTS: readonly Announcement[] = [
  {
    id: '2026-12-level-points',
    date: '2026-12-19',
    audience: 'existing',
    title: 'Every right answer now counts toward a level',
    body: [
      'You now go up a level by earning points: 1 for Level 1, 2 for Level 2 and 3 for Level 3. Get a question about a concept right and you earn 1 point. A question that only uses it is usually worth ½.',
      'Questions you answered recently now count right away. You can still only go up one level a day. Extra points carry over.',
      'Levels can also go down. At Level 2 or 3, two misses in a row drop a concept one level.',
      'A concept on more than one exam now shows its best level everywhere. Before, its page and its card could show different levels.',
    ],
    link: { label: 'Read how levels work', to: LEVELS_HELP_PATH },
  },
  {
    id: '2026-12-today-ticks',
    date: '2026-12-19',
    audience: 'existing',
    title: 'A concept on Today is ticked once you get it right',
    body: [
      'Get a concept right today and it’s ticked, even if you missed it earlier in the day. Before, it stayed open.',
      'You can still only go up one level a day, so a concept can be ticked and stay at its level until tomorrow.',
    ],
  },
  {
    id: '2026-12-session-questions',
    date: '2026-12-19',
    audience: 'existing',
    title: 'Today’s session asks a question on each concept itself',
    body: [
      'Today’s session now picks questions about each concept itself. Before, it could pick one that only mentioned the concept, such as a duration question for Present Value.',
      'If no question is about the concept itself, you’ll still get one that uses it.',
    ],
  },
]
