import { describe, it, expect } from 'vitest'
import { REVEAL_STEP_MS } from './doneReveal'
import {
  CLICK_UP_AT,
  ONE_HIT,
  PAGE_TURNS,
  RUNS_ON,
  BELL_PARTIALS,
  KEY,
  SOUND_RECIPES,
  VARIATION,
  comboBloom,
  comboVoicing,
  nextComboIndex,
  playVariation,
  recipeDuration,
  type SoundEvent,
  type SoundRecipe,
  type ToneSpec,
} from './soundConfig'

const EVENTS = Object.keys(SOUND_RECIPES) as SoundEvent[]

function entries(): Array<[SoundEvent, SoundRecipe]> {
  return EVENTS.map(e => [e, SOUND_RECIPES[e]])
}

/** The cues with a pitch ladder on them. */
function climbing(): Array<[SoundEvent, SoundRecipe]> {
  return entries().filter(([, recipe]) => recipe.combo)
}

/** The cues that celebrate something, as opposed to acknowledging a press. */
const REWARDS = ['correct', 'addToDeck', 'collect', 'levelUp', 'levelUpStep', 'syllabusTick', 'checkOff', 'reward', 'streak',
  'complete', 'begin', 'launch'] as const

/**
 * The cues that open a session rather than close one: the two halves of a quiz
 * launch (pressing Start Quiz, then the concept list's Start Quiz) and settling
 * in to study. They're built like reward cues (struck, in a room) but they mark
 * a beginning, so they have their own rules — see "the launch cues".
 */
const LAUNCHES = ['begin', 'launch', 'study'] as const

/** Page moves: events the soundtrack hears, with nothing to play. */
const SILENT_EVENTS = ['navigate', 'back', 'slide'] as const

/** Everything a user hears dozens of times an hour. */
const INTERFACE = ['click', 'press', 'check', 'select', 'tick', 'untick', 'tickAll', 'untickAll', 'toggleOn', 'toggleOff',
  'lift', 'lay', 'unfold', 'fold', 'discard', 'pickUp', 'putDown', 'connect',
  'open', 'close', 'dismiss', 'page', 'ruffle', 'shuffle', 'draw', 'fileAway', 'fileIn', 'loading', 'loaded', 'crank', 'levelClick'] as const

/**
 * A thud: the low body of a stamp, a knock or a closing book. A falling sine
 * too short to be heard as a note, so it is weight, not melody.
 */
function isThud(tone: ToneSpec): boolean {
  return tone.dur <= 0.2 && tone.glide !== undefined && tone.glide < tone.freq
}

/**
 * The notes of a cue's melody, as opposed to the struck partials, the thuds
 * and the bass that sit with them. Every voice a struck note adds over itself
 * is well below a third of its level, so the level separates those.
 */
function principals(recipe: SoundRecipe): ToneSpec[] {
  return (recipe.tones ?? []).filter(t => (t.gain ?? 1) > 0.3 && !isThud(t))
}

const semitones = (a: number, b: number) => Math.round(12 * Math.log2(b / a))

/**
 * A voice's own harmonics — the octave and double octave `strike()` puts over
 * a note. They are the note's timbre, not a note of their own.
 */
function isPartial(tone: ToneSpec, recipe: SoundRecipe): boolean {
  return partialOf(tone, recipe) !== undefined
}

/** The note a partial sits over: a louder voice struck with it, a whole multiple below. */
function partialOf(tone: ToneSpec, recipe: SoundRecipe): ToneSpec | undefined {
  return (recipe.tones ?? []).find(other => other !== tone && other.at === tone.at &&
    (other.gain ?? 1) > (tone.gain ?? 1) &&
    [2, 3, 4, ...BELL_PARTIALS].some(n => Math.abs(tone.freq - other.freq * n) < 0.05))
}

/** Every pitch a tone sounds — where it starts, and where it glides to. */
function pitchesOf(tone: ToneSpec): number[] {
  return [tone.freq, ...(tone.glide !== undefined ? [tone.glide] : [])]
}

/** How far (in cents) a frequency sits from the nearest note of `scale` (semitones above C). */
function centsOffKey(freq: number, scale: readonly number[]): number {
  const C0 = 16.3516
  const aboveC = ((1200 * Math.log2(freq / C0)) % 1200 + 1200) % 1200
  return Math.min(...scale.flatMap(step => [step * 100, step * 100 + 1200, step * 100 - 1200])
    .map(cents => Math.abs(aboveC - cents)))
}

/** The loudest a single play can be pushed by `playVariation`. */
const LOUDEST_PLAY = Math.pow(10, VARIATION.gainDb / 20)

/**
 * Worst-case level of a cue at time `t`: every voice's envelope summed as if
 * all of them were in phase. Real oscillators at different frequencies never
 * add up this coherently, so this over-reports — which is what we want from a
 * clipping guard.
 *
 * This mirrors the envelopes `scheduleTone` / `scheduleNoise` schedule in
 * `soundEngine.ts` (a squared quarter-sine rise → optional hold → exponential
 * decay, and the noise `swell`). If those change shape, change this with them.
 */
const SILENT = 0.0001

/** The engine's attack shape, 0 → 1 across the attack. */
const rising = (u: number) => Math.sin((Math.PI / 2) * u) ** 2

function levelAt(recipe: SoundRecipe, t: number): number {
  let sum = 0
  for (const tone of recipe.tones ?? []) {
    if (t < tone.at || t > tone.at + tone.dur) continue
    const peak = tone.gain ?? 1
    const attack = Math.min(tone.attack ?? 0.012, tone.dur * 0.5)
    const hold = Math.min(tone.hold ?? 0, Math.max(0, tone.dur - attack) * 0.6)
    const u = t - tone.at
    if (u < attack) sum += peak * rising(u / attack)
    else if (u < attack + hold) sum += peak
    else sum += peak * Math.pow(SILENT / peak, (u - attack - hold) / (tone.dur - attack - hold))
  }
  for (const noise of recipe.noise ?? []) {
    if (t < noise.at || t > noise.at + noise.dur) continue
    const peak = noise.gain ?? 1
    const swell = Math.min(noise.dur * 0.9, Math.max(0.002, noise.dur * Math.min(0.9, Math.max(0, noise.swell ?? 0))))
    const u = t - noise.at
    if (u < swell) sum += peak * rising(u / swell)
    else sum += peak * Math.pow(SILENT / peak, (u - swell) / (noise.dur - swell))
  }
  return sum
}

/** The loudest instant of a cue, after its own master gain. */
function peakLevel(recipe: SoundRecipe): number {
  // A band of noise can spike to about twice the share of the level it keeps.
  // Each burst is read from its own stretch of the buffer, so bursts add as
  // power; only the tones can line up.
  const bursts = (recipe.noise ?? []).map(n => ({ ...recipe, tones: [], noise: [{ ...n, gain: (n.gain ?? 1) * Math.min(1, 2 * bandShare(n)) }] }))
  let peak = 0
  for (let t = 0; t < recipeDuration(recipe); t += 0.0005) {
    peak = Math.max(peak, levelAt({ ...recipe, noise: [] }, t) + Math.hypot(...bursts.map(b => levelAt(b, t))))
  }
  return peak * recipe.gain
}

