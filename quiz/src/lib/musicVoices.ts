// The instruments both scores play on: Quiz Battle's (`battleMusicPlayer.ts`)
// and the app's soundtrack (`soundtrackPlayer.ts`). Each draws one note of a
// score onto a bus of the app's own audio graph (`soundGraph()` in
// `soundEngine.ts`), so the music and the cues share one output and one room.
//
// The battle's are the catalogue's sounds slowed down (docs/sound-design.md):
// a pad of two sines a few cents apart, a plain bass, the struck wooden bar
// with its octave on the strike alone, a pulse felt more than heard, and a
// breath of the shared pink noise. The soundtrack adds a small documentary
// ensemble: a marimba with its real overtones, a string section bowed in
// slowly, cellos under it, and pizzicato.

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
    case 'marimba': return marimba(target, note.freq, t, seconds, note.gain)
    case 'strings': return section(target, note, t, seconds, 3.2, 2600)
    case 'cello': return section(target, note, t, seconds, 4, 900)
    case 'pizz': return pizz(target, note.freq, t, seconds, note.gain)
  }
}

/**
 * A marimba bar under a yarn mallet. The fundamental rings; a real bar's
 * overtones (about 3.9 and 9.2 times it, the tuning that makes rosewood sound
 * like rosewood) are there only for the strike, with a breath of felt on top.
 */
function marimba(target: MusicTarget, freq: number, t: number, seconds: number, level: number) {
  tone(target, freq, t, seconds, level, 0.005)
  tone(target, freq * 3.93, t, Math.min(0.09, seconds * 0.12), level * 0.12, 0.002)
  tone(target, freq * 9.2, t, 0.018, level * 0.035, 0.001)
  const { audio, noise, bus } = target
  const src = audio.createBufferSource()
  src.buffer = noise
  const filter = audio.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 900
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(level * 0.25, t + 0.002)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.014)
  src.connect(filter)
  filter.connect(gain)
  gain.connect(bus)
  src.start(t, Math.random() * Math.max(0, noise.duration - 0.05))
  src.stop(t + 0.03)
}

/**
 * A string section: three bowed saws a few cents apart (players never agree
 * exactly), each through a low-pass that follows the note so the top stays
 * warm, a slow bow in, a vibrato that only arrives once the note has settled,
 * and a long release. `bright` scales the low-pass with the pitch; `ceiling`
 * caps it. Cellos are the same section, darker.
 */
function section({ audio, bus }: MusicTarget, note: MusicNote, t: number, seconds: number, bright: number, ceiling: number) {
  const attack = note.attack ?? Math.min(1.4, seconds * 0.35)
  const release = Math.min(1.8, seconds * 0.4)
  const level = note.gain * 0.55
  const out = audio.createGain()
  out.gain.setValueAtTime(0, t)
  out.gain.linearRampToValueAtTime(level, t + attack)
  out.gain.setValueAtTime(level, t + Math.max(attack, seconds - release))
  out.gain.linearRampToValueAtTime(0, t + seconds)
  const filter = audio.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = Math.min(ceiling, note.freq * bright)
  filter.Q.value = 0.5
  filter.connect(out)
  out.connect(bus)
  const vibrato = audio.createOscillator()
  vibrato.frequency.value = 4.8 + Math.random() * 0.8
  const depth = audio.createGain()
  depth.gain.setValueAtTime(0, t)
  depth.gain.linearRampToValueAtTime(note.freq * 0.0035, t + Math.min(seconds, attack + 0.5))
  vibrato.connect(depth)
  vibrato.start(t)
  vibrato.stop(t + seconds + 0.05)
  for (const cents of [-7, 0, 6]) {
    const osc = audio.createOscillator()
    osc.type = 'sawtooth'
    osc.frequency.value = note.freq
    osc.detune.value = cents
    depth.connect(osc.frequency)
    const g = audio.createGain()
    g.gain.value = 1 / 3
    osc.connect(g)
    g.connect(filter)
    osc.start(t)
    osc.stop(t + seconds + 0.05)
  }
}

/** Pizzicato: a string plucked, bright for an instant and gone in half a second. */
function pizz({ audio, bus }: MusicTarget, freq: number, t: number, seconds: number, level: number) {
  const ring = Math.min(0.55, seconds)
  const filter = audio.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(Math.min(2400, freq * 6), t)
  filter.frequency.exponentialRampToValueAtTime(Math.max(120, freq * 1.5), t + ring)
  const gain = audio.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(level, t + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + ring)
  filter.connect(gain)
  gain.connect(bus)
  const osc = audio.createOscillator()
  osc.type = 'triangle'
  osc.frequency.value = freq
  osc.connect(filter)
  osc.start(t)
  osc.stop(t + ring + 0.05)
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
