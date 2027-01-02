// Plays an exam's theme (`examThemes.ts`) once, on the app's own audio graph,
// so the volume and the mute are the cues' own. Fetched while the reader
// chooses, and started with the cover (`components/switcher/AddExamFlow.tsx`).
//
// The tune is a few notes; this is the place they are played in
// (docs/sound-design.md, "The exam themes"). Each note stands where its bar
// would, low to the left. A hall answers, and it follows the tune: it steps
// back as each note is struck, fills the quiet between notes, and opens a
// little under the last one, whose echo crosses quietly to the far side.
//
// Under it an orchestra swells once: real strings, a double bass and a horn,
// one chord, recorded (`scripts/exam_swells.py`). It crests behind the last note.
//
// The ending is kept light on purpose. A phone's speaker breaks up when a lot
// arrives at once, and low notes move it furthest, so no note of the tune plays
// under `FLOOR_HZ`, the bass is loudest only once the last note has died back, and the hall is never louder at the end than the note itself.

import { audioClaimed } from './audioFocus'
import swellC from '@/assets/exam-swells/c.mp3'
import swellF from '@/assets/exam-swells/f.mp3'
import swellG from '@/assets/exam-swells/g.mp3'
import { EXAM_THEMES, HALL_SECONDS, SWELL_SECONDS, THEME_RING, hallImpulse, themeLanding, themeNotes, themeSwell, type SwellChord, type ThemeNote } from './examThemes'
import { getSoundSettings, soundGraph, subscribeSound } from './soundEngine'

/** The theme's bus: under the bell that ends a session. */
const THEME_LEVEL = 0.2
/** The hall's return, against the notes themselves. */
const HALL_LEVEL = 0.6
/** The hall gives nothing back under this (Hz), so the low note stays clear. */
const HALL_FLOOR_HZ = 320
/** Nothing of the tune or its hall plays under this (Hz): a phone can't sound it, and is only shaken by it. */
const FLOOR_HZ = 200
/** How far the hall steps back as a note is struck, and how fast it returns (seconds). */
const DUCK = 0.5
const DUCK_RETURN = 0.14
/** The hall's top end: closed while the tune plays, open once it has landed (Hz). */
const HALL_CLOSED_HZ = 2200
const HALL_OPEN_HZ = 3800
const FADE_SECONDS = 0.25
/** The orchestra, against the notes: behind them, and heard once they have been. */
const SWELL_LEVEL = 1.4
/** It is let in over this long, since a theme that lands early starts partway up the swell (seconds). */
const SWELL_IN = 0.12

const SWELL_FILES: Readonly<Record<SwellChord, string>> = { c: swellC, f: swellF, g: swellG }

let stopPlaying: (() => void) | null = null
let hall: { audio: AudioContext; buffer: AudioBuffer } | null = null

function hallBuffer(audio: AudioContext): AudioBuffer {
  if (hall?.audio !== audio) {
    const [left, right] = hallImpulse(audio.sampleRate)
    const buffer = audio.createBuffer(2, left.length, audio.sampleRate)
    buffer.getChannelData(0).set(left)
    buffer.getChannelData(1).set(right)
    hall = { audio, buffer }
  }
  return hall.buffer
}

const swells = new Map<SwellChord, { audio: AudioContext; buffer: AudioBuffer }>()

async function loadSwell(audio: AudioContext, chord: SwellChord) {
  if (swells.get(chord)?.audio === audio) return
  const file = await fetch(SWELL_FILES[chord])
  if (!file.ok) return
  swells.set(chord, { audio, buffer: await audio.decodeAudioData(await file.arrayBuffer()) })
}

/**
 * Build the hall ahead of time, so the first theme isn't late on a slow phone,
 * and once the exam is known, fetch the one swell it needs. A swell that isn't
 * here when the theme starts is left out: it is never late.
 */
