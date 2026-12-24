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
    id: '2026-12-exam-projects',
    date: '2026-12-24',
    audience: 'existing',
    title: 'You can now work projects for Exam P and Exam FM',
    body: [
      'You’ll find three projects for each exam under Apply. You get a brief and its data, work out three figures in R, Python or a spreadsheet, and deliver them with a short note. You’ll see which figures are right and, for a common mistake, what went wrong.',
      'Anyone can read a brief. You need Pro to start one.',
      'Projects are in Preview. If something in a brief or its results looks wrong, tell us with Send feedback.',
    ],
    link: { label: 'See the projects', to: '/project' },
  },
  {
    id: '2026-12-practice-counts',
    date: '2026-12-24',
    audience: 'existing',
    title: 'Practice you’ve already done now counts towards today’s session',
    body: [
      'Practice an exam and then add it, and what you got right that day counts towards its first session, whichever concepts it was on. If it was as much as the session holds, today is done.',
      'The same goes for any practice you do before you open Today.',
    ],
  },
  {
    id: '2026-12-partial-points',
    date: '2026-12-24',
    audience: 'existing',
    title: 'You now earn points for partly right answers',
    body: [
      'Get part of a question right and its concepts now earn that share of their points, rounded to the nearest half. On a question about a concept, 7 marks out of 8 earn 1 point and 4 out of 8 earn ½. Before, you earned nothing without full marks.',
      'A partly right answer that earns points doesn’t count as a miss either, so it won’t take you down a level.',
    ],
    link: { label: 'Read how levels work', to: LEVELS_HELP_PATH },
  },
  {
    id: '2026-12-level-points',
    date: '2026-12-19',
    audience: 'existing',
    title: 'You now earn points for every right answer',
    body: [
      'You now go up a level by earning points: 1 for Level 1, 2 for Level 2 and 3 for Level 3. Get a question about a concept right and you earn 1 point. A question that only uses it is usually worth ½.',
      'Questions you answered recently now count right away. You can still only go up one level a day. Extra points carry over.',
      'You can also lose a level. At Level 2 or 3, two misses in a row on a concept take you down one.',
      'If a concept is on more than one exam, you now see your best level on it everywhere. Before, you could see one level on its page and another on its card.',
    ],
    link: { label: 'Read how levels work', to: LEVELS_HELP_PATH },
  },
  {
    id: '2026-12-today-ticks',
    date: '2026-12-19',
    audience: 'existing',
    title: 'You tick off a concept on Today once you get it right',
    body: [
      'Get a concept right today and you’ve ticked it off, even if you missed it earlier in the day. Before, it stayed open.',
      'You can still only go up one level a day, so a concept can be ticked and stay at its level until tomorrow.',
    ],
  },
  {
    id: '2026-12-session-questions',
    date: '2026-12-19',
    audience: 'existing',
    title: 'You now get a question on each concept itself in today’s session',
    body: [
      'You now get questions about each concept itself in today’s session. Before, you could get one that only mentioned the concept, such as a duration question for Present Value.',
      'If no question is about the concept itself, you’ll still get one that uses it.',
    ],
  },
]
