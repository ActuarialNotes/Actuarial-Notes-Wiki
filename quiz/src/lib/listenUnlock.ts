/**
 * Safari (iOS above all) plays nothing that a tap didn't start: neither
 * `speechSynthesis.speak` nor `audio.play()` works from a timer, an effect or
 * after a fetch until the page has done each once inside a gesture. The Listen
 * view starts reading only after it has checked for a recorded voice (a
 * fetch), so on Safari the first word was dropped without an error.
 *
 * `unlockListen()` is called in the tap that opens Listen (and in every press
 * of its controls): it speaks an empty utterance and plays a silent clip on
 * the one audio element every Listen voice then reuses (`listenAudio()`), so
 * later playback is allowed.
 */

// 0.05 s of silence, 8 kHz mono WAV.
const SILENCE =
  'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA'

let audio: HTMLAudioElement | null = null
let speechUnlocked = false

/** The one audio element Listen plays through (blessed by `unlockListen`). */
export function listenAudio(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio()
    audio.setAttribute('playsinline', '')
  }
  return audio
}

/** Call synchronously inside a tap. Safe to call often. */
export function unlockListen(): void {
  if (typeof window === 'undefined') return
  const synth = window.speechSynthesis
  if (synth && !speechUnlocked) {
    try {
      const u = new SpeechSynthesisUtterance(' ')
      u.volume = 0
      synth.speak(u)
      speechUnlocked = true
    } catch { /* no speech: the hook reports it */ }
  }
  const el = listenAudio()
  // Only an idle element is primed; one already reading is left alone.
  if (el.paused && !el.getAttribute('src')) {
    el.src = SILENCE
    el.play()
      .then(() => { if (el.src === SILENCE) { el.pause(); el.removeAttribute('src') } })
      .catch(() => { /* refused: the hook falls back to a Play press */ })
  }
}
