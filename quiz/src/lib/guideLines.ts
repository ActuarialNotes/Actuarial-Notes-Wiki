// What the soundtrack's voice says (docs/sound-design.md, "The voice"): fixed
// sentences in Ami's voice, the podcast's and a class's, recorded once for
// everyone through the podcast pipeline as `bridge/<id>` clips
// (scripts/podcast-segments.mjs). Recorded for everyone, so none names the
// reader, an exam, a number the reader didn't just reach, or a day. Each
// moment has a few ways of saying it, taken in turn, so no line is heard
// twice running. No model writes any of it. No imports: the soundtrack's
// chunk and the recorder both read it.

export type GuideMoment =
  | 'today' | 'learn' | 'begin' | 'run5' | 'run10' | 'level' | 'finish' | 'plan' | 'streak' | 'back'

export const GUIDE_BRIDGES = {
  'guide-today-1': "Here's today. Start when you're ready.",
  'guide-today-2': "Today's session is on the card.",
  'guide-today-3': 'Good to see you. Your session is ready.',
  'guide-learn-1': "Let's look closer.",
  'guide-learn-2': 'Start with what it is. Then why it works.',
  'guide-learn-3': 'Read it through once, then try a question.',
  'guide-begin-1': "Let's see what you know.",
  'guide-begin-2': 'One question at a time.',
  'guide-begin-3': 'Take each one slowly.',
  'guide-run5-1': 'Five in a row.',
  'guide-run5-2': "That's five straight.",
  'guide-run10-1': 'Ten in a row. Keep going.',
  'guide-level-1': 'Up a level.',
  'guide-level-2': 'That one moved up.',
  'guide-finish-1': "That's the session. Here's what moved.",
  'guide-finish-2': 'Done. Have a look at what changed.',
  'guide-plan-1': "There's your plan, from today to exam day.",
  'guide-streak-1': 'Another day on your streak.',
  'guide-back-1': 'Welcome back. Pick up where you left off.',
  'guide-back-2': "You're back. The music picks up where it stopped.",
} as const

export type GuideLineId = keyof typeof GUIDE_BRIDGES

/** A moment's lines, in the order they are taken. */
export function guideLines(moment: GuideMoment): GuideLineId[] {
  return (Object.keys(GUIDE_BRIDGES) as GuideLineId[]).filter(id => id.startsWith(`guide-${moment}-`))
}