export async function prepareExamTheme(examKey?: string) {
  const graph = soundGraph()
  if (!graph) return
  try { hallBuffer(graph.audio) } catch { /* the theme plays dry */ }
  const theme = examKey ? EXAM_THEMES[examKey] : undefined
  if (!theme) return
  try { await loadSwell(graph.audio, themeSwell(theme).chord) } catch { /* the tune plays alone */ }
}

/** Fade out a theme that is playing: the reader has moved on, or turned the sound off. */
export function stopExamTheme() {
  stopPlaying?.()
}

function gainNode(audio: AudioContext, value: number, to: AudioNode): GainNode {
  const node = audio.createGain()
  node.gain.value = value
  node.connect(to)
  return node
}

const SILENT = 0.0001

/** One partial of a note: a sine that is struck and dies away. */
function partial(audio: AudioContext, to: AudioNode, freq: number, t: number, level: number, attack: number, seconds: number) {
  const gain = audio.createGain()
  gain.gain.setValueAtTime(SILENT, t)
  gain.gain.linearRampToValueAtTime(Math.max(SILENT, level), t + attack)
  gain.gain.exponentialRampToValueAtTime(SILENT, t + seconds)
  gain.connect(to)
  const osc = audio.createOscillator()
  osc.frequency.value = freq
  osc.connect(gain)
  osc.start(t)
  osc.stop(t + seconds + 0.05)
}

/**
 * A kalimba (the maintainer's choice of nine instruments, 2027-01-02): a steel
 * tine on a wooden box. The tine's overtones are far off the harmonic series
 * and gone in a tenth of a second; the box answers an octave below, briefly;
 * and the thumb is a few milliseconds of noise.
 */
function kalimba(audio: AudioContext, noise: AudioBuffer, to: AudioNode, note: ThemeNote, t: number, level: number) {
  partial(audio, to, note.freq, t, level, 0.003, note.dur)
  partial(audio, to, note.freq * 5.9, t, level * 0.16, 0.002, 0.09)
  partial(audio, to, note.freq * 13.8, t, level * 0.05, 0.001, 0.03)
  partial(audio, to, note.freq / 2, t, level * 0.2, 0.006, 0.25)
  const thumb = audio.createBufferSource()
  thumb.buffer = noise
  const band = audio.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 2200
  const gain = audio.createGain()
  gain.gain.setValueAtTime(SILENT, t)
  gain.gain.linearRampToValueAtTime(level * 0.25, t + 0.002)
  gain.gain.exponentialRampToValueAtTime(SILENT, t + 0.012)
  thumb.connect(band)
  band.connect(gain)
  gain.connect(to)
  thumb.start(t, Math.random() * Math.max(0, noise.duration - 0.1))
  thumb.stop(t + 0.03)
}

/**
 * Play the exam's theme. Silent with the sound off, and under a voice (the
 * podcast, a class). `space: false` plays the notes without the hall, and
 * `orchestra: false` without the swell, for hearing what each adds.
 */
