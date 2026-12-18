// What the app says it has changed (docs/notifications.md). Newest first. Each
// entry is shown once in the reader's notifications, from its date on, and
// kept there; `audience: 'existing'` shows it only to a reader who started
// before that date, for a change that only matters to someone used to the old
// way. Words follow docs/writing-style.md: say what changed and what it means
// for the reader, with the app's real figures.
//
// An id is never reused or changed: the reader's read marks are kept by id.

import type { Announcement } from '@/lib/notifications'

export const ANNOUNCEMENTS: readonly Announcement[] = [
  {
    id: '2026-12-levels',
    date: '2026-12-18',
    audience: 'existing',
    title: 'Levels now move only for what a question tests',
    body: [
      'An answer now counts toward the level of the concept the question mainly tests, and of any other concept on it with fewer than 5 questions of its own. Before, it counted toward every concept on the question.',
      'A question you answered recently counts toward a level again after a wait: the next day for a New or Forgotten concept, 3 days at Level 1, 7 at Level 2 and 14 at Level 3. Answered sooner, it still counts toward your score, XP and streak.',
      'Missing a concept at Level 2 or 3 twice in a row, on questions that count toward its level, moves it down one level.',
      'Your levels so far are kept. Today’s session now picks only concepts with a question that would count toward their level.',
    ],
    link: { label: 'Read how levels work', to: '/you/about/how-it-works' },
  },
]
