// The sticker book (docs/stickers.md), authored as data.
//
// A sticker is unlocked once, for good, when one of the reader's running counts
// reaches its target: questions answered right, pages read, days in a row,
// connections found. The counts are fed from every part of the app
// (lib/stickers.ts says which moment adds to which count); this file only
// declares the stickers, so adding one is a data edit.
//
// Ids are kept in the reader's record, so never reuse or rename one.

/** A running count a sticker is earned against. */
export type StickerCounter =
  | 'signup' // an account made
  | 'quizzes' // quizzes finished
  | 'correct' // questions answered right
  | 'hard' // hard questions answered right
  | 'perfect' // quizzes of PERFECT_QUIZ_MIN or more, every answer right
  | 'practice_exams' // Practice Exams finished
  | 'night' // quizzes finished between 10 pm and 4 am
  | 'early' // quizzes finished between 4 am and 7 am
  | 'mistakes' // missed questions answered right on a second look
  | 'pages' // concept pages read
  | 'pdfs' // documents read in the PDF reader
  | 'searches' // searches made
  | 'streak' // the longest streak, in days (the highest reached, not a sum)
  | 'goals' // daily goals met
  | 'collected' // flashcards collected
  | 'level3' // concepts brought to Level 3
  | 'revived' // Forgotten concepts answered right
  | 'battles' // Quiz Battles played
  | 'connections' // Concept Craft connections found
  | 'medals' // Concept Craft medals won
  | 'podcasts' // daily podcast episodes played to the end
  | 'classes' // classes sat to the end
  | 'tools' // tools opened
  | 'projects' // projects started
  | 'shop' // things bought in the Gem Shop

/** Counts that keep the highest value reached rather than adding up. */
export const PEAK_COUNTERS: ReadonlySet<StickerCounter> = new Set(['streak'])

/** The shape a sticker is cut to. */
export type StickerShape = 'circle' | 'burst' | 'square' | 'shield' | 'flower'

export type StickerSection = 'Getting started' | 'Practice' | 'Learn' | 'Streaks' | 'Mastery' | 'More'

export const STICKER_SECTIONS: readonly StickerSection[] = [
  'Getting started', 'Practice', 'Learn', 'Streaks', 'Mastery', 'More',
]

/** Features still closed to some readers: a sticker earned in one is left out of their book. */
export type StickerFeature = 'games' | 'classes' | 'tools' | 'projects'

export interface StickerDef {
  id: string
  name: string
  /** How it is earned, as a reader is told it. */
  how: string
  section: StickerSection
  counter: StickerCounter
  target: number
  /** A lucide icon name (components/stickers/Sticker.tsx). */
  icon: string
  shape: StickerShape
  /** The sticker's hue, 0–359. */
  hue: number
  /** The feature it is earned in, when that isn't open to everyone (`openStickers`). */
  needs?: StickerFeature
}

/** The fewest questions a quiz needs for a perfect score to count. */
export const PERFECT_QUIZ_MIN = 3

