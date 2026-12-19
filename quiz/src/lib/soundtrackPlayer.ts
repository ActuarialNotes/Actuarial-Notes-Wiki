// Plays the app's soundtrack (`soundtrack.ts`) on the app's own audio graph,
// and lets its voice speak (`guideVoice.ts`).
//
// One player for the whole app, told the mood the page wants
// (`setSoundtrackMood`) and listening to every cue the desk plays
// (`onSoundPlayed`). It schedules a beat at a time a third of a second ahead of
// the audio clock, the same look-ahead as the battle score, reads the energy,
// the hour and what the score owes (a question, an answer, a cadence) fresh
// each beat, and changes mood only on a bar line, so a move between places is
// heard as the next phrase rather than a cut. Under the voice the music ducks.
//
// It plays only while all of these hold: the soundtrack's switch is on (off by
// default), the app's sound is on, the tab is showing, the reader has touched
// something in the last two minutes, no battle score is playing, and no voice
// (the podcast, a class, a Community episode) has the speaker.

import { SECONDS_PER_BEAT } from './battleMusic'
import { battleMusicPlaying } from './battleMusicPlayer'
import { audioClaimed, subscribeAudioFocus } from './audioFocus'
import { onGuideDuck, speakMoment } from './guideVoice'
import { playNote } from './musicVoices'
import { onSoundPlayed, soundGraph, subscribeSound, type SoundGraph } from './soundEngine'
import {
  SCORES,
  START_STATE,
  composeScoreBeat,
  easeEnergy,
  energyTarget,
  isIdle,
  onCue,
  startBeat,
  timeOfDay,
  type ScoreBeat,
  type SoundtrackMood,
  type SoundtrackState,
} from './soundtrack'
import { BACK_AFTER_MS, momentForCue, momentForMood } from './soundtrackGuide'
import { isSoundtrackOn, subscribeSoundtrack } from './soundtrackSwitch'

/** The music bus at full: under the battle score's 0.13, and so under every cue. */
const SOUNDTRACK_LEVEL = 0.1
/** How far the music ducks under the voice. */
const DUCK = 0.3
const SPACE = 0.3
const LOOKAHEAD = 0.35
const TICK_MS = 90
/** How often a quiet player checks whether it may play again (a battle ending, the reader idle). */
const WATCH_MS = 1000
const FADE_IN = 3
const FADE_OUT = 1.6

interface Running {
  graph: SoundGraph
  bus: GainNode
  duck: GainNode
  lowpass: BiquadFilterNode
  timer: ReturnType<typeof setInterval>
  mood: SoundtrackMood
  beat: ScoreBeat
  nextAt: number
  energy: number
}

let running: Running | null = null
let wanted: SoundtrackMood | null = null
let state: SoundtrackState = START_STATE
let lastActivity = Date.now()
/** When the music last stopped, for "welcome back"; null before it ever played. */
let stoppedAt: number | null = null
let watch: ReturnType<typeof setInterval> | null = null
let wired = false

/** The mood the page on screen wants, or null for a page with its own sound. */
export function setSoundtrackMood(mood: SoundtrackMood | null): void {
  wire()
  const arriving = mood !== wanted
  wanted = mood
  sync()
  if (arriving && running) greet(mood)
}

/** What is playing: the mood, or null. For tests and the demo. */
export function soundtrackPlaying(): SoundtrackMood | null {
  return running?.mood ?? null
}

function greet(mood: SoundtrackMood | null) {
  const moment = momentForMood(mood)
  if (moment) speakMoment(moment)
}

function wire() {
  if (wired) return
  wired = true
  subscribeSound(sync)
  subscribeSoundtrack(sync)
  subscribeAudioFocus(sync)
  onGuideDuck(duck)
  onSoundPlayed((event, kind) => {
    state = onCue(state, event, kind)
    if (kind !== 'play' || !running) return
    const moment = momentForCue(event, state.streak)
    if (moment) speakMoment(moment)
  })
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', sync)
  if (typeof window !== 'undefined') {
    const active = () => {
      lastActivity = Date.now()
      if (!running) sync()
    }
    for (const type of ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const) {
      window.addEventListener(type, active, { passive: true, capture: true })
    }
  }
}

/** Whether everything that lets the soundtrack play holds right now. */
function mayPlay(): boolean {
  if (wanted === null || !isSoundtrackOn()) return false
  if (typeof document !== 'undefined' && document.hidden) return false
  if (isIdle(lastActivity, Date.now())) return false
  if (battleMusicPlaying() !== null || audioClaimed()) return false
  return true
}

