// The voice at key moments' ears (docs/sound-design.md, "The voice"): the cues
// the app plays and the pages the reader arrives on, turned into moments for
// `guideVoice.ts` to speak. Fetched only once the voice is switched on
// (`components/GuideVoice.tsx`), and independent of the soundtrack.

import { speakMoment } from './guideVoice'
import { onSoundPlayed } from './soundEngine'
import { BACK_AFTER_MS, momentForCue, momentForPath, runAfter } from './soundtrackGuide'

let run = 0
let lastActive = Date.now()
let page: string | null = null
let wired = false

function wire() {
  if (wired) return
  wired = true
  onSoundPlayed((cue, kind) => {
    run = runAfter(run, cue, kind)
    if (kind !== 'play') return
    const moment = momentForCue(cue, run)
    if (moment) speakMoment(moment)
  })
  if (typeof window === 'undefined') return
  const active = () => {
    const now = Date.now()
    if (now - lastActive >= BACK_AFTER_MS) speakMoment('back')
    lastActive = now
  }
  for (const type of ['pointerdown', 'keydown']) window.addEventListener(type, active, { passive: true, capture: true })
  document.addEventListener('visibilitychange', () => { if (!document.hidden) active() })
}

/** The page on screen; arriving on Today or in Learn is a moment. */
export function guideArrive(pathname: string): void {
  wire()
  if (pathname === page) return
  page = pathname
  const moment = momentForPath(pathname)
  if (moment) speakMoment(moment)
}
