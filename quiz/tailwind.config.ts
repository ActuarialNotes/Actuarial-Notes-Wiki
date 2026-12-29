import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
    // Quiz Battle's screens are the battle page's lazy chunk alone, so their
    // utilities go into its own stylesheet (tailwind.battle.config.ts), not the
    // first-paint CSS. BattleLogo (Games) and AbilityButton (the Hangar) are
    // drawn elsewhere too, so they stay in.
    '!./src/components/battle/deck/**',
    '!./src/pages/Battle.tsx',
    '!./src/components/battle/AbilityTray.tsx',
    '!./src/components/battle/BattleActionBar.tsx',
    '!./src/components/battle/BattleCountdown.tsx',
    '!./src/components/battle/BattleQuestionCard.tsx',
    '!./src/components/battle/BattleResults.tsx',
    '!./src/components/battle/BattleScoreboard.tsx',
    '!./src/components/battle/BattleSetupForm.tsx',
    '!./src/components/battle/BattleTopRow.tsx',
    '!./src/components/battle/LocalBattle.tsx',
    '!./src/components/battle/Matchmaking.tsx',
    '!./src/components/battle/OnlineBattle.tsx',
    '!./src/components/battle/PlayerTile.tsx',
    '!./src/components/battle/SkinParts.tsx',
    '!./src/components/battle/TopicPick.tsx',
  ],
  theme: {
    extend: {
      // Every transition runs on the smear cut (lib/motion.ts, `--paper-ease`
      // in index.css): `transition-*` alone, and `ease-paper` where a class
      // names its curve.
      transitionTimingFunction: {
        DEFAULT: 'var(--paper-ease)',
        paper: 'var(--paper-ease)',
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        // The pick (Ink, style guide §7.0): what is chosen goes solid in it,
        // black/white everywhere.
        pick: {
          DEFAULT: 'var(--pick)',
          foreground: 'var(--pick-foreground)',
        },
        // The tint: today's study plan's colour (a square's outline, the plan's
        // share of a bar), the text colour, or the exam's own hue inside an
        // exam's scope. Never a button's.
        tint: 'var(--tint)',
        // The family colour (style guide §14.2): an exam's or a practice area's
        // hue, set by `familyStyle` under the `family` class. Never a button's.
        family: {
          DEFAULT: 'var(--family)',
          solid: 'var(--family-solid)',
          tint: 'var(--family-tint)',
        },
        // The redesign's base (style guide §13): the one ground, the level
        // shades and the answer states.
        ground: 'hsl(var(--ground))',
        level: {
          1: 'hsl(var(--level-1))',
          2: 'hsl(var(--level-2))',
        },
        answer: {
          correct: 'hsl(var(--answer-correct))',
          incorrect: 'hsl(var(--answer-incorrect))',
          partial: 'hsl(var(--answer-partial))',
          unanswered: 'hsl(var(--answer-unanswered))',
        },
        // Where a project's action stands (Community Projects only).
        status: {
          active: 'hsl(var(--status-active))',
          review: 'hsl(var(--status-review))',
          done: 'hsl(var(--status-done))',
          late: 'hsl(var(--status-late))',
        },
      },
      // The type ramp (style guide §13.15): eight named sizes, the large ones
      // pulled tighter as they grow. No line height: a size never sets one.
      // lib/utils.ts tells tailwind-merge these are sizes, not colours.
      fontSize: {
        caption: '11px',
        footnote: '13px',
        subhead: '15px',
        body: '17px',
        title: ['22px', { letterSpacing: '-0.02em' }],
        display: ['28px', { letterSpacing: '-0.025em' }],
        figure: ['34px', { letterSpacing: '-0.025em' }],
        hero: ['64px', { letterSpacing: '-0.035em' }],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
export default config
