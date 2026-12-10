import { createElement, lazy, useRef, type ComponentType } from 'react'

/**
 * `React.lazy`, plus a `preload` that makes the next render **synchronous**.
 *
 * A `lazy()` component suspends on its first render even when its chunk has
 * already arrived: React only learns the import resolved a microtask after it
 * asks, so it commits the Suspense fallback first. For a page change drawn as
 * a view transition that one frame is the whole problem — the transition
 * snapshots the new page as it commits, so it captures a spinner, and an exam
 * card on the arriving page has nothing to be carried to (see
 * `lib/viewTransition.ts`). Once `preload` has resolved, this renders the
 * module's own component directly and nothing suspends.
 *
 * Which of the two a mounted page renders is fixed when it mounts: switching
 * from the lazy wrapper to the module's component mid-life would be a new
 * element type, and would remount the page.
 */
export function lazyRoute<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
  options: { retryDelayMs?: number } = {},
) {
  let loaded: ComponentType<P> | null = null
  const preload = () => loadChunk(load, options.retryDelayMs).then(mod => {
    loaded = mod.default
    return mod
  }, error => {
    // `React.lazy` keeps a failed load for good, so the crash screen's Try
    // again would only fail again. It asks for a fresh one
    // (`retryFailedChunks`); renewing it here instead would have React's own
    // re-render of the suspended page load again, forever, and never show the
    // crash screen at all.
    failed.add(() => { Lazy = makeLazy() })
    throw error
  })
  const makeLazy = () => lazy(preload) as unknown as ComponentType<P>
  let Lazy = makeLazy()

  function LazyRoute(props: P) {
    const direct = useRef(loaded).current
    return createElement(direct ?? Lazy, props)
  }

  return { Component: LazyRoute, preload }
}

const failed = new Set<() => void>()

/**
 * Give every page whose chunk failed to load a fresh load, for the crash
 * screen's Try again: the next render fetches it again.
 */
export function retryFailedChunks(): void {
  for (const renew of failed) renew()
  failed.clear()
}

/**
 * Load a chunk, trying once more after a pause: a phone's connection drops
 * for a moment far more often than a chunk is really missing. If the second
 * try fails too and the site has been deployed since this page loaded (its
 * chunks are then gone from the server), the page is reloaded onto the new
 * build, at most once a minute (`reloadIfStale`).
 */
export async function loadChunk<T>(load: () => Promise<T>, retryDelayMs = 1000): Promise<T> {
  try {
    return await load()
  } catch {
    await new Promise(resolve => setTimeout(resolve, retryDelayMs))
    try {
      return await load()
    } catch (error) {
      await reloadIfStale()
      throw error
    }
  }
}

const RELOADED_AT = 'actuarial_chunk_reload_at'
const ENTRY_SCRIPT = /<script[^>]+type="module"[^>]+src="([^"]+)"/

/** The entry script an index.html names, or null. */
export function entryScriptOf(html: string): string | null {
  return ENTRY_SCRIPT.exec(html)?.[1] ?? null
}

/**
 * Reload the page when the server's index.html names another entry script than
 * the one running: a new build has been deployed and this page's chunks no
 * longer exist. Never twice within a minute, so a fault the reload doesn't cure
 * ends on the crash screen rather than in a loop.
 */
async function reloadIfStale(): Promise<void> {
  if (typeof window === 'undefined' || !navigator.onLine) return
  const running = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.getAttribute('src')
  if (!running) return
  try {
    const last = Number(sessionStorage.getItem(RELOADED_AT) ?? 0)
    if (Date.now() - last < 60_000) return
    const response = await fetch('/', { cache: 'no-store' })
    const served = entryScriptOf(await response.text())
    if (!served || served === running) return
    sessionStorage.setItem(RELOADED_AT, String(Date.now()))
    window.location.reload()
  } catch {
    // Offline, or storage refused: the crash screen says to refresh.
  }
}

/**
 * Run `preload` once the browser is idle (or after a few seconds where it
 * can't say), for a chunk the page doesn't need to draw but a tap soon may:
 * an overlay that opens on a tap opens at once instead of after a download.
 * Returns the cancel, for an effect's cleanup.
 */
export function warmWhenIdle(preload: () => Promise<unknown>): () => void {
  const run = () => { preload().catch(() => { /* fetched again when needed */ }) }
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(run, { timeout: 8000 })
    return () => window.cancelIdleCallback(id)
  }
  const timer = window.setTimeout(run, 4000)
  return () => window.clearTimeout(timer)
}
