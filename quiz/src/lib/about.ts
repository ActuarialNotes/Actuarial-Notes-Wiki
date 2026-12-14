/**
 * About (`/you/about`): what Actuarial Notes is, how it works, how it is made,
 * how it is checked and how the fact-check agent works, each a page of its own under the index. The pages'
 * words are `pages/About.tsx`; their pictures `components/about/AboutVisuals.tsx`.
 * Pure and tested.
 */

import { ABOUT_PATH } from './you'

export type AboutSectionId = 'what' | 'how-it-works' | 'how-its-made' | 'how-its-checked' | 'fact-check-agent'

export interface AboutSection {
  id: AboutSectionId
  title: string
}

/** The pages, in the order the index lists them. */
export const ABOUT_SECTIONS: readonly AboutSection[] = [
  { id: 'what', title: 'What Actuarial Notes is' },
  { id: 'how-it-works', title: 'How it works' },
  { id: 'how-its-made', title: 'How it’s made' },
  { id: 'how-its-checked', title: 'How it’s checked' },
  { id: 'fact-check-agent', title: 'How the fact-check agent works' },
]

/** One page's address, or the index's with none. */
export function aboutPath(id?: AboutSectionId): string {
  return id ? `${ABOUT_PATH}/${id}` : ABOUT_PATH
}

/** The page an address segment names, or null for one no page has. */
export function aboutSection(id: string | undefined | null): AboutSection | null {
  return ABOUT_SECTIONS.find(s => s.id === id) ?? null
}

/** The page after this one, for the foot of each page; none after the last. */
export function nextAboutSection(id: AboutSectionId): AboutSection | null {
  const i = ABOUT_SECTIONS.findIndex(s => s.id === id)
  return ABOUT_SECTIONS[i + 1] ?? null
}

/**
 * The fact-check agent, as the About page names it: its definition in the
 * repository and the version every check it writes is signed with
 * (`agent:validate-v1`, `DEFAULT_AUTHOR` in scripts/verify_record.py).
 * about.test.ts holds both to the repository.
 */
export const FACT_CHECK_AGENT = {
  name: 'validate',
  version: 'v1',
  path: '.claude/agents/validate.md',
} as const
