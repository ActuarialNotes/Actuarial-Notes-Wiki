// Plays an exam's theme (`examThemes.ts`) once, on the app's own audio graph,
// so the volume, the mute and the room are the cues' own. Fetched while the
// reader chooses, and started with the cover (`components/switcher/AddExamFlow.tsx`).

import { audioClaimed } from './audioFocus'
import { EXAM_THEMES, THEME_RING, themeLanding, themeNotes } from './examThemes'
import { playNote } from './musicVoices'
import { getSoundSettings, soundGraph, subscribeSound } from './soundEngine'

/** The theme's bus: under the bell that ends a session. */
const THEME_LEVEL = 0.15
const THEME_SPACE = 0.35
const FADE_SECONDS = 0.25

let stopPlaying: (() => void) | null = null

/** Build the room ahead of time, so the first theme isn't late on a slow phone. */
export function prepareExamTheme() {
  soundGraph()
}

/** Fade out a theme that is playing: the reader has moved on, or turned the sound off. */
export function stopExamTheme() {
  stopPlaying?.()
}

/** Play the exam's theme. Silent with the sound off, and under a voice (the podcast, a class). */
export function playExamTheme(examKey: string) {
  stopExamTheme()
  const theme = EXAM_THEMES[examKey]
  if (!theme || audioClaimed()) return
  const graph = soundGraph()
  // Notes given to audio the browser is holding back would sound later, over something else.
  if (!graph || graph.audio.state !== 'running') return
  const { audio, noise, out, room } = graph
  try {
    const bus = audio.createGain()
    bus.gain.value = THEME_LEVEL
    bus.connect(out)
    if (room) {
      const send = audio.createGain()
      send.gain.value = THEME_SPACE
      bus.connect(send)
      send.connect(room)
    }
    const start = audio.currentTime + 0.03
    for (const note of themeNotes(theme)) playNote({ audio, noise, bus }, note, start + note.at, 1)

    const unsubscribe = subscribeSound(() => { if (!getSoundSettings().enabled) stopExamTheme() })
    const finish = () => {
      unsubscribe()
      if (stopPlaying === stop) stopPlaying = null
      try { bus.disconnect() } catch { /* already gone */ }
    }
    const timer = setTimeout(finish, (themeLanding(theme) + THEME_RING + 0.5) * 1000)
    const stop = () => {
      stopPlaying = null
      clearTimeout(timer)
      bus.gain.setTargetAtTime(0, audio.currentTime, FADE_SECONDS / 4)
      setTimeout(finish, FADE_SECONDS * 1000)
    }
    stopPlaying = stop
  } catch { /* no theme is ever worth a broken Add */ }
}
