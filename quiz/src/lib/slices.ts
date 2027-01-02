/**
 * Long work done a few milliseconds at a time, so the screen can draw and take
 * a press between the pieces. Parsing an exam's question bank in one go held
 * the page still in the middle of whatever was moving when it arrived.
 */

/** The longest one piece runs: half a frame, so the page keeps its pace. */
export const SLICE_MS = 8

/** Lets everything else waiting (a press, a frame) go first. Not a timeout: those are held to 4ms each, and a second each in a hidden tab. */
export function yieldToPage(): Promise<void> {
  return new Promise(resolve => {
    const { port1, port2 } = new MessageChannel()
    port1.onmessage = () => {
      port1.close()
      resolve()
    }
    port2.postMessage(null)
  })
}

/** Runs `work` on each item in order, stopping for the page every `SLICE_MS`. */
export async function inSlices<T>(
  items: readonly T[],
  work: (item: T) => void,
  now: () => number = () => performance.now(),
  pause: () => Promise<void> = yieldToPage,
): Promise<void> {
  let started = now()
  for (const item of items) {
    if (now() - started >= SLICE_MS) {
      await pause()
      started = now()
    }
    work(item)
  }
}
