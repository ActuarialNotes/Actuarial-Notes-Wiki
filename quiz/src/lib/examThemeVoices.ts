// The instruments an exam theme can be played on (`examThemePlayer.ts`).
//
// **Candidates.** The themes ship on `marimba`, the desk's wooden bar. The
// others were built on 2027-01-02 for the maintainer to choose between by ear
// (docs/sound-design.md, "The exam themes"): five that imitate a real
// instrument and four that don't pretend to. Once one is chosen, set
// `THEME_INSTRUMENT` and delete the rest.
//
// Each draws one note of a theme onto `to`, which the player has already
// placed on the stage and sent to the hall. `LEVEL` sets them all to the
// marimba's loudness, measured on rendered audio.

import type { ThemeNote } from './examThemes'
import { playNote } from './musicVoices'

export const THEME_INSTRUMENTS = [
  // Imitations of something struck or plucked.
  'marimba', 'piano', 'harp', 'vibraphone', 'kalimba',
  // Synthesizers, as themselves.
  'chip', 'fm', 'pluck', 'blip',
] as const
export type ThemeInstrument = typeof THEME_INSTRUMENTS[number]

/** The one the app plays. */
export const THEME_INSTRUMENT: ThemeInstrument = 'marimba'

interface Stage {
  audio: AudioContext
  noise: AudioBuffer
  to: AudioNode
}
type Voice = (stage: Stage, note: ThemeNote, t: number) => void

const SILENT = 0.0001

/** A gain that rises to `peak` in `attack` seconds and dies away by `t + seconds`. */
function envelope({ audio, to }: Stage, t: number, peak: number, attack: number, seconds: number): GainNode {
  const gain = audio.createGain()
  gain.gain.setValueAtTime(SILENT, t)
  gain.gain.linearRampToValueAtTime(Math.max(SILENT, peak), t + attack)
  gain.gain.exponentialRampToValueAtTime(SILENT, t + seconds)
  gain.connect(to)
  return gain
}

function oscillator(audio: AudioContext, type: OscillatorType, freq: number, t: number, seconds: number, to: AudioNode, cents = 0): OscillatorNode {
  const osc = audio.createOscillator()
  osc.type = type
  osc.frequency.value = freq
  osc.detune.value = cents
  osc.connect(to)
  osc.start(t)
  osc.stop(t + seconds + 0.05)
  return osc
}

/** A few milliseconds of the shared noise through a filter: a hammer, a mallet, a thumb. */
function knock(stage: Stage, t: number, level: number, hz: number, seconds: number, type: BiquadFilterType = 'lowpass') {
  const { audio, noise } = stage
  const src = audio.createBufferSource()
  src.buffer = noise
  const filter = audio.createBiquadFilter()
  filter.type = type
  filter.frequency.value = hz
  src.connect(filter)
  filter.connect(envelope(stage, t, level, 0.002, seconds))
  src.start(t, Math.random() * Math.max(0, noise.duration - seconds - 0.05))
  src.stop(t + seconds + 0.02)
}

// ── Imitations ──────────────────────────────────────────────────────────────

/** The desk's wooden bar, and the tube under it answering a few cents off, so the note moves. */
const marimba: Voice = (stage, note, t) => {
  playNote({ audio: stage.audio, noise: stage.noise, bus: stage.to }, note, t, 1)
  oscillator(stage.audio, 'sine', note.freq, t, note.dur * 1.15, envelope(stage, t, note.gain * 0.22, 0.04, note.dur * 1.15), 5)
}

/**
 * A felt piano. Seven partials, each a little sharper than a true harmonic as
 * a stiff string's are, the high ones quieter and gone sooner; two strings a
 * few cents apart on the lowest two; and the hammer's thump.
 */
const piano: Voice = (stage, note, t) => {
  const { audio } = stage
  const tone = audio.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = Math.min(5200, note.freq * 7)
  tone.connect(stage.to)
  const felt = { ...stage, to: tone }
  for (let n = 1; n <= 7; n++) {
    const freq = note.freq * n * Math.sqrt(1 + 0.0004 * n * n)
    const seconds = Math.max(0.18, (note.dur * 1.9) / n ** 0.8)
    const level = (note.gain * 0.62) / n ** 1.35
    for (const cents of n <= 2 ? [-1.6, 1.6] : [0]) {
      oscillator(audio, 'sine', freq, t, seconds, envelope(felt, t, level / (n <= 2 ? 2 : 1), 0.005, seconds), cents)
    }
  }
  knock(felt, t, note.gain * 0.3, 900, 0.03)
}

