// What the route sweep (sweep.spec.ts) does not count as a bug. Every entry
// carries the reason it is noise in the sweep's build and not in a reader's
// app. Add one only with that reason, and never to make a real failure go
// quiet: a console error a reader's browser would also log is a bug.
// docs/bug-sweep.md, "The route sweep".

export interface Noise {
  /** Matched against a console message, a page error or a failed request's URL. */
  pattern: RegExp
  why: string
}

export const KNOWN_NOISE: Noise[] = [
  {
    pattern: /e2e\.placeholder\.supabase\.co/,
    why: 'The sweep builds with an inert Supabase URL (playwright.config.ts); a reader has a real one.',
  },
]
