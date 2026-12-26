// The **simple tool** (2026-12-15): a tool drawn as its title, one picture and
// its sliders, and nothing else, with the rest behind the card's More button
// (`components/tools/SimpleTool.tsx`). It was tried on two tools, and every
// tool's own page has drawn the idea since 2026-12-19 (`ToolTemplate`,
// docs/tool-template-v4.md); this list is now only which tools' embedded
// cards (a workflow step, a source sheet) are drawn that way.

/** The tools whose embedded card is drawn the simple way. */
export const SIMPLE_TOOLS: ReadonlySet<string> = new Set([
  'distributions.limited_expected_value',
  'distributions.expected_payment',
])

export function isSimpleTool(toolId: string): boolean {
  return SIMPLE_TOOLS.has(toolId)
}