/**
 * How loud a frequency sounds against the same level at 1 kHz: the standard
 * A-weighting curve, as an amplitude ratio. A thud at 110 Hz needs about nine
 * times the level of a note at 1 kHz to sound as loud, and a phone or laptop
 * speaker loses still more of it.
 */
function aWeight(f: number): number {
  const ra = (x: number) => (12194 ** 2 * x ** 4) /
    ((x ** 2 + 20.6 ** 2) * Math.sqrt((x ** 2 + 107.7 ** 2) * (x ** 2 + 737.9 ** 2)) * (x ** 2 + 12194 ** 2))
  return Math.min(1, ra(f) / ra(1000))
}

/** Where a noise voice's energy sits, for weighting it. */
function noiseCentre(n: { from: number; to?: number; type?: BiquadFilterType }): number {
  const mid = Math.sqrt(n.from * (n.to ?? n.from))
  if (n.type === 'lowpass') return mid / 2
  if (n.type === 'highpass') return mid * 1.5
  return mid
}

/**
 * How much of the noise's level is left once its filter has taken a band of
 * it. The buffer is pink, so each of its ten or so octaves carries an equal
 * share of the power: a narrow knock (q 4) keeps about a quarter of the level
 * its gain is written at, a broad brush (q 0.8) about half.
 */
function bandShare(n: NoiseSpec): number {
  const mid = Math.sqrt(n.from * (n.to ?? n.from))
  const octaves = n.type === 'highpass' ? Math.log2(20000 / mid)
    : n.type === 'lowpass' ? Math.log2(mid / 20)
      : (Math.PI / 2 / (n.q ?? 1)) / Math.LN2
  return Math.sqrt(Math.min(10, Math.max(0.2, octaves)) / 10)
}

/** How long the ear sums a sound over when judging its loudness, in seconds. */
const LOUDNESS_WINDOW = 0.1

/**
 * How loud a cue sounds: every voice weighted by `aWeight`, then the
 * loudest tenth of a second's average power. The ear sums energy over about
 * that long, so a 5 ms click is heard as far quieter than a 400 ms note at
 * the same peak, and a 110 Hz thud as far quieter than a 1 kHz one. This is
 * what the loudness hierarchy is held to. `peakLevel`, unweighted and
 * instantaneous, is still what the headroom check uses, since clipping is
 * about voltage, not hearing.
 */
function loudness(recipe: SoundRecipe): number {
  const weighted: SoundRecipe = {
    gain: recipe.gain,
    tones: (recipe.tones ?? []).map(t => ({ ...t, gain: (t.gain ?? 1) * aWeight(t.freq) })),
    noise: (recipe.noise ?? []).map(n => ({ ...n, gain: (n.gain ?? 1) * aWeight(noiseCentre(n)) * bandShare(n) })),
  }
  const step = 0.0005
  const power: number[] = []
  for (let t = 0; t < recipeDuration(recipe) + step; t += step) power.push(levelAt(weighted, t) ** 2)
  const span = Math.round(LOUDNESS_WINDOW / step)
  let sum = 0
  let best = 0
  for (let i = 0; i < power.length + span; i++) {
    sum += power[i] ?? 0
    sum -= power[i - span] ?? 0
    best = Math.max(best, sum)
  }
  return Math.sqrt(best / span) * recipe.gain
}

/**
 * The cues allowed to be bright: the gems' glass beads, the desk bell at the
 * end of a session, and Concept Craft's gold and silver medals (the bell, once
 * a board). Each comes once a session at most, which is what buys them the
 * metal everything else is kept from.
 */
const BRIGHT = ['reward', 'complete', 'medalGold', 'medalSilver'] as const
const isBright = (event: string) => (BRIGHT as readonly string[]).includes(event)

// Printed with SOUND_LEVELS=1, for tuning the catalogue by numbers.
if (process.env.SOUND_LEVELS) {
  for (const [event, recipe] of entries()) {
    console.log(event.padEnd(12), 'loud', loudness(recipe).toFixed(3), 'peak', (peakLevel(recipe) * LOUDEST_PLAY).toFixed(3))
  }
}

