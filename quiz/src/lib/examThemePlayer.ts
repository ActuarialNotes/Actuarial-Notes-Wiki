// Plays an exam's theme (`examThemes.ts`) once, on the app's own audio graph,
// so the volume, the mute and the room are the cues' own. Fetched with the
// cover it plays under (`components/switcher/AddExamFlow.tsx`).

import { audioClaimed } from './audioFocus'
import { EXAM_THEMES, THEME_RING, themeLanding, themeNotes } from './examThemes'
import { playNote } from './musicVoices'
import { getSoundSettings, holdFollowUps, soundGraph, subscribeSound } from './soundEngine'

/** The theme's bus: a ceremony, under the bell that ends a session. */
const THEME_LEVEL = 0.26
const THEME_SPACE = 0.3
const FADE_SECONDS = 0.25
/** The cover giving way moves the page and closes the sheet: one moment, so neither is heard. */
const COVERS_MS = 2000

let stopPlaying: (() => void) | null = null

/** Fade out a theme that is playing: its cover was tapped away, or the sound was turned off. */
export function stopExamTheme() {
  stopPlaying?.()
}

/** Play the exam's theme. Silent with the sound off, and under a voice (the podcast, a class). */
export function playExamTheme(examKey: string) {
  stopExamTheme()
  const theme = EXAM_THEMES[examKey]
  if (!theme || audioClaimed()) return
  const graph = soundGraph()
  if (!graph) return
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
    const start = audio.currentTime + 0.05
    for (const note of themeNotes(theme)) playNote({ audio, noise, bus }, note, start + note.at, 1)
    holdFollowUps(COVERS_MS)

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
