// The instruments both scores play on: Quiz Battle's (`battleMusicPlayer.ts`)
// and the app's soundtrack (`soundtrackPlayer.ts`). Each draws one note of a
// score onto a bus of the app's own audio graph (`soundGraph()` in
// `soundEngine.ts`), so the music and the cues share one output and one room.
//
// They are the catalogue's sounds slowed down (docs/sound-design.md): a pad of
// two sines a few cents apart, a plain bass, the struck wooden bar with its
// octave on the strike alone, a pulse felt more than heard, and a breath of the
// shared pink noise.

import { SECONDS_PER_BEAT, type MusicNote } from './battleMusic'

/** Where a note is drawn: the context, the shared noise and the score's bus. */
export interface MusicTarget {
  audio: AudioContext
  noise: AudioBuffer
  bus: AudioNode
}

/** Draw one note of a score, starting at `t` on the audio clock. */
export function playNote(target: MusicTarget, note: MusicNote, t: number, secondsPerBeat = SECONDS_PER_BEAT) {
  const seconds = note.dur * secondsPerBeat
  switch (note.voice) {
    case 'pad': return pad(target, note, t, seconds)
    case 'bass': return tone(target, note.freq, t, seconds, note.gain, 0.04)
    case 'arp': return struck(target, note.freq, t, seconds, note.gain)
    case 'pulse': return pulse(target, note, t, seconds)
    case 'shaker': return shaker(target, note, t, seconds)
  }
}

/** A held chord tone: two sines a few cents apart, swelling in and letting go. */
function pad({ audio, bus }: MusicTarget, note: MusicNote, t: number, seconds: number) {
  const gain = audio.createGain()
  const swell = Math.min(1.2, seconds * 0.35)
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(note.gain, t + swell)
  gain.gain.setValueAtTime(note.gain, t + Math.max(swell, seconds - 1))
  gain.gain.linearRampToValueAtTime(0, t + seconds)
  gain.connect(bus)
  for (const cents of [-3, 3]) {
    const osc = audio.createOscillator()
    osc.type = 'sine'
    osc.frequency.value = note.freq * Math.pow(2, cents / 1200)
    osc.connect(gain)
    osc.start(t)
    osc.stop(t + seconds + 0.05)
  }
}

/** A plain sine with a soft attack and an exponential fall. */
function tone({ audio, bus }: MusicTarget, freq: number, t: number, seconds: number, level: number, attack: number) {
  const osc = audio.createOscillator()
  osc.type = 'sine'
  osc.frequency.value = freq
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(level, t + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
  osc.connect(gain)
  gain.connect(bus)
  osc.start(t)
  osc.stop(t + seconds + 0.05)
}

/** The line's marimba: the catalogue's struck note, a sine with its octave on the strike alone. */
function struck(target: MusicTarget, freq: number, t: number, seconds: number, level: number) {
  tone(target, freq, t, seconds, level, 0.008)
  tone(target, freq * 2, t, seconds * 0.2, level * 0.1, 0.006)
}

/** The heartbeat: a sine dropping an octave in a tenth of a second. */
function pulse({ audio, bus }: MusicTarget, note: MusicNote, t: number, seconds: number) {
  const osc = audio.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(note.freq, t)
  osc.frequency.exponentialRampToValueAtTime(note.glide ?? note.freq / 2, t + 0.1)
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(note.gain, t + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
  osc.connect(gain)
  gain.connect(bus)
  osc.start(t)
  osc.stop(t + seconds + 0.05)
}

/** A breath of the shared pink noise through a band, on the off-beat. */
function shaker({ audio, noise, bus }: MusicTarget, note: MusicNote, t: number, seconds: number) {
  const src = audio.createBufferSource()
  src.buffer = noise
  const filter = audio.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = note.freq
  filter.Q.value = 1.2
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(note.gain, t + seconds * 0.3)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
  src.connect(filter)
  filter.connect(gain)
  gain.connect(bus)
  const offset = Math.random() * Math.max(0, noise.duration - seconds - 0.05)
  src.start(t, offset)
  src.stop(t + seconds + 0.05)
}
