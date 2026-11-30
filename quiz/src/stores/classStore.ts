import { create } from 'zustand'
import { analyserBands } from '@/lib/ami'
import { claimAudio, releaseAudio } from '@/lib/audioFocus'
import {
  audioAt,
  elapsedAfterCheck,
  elapsedAt,
  livePosition,
  stopElapsed,
  trackKey,
  trackLayout,
  type ClassPlan,
} from '@/lib/classes'
import { heldClock, holdAt, replayAt, type Hold } from '@/lib/classSitting'
import { silentMp3 } from '@/lib/classSilence'
import { joinClips, podcastBaseUrl } from '@/lib/podcastPlayback'
import type { PodcastClip } from '@/lib/podcast'
import { trackClassComplete } from '@/lib/analytics'

// A class's player (docs/classes.md §4.5, §6).
//
// The class is one joined track (the podcast's `joinClips`) and a clock the
// whole room shares: where the class is is a function of when its sitting
// started (`livePosition` in lib/classes.ts). This store keeps the reader's
// own place on that clock, `elapsed`, and drives one <audio> element to it.
// A reader *following* the room is at the room's moment; one who paused,
// went back 15 seconds or listened again is behind it and catches up with
// **Live**. A check (or a vote already decided) holds a reader who is behind
// until they press Continue; a reader following the room has the room's
// window to answer or vote in, like everyone else.
//
// The plan grows as the room votes (`setPlan`): the new plan is the old one
// with the chosen concept added, so the reader's place on the clock stands
// and the track is joined again with the new clips (each clip fetched once).
//
// **The track holds every stop as silence** (docs/classes.md §11.6,
// `trackLayout`), so the audio's time *is* the class's clock: the element
// plays straight through a check or a vote, and a phone with its screen
// locked keeps hearing the class. A **hold** (a raised hand) stops the room's
// clock for everyone (`heldClock`); while it is closed on a part, every device
// replays that stretch of the track, then the class goes on.
//
// Ami's shape reads the voice through an AnalyserNode on the element (its
// track is a blob on our own origin, so it can be read), created on the tap
// that joins, since an AudioContext needs a gesture.

export interface ClassSession {
  examKey: string
  examLabel: string
  title: string
  plan: ClassPlan
  clips: Record<string, PodcastClip>
}

type Status = 'idle' | 'loading' | 'ready' | 'error'

export interface ClassAnswer {
  key: string
  correct: boolean
}

interface ClassState {
  session: ClassSession | null
  status: Status
  /** When the reader's sitting started (ms since the epoch); null until the room has said. */
  start: number | null
  /** The reader's place on the room's clock, seconds into the sitting. */
  elapsed: number
  /** The reader pressed Play (or joined) and hasn't paused. */
  playing: boolean
  /** The reader is at the room's moment. */
  following: boolean
  /** The reader has pressed Join: the speaker is theirs. */
  joined: boolean
  /** Their answers, by the check's index. */
  answers: Record<number, ClassAnswer>
  /** When a ring last left Ami's edge (performance.now). */
  rings: number[]
  /** The room's holds (the leader's word on them). */
  holds: Hold[]
  /** The room is standing still for a hand (or replaying what it asked for). */
  holding: boolean
  /** Where a replay is on the track; null when none is playing. */
  replayTrack: number | null
  setHolds: (holds: Hold[]) => void
  load: (session: ClassSession) => void
  /** The room voted: the same class, a longer plan. */
  setPlan: (plan: ClassPlan) => void
  /** The room said which sitting this is. */
  setStart: (start: number) => void
  /** The tap that starts the class: the speaker, and the room's moment. */
  join: () => void
  toggle: () => void
  skip: (seconds: number) => void
  goLive: () => void
  answer: (check: number, answer: ClassAnswer) => void
  /** Past a check the reader has answered, when they are behind the room. */
  continueAfterCheck: (check: number) => void
  /** Back to the part that answers a check: its example, else its brief. */
  listenAgain: (check: number) => void
  stop: () => void
}

let audio: HTMLAudioElement | null = null
let objectUrl: string | null = null
let loadToken = 0
let ticker: ReturnType<typeof setInterval> | null = null
let lastTick = 0
let completed = ''
/** The audio being joined (or joined): a plan whose layout is the same needs no new track. */
let loadedKey = ''
let aside: HTMLAudioElement | null = null
/** Each clip's bytes, by key, fetched once per class. */
const clipBytes = new Map<string, Promise<ArrayBuffer>>()

let ctx: AudioContext | null = null
let analyser: AnalyserNode | null = null
let freq: Uint8Array<ArrayBuffer> | null = null

/** The voice's six bands now, or null with no analyser (then Ami reads the word timings). */
export function classBands(): number[] | null {
  if (!analyser || !freq || !ctx || ctx.state !== 'running') return null
  analyser.getByteFrequencyData(freq)
  return analyserBands(freq, ctx.sampleRate, analyser.fftSize)
}

/** Where the track is now, read off the audio while it plays (the store's `elapsed` moves a few times a second). */
export function classTrackTime(): number {
  const s = useClassStore.getState()
  if (!s.session) return 0
  if (audio && !audio.paused) return livePosition(s.session.plan, audio.currentTime).track
  return s.replayTrack ?? livePosition(s.session.plan, s.elapsed).track
}

