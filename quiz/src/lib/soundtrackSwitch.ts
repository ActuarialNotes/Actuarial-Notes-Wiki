// The soundtrack's switch (docs/sound-design.md, "The soundtrack"): its own
// choice beside the app's sound switch, and **off until the reader turns it
// on**. The app's mute silences it too. Kept apart from the score and the
// player so the one component in the first-paint bundle that watches it
// (`components/Soundtrack.tsx`) fetches neither until it is on.

export const SOUNDTRACK_STORAGE_KEY = 'actuarial-notes-soundtrack'

/** Off unless the reader turned it on. */
export function soundtrackFromStored(raw: string | null): boolean {
  return raw === 'true'
}

let on = false
try {
  on = soundtrackFromStored(typeof localStorage === 'undefined' ? null : localStorage.getItem(SOUNDTRACK_STORAGE_KEY))
} catch { /* private mode */ }
const listeners = new Set<() => void>()

export function isSoundtrackOn(): boolean {
  return on
}

export function setSoundtrackOn(next: boolean): void {
  if (next === on) return
  on = next
  try { localStorage.setItem(SOUNDTRACK_STORAGE_KEY, String(next)) } catch { /* private mode */ }
  for (const listener of listeners) listener()
}

export function subscribeSoundtrack(listener: () => void): () => void {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}
