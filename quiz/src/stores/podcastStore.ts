import { create } from 'zustand'
import {
  chapterIndexAt,
  joinClips,
  podcastBaseUrl,
  type EpisodeChapter,
  type EpisodeEntry,
} from '@/lib/podcastPlayback'
import type { PodcastClip } from '@/lib/podcast'
import { trackPodcastComplete, trackPodcastPlay } from '@/lib/analytics'
import { claimAudio, releaseAudio } from '@/lib/audioFocus'
import { playSound } from '@/lib/soundEngine'
import { claimPodcastGems, heardEnough, markHeard } from '@/lib/podcastGems'
import { forgetShowPosition, readShowPosition, resumePoint, saveShowPosition } from '@/lib/community/showPosition'

// The daily podcast's player (docs/daily-podcast.md), held above the page.
//
// One <audio> element for the whole app, created on first play and kept in
// this module rather than in a component: the reader moves around the app
// while it plays, and the pill in the resume dock and the panel are only views
// of it. The episode's clips are fetched and joined into one track
// (`joinClips`), so it scrubs as one and a phone keeps playing it with the
// screen locked; the Media Session API puts its controls on the lock screen.

export interface PodcastEpisode {
  /** exam_progress key, e.g. `CAS-5`. */
  examKey: string
  examLabel: string
  /** The local day the episode is for. */
  date: string
  /** What the shared audio can't say: day, days left, pacing. */
  facts: string[]
  entries: EpisodeEntry[]
  chapters: EpisodeChapter[]
  seconds: number
  /** Concepts on today's plan the episode doesn't read. */
  unread: string[]
  /** How many concepts it reads. */
  concepts: number
  /** The clips it plays, by key. */
  clips: Record<string, PodcastClip>
}

/**
 * An episode of a show a body publishes (the Community screen's Media tab,
 * components/community/Media.tsx): one audio file on the publisher's host,
 * played by the same <audio>, pill and popup as the daily podcast. Every
 * word is the feed's own.
 */
export interface ShowEpisode {
  /** The item's id in the media feed. */
  id: string
  title: string
  /** The show, as its feed names it. */
  show: string
  image: string | null
  audioUrl: string
  /** The length the feed gives, until the file says its own. */
  seconds: number | null
  /** The episode's own page. */
  pageUrl: string
  /** The feed's notes, as paragraphs. */
  notes: string[]
}

type Status = 'idle' | 'loading' | 'ready' | 'error'

interface PodcastState {
  episode: PodcastEpisode | null
  /** A Community show's episode, when that is what is loaded instead. */
  show: ShowEpisode | null
  /** The loaded track's length, in seconds. */
  duration: number
  status: Status
  playing: boolean
  /** The daily episode has run out and nothing has been played or sought since: the player offers the quiz. */
  ended: boolean
  time: number
  rate: number
  panelOpen: boolean
  /** Gems paid for hearing the loaded episode to the end (lib/podcastGems.ts), else null. */
  gems: number | null
  /**
   * An exam whose episode was asked for before it could be built — the daily
   * email's link, `/dashboard?episode=<exam>`. That exam's Play button takes
   * it up (`takeRequest`) once its episode is ready.
   */
  requested: string | null
  request: (examKey: string) => void
  /** True, once, if `examKey`'s episode was asked for. */
  takeRequest: (examKey: string) => boolean
  /** Open an episode in the panel and start it (or carry on with it, if it's the one loaded). */
  play: (episode: PodcastEpisode, source: string) => void
  /** Open a show's episode in the panel and start it, where the reader left it. */
  playShow: (show: ShowEpisode) => void
  toggle: () => void
  seek: (time: number) => void
  skip: (seconds: number) => void
  goToChapter: (index: number) => void
  setRate: (rate: number) => void
  openPanel: () => void
  /** Fold the player back to its pill. The episode keeps playing. */
  closePanel: () => void
  /** Stop and forget the episode — the pill goes away. */
  stop: () => void
}