export function playExamTheme(examKey: string, { space = true, orchestra = true }: { space?: boolean; orchestra?: boolean } = {}) {
  stopExamTheme()
  const theme = EXAM_THEMES[examKey]
  if (!theme || audioClaimed()) return
  const graph = soundGraph()
  // Notes given to audio the browser is holding back would sound later, over something else.
  if (!graph || graph.audio.state !== 'running') return
  const { audio, noise, out } = graph
  try {
    const floor = audio.createBiquadFilter()
    floor.type = 'highpass'
    floor.frequency.value = FLOOR_HZ
    floor.Q.value = Math.SQRT1_2
    floor.connect(out)
    const master = gainNode(audio, THEME_LEVEL, floor)
    const band = gainNode(audio, THEME_LEVEL, out)
    const start = audio.currentTime + 0.03
    const landing = start + themeLanding(theme)
    const notes = themeNotes(theme)

    // The hall: in, the room itself, its floor, its top end, and its return.
    let hallIn: AudioNode | null = null
    if (space) {
      try {
        const back = gainNode(audio, HALL_LEVEL, master)
        const top = audio.createBiquadFilter()
        top.type = 'lowpass'
        top.frequency.setValueAtTime(HALL_CLOSED_HZ, start)
        top.frequency.setTargetAtTime(HALL_OPEN_HZ, landing, 0.25)
        top.connect(back)
        const hallFloor = audio.createBiquadFilter()
        hallFloor.type = 'highpass'
        hallFloor.frequency.value = HALL_FLOOR_HZ
        hallFloor.connect(top)
        const room = audio.createConvolver()
        room.buffer = hallBuffer(audio)
        room.connect(hallFloor)
        hallIn = room
        // It steps back under each strike and comes up again behind it.
        for (const at of new Set(notes.map(n => n.at))) {
          back.gain.setTargetAtTime(HALL_LEVEL * DUCK, start + at, 0.008)
          back.gain.setTargetAtTime(HALL_LEVEL, start + at + 0.05, DUCK_RETURN)
        }
      } catch {
        hallIn = null
      }
    }

    // The last note's echo: once, quietly, from the far side, darker, and a little of it into the hall.
    let echoIn: AudioNode | null = null
    if (hallIn) {
      const delay = audio.createDelay(1)
      delay.delayTime.value = Math.min(0.42, Math.max(0.26, theme.step * 2))
      const dark = audio.createBiquadFilter()
      dark.type = 'lowpass'
      dark.frequency.value = 1500
      delay.connect(dark)
      const side = audio.createStereoPanner()
      const lastPan = notes.find(n => n.last)?.pan ?? 0
      side.pan.value = lastPan > 0 ? -0.6 : 0.6
      dark.connect(side)
      side.connect(gainNode(audio, 0.1, master))
      side.connect(gainNode(audio, 0.2, hallIn))
      echoIn = delay
    }

    for (const note of notes) {
      // No two plays are quite alike: a mallet is never exactly on time or at one strength.
      const t = start + note.at + (note.at === 0 ? 0 : (Math.random() - 0.5) * 0.008)
      const place = audio.createStereoPanner()
      place.pan.value = space ? note.pan : 0
      place.connect(master)
      if (hallIn) place.connect(gainNode(audio, note.wet, hallIn))
      if (echoIn && note.last) place.connect(echoIn)
      kalimba(audio, noise, place, note, t, note.gain * (0.96 + Math.random() * 0.08))
    }

    // The orchestra, if it has arrived. It brings its own hall, and its bass, so it goes straight out, past the tune's floor.
    const swell = themeSwell(theme)
    const recording = swells.get(swell.chord)
    if (orchestra && recording?.audio === audio) {
      const level = gainNode(audio, 0, band)
      level.gain.setValueAtTime(0, start)
      level.gain.linearRampToValueAtTime(SWELL_LEVEL, start + SWELL_IN)
      const source = audio.createBufferSource()
      source.buffer = recording.buffer
      source.connect(level)
      source.start(start, swell.from)
    }

    const unsubscribe = subscribeSound(() => { if (!getSoundSettings().enabled) stopExamTheme() })
    const finish = () => {
      unsubscribe()
      if (stopPlaying === stop) stopPlaying = null
      try { floor.disconnect(); band.disconnect() } catch { /* already gone */ }
    }
    // Whichever rings longer: the tune in its hall, or the orchestra in its own.
    const tune = themeLanding(theme) + THEME_RING + (hallIn ? HALL_SECONDS : 0)
    const timer = setTimeout(finish, (Math.max(tune, SWELL_SECONDS) + 0.5) * 1000)
    const stop = () => {
      stopPlaying = null
      clearTimeout(timer)
      for (const bus of [master, band]) bus.gain.setTargetAtTime(0, audio.currentTime, FADE_SECONDS / 4)
      setTimeout(finish, FADE_SECONDS * 1000)
    }
    stopPlaying = stop
  } catch { /* no theme is ever worth a broken Add */ }
}
