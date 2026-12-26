// Plays the Quiz Battle score (`battleMusic.ts`) on the app's own audio graph.
//
// One player for the whole app, driven by one number: the intensity the battle
// on screen wants, or null for none (`setBattleMusic`). It schedules a beat at a
// time a third of a second ahead of the audio clock — the standard Web Audio
// look-ahead — so a busy main thread never makes it stumble, and it reads the
// intensity fresh on every beat, so the music leans in within a beat of the game
// changing. It stops for the app's mute, for its own switch, and while the tab is
// hidden: nobody wants a soundtrack coming from a tab they can't see.
//
// It sits well under the cues — around 9 dB below a right answer at the same
// volume — because the music is the room the game happens in, not something
// competing with it.

import {
  SECONDS_PER_BEAT,
  composeBeat,
  isMusicOn,
  nextBeat,
  subscribeMusic,
  type BeatState,
  type MusicIntensity,
} from './battleMusic'
import { playNote } from './musicVoices'
import { soundGraph, subscribeSound, type SoundGraph } from './soundEngine'

/** The music bus's level: well under every cue in the catalogue. */
const MUSIC_LEVEL = 0.13
/** How much of the music goes to the room. */
const MUSIC_SPACE = 0.22
/** Scheduled this far ahead of the audio clock, in seconds. */
const LOOKAHEAD = 0.35
const TICK_MS = 90
const FADE_IN = 2.5
const FADE_OUT = 0.9
/**
 * How long a release waits before it stops the music: one battle screen hands
 * over to the next (the lobby to the match, the match to the reveal) without
 * the music dropping out between them.
 */
const RELEASE_MS = 500

interface Running {
  graph: SoundGraph
  bus: GainNode
  timer: ReturnType<typeof setInterval>
  state: BeatState
  nextAt: number
}

let running: Running | null = null
let wanted: MusicIntensity | null = null
let releaseTimer: ReturnType<typeof setTimeout> | null = null
let wired = false

/**
 * What the battle on screen wants from the music: an intensity, or null for
 * none. Safe to call at any time — without audio, with sound off, in a tab in
 * the background — it just doesn't play.
 */
export function setBattleMusic(intensity: MusicIntensity | null): void {
  wire()
  if (intensity === null) {
    if (releaseTimer === null && wanted !== null) {
      releaseTimer = setTimeout(() => {
        releaseTimer = null
        wanted = null
        sync()
      }, RELEASE_MS)
    }
    return
  }
  if (releaseTimer !== null) {
    clearTimeout(releaseTimer)
    releaseTimer = null
  }
  wanted = intensity
  sync()
}

/** The intensity the music is playing at — null when it's silent. For the page's tests and tools. */
export function battleMusicPlaying(): MusicIntensity | null {
  return running ? wanted : null
}

function wire() {
  if (wired) return
  wired = true
  subscribeSound(sync)
  subscribeMusic(sync)
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', sync)
}

function sync() {
  const hidden = typeof document !== 'undefined' && document.hidden
  if (wanted !== null && isMusicOn() && !hidden) start()
  else stop()
}

function start() {
  if (running) return
  const graph = soundGraph()
  if (!graph) return
  const { audio } = graph
  try {
    const bus = audio.createGain()
    bus.gain.value = 0
    const lowpass = audio.createBiquadFilter()
    lowpass.type = 'lowpass'
    lowpass.frequency.value = 2200
    lowpass.Q.value = 0.6
    bus.connect(lowpass)
    lowpass.connect(graph.out)
    if (graph.room) {
      const send = audio.createGain()
      send.gain.value = MUSIC_SPACE
      lowpass.connect(send)
      send.connect(graph.room)
    }
    const now = audio.currentTime
    bus.gain.setValueAtTime(0, now)
    bus.gain.linearRampToValueAtTime(MUSIC_LEVEL, now + FADE_IN)
    running = {
      graph,
      bus,
      timer: setInterval(schedule, TICK_MS),
      state: { bar: 0, beat: 0, lineIndex: 2 },
      nextAt: now + 0.1,
    }
    schedule()
  } catch {
    running = null
  }
}

function stop() {
  if (!running) return
  const { graph, bus, timer } = running
  running = null
  clearInterval(timer)
  try {
    const now = graph.audio.currentTime
    bus.gain.cancelScheduledValues(now)
    bus.gain.setValueAtTime(bus.gain.value, now)
    bus.gain.linearRampToValueAtTime(0, now + FADE_OUT)
  } catch { /* ignore */ }
  // Long enough for the fade and the pads' tails under it.
  setTimeout(() => {
    try { bus.disconnect() } catch { /* ignore */ }
  }, (FADE_OUT + 4) * 1000)
}

function schedule() {
  const r = running
  if (!r) return
  const { audio } = r.graph
  // A tab that was throttled comes back with the schedule far behind the
  // clock; pick up from now rather than firing everything it missed at once.
  if (r.nextAt < audio.currentTime - 0.5) r.nextAt = audio.currentTime + 0.05
  while (r.nextAt < audio.currentTime + LOOKAHEAD) {
    const { notes, lineIndex } = composeBeat(r.state, wanted ?? 0)
    for (const note of notes) {
      try { playNote({ audio, noise: r.graph.noise, bus: r.bus }, note, r.nextAt + note.at * SECONDS_PER_BEAT) } catch { /* ignore */ }
    }
    r.state = nextBeat(r.state, lineIndex)
    r.nextAt += SECONDS_PER_BEAT
  }
}