describe('sound catalogue', () => {
  it('gives every cue something to play', () => {
    for (const [event, recipe] of entries()) {
      if ((SILENT_EVENTS as readonly string[]).includes(event)) continue
      const voices = (recipe.tones?.length ?? 0) + (recipe.noise?.length ?? 0)
      expect(voices, `${event} has no voices`).toBeGreaterThan(0)
    }
  })

  it('keeps every level inside unity gain', () => {
    for (const [event, recipe] of entries()) {
      expect(recipe.gain, `${event} master`).toBeGreaterThan(0)
      expect(recipe.gain, `${event} master`).toBeLessThanOrEqual(1)
      for (const tone of recipe.tones ?? []) {
        expect(tone.gain ?? 1, `${event} tone`).toBeGreaterThan(0)
        expect(tone.gain ?? 1, `${event} tone`).toBeLessThanOrEqual(1)
      }
      for (const noise of recipe.noise ?? []) {
        expect(noise.gain ?? 1, `${event} noise`).toBeGreaterThan(0)
        expect(noise.gain ?? 1, `${event} noise`).toBeLessThanOrEqual(1)
      }
    }
  })

  it('never schedules a voice with a non-positive duration', () => {
    for (const [event, recipe] of entries()) {
      for (const tone of recipe.tones ?? []) {
        expect(tone.dur, `${event} tone`).toBeGreaterThan(0)
        expect(tone.at, `${event} tone`).toBeGreaterThanOrEqual(0)
        expect(tone.freq, `${event} tone`).toBeGreaterThan(0)
      }
      for (const noise of recipe.noise ?? []) {
        expect(noise.dur, `${event} noise`).toBeGreaterThan(0)
        expect(noise.at, `${event} noise`).toBeGreaterThanOrEqual(0)
        expect(noise.from, `${event} noise`).toBeGreaterThan(0)
      }
    }
  })

  it('stays round — no sawtooth or square anywhere', () => {
    for (const [event, recipe] of entries()) {
      for (const tone of recipe.tones ?? []) {
        expect(['sine', 'triangle'], `${event} uses a harsh waveform`).toContain(tone.type ?? 'sine')
      }
    }
  })

  it('has no cue for getting something wrong', () => {
    // The product decision, pinned: mistakes are silent. If a `wrong`/`error`
    // cue ever reappears here it should be a deliberate change, not a drift.
    expect(EVENTS).not.toContain('wrong')
    expect(EVENTS).not.toContain('error')
    expect(EVENTS).not.toContain('incorrect')
  })

  describe('the right-answer cue', () => {
    const correct = SOUND_RECIPES.correct
    const notes = principals(correct)

    it('is one wooden note', () => {
      // Forty a session: one note, so a quiz's worth is a climb and not forty
      // little tunes.
      expect(notes).toHaveLength(1)
    })

    it('has the pencil on its front edge', () => {
      const strokes = (correct.noise ?? []).filter(n => n.to !== undefined)
      expect(strokes.length, 'no pencil in the note').toBeGreaterThan(0)
      for (const stroke of strokes) expect(stroke.at).toBeLessThanOrEqual(ONE_HIT)
    })

    it('is struck rather than faded in', () => {
      // A mallet attack, with a knock of noise at the moment of the strike.
      for (const note of notes) {
        expect(note.attack ?? 0.012).toBeLessThan(0.01)
        expect(note.attack ?? 0.012).toBeGreaterThanOrEqual(0.001)
      }
      const mallet = (correct.noise ?? []).filter(n => n.at === notes[0].at && (n.swell ?? 0) === 0)
      expect(mallet.length, 'no mallet on the strike').toBeGreaterThan(0)
    })

    it('gives the note an octave partial that dies before it does', () => {
      for (const note of notes) {
        const octave = (correct.tones ?? []).find(t =>
          t.at === note.at && Math.abs(t.freq - note.freq * 2) < 0.01)
        expect(octave, `no octave partial over ${note.freq}`).toBeDefined()
        expect(octave!.dur).toBeLessThan(note.dur)
        expect(octave!.gain ?? 1).toBeLessThan(note.gain ?? 1)
      }
    })

    it('is quick enough to sit inside a quiz', () => {
      expect(recipeDuration(correct)).toBeLessThan(0.6)
    })
  })

  describe('reward cues', () => {
    it('lands on its loudest note', () => {
      // A fanfare arrives somewhere. The old arpeggio tapered off across the
      // run, which is the shape of a sound giving up rather than paying out.
      for (const event of REWARDS) {
        const notes = principals(SOUND_RECIPES[event])
        if (notes.length < 2) continue
        const last = notes[notes.length - 1]
        for (const note of notes.slice(0, -1)) {
          expect(note.at, `${event} is out of order`).toBeLessThan(last.at)
          expect(note.gain ?? 1, `${event} fades out instead of landing`)
            .toBeLessThanOrEqual(last.gain ?? 1)
        }
      }
    })

    it('rings in a room', () => {
      for (const event of REWARDS) {
        const space = SOUND_RECIPES[event].space
        expect(space, `${event} is bone dry`).toBeGreaterThan(0)
        expect(space, `${event} is all tail`).toBeLessThanOrEqual(1)
      }
    })

    it('leaves the interface dry', () => {
      // A reverb tail on something pressed forty times an hour is mud.
      for (const event of INTERFACE) {
        expect(SOUND_RECIPES[event].space, `${event} has a tail on it`).toBeUndefined()
      }
    })

    it('leaves headroom at full volume', () => {
      // A struck note is three oscillators, so a four-note fanfare is pushing
      // twenty voices into one bus. Summed in phase they must still clear the
      // destination's ceiling, or the payoff distorts for anyone with the
      // volume slider up.
      // …and with the loudest nudge `playVariation` can give a single play.
      for (const [event, recipe] of entries()) {
        expect(peakLevel(recipe) * LOUDEST_PLAY, `${event} clips at full volume`).toBeLessThan(0.85)
      }
    })

    it('keeps the everyday cue below the ceremonies', () => {
      // Loudness is the hierarchy: what you hear constantly has to sit under
      // what you hear once a session, or the big moments stop being big.
      // Measured as an ear hears it, so a stamp's low thud counts for what it
      // sounds like rather than for its voltage.
      const correct = loudness(SOUND_RECIPES.correct)
      for (const event of ['collect', 'levelUp', 'complete'] as const) {
        expect(loudness(SOUND_RECIPES[event]), `${event} is no bigger than a right answer`)
          .toBeGreaterThan(correct)
      }
      for (const event of INTERFACE) {
        expect(loudness(SOUND_RECIPES[event]), `${event} is as loud as a reward`)
          .toBeLessThan(correct)
      }
    })

    it('never holds a note past its own duration', () => {
      for (const [event, recipe] of entries()) {
        for (const tone of recipe.tones ?? []) {
          const attack = tone.attack ?? 0.012
          expect(attack + (tone.hold ?? 0), `${event} holds longer than it rings`)
            .toBeLessThan(tone.dur)
        }
      }
    })
  })

  describe('the launch cues', () => {
    it('rings in a room and lands on its loudest note', () => {
      // Same construction as the reward family — struck notes, a landing, a
      // tail — because a beginning is an event too.
      for (const event of LAUNCHES) {
        const recipe = SOUND_RECIPES[event]
        expect(recipe.space, `${event} is bone dry`).toBeGreaterThan(0)
        const notes = principals(recipe)
        // `begin` is deliberately a single note — it's half a phrase, and the
        // half it isn't playing is `launch`. Everything else here is a melody.
        expect(notes.length, `${event} has nothing to play`).toBeGreaterThan(0)
        const last = notes[notes.length - 1]
        for (const note of notes.slice(0, -1)) {
          expect(note.at, `${event} is out of order`).toBeLessThan(last.at)
          expect(note.gain ?? 1, `${event} fades out instead of landing`)
            .toBeLessThanOrEqual(last.gain ?? 1)
        }
        expect(last.hold ?? 0, `${event} does not hold its arrival`).toBeGreaterThan(0)
      }
    })

    it('sits above the interface and no louder than the session fanfare', () => {
      // A launch is a once-a-session moment, so it has to carry over the
      // presses around it — but finishing is still the biggest thing the app
      // ever says, and nothing is allowed to upstage it.
      const complete = loudness(SOUND_RECIPES.complete)
      for (const event of LAUNCHES) {
        const level = loudness(SOUND_RECIPES[event])
        expect(level, `${event} is louder than finishing a session`).toBeLessThanOrEqual(complete)
        for (const quiet of INTERFACE) {
          expect(level, `${event} is no bigger than a ${quiet}`)
            .toBeGreaterThan(loudness(SOUND_RECIPES[quiet]))
        }
      }
    })


    it('strikes one note on the first Start and adds the fifth on the second', () => {
      const first = principals(SOUND_RECIPES.begin)
      const second = principals(SOUND_RECIPES.launch)
      expect(first).toHaveLength(1)
      expect(second.map(t => semitones(first[0].freq, t.freq))).toEqual([0, 7])
    })

    it('stops the quiz launch on the fifth rather than resolving home', () => {
      // Opening, not concluding: an octave arrival is `complete`'s shape and
      // would make starting a quiz sound like finishing one. Measured across
      // both halves, since that's the phrase a user actually hears.
      const opening = principals(SOUND_RECIPES.begin)[0]
      const arrival = principals(SOUND_RECIPES.launch).slice(-1)[0]
      expect(semitones(opening.freq, arrival.freq), 'the launch resolves instead of leaning forward')
        .toBe(7)
    })

    it('spends the run-up on the first press and none of it on the second', () => {
      // You were counted in when the quiz opened. Counting in again at the gate
      // would make that press sound like a second beginning instead of the end
      // of the first, so the second half strikes immediately.
      const launch = SOUND_RECIPES.launch
      const firstNote = Math.min(...principals(launch).map(t => t.at))
      expect(firstNote, 'the second press counts in again').toBeLessThan(0.05)
      const ticks = (launch.noise ?? []).filter(n => (n.swell ?? 0) === 0 && n.at < firstNote)
      expect(ticks.length, 'the second press has a count-in of its own').toBeLessThan(3)
    })

    it('lands the plan on an open fifth, after strokes as quiet as a ruffle', () => {
      const notes = principals(SOUND_RECIPES.planForm).map(t => t.freq)
      expect(notes).toHaveLength(2)
      const [low, high] = [Math.min(...notes), Math.max(...notes)]
      expect(12 * Math.log2(high / low)).toBeCloseTo(7, 1)
      expect(SOUND_RECIPES.planStroke.tones ?? []).toHaveLength(0)
      expect(loudness(SOUND_RECIPES.planStroke)).toBeLessThan(loudness(SOUND_RECIPES.click))
      expect(loudness(SOUND_RECIPES.planForm)).toBeLessThan(loudness(SOUND_RECIPES.complete))
    })

    it('keeps the study cue an open fifth — no third, so it congratulates nobody', () => {
      // Opening your deck is not an achievement. A third would make this a
      // reward cue, and a reward for pressing Study is how a cue wears out.
      const notes = principals(SOUND_RECIPES.study)
      expect(notes).toHaveLength(2)
      expect(semitones(notes[0].freq, notes[1].freq)).toBe(7)
      expect(SOUND_RECIPES.study.lowpass!, 'the study cue should be the warmer one')
        .toBeLessThan(SOUND_RECIPES.correct.lowpass!)
    })

    it('starts the study cue on the desk, like the rest of the flashcard family', () => {
      // The deck squared off before the first note: it opens the deck, and has
      // to sound like the deck rather than a prize.
      const first = (SOUND_RECIPES.study.noise ?? []).find(n => n.at === 0)
      expect(first, 'the study cue has no deck under it').toBeDefined()
      expect(first!.type).toBe('lowpass')
    })
  })

  describe('one key', () => {
    // Cues overlap constantly — a press in a chime's tail, a level-up over the
    // session fanfare — so the whole catalogue is written in one key, from its
    // pentatonic, where no two notes are a semitone apart.
    const TOLERANCE = 12 // cents: a unison voice's detune, and rounding in the reference pitches

    it('writes every note from the pentatonic', () => {
      for (const [event, recipe] of entries()) {
        for (const tone of recipe.tones ?? []) {
          if (isPartial(tone, recipe)) continue
          for (const freq of pitchesOf(tone)) {
            expect(centsOffKey(freq, KEY.pentatonic), `${event}: ${freq.toFixed(1)} Hz is off the pentatonic`)
              .toBeLessThan(TOLERANCE)
          }
        }
      }
    })

    it('keeps every rung of every climb inside the key', () => {
      // A climb transposes the whole cue, so its upper rungs reach the rest of
      // the scale — but never step outside it.
      for (const [event, recipe] of climbing()) {
        for (const rung of recipe.combo!.steps) {
          for (const tone of recipe.tones ?? []) {
            if (isPartial(tone, recipe)) continue
            for (const freq of pitchesOf(tone)) {
              expect(centsOffKey(freq * Math.pow(2, rung / 12), KEY.scale),
                `${event} leaves the key on rung +${rung}`).toBeLessThan(TOLERANCE)
            }
          }
        }
      }
    })

    it('draws the pentatonic from the scale', () => {
      for (const step of KEY.pentatonic) expect(KEY.scale).toContain(step)
      // No semitone anywhere in it — that is the property the rule is for.
      const steps = [...KEY.pentatonic, KEY.pentatonic[0] + 12]
      for (let i = 1; i < steps.length; i++) expect(steps[i] - steps[i - 1]).toBeGreaterThan(1)
    })
  })

  describe('round, short chimes', () => {
    // Wood: everything that celebrates, except the two bright cues. `streak`
    // is a struck match, all noise, with no note to keep round.
    const CHIMES = ([...REWARDS, 'study'] as const).filter(e => !isBright(e) && e !== 'streak')

    it('sustains nothing above 1 kHz', () => {
      // Between 1 and 3 kHz is where the ear is most sensitive, and a tone that
      // rings there is what turns wood into metal. The struck partials may
      // flash up there for the strike; nothing may stay.
      for (const event of CHIMES) {
        const recipe = SOUND_RECIPES[event]
        for (const tone of recipe.tones ?? []) {
          if (tone.dur <= 0.1 || isPartial(tone, recipe)) continue
          for (const freq of pitchesOf(tone)) {
            expect(freq, `${event} rings at ${freq.toFixed(0)} Hz for ${tone.dur}s`).toBeLessThanOrEqual(1000)
          }
        }
      }
    })

    it('rolls the top end off every chime', () => {
      // Above the pencil and the card's edge (to ~4 kHz), nothing.
      for (const event of CHIMES) {
        expect(SOUND_RECIPES[event].lowpass, `${event} is left bright`).toBeLessThanOrEqual(6000)
      }
    })

    it('keeps the struck partials to the strike', () => {
      // A partial that outlasts a fifth of its note stops being the sound of
      // the mallet and starts being a second, brighter note on top.
      for (const event of CHIMES) {
        const recipe = SOUND_RECIPES[event]
        for (const tone of recipe.tones ?? []) {
          const note = partialOf(tone, recipe)
          if (!note) continue
          expect(tone.dur, `${event}: a partial rings on`).toBeLessThanOrEqual(note.dur * 0.2 + 1e-9)
          expect(tone.gain ?? 1, `${event}: a partial is too loud`).toBeLessThanOrEqual((note.gain ?? 1) * 0.1 + 1e-9)
        }
      }
    })

    it('lands and gets out of the way — a short tail, not a ring-out', () => {
      for (const event of CHIMES) {
        expect(recipeDuration(SOUND_RECIPES[event]), `${event} rings out`).toBeLessThanOrEqual(1)
        expect(SOUND_RECIPES[event].space ?? 0, `${event} is swimming in the room`).toBeLessThanOrEqual(0.3)
      }
      // The most frequent chime is the shortest of them.
      expect(recipeDuration(SOUND_RECIPES.correct)).toBeLessThanOrEqual(0.55)
    })
  })

  describe('the bright cues', () => {
    it('are the only metal in the app', () => {
      // A bell's partials (2.76, 5.4) appear nowhere but the beads and the bell.
      for (const [event, recipe] of entries()) {
        if (isBright(event)) continue
        for (const tone of recipe.tones ?? []) {
          const note = partialOf(tone, recipe)
          if (!note) continue
          const ratio = tone.freq / note.freq
          expect([2.76, 5.4].some(r => Math.abs(ratio - r) < 0.01), `${event} rings like metal`).toBe(false)
        }
      }
    })

    it('let the bell ring higher partials out first', () => {
      const recipe = SOUND_RECIPES.complete
      const bellTones = (recipe.tones ?? []).filter(t => partialOf(t, recipe))
      expect(bellTones.length, 'no bell').toBeGreaterThanOrEqual(3)
      const byPitch = [...bellTones].sort((a, b) => a.freq - b.freq)
      for (let i = 1; i < byPitch.length; i++) {
        expect(byPitch[i].dur, 'a higher partial outlasts a lower one').toBeLessThan(byPitch[i - 1].dur)
      }
    })

    it('ring once, and not for long', () => {
      expect(recipeDuration(SOUND_RECIPES.complete), 'the bell rings out').toBeLessThanOrEqual(2)
      expect(recipeDuration(SOUND_RECIPES.reward), 'the beads keep falling').toBeLessThanOrEqual(0.5)
      for (const event of BRIGHT) expect(SOUND_RECIPES[event].space ?? 0).toBeLessThanOrEqual(0.3)
    })
  })

  describe('the click', () => {
    it('is a switch, not a note: no tone in it, nor in any press but a thud', () => {
      // However short, a bare sine is heard as a beep.
      for (const event of ['click', 'clickDown', 'clickUp', 'check', 'press', 'select', 'tick', 'untick', 'toggleOn', 'toggleOff',
        'page', 'discard', 'flagOn', 'flagOff', 'eraseAnswer', 'similarCard', 'gradePartial', 'gradeNone', 'cardAgain'] as const) {
        for (const tone of SOUND_RECIPES[event].tones ?? []) expect(isThud(tone), `${event} beeps`).toBe(true)
      }
    })

    it('has nothing in a press narrow enough to whistle', () => {
      for (const [event, recipe] of entries()) {
        if (RUNS_ON.has(event)) continue
        for (const n of recipe.noise ?? []) expect(n.q ?? 1, `${event} rings`).toBeLessThanOrEqual(2.5)
      }
    })

    it('is over in a tenth of a second, and each beat in a few hundredths', () => {
      expect(recipeDuration(SOUND_RECIPES.click)).toBeLessThanOrEqual(0.11)
      for (const beat of ['clickDown', 'clickUp'] as const) expect(recipeDuration(SOUND_RECIPES[beat])).toBeLessThanOrEqual(0.03)
    })

    it('is never followed by a third sound: what a press adds is one hit', () => {
      for (const [event, recipe] of entries()) {
        if (RUNS_ON.has(event)) continue
        const starts = [...(recipe.tones ?? []), ...(recipe.noise ?? [])].map(v => v.at)
        if (starts.length === 0) continue
        expect(Math.min(...starts), `${event} is late for its beat`).toBe(0)
        expect(Math.max(...starts), `${event} is more than one hit`).toBeLessThanOrEqual(ONE_HIT + 1e-9)
      }
    })

    it('goes down, and comes back up lighter and higher', () => {
      const { click, clickDown, clickUp } = SOUND_RECIPES
      expect(loudness(clickUp)).toBeLessThan(loudness(clickDown))
      const lowest = (r: SoundRecipe) => Math.min(...r.noise!.map(n => n.from))
      expect(lowest(clickUp)).toBeGreaterThan(lowest(clickDown))
      // The whole click is its two halves, at the gap a quick press has.
      expect(click.noise).toHaveLength(clickDown.noise!.length + clickUp.noise!.length)
      expect(Math.max(...click.noise!.map(n => n.at))).toBeGreaterThanOrEqual(CLICK_UP_AT)
    })

    it('is heard under every layer a press adds', () => {
      // Anything a press adds lands with the button coming back up, and the
      // two together still leave headroom and still sit under a right answer.
      const { clickUp: click, correct } = SOUND_RECIPES
      for (const event of ['check', 'press', 'select', 'tick', 'untick', 'toggleOn', 'toggleOff',
        'gradeFull', 'gradePartial', 'gradeNone', 'cardAgain', 'page', 'discard'] as const) {
        const layer = SOUND_RECIPES[event]
        // Tones can line up; two bursts of noise don't, and the soft clip takes what's left.
        const low = (r: SoundRecipe) => peakLevel({ ...r, noise: [] })
        expect((low(click) + low(layer)) * LOUDEST_PLAY, `${event} over the click clips`).toBeLessThan(0.85)
        expect(Math.hypot(loudness(click), loudness(layer)), `${event} over the click is as loud as a right answer`)
          .toBeLessThan(loudness(correct))
      }
    })
  })

  describe('whooshes', () => {
    it('has none: no broad band of air swelling or sliding in any cue', () => {
      // The maintainer's rule (2027-01-02). A pencil stroke is a narrower band
      // (q 1.4 up) and stays; a mallet's felt neither swells nor slides.
      for (const [event, recipe] of entries()) {
        if ((PAGE_TURNS as readonly string[]).includes(event)) continue
        for (const n of recipe.noise ?? []) {
          const broad = n.type === 'lowpass' || (n.q ?? 1) < 1.2
          const air = n.dur >= 0.05 && broad && ((n.swell ?? 0) >= 0.3 || (n.to !== undefined && (n.swell ?? 0) > 0.05))
          expect(air, `${event} has a whoosh in it`).toBe(false)
        }
      }
    })

    it('answers a press within a few hundredths of a second', () => {
      for (const [event, recipe] of entries()) {
        const voices = [...(recipe.tones ?? []), ...(recipe.noise ?? [])]
        if (voices.length) expect(Math.min(...voices.map(v => v.at)), `${event} starts late`).toBeLessThanOrEqual(0.03)
      }
    })

    it('moves between pages in silence', () => {
      for (const event of SILENT_EVENTS) {
        expect(SOUND_RECIPES[event].tones).toBeUndefined()
        expect(SOUND_RECIPES[event].noise).toBeUndefined()
      }
    })
  })

  describe('playVariation', () => {
    const fixed = (value: number) => () => value

    it('plays the cue exactly as written from the middle of its range', () => {
      const centre = playVariation(fixed(0.5))
      expect(centre.gain).toBeCloseTo(1, 10)
      expect(centre.pitch).toBeCloseTo(1, 10)
      expect(centre.grain).toBeCloseTo(1, 10)
    })

    it('never pushes a play out of tune or out of its place in the hierarchy', () => {
      // Three cents moved together keeps every interval inside a cue pure and
      // two overlapping cues in the key; under a decibel keeps the loudness
      // hierarchy the catalogue is balanced on.
      expect(VARIATION.toneCents).toBeLessThanOrEqual(5)
      expect(VARIATION.gainDb).toBeLessThanOrEqual(1)
      for (const edge of [0, 0.999999, 1, -3, 7]) {
        const drift = playVariation(fixed(edge))
        expect(Math.abs(1200 * Math.log2(drift.pitch))).toBeLessThanOrEqual(VARIATION.toneCents + 1e-9)
        expect(Math.abs(20 * Math.log10(drift.gain))).toBeLessThanOrEqual(VARIATION.gainDb + 1e-9)
        expect(Math.abs(1200 * Math.log2(drift.grain))).toBeLessThanOrEqual(VARIATION.noiseCents + 1e-9)
      }
    })

    it('actually varies, so no two plays are the same sound', () => {
      let seed = 1
      const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
      const plays = Array.from({ length: 20 }, () => playVariation(random))
      expect(new Set(plays.map(p => p.gain.toFixed(6))).size).toBeGreaterThan(15)
      expect(new Set(plays.map(p => p.pitch.toFixed(8))).size).toBeGreaterThan(15)
      expect(new Set(plays.map(p => p.grain.toFixed(6))).size).toBeGreaterThan(15)
    })
  })

  describe('the correct-answer combo', () => {
    const combo = SOUND_RECIPES.correct.combo!

    it('climbs on the cue a user hears most', () => {
      // The oldest problem in game audio: a cue that fires forty times an hour
      // stops registering. A run of right answers walks up the scale instead.
      expect(combo).toBeDefined()
      expect(combo.steps.length).toBeGreaterThan(2)
      expect(combo.resetMs).toBeGreaterThan(0)
    })

    it('opens the room up as a run goes, so a streak is audible without a ceiling', () => {
      // Pitch can't carry streak length — the Shepard wrap makes every octave
      // sound the same on purpose — so the reverb send is what grows.
      expect(combo.bloom).toBeGreaterThan(1)
    })

    it('climbs only where there is a run to count', () => {
      // Most cues mark a distinct event and have nothing to count. The ones
      // that climb all fire repeatedly on the same action: a run of right
      // answers, a deck of finished cards clearing one after another, and a
      // run of concepts leveling up on the same completion ceremony, and the
      // syllabus counting up a point at a time on the results.
      expect(climbing().map(([event]) => event).sort()).toEqual(['checkOff', 'correct', 'fileAway', 'levelUpStep', 'syllabusTick'])
    })
  })

  // The Shepard wrap only works if every ladder obeys the same shape, so these
  // hold for *any* cue that climbs rather than for `correct` alone.
  describe('every ladder that climbs', () => {
    it('starts at the written pitch and only ever ascends', () => {
      for (const [event, recipe] of climbing()) {
        const steps = recipe.combo!.steps
        expect(steps[0], `${event} does not start at the written pitch`).toBe(0)
        expect(steps, `${event} does not ascend`).toEqual([...steps].sort((a, b) => a - b))
        expect(new Set(steps).size, `${event} repeats a rung`).toBe(steps.length)
      }
    })

    it('stays inside an octave, because the rung after the last one is the wrap', () => {
      // A rung at 12 is the root an octave up: `comboVoicing` sounds it exactly
      // as the root, so the ladder would have a dead step in it and the wrap
      // would repeat a note instead of moving on.
      for (const [event, recipe] of climbing()) {
        const steps = recipe.combo!.steps
        expect(steps[steps.length - 1], `${event} reaches the wrap`).toBeLessThan(12)
      }
    })
  })

  describe("Today's ticks landing", () => {
    it('keeps climbing across the stagger between ticks', () => {
      expect(SOUND_RECIPES.checkOff.combo!.resetMs).toBeGreaterThan(REVEAL_STEP_MS)
    })
  })

  describe('the clear-completed sweep', () => {
    const combo = SOUND_RECIPES.fileAway.combo!

    it('outlasts the gap between two cards clearing', () => {
      // The climb has to survive the stagger between cards (at most 230ms, see
      // CLEAR_STAGGER_MS) or every card would sound at the root pitch.
      expect(combo.resetMs).toBeGreaterThan(230)
    })

    it('stays under a card being added, since it fires far more often', () => {
      expect(loudness(SOUND_RECIPES.fileAway))
        .toBeLessThan(loudness(SOUND_RECIPES.addToDeck))
    })
  })

  describe('comboVoicing', () => {
    const combo = { steps: [0, 2, 4, 7, 9], resetMs: 1000, bloom: 1.7 }
    /** Semitones above the written pitch, per layer. */
    const pitches = (plays: number) =>
      comboVoicing(combo, plays).map(v => 12 * Math.log2(v.pitch))
    const level = (plays: number) =>
      comboVoicing(combo, plays).reduce((sum, v) => sum + v.gain, 0)

    it('sounds the cue exactly as written at the root of the climb', () => {
      // One layer at unity: a lone right answer is bit-for-bit the catalogue.
      expect(comboVoicing(combo, 0)).toEqual([{ pitch: 1, gain: 1 }])
    })

    it('is a no-op for cues that do not climb', () => {
      expect(comboVoicing(undefined, 3)).toEqual([{ pitch: 1, gain: 1 }])
      expect(comboVoicing({ steps: [], resetMs: 1000 }, 3)).toEqual([{ pitch: 1, gain: 1 }])
    })

    it('never gets louder than the cue is written, anywhere in the climb', () => {
      // The `cos²` window is what buys this: the two layers' gains sum to one at
      // every rung, so the headroom the catalogue is tuned for holds all the way
      // up and a forty-answer streak can't distort.
      for (let plays = 0; plays < 40; plays++) {
        expect(level(plays), `level at play ${plays}`).toBeCloseTo(1, 2)
      }
    })

    it('never climbs out of the register it started in', () => {
      // This is the whole trick: the ladder rises forever, the *sound* doesn't.
      for (let plays = 0; plays < 40; plays++) {
        for (const semitones of pitches(plays)) {
          expect(semitones, `layer at play ${plays}`).toBeGreaterThanOrEqual(-12)
          expect(semitones, `layer at play ${plays}`).toBeLessThanOrEqual(12)
        }
      }
    })

    it('rises at every step of a run, with no top to reach', () => {
      // What the ear follows across a wrap is chroma — where in the octave the
      // note sits — so each play has to land a short step *above* the last one
      // going round the circle. Anything past a tritone is heard as a fall.
      const chroma = (plays: number) => combo.steps[plays % combo.steps.length]
      for (let plays = 0; plays < 40; plays++) {
        const step = ((chroma(plays + 1) - chroma(plays)) % 12 + 12) % 12
        expect(step, `play ${plays} → ${plays + 1} does not rise`).toBeGreaterThan(0)
        expect(step, `play ${plays} → ${plays + 1} is heard as a fall`).toBeLessThan(6)
      }
    })

    it('comes back around seamlessly, so no octave sounds like a reset', () => {
      for (let plays = 0; plays < 12; plays++) {
        expect(comboVoicing(combo, plays + combo.steps.length)).toEqual(comboVoicing(combo, plays))
      }
    })

    it('crossfades: the copy leaving the top fades out as the new one fades in', () => {
      const mid = comboVoicing(combo, 3) // 7 semitones up — mid-wrap
      expect(mid).toHaveLength(2)
      expect(12 * Math.log2(mid[0].pitch / mid[1].pitch)).toBeCloseTo(12)
      for (const voice of mid) expect(voice.gain).toBeGreaterThan(0.1)
    })
  })

  describe('comboBloom', () => {
    const combo = { steps: [0, 2, 4, 7, 9], resetMs: 1000, bloom: 1.7 }

    it('is closed at the root and open once a run is going', () => {
      expect(comboBloom(combo, 0)).toBe(1)
      expect(comboBloom(combo, 4)).toBeCloseTo(1.7)
    })

    it('only ever opens, and settles before the pitch wraps', () => {
      // If it were still moving at the wrap, the wrap would stop being seamless.
      let previous = 0
      for (let plays = 0; plays < 40; plays++) {
        const bloom = comboBloom(combo, plays)
        expect(bloom).toBeGreaterThanOrEqual(previous)
        previous = bloom
      }
      expect(comboBloom(combo, 99)).toBe(comboBloom(combo, combo.steps.length - 1))
    })

    it('leaves cues without a bloom alone', () => {
      expect(comboBloom(undefined, 3)).toBe(1)
      expect(comboBloom({ steps: [0, 2], resetMs: 1000 }, 3)).toBe(1)
    })
  })

  describe('nextComboIndex', () => {
    const combo = { steps: [0, 2, 4, 7, 9], resetMs: 1000 }

    it('steps up while the run continues', () => {
      expect(nextComboIndex(0, 500, combo)).toBe(1)
      expect(nextComboIndex(1, 500, combo)).toBe(2)
    })

    it('keeps counting past the end of the ladder', () => {
      // Nothing caps the run: the ladder wraps and the register stays put, so
      // an unbounded count is still a bounded sound.
      expect(nextComboIndex(4, 500, combo)).toBe(5)
      expect(nextComboIndex(99, 500, combo)).toBe(100)
    })

    it('starts over after a long enough gap', () => {
      expect(nextComboIndex(3, 5000, combo)).toBe(0)
    })
  })

  describe('interface cues', () => {
    it('keeps a click short and quiet enough to fire on every press', () => {
      const click = SOUND_RECIPES.click
      expect(recipeDuration(click)).toBeLessThan(0.12)
      expect(loudness(click)).toBeLessThan(loudness(SOUND_RECIPES.correct))
      expect(click.throttleMs ?? 60).toBeLessThanOrEqual(50)
    })

    it('keeps the weight for the press', () => {
      // `press` (the stamp) and `check` land with a body. The click has a small
      // one of its own, and no other layer adds a third of the stamp's weight,
      // or a session turns into knocking on a desk.
      const isThump = (t: ToneSpec) => t.freq <= 500 && (t.glide ?? t.freq) <= t.freq
      const weight = (event: SoundEvent) => Math.max(0, ...(SOUND_RECIPES[event].tones ?? [])
        .filter(isThump).map(t => (t.gain ?? 1) * SOUND_RECIPES[event].gain))
      const press = weight('press')
      expect(press, 'press lost its body').toBeGreaterThan(0)
      expect(weight('click'), 'the click is as heavy as a stamp').toBeLessThan(press)
      for (const event of ['select', 'tick', 'untick', 'tickAll', 'untickAll', 'toggleOn', 'toggleOff', 'lift', 'lay', 'unfold', 'fold', 'pickUp', 'putDown', 'connect', 'fileIn', 'loading', 'loaded'] as const) {
        expect(weight(event), `${event} has a body thumping under it`).toBeLessThan(press / 3)
      }
    })

    it('keeps a weighty press short', () => {
      expect(recipeDuration(SOUND_RECIPES.press)).toBeLessThan(0.1)
    })

    it('checks an answer with a latch, and no thump', () => {
      const { tones = [], noise = [] } = SOUND_RECIPES.check
      expect(tones).toHaveLength(0)
      for (const n of noise) expect(n.from, 'something low in Check').toBeGreaterThan(1000)
    })

    it('draws the list tick in pencil: two strokes, the second lifting off', () => {
      const { tick } = SOUND_RECIPES
      const strokes = tick.noise!
      expect(strokes.length).toBeGreaterThanOrEqual(2)
      const last = strokes[strokes.length - 1]
      expect(last.to!).toBeGreaterThan(last.from)
      // Ticking down a topic list must sound every row, not swallow half of them.
      expect(tick.throttleMs ?? 60).toBeLessThanOrEqual(35)
    })

    it('builds the paper cues out of noise, not tones', () => {
      for (const event of ['open', 'close', 'page', 'ruffle', 'shuffle'] as const) {
        expect(SOUND_RECIPES[event].noise?.length ?? 0, event).toBeGreaterThan(0)
      }
      // The two that are *only* paper. `open`, `close` and `page` have taps in
      // them, each falling and too short to be a note.
      for (const event of ['ruffle', 'shuffle'] as const) {
        expect(SOUND_RECIPES[event].tones ?? [], `${event} has a note in it`).toHaveLength(0)
      }
    })

    it('keeps the step cue under everything else it repeats against', () => {
      // `ruffle` fires on every stop a drag along the position bar crosses —
      // more often than any cue in the app bar the press transient, and while
      // the finger is still moving. It has to sit under the press it shares a
      // footer with, or thumbing through a document is the loudest thing on
      // screen.
      const ruffle = loudness(SOUND_RECIPES.ruffle)
      for (const event of ['click', 'press', 'page', 'shuffle'] as const) {
        expect(ruffle, `ruffle is as loud as a ${event}`)
          .toBeLessThan(loudness(SOUND_RECIPES[event]))
      }
      // Short enough that consecutive stops overlap into a riffle rather than
      // queueing up as separate events.
      expect(recipeDuration(SOUND_RECIPES.ruffle)).toBeLessThan(0.1)
    })

    it('lets a dragged sheet go with a lighter tap than the close it replaces', () => {
      const { dismiss, close } = SOUND_RECIPES
      expect(loudness(dismiss)).toBeLessThan(loudness(close))
    })

    it('opens a menu smaller than a popup', () => {
      // A menu opens far more often than a popup: one light tap, no thud.
      for (const event of ['lift', 'lay'] as const) {
        for (const tone of SOUND_RECIPES[event].tones ?? []) expect(tone.freq, `${event} has a thud`).toBeGreaterThan(400)
        expect(loudness(SOUND_RECIPES[event]), `${event} is as big as open`).toBeLessThan(loudness(SOUND_RECIPES.open))
        expect(recipeDuration(SOUND_RECIPES[event])).toBeLessThan(recipeDuration(SOUND_RECIPES.open))
      }
    })

    it('folds and unfolds under the sheets', () => {
      for (const event of ['unfold', 'fold'] as const) {
        expect(loudness(SOUND_RECIPES[event]), `${event} is as loud as open`).toBeLessThan(loudness(SOUND_RECIPES.open))
      }
    })


    it('removes, drags, connects, files and waits with no note and no climb', () => {
      for (const event of ['discard', 'pickUp', 'putDown', 'connect', 'fileIn', 'loading', 'loaded'] as const) {
        expect(principals(SOUND_RECIPES[event]), `${event} has a melody`).toHaveLength(0)
        expect(SOUND_RECIPES[event].combo, `${event} climbs`).toBeUndefined()
      }
    })

    it('hears a wait as a drawer: out with nothing landing, home under the sheet it opens', () => {
      const { loading, loaded, open } = SOUND_RECIPES
      expect(loading.tones ?? [], 'loading lands with a knock').toHaveLength(0)
      for (const event of ['loading', 'loaded'] as const) {
        expect(loudness(SOUND_RECIPES[event]), `${event} is as loud as open`).toBeLessThan(loudness(open))
        // Heard twice a wait at most, never a run of them.
        expect(SOUND_RECIPES[event].throttleMs ?? 0).toBeGreaterThanOrEqual(500)
      }
      expect(recipeDuration(loading)).toBeLessThan(0.3)
      expect(recipeDuration(loaded)).toBeLessThan(0.15)
    })

    it('opens higher than it closes', () => {
      const top = (event: SoundEvent) => Math.max(...SOUND_RECIPES[event].noise!.filter(n => n.type === 'bandpass').map(n => n.from))
      expect(top('open')).toBeGreaterThan(top('close'))
      expect(top('lift')).toBeGreaterThan(top('lay'))
    })
  })

  describe('recipeDuration', () => {
    it('reports the end of the last voice to finish', () => {
      expect(recipeDuration({
        gain: 1,
        tones: [{ at: 0, dur: 0.2, freq: 440 }],
        noise: [{ at: 0.5, dur: 0.25, from: 1000 }],
      })).toBeCloseTo(0.75)
    })

    it('is zero for an empty recipe', () => {
      expect(recipeDuration({ gain: 1 })).toBe(0)
    })
  })
})

