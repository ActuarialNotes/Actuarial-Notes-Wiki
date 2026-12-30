// The emerging risks a resource page is filed under: the Resources shelf's
// Topic filter (`lib/resourceFilters.ts`).
//
// A page names its topics in frontmatter, `Topics: "Climate change, Artificial
// intelligence"`, from this short fixed list. `scripts/resource_lint.py` keeps
// the same list as `TOPICS` and fails a page that names anything else
// (`test_resource_pages.py` holds the two equal). A page is filed under a
// topic when its document is about it, not when it mentions it.
//
// Imports are none: `vite.config.ts` pulls this into its own Node graph.

export const RESOURCE_TOPICS: readonly string[] = [
  'Climate change',
  'Artificial intelligence',
  'Cyber risk',
  'Geopolitical risk',
  'Financial stability and private markets',
  'Demographic change',
  'Mortality and longevity',
  'Pandemics and public health',
  'Emerging liabilities and litigation',
  'Catastrophe and the protection gap',
  'Nature and biodiversity',
  'Horizon scanning and methods',
]

/** The topics a page's `Topics` value names, in the list's order; an unknown one is dropped. */
export function parseResourceTopics(value: unknown): string[] {
  if (typeof value !== 'string') return []
  const named = new Set(value.split(',').map(t => t.trim()).filter(Boolean))
  return RESOURCE_TOPICS.filter(t => named.has(t))
}
