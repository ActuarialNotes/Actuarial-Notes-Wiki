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
    id: '2026-12-level-points',
    date: '2026-12-19',
    audience: 'existing',
    title: 'Every right answer now counts toward a level',
    body: [
      'A concept’s level is now counted in points: 1 point reaches Level 1, 2 reach Level 2 and 3 reach Level 3. A right answer gives a full point to the concept the question tests and to the concept you chose to practise, and half a point to the other concepts on it.',
      'A question you answered recently counts again, with no wait. A concept still moves up at most one level a day, and points past that carry over to the next day. The results after a quiz list Your concepts, with the points each one gained.',
      'A concept on more than one exam now shows its best level everywhere. Before, its page and its card could show different levels.',
    ],
  },
  {
    id: '2026-12-today-ticks',
    date: '2026-12-19',
    audience: 'existing',
    title: 'A concept on Today is ticked once you get it right',
    body: [
      'A concept in today’s session is now ticked when your latest answer on it today is right. Before, answering again a question you had missed that day, from Fix these or from Start, left the concept open however often you got it right.',
      'A concept still moves up at most one level a day, so it can be ticked and stay at its level until tomorrow.',
    ],
  },
  {
    id: '2026-12-session-questions',
    date: '2026-12-19',
    audience: 'existing',
    title: 'Today’s session asks a question on each concept itself',
    body: [
      'Start now asks, for each concept in Learn and Review, a question whose topic is that concept. Before, a question that only mentioned it could stand in, such as a duration question for Present Value, or a question you had missed on another topic.',
      'A question that only mentions a concept is used when no question on the concept itself would count toward its level today.',
    ],
  },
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
