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
      'A right answer now moves the concept the question mainly tests, and any concept tagged on it that fewer than 5 questions mainly test. Before, it moved every concept tagged on the question.',
      'A question you answered recently counts again once enough time has passed: the next day for a New concept, 3 days at Level 1, 7 at Level 2 and 14 at Level 3. Answering the same question again sooner still counts toward your score and your streak, but doesn’t move a level.',
      'Two misses in a row, on questions that count, move a concept at Level 2 or 3 down one level.',
      'Your levels so far are kept. Today’s session now offers only concepts that a question you can answer would move.',
    ],
    link: { label: 'How levels work', to: '/you/about/how-it-works' },
  },
]