/**
 * A plucked string, by Karplus and Strong's method: a burst of noise sent
 * round a delay one period long, averaged a little on each pass, so the top
 * dies first as a real string's does. The length is a whole number of
 * samples; `rate` is how much faster to play it to be in tune.
 */
export function pluckedString(
  freq: number,
  seconds: number,
  sampleRate: number,
  random: () => number = Math.random,
): { samples: Float32Array; rate: number } {
  const period = Math.max(2, Math.floor(sampleRate / freq))
  const samples = new Float32Array(Math.floor(sampleRate * seconds))
  // Each pass round the string loses this much, set so the note takes `seconds` to die whatever its pitch.
  const loss = 10 ** (-3 / (freq * seconds))
  let soft = 0
  for (let i = 0; i < samples.length; i++) {
    if (i < period) {
      // The pluck: noise with its edge taken off, a fingertip and not a plectrum.
      soft += (random() * 2 - 1 - soft) * 0.45
      samples[i] = soft
    } else {
      samples[i] = loss * 0.5 * (samples[i - period] + samples[i - period + 1])
    }
  }
  // The last 30 ms fade, so the buffer never ends on a step.
  const fade = Math.min(samples.length, Math.floor(sampleRate * 0.03))
  for (let i = 0; i < fade; i++) samples[samples.length - 1 - i] *= i / fade
  return { samples, rate: (freq * period) / sampleRate }
}

/** A harp: the plucked string, with the box under it. */
const harp: Voice = (stage, note, t) => {
  const { audio } = stage
  const { samples, rate } = pluckedString(note.freq, note.dur * 1.6, audio.sampleRate)
  const buffer = audio.createBuffer(1, samples.length, audio.sampleRate)
  buffer.getChannelData(0).set(samples)
  const src = audio.createBufferSource()
  src.buffer = buffer
  src.playbackRate.value = rate
  const string = audio.createGain()
  string.gain.value = note.gain * 0.95
  src.connect(string)
  string.connect(stage.to)
  src.start(t)
  oscillator(audio, 'sine', note.freq, t, note.dur, envelope(stage, t, note.gain * 0.2, 0.01, note.dur))
}

/** A vibraphone: a metal bar's partials (1, 4, 10), a long ring, and the motor turning under it. */
const vibraphone: Voice = (stage, note, t) => {
  const { audio } = stage
  const seconds = note.dur * 1.8
  const motor = audio.createGain()
  motor.gain.value = 0.82
  motor.connect(stage.to)
  const depth = audio.createGain()
  depth.gain.value = 0.18
  depth.connect(motor.gain)
  oscillator(audio, 'sine', 5.2, t, seconds, depth)
  const bar = { ...stage, to: motor }
  oscillator(audio, 'sine', note.freq, t, seconds, envelope(bar, t, note.gain * 0.7, 0.004, seconds))
  oscillator(audio, 'sine', note.freq * 4, t, seconds * 0.35, envelope(bar, t, note.gain * 0.16, 0.003, seconds * 0.35))
  oscillator(audio, 'sine', note.freq * 10, t, 0.12, envelope(bar, t, note.gain * 0.05, 0.002, 0.12))
  knock(bar, t, note.gain * 0.16, 1400, 0.02)
}

/** A kalimba: a steel tine on a wooden box. Its overtones are far off the harmonic series and very short. */
const kalimba: Voice = (stage, note, t) => {
  const { audio } = stage
  oscillator(audio, 'sine', note.freq, t, note.dur, envelope(stage, t, note.gain * 0.8, 0.003, note.dur))
  oscillator(audio, 'sine', note.freq * 5.9, t, 0.09, envelope(stage, t, note.gain * 0.14, 0.002, 0.09))
  oscillator(audio, 'sine', note.freq * 13.8, t, 0.03, envelope(stage, t, note.gain * 0.05, 0.001, 0.03))
  // The box: the octave below, briefly.
  oscillator(audio, 'sine', note.freq / 2, t, 0.25, envelope(stage, t, note.gain * 0.18, 0.006, 0.25))
  knock(stage, t, note.gain * 0.2, 2200, 0.012, 'bandpass')
}

// ── Synthesizers ────────────────────────────────────────────────────────────

let pulseWave: { audio: AudioContext; wave: PeriodicWave } | null = null

