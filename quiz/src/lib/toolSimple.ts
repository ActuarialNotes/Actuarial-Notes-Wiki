// The **simple tool** (2026-12-15): a tool drawn as its title, one picture and
// its sliders, and nothing else. The answers, the formula, the working, the
// sources and every action are behind the card's More button, in one sheet
// (`components/tools/SimpleTool.tsx`). It is being tried on two tools first;
// a tool joins by being added here, and leaves the same way.

/** The tools drawn the simple way, on their own page and in a workflow step. */
export const SIMPLE_TOOLS: ReadonlySet<string> = new Set([
  'distributions.limited_expected_value',
  'distributions.expected_payment',
])

export function isSimpleTool(toolId: string): boolean {
  return SIMPLE_TOOLS.has(toolId)
}