/**
 * Ami says one of the fixed sentences over whatever is playing (a check's
 * silence, a hold): an aside, on its own element so the room's track and
 * clock are untouched. Only once the reader has joined.
 */
export function playAside(key: string): boolean {
  const s = useClassStore.getState()
  const clip = s.session?.clips[key]
  if (!clip || !s.joined || typeof Audio === 'undefined') return false
  aside ??= new Audio()
  aside.src = `${podcastBaseUrl(import.meta.env)}/${clip.a}`
  void aside.play().catch(() => {})
  return true
}

/** A clip's bytes, fetched once per class. */
function clipFetch(key: string, file: string): Promise<ArrayBuffer> {
  let bytes = clipBytes.get(key)
  if (!bytes) {
    bytes = fetch(`${podcastBaseUrl(import.meta.env)}/${file}`).then(res => {
      if (!res.ok) throw new Error(`${key}: ${res.status}`)
      return res.arrayBuffer()
    })
    bytes.catch(() => clipBytes.delete(key))
    clipBytes.set(key, bytes)
  }
  return bytes
}

/**
 * Fetch clips before the plan needs them: while a vote is open, what each
 * option would add. The chosen concept's track is then joined in a moment,
 * in the vote's silence, rather than while Ami has started speaking.
 */
export function prefetchClips(keys: readonly string[]): void {
  const s = useClassStore.getState().session
  if (!s) return
  for (const key of new Set(keys)) {
    const clip = s.clips[key]
    if (clip) void clipFetch(key, clip.a).catch(() => {})
  }
}

function element(): HTMLAudioElement {
  if (audio) return audio
  audio = new Audio()
  audio.preload = 'auto'
  return audio
}

function connectAnalyser() {
  if (analyser || typeof window === 'undefined') return
  try {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return
    ctx = new Ctor()
    const source = ctx.createMediaElementSource(element())
    analyser = ctx.createAnalyser()
    analyser.fftSize = 1024
    analyser.smoothingTimeConstant = 0.6
    source.connect(analyser)
    analyser.connect(ctx.destination)
    freq = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount))
  } catch {
    // No analyser (an old browser, or the element already wired): Ami reads
    // the word timings instead, and the audio plays as it is.
    analyser = null
  }
}

function mediaSession(session: ClassSession) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: session.title,
      artist: 'Ami · Actuarial Notes',
      album: `Class · ${session.examLabel}`,
      artwork: [{ src: '/actuarialnotes-logo-black-512.png', sizes: '512x512', type: 'image/png' }],
    })
    // The lock screen's controls: play and pause, and back 15 seconds.
    const store = () => useClassStore.getState()
    navigator.mediaSession.setActionHandler('play', () => { if (!store().playing) store().toggle() })
    navigator.mediaSession.setActionHandler('pause', () => { if (store().playing) store().toggle() })
    navigator.mediaSession.setActionHandler('seekbackward', () => store().skip(-15))
    navigator.mediaSession.setActionHandler('seekforward', () => store().skip(15))
  } catch { /* MediaMetadata missing, or an action this browser doesn't know */ }
}