export const PODCAST_RATES = [0.8, 1, 1.25, 1.5, 1.75, 2] as const

let audio: HTMLAudioElement | null = null

/**
 * Where the episode is, read straight off the audio: `time` in the store is
 * updated on `timeupdate`, a few times a second, which is too slow to follow
 * a word. The read-along reads this every frame.
 */
export function podcastClock(): number {
  return audio?.currentTime ?? 0
}
let objectUrl: string | null = null
let loadToken = 0
let lastChapter = -1
/** The seconds of the loaded episode heard, each once: what its gems are paid on. */
let heard = new Set<number>()
let lastTime = 0
let lastSaved = 0
/** Where a show's episode should start once its file says how long it is. */
let pendingResume = 0
const played = new Set<string>()

/** One episode: the exam, the day and the clips it plays. */
export function episodeId(ep: PodcastEpisode): string {
  return `${ep.examKey}|${ep.date}|${ep.entries.map(e => e.key).join(',')}`
}

function chapterTitle(ep: PodcastEpisode, index: number): string {
  const c = ep.chapters[index]
  if (!c) return "Today's episode"
  if (c.kind !== 'bridge') return c.name
  return c.name === 'intro' ? "Today's episode" : c.name === 'outro' ? "That's today" : 'Worth a refresher'
}

function updateMediaSession(ep: PodcastEpisode, index: number) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: chapterTitle(ep, index),
      artist: 'Actuarial Notes',
      album: `Today's episode · ${ep.examLabel}`,
      artwork: [{ src: '/actuarialnotes-logo-black-512.png', sizes: '512x512', type: 'image/png' }],
    })
  } catch { /* MediaMetadata missing (older Safari) */ }
}

function updateShowSession(show: ShowEpisode) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  try {
    navigator.mediaSession.metadata = new MediaMetadata({
      title: show.title,
      artist: show.show,
      album: show.show,
      artwork: show.image
        ? [{ src: show.image, sizes: '512x512' }]
        : [{ src: '/actuarialnotes-logo-black-512.png', sizes: '512x512', type: 'image/png' }],
    })
  } catch { /* MediaMetadata missing (older Safari) */ }
}

function updatePosition() {
  if (!audio || typeof navigator === 'undefined' || !('mediaSession' in navigator)) return
  const duration = audio.duration
  if (!Number.isFinite(duration) || duration <= 0) return
  try {
    navigator.mediaSession.setPositionState({ duration, playbackRate: audio.playbackRate, position: Math.min(audio.currentTime, duration) })
  } catch { /* out-of-range position mid-seek */ }
}

