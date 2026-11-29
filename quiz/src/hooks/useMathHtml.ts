import { useMemo } from 'react'
import katex from 'katex'
import type { InlineToken } from '@/lib/listenTokens'

/** Every math token's KaTeX HTML, rendered once. */
export function useMathHtml(tokens: InlineToken[]): Map<number, string> {
  return useMemo(() => {
    const map = new Map<number, string>()
    for (const t of tokens) {
      if (t.type === 'math') {
        map.set(t.index, katex.renderToString(t.latex, { displayMode: t.display, throwOnError: false }))
      }
    }
    return map
  }, [tokens])
}