export const STICKERS: readonly StickerDef[] = [
  // Getting started
  { id: 'first-quiz', name: 'First Steps', how: 'Finish your first quiz', section: 'Getting started', counter: 'quizzes', target: 1, icon: 'Footprints', shape: 'circle', hue: 200 },
  { id: 'welcome', name: 'Welcome', how: 'Make an account', section: 'Getting started', counter: 'signup', target: 1, icon: 'UserPlus', shape: 'flower', hue: 320 },
  { id: 'first-card', name: 'First Card', how: 'Collect your first flashcard', section: 'Getting started', counter: 'collected', target: 1, icon: 'Layers', shape: 'square', hue: 45 },
  { id: 'first-page', name: 'Opened the Book', how: 'Read a concept page', section: 'Getting started', counter: 'pages', target: 1, icon: 'BookOpen', shape: 'shield', hue: 150 },

  // Practice
  { id: 'correct-10', name: 'Ten Right', how: 'Answer 10 questions right', section: 'Practice', counter: 'correct', target: 10, icon: 'Check', shape: 'circle', hue: 140 },
  { id: 'correct-100', name: 'Century', how: 'Answer 100 questions right', section: 'Practice', counter: 'correct', target: 100, icon: 'Target', shape: 'burst', hue: 10 },
  { id: 'correct-1000', name: 'Thousand Club', how: 'Answer 1,000 questions right', section: 'Practice', counter: 'correct', target: 1000, icon: 'Trophy', shape: 'shield', hue: 42 },
  { id: 'hard-10', name: 'Heavy Lifting', how: 'Answer 10 hard questions right', section: 'Practice', counter: 'hard', target: 10, icon: 'Dumbbell', shape: 'square', hue: 260 },
  { id: 'perfect-1', name: 'Flawless', how: `Finish a quiz of ${PERFECT_QUIZ_MIN} or more questions with every answer right`, section: 'Practice', counter: 'perfect', target: 1, icon: 'Sparkles', shape: 'burst', hue: 280 },
  { id: 'perfect-10', name: 'Clean Sheet', how: 'Finish 10 quizzes with every answer right', section: 'Practice', counter: 'perfect', target: 10, icon: 'Crown', shape: 'flower', hue: 48 },
  { id: 'practice-exam', name: 'Dress Rehearsal', how: 'Finish a Practice Exam', section: 'Practice', counter: 'practice_exams', target: 1, icon: 'ClipboardCheck', shape: 'square', hue: 210 },
  { id: 'mistakes-10', name: 'Second Look', how: 'Answer 10 of your mistakes right on a second try', section: 'Practice', counter: 'mistakes', target: 10, icon: 'RotateCcw', shape: 'circle', hue: 170 },
  { id: 'night-owl', name: 'Night Owl', how: 'Finish a quiz between 10 pm and 4 am', section: 'Practice', counter: 'night', target: 1, icon: 'Moon', shape: 'circle', hue: 235 },
  { id: 'early-bird', name: 'Early Bird', how: 'Finish a quiz between 4 am and 7 am', section: 'Practice', counter: 'early', target: 1, icon: 'Sunrise', shape: 'burst', hue: 28 },

  // Learn
  { id: 'pages-10', name: 'Bookworm', how: 'Read 10 concept pages', section: 'Learn', counter: 'pages', target: 10, icon: 'BookOpen', shape: 'square', hue: 120 },
  { id: 'pages-100', name: 'Deep Reader', how: 'Read 100 concept pages', section: 'Learn', counter: 'pages', target: 100, icon: 'Library', shape: 'shield', hue: 95 },
  { id: 'pdf-1', name: 'Fine Print', how: 'Read a document in the PDF reader', section: 'Learn', counter: 'pdfs', target: 1, icon: 'FileText', shape: 'square', hue: 190 },
  { id: 'search-10', name: 'Seeker', how: 'Search 10 times', section: 'Learn', counter: 'searches', target: 10, icon: 'Search', shape: 'circle', hue: 300 },

  // Streaks
  { id: 'streak-3', name: 'Kindling', how: 'Study 3 days in a row', section: 'Streaks', counter: 'streak', target: 3, icon: 'Flame', shape: 'circle', hue: 22 },
  { id: 'streak-7', name: 'Week Strong', how: 'Study 7 days in a row', section: 'Streaks', counter: 'streak', target: 7, icon: 'Flame', shape: 'burst', hue: 8 },
  { id: 'streak-30', name: 'Month of Study', how: 'Study 30 days in a row', section: 'Streaks', counter: 'streak', target: 30, icon: 'CalendarCheck', shape: 'shield', hue: 350 },
  { id: 'streak-100', name: 'Unbroken', how: 'Study 100 days in a row', section: 'Streaks', counter: 'streak', target: 100, icon: 'Mountain', shape: 'flower', hue: 330 },
  { id: 'goal-1', name: 'Goal Getter', how: 'Meet your daily goal', section: 'Streaks', counter: 'goals', target: 1, icon: 'Flag', shape: 'square', hue: 160 },
  { id: 'goal-30', name: 'Thirty Goals', how: 'Meet your daily goal on 30 days', section: 'Streaks', counter: 'goals', target: 30, icon: 'Medal', shape: 'burst', hue: 55 },

  // Mastery
  { id: 'level3-1', name: 'Mastered', how: 'Bring a concept to Level 3', section: 'Mastery', counter: 'level3', target: 1, icon: 'Star', shape: 'burst', hue: 50 },
  { id: 'level3-25', name: 'Expert', how: 'Bring 25 concepts to Level 3', section: 'Mastery', counter: 'level3', target: 25, icon: 'GraduationCap', shape: 'shield', hue: 220 },
  { id: 'cards-50', name: 'Collector', how: 'Collect 50 flashcards', section: 'Mastery', counter: 'collected', target: 50, icon: 'Album', shape: 'square', hue: 270 },
  { id: 'revive-1', name: 'Back From the Brink', how: 'Answer a question on a Forgotten concept right', section: 'Mastery', counter: 'revived', target: 1, icon: 'HeartPulse', shape: 'flower', hue: 355 },

  // More
  { id: 'battle-1', name: 'Challenger', how: 'Play a Quiz Battle', section: 'More', counter: 'battles', target: 1, icon: 'Swords', shape: 'shield', hue: 0, needs: 'games' },
  { id: 'craft-10', name: 'Connector', how: 'Find 10 connections in Concept Craft', section: 'More', counter: 'connections', target: 10, icon: 'Network', shape: 'circle', hue: 180, needs: 'games' },
  { id: 'medal-1', name: 'Medalist', how: 'Win a Concept Craft medal', section: 'More', counter: 'medals', target: 1, icon: 'Award', shape: 'burst', hue: 40, needs: 'games' },
  { id: 'podcast-1', name: 'Tuned In', how: 'Listen to a daily podcast episode to the end', section: 'More', counter: 'podcasts', target: 1, icon: 'Headphones', shape: 'circle', hue: 250 },
  { id: 'class-1', name: 'Classmate', how: 'Stay in a class to its end', section: 'More', counter: 'classes', target: 1, icon: 'School', shape: 'square', hue: 130, needs: 'classes' },
  { id: 'tool-1', name: 'Calculated', how: 'Open a tool', section: 'More', counter: 'tools', target: 1, icon: 'Calculator', shape: 'square', hue: 205, needs: 'tools' },
  { id: 'project-1', name: 'Project Lead', how: 'Start a project', section: 'More', counter: 'projects', target: 1, icon: 'FolderKanban', shape: 'shield', hue: 15, needs: 'projects' },
  { id: 'shop-1', name: 'Dressed Up', how: 'Buy something in the Gem Shop', section: 'More', counter: 'shop', target: 1, icon: 'Shirt', shape: 'flower', hue: 290 },
]
