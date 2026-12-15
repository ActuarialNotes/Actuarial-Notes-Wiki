/** The Thinking tools (docs/actuarial-tools.md §20): Untools' frameworks, each reduced to one computation on the reader's own ratings. */

export const UNTOOLS = (slug: string) => ({ name: 'Untools', url: `https://untools.co/${slug}/` })

/** A 1–5 rating column, a judgment. */
export const rated = (key: string, label: string) => ({ key, label, kind: 'number' as const, unit: 'count' as const, judgment: true, placeholder: '1–5' })
