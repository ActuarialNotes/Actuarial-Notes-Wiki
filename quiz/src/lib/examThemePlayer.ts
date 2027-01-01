// Plays an exam's theme (`examThemes.ts`) once, on the app's own audio graph,
// so the volume and the mute are the cues' own. Fetched while the reader
// chooses, and started with the cover (`components/switcher/AddExamFlow.tsx`).
//
// The tune is a few notes; this is the place they are played in
// (docs/sound-design.md, "The exam themes"). Each note stands where its bar
// would, low to the left. A hall answers, and it follows the tune: it steps
// back as each note is struck, fills the quiet between notes, and opens up
// under the last one, whose echo crosses to the far side and goes into it.

import { audioClaimed } from './audioFocus'
import { EXAM_THEMES, HALL_SECONDS, THEME_RING, hallImpulse, themeLanding, themeNotes, type ThemeNote } from './examThemes'
import { playNote } from './musicVoices'
import { getSoundSettings, soundGraph, subscribeSound } from './soundEngine'

/** The theme's bus: under the bell that ends a session. */
const THEME_LEVEL = 0.15
/** The hall's return, against the notes themselves. */
const HALL_LEVEL = 0.9
/** The hall gives nothing back under this (Hz), so the low note stays clear. */
const HALL_FLOOR_HZ = 240
/** How far the hall steps back as a note is struck, and how fast it returns (seconds). */
const DUCK = 0.5
const DUCK_RETURN = 0.14
/** The hall's top end: closed while the tune plays, open once it has landed (Hz). */
const HALL_CLOSED_HZ = 2200
const HALL_OPEN_HZ = 6500
const FADE_SECONDS = 0.25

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

/** Build the hall ahead of time, so the first theme isn't late on a slow phone. */
export function prepareExamTheme() {
  const graph = soundGraph()
  if (!graph) return
  try { hallBuffer(graph.audio) } catch { /* the theme plays dry */ }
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

/** The bar's own resonance: under each struck note, the tube below it answering, a few cents off, so the note moves. */
function resonate(audio: AudioContext, to: AudioNode, note: ThemeNote, t: number) {
  const osc = audio.createOscillator()
  osc.frequency.value = note.freq
  osc.detune.value = 5
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(note.gain * 0.22, t + 0.04)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + note.dur * 1.15)
  osc.connect(gain)
  gain.connect(to)
  osc.start(t)
  osc.stop(t + note.dur * 1.15 + 0.05)
}

/**
 * Play the exam's theme. Silent with the sound off, and under a voice (the
 * podcast, a class). `space: false` plays the notes alone, for hearing what
 * the hall adds.
 */
export function playExamTheme(examKey: string, space = true) {
  stopExamTheme()
  const theme = EXAM_THEMES[examKey]
  if (!theme || audioClaimed()) return
  const graph = soundGraph()
  // Notes given to audio the browser is holding back would sound later, over something else.
  if (!graph || graph.audio.state !== 'running') return
  const { audio, noise, out } = graph
  try {
    const master = gainNode(audio, THEME_LEVEL, out)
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
        const floor = audio.createBiquadFilter()
        floor.type = 'highpass'
        floor.frequency.value = HALL_FLOOR_HZ
        floor.connect(top)
        const room = audio.createConvolver()
        room.buffer = hallBuffer(audio)
        room.connect(floor)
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

    // The last note's echo: once, from the far side, darker, into the hall.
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
      side.connect(gainNode(audio, 0.16, master))
      side.connect(gainNode(audio, 0.5, hallIn))
      echoIn = delay
    }

    for (const note of notes) {
      // No two plays are quite alike: a mallet is never exactly on time or at one strength.
      const t = start + note.at + (note.at === 0 ? 0 : (Math.random() - 0.5) * 0.008)
      const place = audio.createStereoPanner()
      place.pan.value = space ? note.pan : 0
      place.connect(master)
      if (hallIn) place.connect(gainNode(audio, note.wet, hallIn))
      if (echoIn && note.last && note.voice === 'marimba') place.connect(echoIn)
      const struck = { ...note, gain: note.gain * (0.96 + Math.random() * 0.08) }
      playNote({ audio, noise, bus: place }, struck, t, 1)
      if (note.voice === 'marimba') resonate(audio, place, struck, t)
    }

    const unsubscribe = subscribeSound(() => { if (!getSoundSettings().enabled) stopExamTheme() })
    const finish = () => {
      unsubscribe()
      if (stopPlaying === stop) stopPlaying = null
      try { master.disconnect() } catch { /* already gone */ }
    }
    const tail = hallIn ? HALL_SECONDS : 0
    const timer = setTimeout(finish, (themeLanding(theme) + THEME_RING + tail + 0.5) * 1000)
    const stop = () => {
      stopPlaying = null
      clearTimeout(timer)
      master.gain.setTargetAtTime(0, audio.currentTime, FADE_SECONDS / 4)
      setTimeout(finish, FADE_SECONDS * 1000)
    }
    stopPlaying = stop
  } catch { /* no theme is ever worth a broken Add */ }
}
