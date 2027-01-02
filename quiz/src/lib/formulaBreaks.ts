// Where a formula too long for its column may break on the printed formula sheet
// (docs/formula-sheet.md). KaTeX lets a line end after any operator, even inside
// a bracket, so "P(N = 0)" could split after its equals sign.

/**
 * The runs of pieces a bracket spans, as [first, last], from how many more
 * brackets each piece of a formula opens than it closes.
 */
export function bracketRuns(opens: readonly number[]): [number, number][] {
  const runs: [number, number][] = []
  let first = -1
  let depth = 0
  opens.forEach((open, i) => {
    depth += open
    if (depth > 0) { if (first < 0) first = i; return }
    if (first >= 0) runs.push([first, i])
    first = -1
    depth = 0
  })
  return runs
}

/** KaTeX sets brackets side by side, such as ")]", as one element. A tall one is drawn in parts inside its own. */
const count = (piece: Element, kind: 'mopen' | 'mclose') =>
  [...piece.getElementsByClassName(kind)].reduce((n, el) => n + (el.children.length > 0 ? 1 : Math.max(1, el.textContent!.length)), 0)

/** Keeps each bracketed part of a typeset formula on one line, where it is no wider than `room` pixels. */
export function holdBrackets(formula: Element, room: number): void {
  // Undone first: the sheet is measured again once the math fonts are in.
  for (const held of formula.querySelectorAll('[data-held]')) held.replaceWith(...held.childNodes)
  for (const line of formula.querySelectorAll('.katex-html')) {
    const pieces = [...line.children]
    for (const [first, last] of bracketRuns(pieces.map(p => count(p, 'mopen') - count(p, 'mclose')))) {
      const run = pieces.slice(first, last + 1)
      const held = document.createElement('span')
      held.dataset.held = ''
      held.style.cssText = 'display:inline-block;white-space:nowrap'
      run[0]!.before(held)
      held.append(...run)
      if (held.getBoundingClientRect().width > room) held.replaceWith(...run)
    }
  }
}
