import { Fragment } from 'react'
import type { InlineToken, ListenBlock } from '@/lib/listenTokens'

// The Listen view's text (ListenView) and the podcast's read-along
// (components/podcast/ReadAlong.tsx): a page's blocks as words and rendered
// KaTeX, each token a span carrying `data-tok` so the word being spoken can be
// marked and kept in view.

export function Block({
  block,
  activeIndex,
  mathHtml,
  spotlight,
}: {
  block: ListenBlock
  activeIndex: number | null
  mathHtml: Map<number, string>
  /** This block's mark while Spotlight is on (lib/spotlight.ts, `.spotlight`). */
  spotlight?: 'on' | 'near'
}) {
  const inner = block.tokens.map(token => (
    <Token key={token.index} token={token} active={token.index === activeIndex} mathHtml={mathHtml} />
  ))

  switch (block.kind) {
    case 'h1': return <h1 data-spotlight={spotlight}>{inner}</h1>
    case 'h2': return <h2 data-spotlight={spotlight}>{inner}</h2>
    case 'h3': return <h3 data-spotlight={spotlight}>{inner}</h3>
    case 'math': return <div data-spotlight={spotlight} className="my-4 text-center overflow-x-auto">{inner}</div>
    case 'li':
      return (
        <div data-spotlight={spotlight} className="flex gap-2 my-1" style={{ paddingLeft: `${(block.depth ?? 0) * 1.25 + 0.25}rem` }}>
          <span className="text-muted-foreground select-none shrink-0">•</span>
          <div className="flex-1">{inner}</div>
        </div>
      )
    default: return <p data-spotlight={spotlight}>{inner}</p>
  }
}

export function Token({
  token,
  active,
  mathHtml,
}: {
  token: InlineToken
  active: boolean
  mathHtml: Map<number, string>
}) {
  const cls = `tts-tok${active ? ' tts-tok--active' : ''}`
  if (token.type === 'math') {
    return (
      <Fragment>
        <span
          data-tok={token.index}
          className={cls}
          dangerouslySetInnerHTML={{ __html: mathHtml.get(token.index) ?? '' }}
        />
        {!token.display && ' '}
      </Fragment>
    )
  }
  return (
    <Fragment>
      <span data-tok={token.index} className={cls}>{token.text}</span>{' '}
    </Fragment>
  )
}
