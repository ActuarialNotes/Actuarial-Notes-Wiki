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

// ── The voice ───────────────────────────────────────────────────────────────
// The soundtrack's voice (docs/sound-design.md, "The voice") has its own switch
// under the soundtrack's, on once the soundtrack is: someone who wants the
// music may not want to be spoken to.

export const GUIDE_STORAGE_KEY = 'actuarial-notes-soundtrack-voice'

/** On unless the reader turned it off. */
export function guideFromStored(raw: string | null): boolean {
  return raw !== 'false'
}

let guideOn = true
try {
  guideOn = guideFromStored(typeof localStorage === 'undefined' ? null : localStorage.getItem(GUIDE_STORAGE_KEY))
} catch { /* private mode */ }

export function isGuideOn(): boolean {
  return guideOn
}

export function setGuideOn(next: boolean): void {
  if (next === guideOn) return
  guideOn = next
  try { localStorage.setItem(GUIDE_STORAGE_KEY, String(next)) } catch { /* private mode */ }
  for (const listener of listeners) listener()
}
