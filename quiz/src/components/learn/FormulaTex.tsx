import { memo } from 'react'
import katex from 'katex'

/** One formula, typeset at display size as its concept page draws it. */
export const FormulaTex = memo(function FormulaTex({ tex }: { tex: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(`\\displaystyle ${tex}`, { throwOnError: false }) }} />
})

/** A section heading's words, with the symbols it writes in `$…$` typeset. */
export function FormulaLabel({ text }: { text: string }) {
  return (
    <>
      {text.split(/\$([^$]+)\$/).map((part, i) =>
        i % 2 === 1
          ? <span key={i} dangerouslySetInnerHTML={{ __html: katex.renderToString(part, { throwOnError: false }) }} />
          : part)}
    </>
  )
}