export const useClassStore = create<ClassState>((set, get) => {
  function rawClock(): number {
    const start = get().start
    return start == null ? 0 : Math.max(0, (Date.now() - start) / 1000)
  }
  function liveElapsed(): number {
    return heldClock(rawClock(), get().holds)
  }

  function tick() {
    const now = performance.now()
    const dt = Math.min(1, (now - lastTick) / 1000)
    lastTick = now
    const s = get()
    if (!s.session || s.start == null) return
    const plan = s.session.plan
    const live = liveElapsed()
    let e = s.elapsed
    let following = s.following
    if (s.playing) {
      if (following) e = live
      else {
        e += dt
        if (e >= live - 0.5) { e = live; following = true }
      }
    }
    const pos = livePosition(plan, e)
    if (pos.check != null && !following && s.playing) {
      // Behind the room, a stop waits for the reader: to answer, then Continue.
      e = stopElapsed(plan, pos.check)
    }
    // A hold stands the room still; closed on a part, it replays that stretch.
    const raw = rawClock()
    const held = following ? holdAt(s.holds, raw) : -1
    const replay = held >= 0 ? replayAt(s.holds[held], raw) : null
    const el = audio
    const ready = s.status === 'ready' && s.joined
    const drive = (target: number) => {
      if (!el) return
      if (Math.abs(el.currentTime - target) > 0.4) el.currentTime = target
      if (el.paused) void el.play().catch(() => {})
    }
    if (el && ready) {
      if (held >= 0) {
        if (replay != null && s.playing) drive(audioAt(plan, replay))
        else if (!el.paused) el.pause()
      } else if (!s.playing || pos.over || (pos.check != null && !following)) {
        if (!el.paused) el.pause()
      } else {
        // The track holds each stop as silence, so the class clock is the audio's time.
        drive(e)
      }
    }
    const holding = held >= 0
    if (holding !== s.holding || replay !== s.replayTrack) set({ holding, replayTrack: replay })
    if (pos.over && ready) {
      const id = `${s.session.examKey}|${s.start}`
      if (completed !== id) {
        completed = id
        set({ rings: [...s.rings, performance.now()] })
        trackClassComplete({ exam: s.session.examKey, minutes: Math.round(plan.liveSeconds / 60), concepts: plan.concepts.length })
      }
    }
    if (e !== s.elapsed || following !== s.following) set({ elapsed: e, following })
  }

  function startTicker() {
    if (ticker) return
    lastTick = performance.now()
    ticker = setInterval(tick, 100)
  }

  async function loadAudio(session: ClassSession): Promise<boolean> {
    const token = ++loadToken
    try {
      const layout = trackLayout(session.plan)
      loadedKey = trackKey(session.plan)
      const clips = await Promise.all(session.plan.steps.map(step => clipFetch(step.key, session.clips[step.key].a)))
      if (token !== loadToken) return false
      const parts = layout.map(p => (p.kind === 'clip' ? clips[p.step] : (silentMp3(p.seconds).buffer as ArrayBuffer)))
      const old = objectUrl
      objectUrl = URL.createObjectURL(new Blob([joinClips(parts) as BlobPart], { type: 'audio/mpeg' }))
      element().src = objectUrl
      if (old) URL.revokeObjectURL(old)
      if (get().status === 'loading') set({ status: 'ready' })
      // A new source starts paused at 0: put it back at the room's moment now, not on the next tick.
      tick()
      return true
    } catch (err) {
      if (token === loadToken) { loadedKey = ''; set({ status: 'error' }) }
      console.warn('class: could not load the recordings', err)
      return false
    }
  }

  return {
    session: null,
    status: 'idle',
    start: null,
    elapsed: 0,
    playing: false,
    following: true,
    joined: false,
    answers: {},
    rings: [],
    holds: [],
    holding: false,
    replayTrack: null,

    setHolds: holds => {
      if (JSON.stringify(holds) !== JSON.stringify(get().holds)) set({ holds })
    },

    load: session => {
      audio?.pause()
      loadedKey = ''
      set({ session, status: 'loading', start: null, elapsed: 0, playing: false, following: true, joined: false, answers: {}, rings: [], holds: [], holding: false, replayTrack: null })
      void loadAudio(session).then(ok => { if (ok) set({ status: 'ready' }) })
      startTicker()
    },

    setPlan: plan => {
      const s = get().session
      if (!s || s.plan === plan) return
      const next = { ...s, plan }
      set({ session: next })
      // Joined again only when the audio changes: a new clip, or a vote's window settled.
      if (trackKey(plan) !== loadedKey) void loadAudio(next)
    },

    setStart: start => {
      if (get().start === start) return
      set({ start, elapsed: get().following ? Math.max(0, (Date.now() - start) / 1000) : get().elapsed })
    },

    join: () => {
      const s = get().session
      if (!s) return
      connectAnalyser()
      void ctx?.resume().catch(() => {})
      claimAudio('class', () => get().stop())
      mediaSession(s)
      // Play once inside the tap, so the browser lets the track start later too.
      const el = element()
      void el.play().then(() => { if (!get().playing) el.pause() }).catch(() => {})
      set({ joined: true, playing: true, following: true, elapsed: liveElapsed() })
    },

    toggle: () => {
      const s = get()
      if (!s.joined) return get().join()
      if (s.playing) set({ playing: false, following: false })
      else set({ playing: true })
    },

    skip: seconds => {
      const s = get()
      if (!s.session) return
      const live = liveElapsed()
      const e = Math.max(0, Math.min(live, s.elapsed + seconds))
      set({ elapsed: e, following: e >= live - 0.5 })
    },

    goLive: () => set({ elapsed: liveElapsed(), following: true, playing: true }),

    answer: (check, a) => {
      if (get().answers[check]) return
      set({ answers: { ...get().answers, [check]: a }, rings: a.correct ? [...get().rings, performance.now()] : get().rings })
    },

    continueAfterCheck: check => {
      const s = get()
      if (!s.session) return
      const e = Math.min(liveElapsed(), elapsedAfterCheck(s.session.plan, check))
      set({ elapsed: e, playing: true, following: e >= liveElapsed() - 0.5 })
    },

    listenAgain: check => {
      const s = get()
      const stop = s.session?.plan.stops[check]
      if (!s.session || !stop) return
      const step = s.session.plan.steps[stop.replayStep]
      set({ elapsed: elapsedAt(s.session.plan, step.start), following: false, playing: true })
    },

    stop: () => {
      loadToken++
      releaseAudio('class')
      audio?.pause()
      if (audio) audio.removeAttribute('src')
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      objectUrl = null
      clipBytes.clear()
      if (ticker) clearInterval(ticker)
      ticker = null
      aside?.pause()
      loadedKey = ''
      set({ session: null, status: 'idle', start: null, elapsed: 0, playing: false, following: true, joined: false, answers: {}, rings: [], holds: [], holding: false, replayTrack: null })
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) navigator.mediaSession.metadata = null
    },
  }
})
