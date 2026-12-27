import { createContext, type ReactNode } from 'react'

/**
 * What a surface draws at the foot of a worked example (`[!example] … {Example}`)
 * while the reader has it unfolded: the calculator's button, on a concept page.
 * Given where the example starts in the markdown the article parses. A folded
 * example draws none of it. Through context rather than the article's
 * `components` map, which has to stay the same object (WikiArticle.tsx).
 */
export type ExampleFoot = (offset: number) => ReactNode

export const ExampleFootContext = createContext<ExampleFoot | null>(null)