export const usePodcast = create<PodcastState>((set, get) => {
  function element(): HTMLAudioElement {
    if (audio) return audio
    audio = new Audio()
    audio.preload = 'auto'
    audio.addEventListener('timeupdate', () => {
      const ep = get().episode
      const time = audio!.currentTime
      const show = get().show
      if (show) {
        set({ time })
        // A show's place is kept every few seconds, so it opens there next time.
        if (Math.abs(time - lastSaved) >= 5) {
          lastSaved = time
          saveShowPosition(show.id, time)
        }
        return
      }
      if (!audio!.paused) markHeard(heard, lastTime, time)
      lastTime = time
      set({ time })
      if (ep) {
        const index = chapterIndexAt(ep.chapters, time)
        if (index !== lastChapter) {
          lastChapter = index
          updateMediaSession(ep, index)
        }
      }
    })
    audio.addEventListener('play', () => { set({ playing: true, ended: false }); updatePosition() })
    audio.addEventListener('pause', () => {
      set({ playing: false })
      const show = get().show
      if (show) saveShowPosition(show.id, audio!.currentTime)
    })
    // Start a show's episode where it was left, once the file can be sought;
    // tried again at canplay, as some hosts only allow it then.
    const applyResume = () => {
      if (pendingResume <= 0) return
      audio!.currentTime = pendingResume
      if (Math.abs(audio!.currentTime - pendingResume) > 1) return
      lastSaved = pendingResume
      set({ time: pendingResume })
      pendingResume = 0
    }
    const takeDuration = () => {
      const d = audio!.duration
      if (!Number.isFinite(d) || d <= 0) return
      set({ duration: d })
      updatePosition()
    }
    audio.addEventListener('durationchange', takeDuration)
    audio.addEventListener('loadedmetadata', () => {
      takeDuration()
      if (!get().show) return
      applyResume()
      if (get().status === 'loading') set({ status: 'ready' })
    })
    audio.addEventListener('canplay', () => {
      if (!get().show) return
      applyResume()
      if (get().status === 'loading') set({ status: 'ready' })
    })
    audio.addEventListener('error', () => {
      // The daily episode is a blob we made; only a show's file can fail here.
      if (get().show && audio!.getAttribute('src')) set({ status: 'error', playing: false })
    })
    audio.addEventListener('ratechange', updatePosition)
    audio.addEventListener('ended', () => {
      set({ playing: false })
      const show = get().show
      if (show) {
        forgetShowPosition(show.id)
        return
      }
      set({ ended: true })
      // The last clip run out: a tape reel spinning down. Nothing is speaking now.
      playSound('reelDown')
      const ep = get().episode
      if (ep) trackPodcastComplete({ exam: ep.examKey, minutes: Math.round(ep.seconds / 60), concepts: ep.concepts })
      // Heard to the end, not skipped there: the day's gems.
      if (ep && get().gems == null && heardEnough(heard, ep.seconds)) {
        void claimPodcastGems(ep.examKey, ep.date).then(amount => {
          if (amount <= 0 || get().episode !== ep) return
          set({ gems: amount })
          playSound('reward')
        })
      }
    })
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      const ms = navigator.mediaSession
      const handlers: Array<[MediaSessionAction, MediaSessionActionHandler]> = [
        ['play', () => void audio?.play()],
        ['pause', () => audio?.pause()],
        ['seekbackward', d => get().skip(-(d.seekOffset ?? 15))],
        ['seekforward', d => get().skip(d.seekOffset ?? 15)],
        ['seekto', d => { if (typeof d.seekTime === 'number') get().seek(d.seekTime) }],
        ['previoustrack', () => get().goToChapter(Math.max(0, chapterIndexAt(get().episode?.chapters ?? [], get().time) - 1))],
        ['nexttrack', () => get().goToChapter(chapterIndexAt(get().episode?.chapters ?? [], get().time) + 1)],
      ]
      for (const [action, handler] of handlers) {
        try { ms.setActionHandler(action, handler) } catch { /* unsupported action */ }
      }
    }
    return audio
  }

  async function load(ep: PodcastEpisode): Promise<boolean> {
    const token = ++loadToken
    const base = podcastBaseUrl(import.meta.env)
    try {
      const parts = await Promise.all(ep.entries.map(async e => {
        const res = await fetch(`${base}/${ep.clips[e.key].a}`)
        if (!res.ok) throw new Error(`${e.key}: ${res.status}`)
        return res.arrayBuffer()
      }))
      if (token !== loadToken) return false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      objectUrl = URL.createObjectURL(new Blob([joinClips(parts) as BlobPart], { type: 'audio/mpeg' }))
      const el = element()
      el.src = objectUrl
      el.playbackRate = get().rate
      lastChapter = -1
      heard = new Set()
      lastTime = 0
      set({ duration: ep.seconds })
      return true
    } catch (err) {
      if (token === loadToken) set({ status: 'error' })
      console.warn('podcast: could not load the episode', err)
      return false
    }
  }

  return {
    episode: null,
    show: null,
    duration: 0,
    status: 'idle',
    playing: false,
    ended: false,
    time: 0,
    rate: 1,
    panelOpen: false,
    gems: null,
    requested: null,

    request: examKey => set({ requested: examKey }),
    takeRequest: examKey => {
      if (get().requested !== examKey) return false
      set({ requested: null })
      return true
    },

    play: (ep, source) => {
      const current = get().episode
      if (current && episodeId(current) === episodeId(ep) && get().status === 'ready') {
        set({ panelOpen: true })
        void audio?.play().catch(() => {})
        return
      }
      audio?.pause()
      if (get().show) saveShowPosition(get().show!.id, audio?.currentTime ?? 0)
      claimAudio('podcast', () => get().stop())
      set({ episode: ep, show: null, status: 'loading', playing: false, ended: false, time: 0, duration: ep.seconds, panelOpen: true, gems: null })
      void load(ep).then(ok => {
        if (!ok) return
        set({ status: 'ready' })
        updateMediaSession(ep, 0)
        const id = episodeId(ep)
        if (!played.has(id)) {
          played.add(id)
          trackPodcastPlay({ exam: ep.examKey, minutes: Math.round(ep.seconds / 60), concepts: ep.concepts, source })
        }
        // Autoplay may be refused once the fetch has outlived the tap's
        // gesture; the panel's play button is right there.
        void audio?.play().catch(() => {})
      })
    },

    playShow: show => {
      const current = get().show
      if (current?.id === show.id && get().status !== 'error') {
        set({ panelOpen: true })
        void audio?.play().catch(() => {})
        return
      }
      // Whatever was loading or playing gives way, the daily episode included.
      loadToken++
      audio?.pause()
      if (current) saveShowPosition(current.id, audio?.currentTime ?? 0)
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      objectUrl = null
      claimAudio('podcast', () => get().stop())
      const resume = resumePoint(readShowPosition(show.id), show.seconds)
      pendingResume = resume
      lastSaved = resume
      set({ episode: null, show, status: 'loading', playing: false, ended: false, time: resume, duration: show.seconds ?? 0, panelOpen: true, gems: null })
      const el = element()
      el.preload = 'metadata'
      el.src = show.audioUrl
      el.playbackRate = get().rate
      updateShowSession(show)
      // Called inside the tap, so the browser lets it start; it streams from the publisher's host.
      void el.play().catch(() => {})
    },

    toggle: () => {
      if (!audio || get().status !== 'ready') return
      if (audio.paused) void audio.play().catch(() => {})
      else audio.pause()
    },

    seek: time => {
      if (!audio || get().status !== 'ready') return
      const end = get().episode?.seconds ?? get().duration
      audio.currentTime = Math.max(0, Math.min(time, Number.isFinite(audio.duration) ? audio.duration : end))
      // A jump hears nothing: the next reading starts from where it landed.
      lastTime = audio.currentTime
      set({ time: audio.currentTime, ended: false })
      updatePosition()
    },

    skip: seconds => get().seek((audio?.currentTime ?? 0) + seconds),

    goToChapter: index => {
      const chapter = get().episode?.chapters[index]
      if (!chapter) return
      get().seek(chapter.start)
      if (audio?.paused) void audio.play().catch(() => {})
    },

    setRate: rate => {
      set({ rate })
      if (audio) audio.playbackRate = rate
    },

    openPanel: () => set({ panelOpen: true }),
    closePanel: () => set({ panelOpen: false }),

    stop: () => {
      loadToken++
      const show = get().show
      if (show && audio) saveShowPosition(show.id, audio.currentTime)
      pendingResume = 0
      releaseAudio('podcast')
      audio?.pause()
      if (audio) audio.removeAttribute('src')
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      objectUrl = null
      set({ episode: null, show: null, duration: 0, status: 'idle', playing: false, ended: false, time: 0, panelOpen: false, gems: null })
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) navigator.mediaSession.metadata = null
    },
  }
})