function sync() {
  if (mayPlay()) start()
  else stop()
  // While the switch is on, look in once a second for what no event announces:
  // a battle score stopping, the reader going idle.
  if (isSoundtrackOn() && wanted !== null) {
    if (watch === null) watch = setInterval(() => (mayPlay() ? start() : stop()), WATCH_MS)
  } else if (watch !== null) {
    clearInterval(watch)
    watch = null
  }
}

function start() {
  if (running || wanted === null) return
  const graph = soundGraph()
  if (!graph) return
  const { audio } = graph
  try {
    const score = SCORES[wanted]
    const bus = audio.createGain()
    bus.gain.value = 0
    const duckGain = audio.createGain()
    duckGain.gain.value = 1
    const lowpass = audio.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = score.lowpass
    lowpass.Q.value = 0.5
    bus.connect(duckGain)
    duckGain.connect(lowpass)
    lowpass.connect(graph.out)
    if (graph.room) {
      const send = audio.createGain()
      send.gain.value = SPACE
      lowpass.connect(send)
      send.connect(graph.room)
    }
    const now = audio.currentTime
    bus.gain.setValueAtTime(0, now)
    bus.gain.linearRampToValueAtTime(SOUNDTRACK_LEVEL * score.level, now + FADE_IN)
    // A session that finished while the music was resting has nothing to land on.
    state = { ...state, moment: null }
    running = {
      graph,
      bus,
      duck: duckGain,
      lowpass,
      timer: setInterval(schedule, TICK_MS),
      mood: wanted,
      beat: startBeat(wanted),
      nextAt: now + 0.1,
      energy: energyTarget(state),
    }
    schedule()
    const away = stoppedAt === null ? 0 : Date.now() - stoppedAt
    if (away >= BACK_AFTER_MS) speakMoment('back')
    else if (stoppedAt === null) greet(wanted)
  } catch {
    running = null
  }
}

function stop() {
  if (!running) return
  const { graph, bus, timer } = running
  running = null
  stoppedAt = Date.now()
  clearInterval(timer)
  try {
    const now = graph.audio.currentTime
    bus.gain.cancelScheduledValues(now)
    bus.gain.setValueAtTime(bus.gain.value, now)
    bus.gain.linearRampToValueAtTime(0, now + FADE_OUT)
  } catch { /* ignore */ }
  // Long enough for the fade and the held chords under it.
  setTimeout(() => {
    try { bus.disconnect() } catch { /* ignore */ }
  }, (FADE_OUT + 10) * 1000)
}

/** The music steps back under the voice, and comes back up when it is done. */
function duck(down: boolean) {
  const r = running
  if (!r) return
  try {
    const now = r.graph.audio.currentTime
    r.duck.gain.cancelScheduledValues(now)
    r.duck.gain.setValueAtTime(r.duck.gain.value, now)
    r.duck.gain.linearRampToValueAtTime(down ? DUCK : 1, now + (down ? 0.35 : 1.2))
  } catch { /* ignore */ }
}

/** A new mood starts at the top of its form, on the next bar line, with its own level and colour. */
function changeMood(r: Running, mood: SoundtrackMood, t: number) {
  r.mood = mood
  r.beat = startBeat(mood)
  const score = SCORES[mood]
  try {
    r.bus.gain.cancelScheduledValues(t)
    r.bus.gain.setValueAtTime(r.bus.gain.value, t)
    r.bus.gain.linearRampToValueAtTime(SOUNDTRACK_LEVEL * score.level, t + SECONDS_PER_BEAT * 2)
    r.lowpass.frequency.setTargetAtTime(score.lowpass, t, SECONDS_PER_BEAT)
  } catch { /* ignore */ }
}

function schedule() {
  const r = running
  if (!r) return
  const { audio, noise } = r.graph
  if (r.nextAt < audio.currentTime - 0.5) r.nextAt = audio.currentTime + 0.05
  while (r.nextAt < audio.currentTime + LOOKAHEAD) {
    if (r.beat.beat === 0 && wanted !== null && wanted !== r.mood) changeMood(r, wanted, r.nextAt)
    r.energy = easeEnergy(r.energy, energyTarget(state))
    const { notes, next, played } = composeScoreBeat(r.beat, {
      mood: r.mood,
      energy: r.energy,
      pressure: state.pressure,
      time: timeOfDay(new Date().getHours()),
      moment: state.moment,
    })
    if (played) state = { ...state, moment: null }
    for (const note of notes) {
      try { playNote({ audio, noise, bus: r.bus }, note, r.nextAt + note.at * SECONDS_PER_BEAT) } catch { /* ignore */ }
    }
    r.beat = next
    r.nextAt += SECONDS_PER_BEAT
  }
}