/** A pulse a quarter of the cycle wide: the thin, nasal square of an old handheld. */
function quarterPulse(audio: AudioContext): PeriodicWave {
  if (pulseWave?.audio !== audio) {
    const real = new Float32Array(24)
    for (let n = 1; n < real.length; n++) real[n] = (2 / (n * Math.PI)) * Math.sin(n * Math.PI * 0.25)
    pulseWave = { audio, wave: audio.createPeriodicWave(real, new Float32Array(24)) }
  }
  return pulseWave.wave
}

/** A chip: the pulse switched on and off, with no attack or decay to speak of. The last note is held. */
const chip: Voice = (stage, note, t) => {
  const { audio } = stage
  const held = note.last ? 0.42 : 0.11
  const gate = audio.createGain()
  gate.gain.setValueAtTime(0, t)
  gate.gain.linearRampToValueAtTime(note.gain * 0.3, t + 0.002)
  gate.gain.setValueAtTime(note.gain * 0.3, t + held * 0.5)
  gate.gain.linearRampToValueAtTime(note.gain * 0.12, t + held)
  gate.gain.linearRampToValueAtTime(0, t + held + 0.015)
  gate.connect(stage.to)
  const osc = oscillator(audio, 'sine', note.freq, t, held, gate)
  osc.setPeriodicWave(quarterPulse(audio))
}

/** FM keys, the digital electric piano: one sine bending another, hard on the strike and hardly at all after it, with a tine on top. */
const fm: Voice = (stage, note, t) => {
  const { audio } = stage
  const seconds = note.dur * 1.4
  const operator = (ratio: number, index: number, fall: number, level: number, length: number) => {
    const carrier = oscillator(audio, 'sine', note.freq, t, length, envelope(stage, t, note.gain * level, 0.003, length))
    const bend = audio.createGain()
    bend.gain.setValueAtTime(note.freq * ratio * index, t)
    bend.gain.exponentialRampToValueAtTime(note.freq * ratio * index * 0.08, t + fall)
    bend.connect(carrier.frequency)
    oscillator(audio, 'sine', note.freq * ratio, t, length, bend)
  }
  operator(1, 1.7, 0.35, 0.62, seconds)
  operator(14, 0.35, 0.07, 0.24, 0.3)
}

/** A synth pluck: two saws a little apart, through a filter that snaps shut. */
const pluck: Voice = (stage, note, t) => {
  const { audio } = stage
  const filter = audio.createBiquadFilter()
  filter.type = 'lowpass'
  filter.Q.value = 3.5
  filter.frequency.setValueAtTime(Math.min(7000, note.freq * 10), t)
  filter.frequency.exponentialRampToValueAtTime(note.freq * 1.4, t + 0.28)
  filter.connect(envelope(stage, t, note.gain * 0.42, 0.003, note.dur))
  for (const cents of [-7, 7]) oscillator(audio, 'sawtooth', note.freq, t, note.dur, filter, cents)
}

/** A blip: a sine that drops onto its note from an octave above in a thirtieth of a second. */
const blip: Voice = (stage, note, t) => {
  const { audio } = stage
  const seconds = note.last ? 0.7 : 0.24
  for (const [type, ratio, level] of [['sine', 1, 0.8], ['triangle', 2, 0.1]] as const) {
    const osc = oscillator(audio, type, note.freq * ratio, t, seconds, envelope(stage, t, note.gain * level, 0.002, seconds))
    osc.frequency.setValueAtTime(note.freq * ratio * 2, t)
    osc.frequency.exponentialRampToValueAtTime(note.freq * ratio, t + 0.035)
  }
}

const VOICES: Record<ThemeInstrument, Voice> = { marimba, piano, harp, vibraphone, kalimba, chip, fm, pluck, blip }

/** What brings each to the marimba's loudness. */
const LEVEL: Record<ThemeInstrument, number> = {
  marimba: 1, piano: 1.4, harp: 3.2, vibraphone: 1.55, kalimba: 1.5, chip: 3.2, fm: 1.5, pluck: 2.1, blip: 1.55,
}

/** Draw one note of a theme on `instrument`. The low note a theme lands on is the same plain tone under all of them. */
export function playThemeNote(instrument: ThemeInstrument, stage: Stage, note: ThemeNote, t: number) {
  if (note.voice !== 'marimba') {
    playNote({ audio: stage.audio, noise: stage.noise, bus: stage.to }, note, t, 1)
    return
  }
  VOICES[instrument](stage, { ...note, gain: note.gain * LEVEL[instrument] }, t)
}
