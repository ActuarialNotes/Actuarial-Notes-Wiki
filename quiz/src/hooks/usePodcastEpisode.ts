import { useEffect, useState } from 'react'
import {
  episodeChapters,
  episodeFacts,
  isCurrentClip,
  parsePodcastIndex,
  planSessionEpisode,
  podcastBaseUrl,
  type PodcastClip,
  type PodcastScriptHashes,
} from '@/lib/podcast'
import { todayISO, type StudyPlan } from '@/lib/studyPlan'
import type { PodcastEpisode } from '@/stores/podcastStore'

// Today's session → today's episode (docs/daily-podcast.md). Reads two things, each
// once per page load: the recordings' index from the `podcast` bucket, and the
// build's script hashes (`virtual:podcast-scripts`, a chunk of its own), which
// is what keeps a clip recorded from an older page out of the episode.

export interface PodcastSources {
  clips: Record<string, PodcastClip>
  scripts: PodcastScriptHashes
  /** The concepts whose brief reads a formula box, by slug. */
  formulas: Set<string>
}

let sources: Promise<PodcastSources | null> | null = null

/** The recordings' index and the build's script hashes, read once per page load. A class reads them too. */
export function loadPodcastSources(): Promise<PodcastSources | null> {
  sources ??= Promise.all([
    fetch(`${podcastBaseUrl(import.meta.env)}/index.json`)
      .then(res => (res.ok ? res.json() : null))
      .then(parsePodcastIndex)
      .catch(() => null),
    import('virtual:podcast-scripts'),
  ]).then(([clips, m]) => (clips ? { clips, scripts: m.default, formulas: new Set(m.formulas) } : null))
    // A failed read is tried again on the next page load, not the next render.
    .catch(() => null)
  return sources
}

/**
 * Today's episode for one exam, or null: nothing recorded, no plan, or still
 * loading. `concepts` are the Learn and Review rows on Today's card, which is
 * what it reads; the plan gives only the day, the days left and the pacing.
 */
export function usePodcastEpisode(
  plan: StudyPlan | null,
  concepts: string[],
  examKey: string,
  examLabel: string,
  enabled: boolean,
): PodcastEpisode | null {
  const [src, setSrc] = useState<PodcastSources | null>(null)

  useEffect(() => {
    if (!enabled) return
    let live = true
    void loadPodcastSources().then(s => { if (live) setSrc(s) })
    return () => { live = false }
  }, [enabled])

  if (!enabled || !src || !plan) return null
  const planned = planSessionEpisode(
    concepts,
    plan.status,
    src.clips,
    (key, hash) => isCurrentClip(key, hash, src.scripts),
  )
  if (planned.concepts === 0) return null
  return {
    examKey,
    examLabel,
    date: todayISO(),
    facts: episodeFacts(plan),
    entries: planned.entries,
    chapters: episodeChapters(planned.entries),
    seconds: planned.seconds,
    unread: planned.unread,
    concepts: planned.concepts,
    clips: src.clips,
  }
}
