// Plays the soundtrack's voice (docs/sound-design.md, "The voice"): Ami's
// recording of the line when the podcast's index has a current one
// (`bridge/<id>`, recorded by scripts/podcast-segments.mjs), else the
// browser's own speech in the best English voice it has, else nothing. The
// music ducks under it. When to speak is `soundtrackGuide.ts`.

import { GUIDE_BRIDGES, type GuideLineId, type GuideMoment } from './guideLines'
import { audioClaimed } from './audioFocus'
import { isCurrentClip, parsePodcastIndex, podcastClipKey, type PodcastClip } from './podcast'
import { podcastBaseUrl } from './podcastPlayback'
import { getSoundSettings, soundAudible } from './soundEngine'
import {
  DELAY_MS,
  diaryFor,
  lineFor,
  localDay,
  maySpeak,
  parseDiary,
  spoke,
  type GuideDiary,
} from './soundtrackGuide'
import { isGuideOn, isSoundtrackOn } from './soundtrackSwitch'

const DIARY_KEY = 'actuarial-notes-guide-diary'

let pending: { moment: GuideMoment; timer: ReturnType<typeof setTimeout> } | null = null
let speaking = false
let index: Promise<Record<string, PodcastClip> | null> | null = null
let duckHook: (down: boolean) => void = () => {}

/** How the music is ducked under the voice: the player hands this in. */
export function onGuideDuck(hook: (down: boolean) => void): void {
  duckHook = hook
}

function readDiary(): GuideDiary {
  try { return parseDiary(localStorage.getItem(DIARY_KEY)) } catch { return parseDiary(null) }
}

function writeDiary(diary: GuideDiary) {
  try { localStorage.setItem(DIARY_KEY, JSON.stringify(diary)) } catch { /* private mode */ }
}

function quiet(): boolean {
  if (!isSoundtrackOn() || !isGuideOn() || !soundAudible()) return true
  if (typeof document !== 'undefined' && document.hidden) return true
  if (audioClaimed()) return true
  if (typeof speechSynthesis !== 'undefined' && speechSynthesis.speaking) return true // Listen is reading a page
  return speaking
}

/**
 * Speak a moment, if the quiet rules allow it, once its cue has rung out. A
 * moment already waiting keeps its place unless this one ends something.
 */
export function speakMoment(moment: GuideMoment): void {
  if (quiet()) return
  const now = Date.now()
  const diary = diaryFor(readDiary(), localDay(new Date(now)))
  if (!maySpeak(diary, moment, now)) return
  if (pending) {
    if (!['finish', 'level', 'streak'].includes(moment)) return
    clearTimeout(pending.timer)
  }
  const timer = setTimeout(() => {
    pending = null
    if (quiet()) return
    const at = Date.now()
    const today = diaryFor(readDiary(), localDay(new Date(at)))
    if (!maySpeak(today, moment, at)) return
    const line = lineFor(today, moment)
    writeDiary(spoke(today, moment, at))
    void say(line)
  }, DELAY_MS[moment])
  pending = { moment, timer }
}

async function say(id: GuideLineId) {
  speaking = true
  duckHook(true)
  const done = () => {
    speaking = false
    duckHook(false)
  }
  try {
    const clip = await recording(id)
    if (clip) {
      const audio = new Audio(`${podcastBaseUrl(import.meta.env)}/${clip.a}`)
      audio.volume = Math.min(1, getSoundSettings().volume * 1.1)
      audio.addEventListener('ended', done, { once: true })
      audio.addEventListener('error', done, { once: true })
      await audio.play()
      return
    }
    if (!speakWithBrowser(GUIDE_BRIDGES[id], done)) done()
  } catch {
    done()
  }
}

/** Ami's recording of a line, if the index has one made from the words as they are now. */
async function recording(id: GuideLineId): Promise<PodcastClip | null> {
  index ??= fetch(`${podcastBaseUrl(import.meta.env)}/index.json`)
    .then(res => (res.ok ? res.json() : null))
    .then(raw => parsePodcastIndex(raw))
    .catch(() => null)
  const clips = await index
  const key = podcastClipKey('bridge', id)
  const clip = clips?.[key]
  return clip && isCurrentClip(key, clip.h, {}) ? clip : null
}

/** The browser's best English voice: a neural or natural one where it has it. */
export function pickVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const english = voices.filter(v => /^en[-_]/i.test(v.lang))
  const rank = (v: SpeechSynthesisVoice) =>
    /natural|neural|premium|enhanced/i.test(v.name) ? 0 : /google|samantha|aria|jenny|serena|karen|daniel/i.test(v.name) ? 1 : v.localService ? 3 : 2
  return [...english].sort((a, b) => rank(a) - rank(b))[0] ?? null
}

function speakWithBrowser(text: string, done: () => void): boolean {
  if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') return false
  const utterance = new SpeechSynthesisUtterance(text)
  const voice = pickVoice(speechSynthesis.getVoices())
  if (voice) utterance.voice = voice
  utterance.rate = 0.95
  utterance.volume = Math.min(1, getSoundSettings().volume)
  utterance.onend = done
  utterance.onerror = done
  speechSynthesis.speak(utterance)
  return true
}