describe('the battle cues', () => {
  // Quiz Battle's own sounds (docs/quiz-battle.md): built from the same parts
  // as the rest of the catalogue and held to the same rules.
  const BATTLE = ['buzz', 'countIn', 'go', 'lockIn', 'opponentIn', 'steal', 'clockTick', 'matchFound', 'reaction', 'deal', 'strike', 'coinToss', 'coinLand'] as const
  /** The moments of a game: struck, and in the room. */
  const MOMENTS = ['buzz', 'go', 'steal', 'matchFound'] as const
  /** Timekeeping and the other player's moves: under a right answer, and dry. */
  const UNDERNEATH = ['countIn', 'lockIn', 'opponentIn', 'clockTick', 'reaction', 'deal', 'strike', 'coinToss', 'coinLand'] as const

  it('are round and short, like every chime', () => {
    for (const event of BATTLE) {
      const recipe = SOUND_RECIPES[event]
      expect(recipeDuration(recipe), `${event} rings out`).toBeLessThanOrEqual(1)
      expect(recipe.lowpass ?? Infinity, `${event} is left bright`).toBeLessThanOrEqual(recipe.tones ? 3600 : 5000)
      expect(recipe.space ?? 0, `${event} is swimming in the room`).toBeLessThanOrEqual(0.3)
      for (const tone of recipe.tones ?? []) {
        if (tone.dur <= 0.1 || isPartial(tone, recipe)) continue
        for (const freq of pitchesOf(tone)) {
          expect(freq, `${event} rings at ${freq.toFixed(0)} Hz`).toBeLessThanOrEqual(1000)
        }
      }
    }
  })

  it('keeps the timekeeping and the other player’s moves under a right answer', () => {
    const correct = loudness(SOUND_RECIPES.correct)
    for (const event of UNDERNEATH) {
      expect(loudness(SOUND_RECIPES[event]), `${event} is as loud as a right answer`).toBeLessThan(correct)
    }
  })

  it('rings the moments in the room and keeps the timekeeping dry', () => {
    for (const event of MOMENTS) expect(SOUND_RECIPES[event].space, `${event} is bone dry`).toBeGreaterThan(0)
    for (const event of ['countIn', 'lockIn', 'opponentIn', 'clockTick', 'deal', 'strike', 'coinToss'] as const) {
      expect(SOUND_RECIPES[event].space, `${event} has a tail on it`).toBeUndefined()
    }
  })

  it('lands every moment on its loudest note, rising', () => {
    for (const event of ['buzz', 'steal', 'matchFound'] as const) {
      const notes = principals(SOUND_RECIPES[event])
      expect(notes.length, `${event} is not a phrase`).toBeGreaterThanOrEqual(2)
      const last = notes[notes.length - 1]
      for (const note of notes.slice(0, -1)) {
        expect(note.at, `${event} is out of order`).toBeLessThan(last.at)
        expect(note.freq, `${event} falls`).toBeLessThan(last.freq)
        expect(note.gain ?? 1, `${event} fades out instead of landing`).toBeLessThanOrEqual(last.gain ?? 1)
      }
    }
  })

  it('deals and tosses without a note, and lands the coin level rather than as a reward', () => {
    for (const event of ['deal', 'coinToss'] as const) expect(SOUND_RECIPES[event].tones, `${event} has a pitch`).toBeUndefined()
    // A coin chooses a topic, not a winner: nothing as loud as a right answer.
    expect(peakLevel(SOUND_RECIPES.coinLand)).toBeLessThan(peakLevel(SOUND_RECIPES.correct))
  })

  it('counts in on one note and says go an octave above it', () => {
    const [count] = principals(SOUND_RECIPES.countIn)
    const [go] = principals(SOUND_RECIPES.go)
    expect(semitones(count.freq, go.freq)).toBe(12)
  })

  it('gives a steal more than a right answer — it replaces one', () => {
    expect(loudness(SOUND_RECIPES.steal)).toBeGreaterThan(loudness(SOUND_RECIPES.correct))
  })

  it('keeps the clock and the other player’s lock-in free of pitch', () => {
    // A note every second, or every time the other player moves, would be a
    // melody nobody asked for.
    expect(SOUND_RECIPES.clockTick.tones).toBeUndefined()
    expect(SOUND_RECIPES.opponentIn.tones).toBeUndefined()
  })

  it('still has nothing for a miss', () => {
    expect(EVENTS).not.toContain('miss')
    expect(EVENTS).not.toContain('buzzer')
  })
})
