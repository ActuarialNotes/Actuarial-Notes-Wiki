// Silence in a class's track (docs/classes.md §11.6).
//
// A class's checks and votes used to stop the <audio>, and a phone with its
// screen locked can't start it again, so the class went quiet at its first
// question. Now the track itself holds each stop as silence: the element plays
// straight through, and the room's clock and the track's time are one thing.
//
// The clips are CBR MP3, MPEG-1 Layer III, 44.1 kHz, mono, 48 kb/s, with no
// tags and no Xing header (`toClipMp3` in scripts/podcast-segments.mjs), so
// frames in the same format join them byte for byte. A frame whose side
// information is all zero carries no audio data, and decodes as silence.

const SAMPLE_RATE = 44100
const SAMPLES_PER_FRAME = 1152
const KBPS = 48
/** A frame's length in bytes, before padding: 144 × bitrate ÷ sample rate. */
const SLOT = (144 * KBPS * 1000) / SAMPLE_RATE
const BASE = Math.floor(SLOT)

/** One silent frame: the header (the same bits the encoder writes) then zeros. */
function frame(pad: boolean): Uint8Array {
  const f = new Uint8Array(BASE + (pad ? 1 : 0))
  f[0] = 0xff
  f[1] = 0xfb // MPEG-1, Layer III, no CRC
  f[2] = 0x30 | (pad ? 0x02 : 0) // 48 kb/s, 44.1 kHz, padding
  f[3] = 0xc4 // mono, original
  return f
}

/** How many frames hold `seconds` of silence (at least one). */
export function silentFrames(seconds: number): number {
  return Math.max(1, Math.round((Math.max(0, seconds) * SAMPLE_RATE) / SAMPLES_PER_FRAME))
}

/** `seconds` of silence as clip bytes, padded as the encoder pads so the bitrate holds. */
export function silentMp3(seconds: number): Uint8Array {
  const n = silentFrames(seconds)
  const frames: Uint8Array[] = []
  let carry = 0
  let total = 0
  for (let i = 0; i < n; i++) {
    carry += SLOT - BASE
    const pad = carry >= 1
    if (pad) carry -= 1
    const f = frame(pad)
    frames.push(f)
    total += f.length
  }
  const out = new Uint8Array(total)
  let at = 0
  for (const f of frames) {
    out.set(f, at)
    at += f.length
  }
  return out
}

/** How long silence of `seconds` really plays: whole frames. */
export function silenceSeconds(seconds: number): number {
  return (silentFrames(seconds) * SAMPLES_PER_FRAME) / SAMPLE_RATE
}
