// One voice at a time. The daily podcast and a class each have their own
// <audio> element (stores/podcastStore.ts, stores/classStore.ts); starting one
// stops the other, so Ami never talks over an episode (docs/classes.md §6). A
// Community podcast episode (components/community/Media.tsx) takes it too.

type Owner = 'podcast' | 'class' | 'community'

let current: { owner: Owner; release: () => void } | null = null
const listeners = new Set<() => void>()

/** Whether a voice has the speaker: the soundtrack rests under one. */
export function audioClaimed(): boolean {
  return current !== null
}

/** Hear the speaker change hands. */
export function subscribeAudioFocus(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function changed() {
  for (const listener of listeners) listener()
}

/** Take the speaker: whoever had it is stopped. */
export function claimAudio(owner: Owner, release: () => void): void {
  const prev = current
  current = { owner, release }
  if (prev && prev.owner !== owner) prev.release()
  if (!prev) changed()
}

/** Give the speaker back, if `owner` still has it. */
export function releaseAudio(owner: Owner): void {
  if (current?.owner === owner) {
    current = null
    changed()
  }
}
