import { describe, expect, it } from 'vitest'
import { focusTitle, type TitleNode } from './focusTitle'

/** A tiny tree standing in for the DOM: only what focusTitle reads. */
class Node implements TitleNode {
  parentElement: Node | null = null
  children: Node[] = []
  constructor(public title: string | null = null, public textContent: string | null = null) {}
  add(...kids: Node[]): this {
    for (const k of kids) { k.parentElement = this; this.children.push(k) }
    return this
  }
  matches(): boolean { return this.title !== null }
  querySelector(): Node | null {
    for (const c of this.children) {
      if (c.matches()) return c
      const found = c.querySelector()
      if (found) return found
    }
    return null
  }
  getAttribute(): string | null { return this.title }
}

describe('focusTitle', () => {
  it('finds the marked title beside the tapped element', () => {
    const eq = new Node()
    new Node().add(new Node('', 'Generalized Linear Model'), new Node().add(eq))
    expect(focusTitle(eq)).toBe('Generalized Linear Model')
  })

  it('takes the nearest surface: a popup over a page names the popup', () => {
    const eq = new Node()
    new Node().add(new Node('', 'Exam 5'), new Node().add(new Node('', 'Pure Premium'), new Node().add(eq)))
    expect(focusTitle(eq)).toBe('Pure Premium')
  })

  it('prefers the attribute value over the text', () => {
    const eq = new Node()
    new Node().add(new Node('Relativity', 'Relativity L2'), eq)
    expect(focusTitle(eq)).toBe('Relativity')
  })

  it('reads the text when the attribute is a bare "true"', () => {
    const eq = new Node()
    new Node().add(new Node('true', 'Loss Ratio'), eq)
    expect(focusTitle(eq)).toBe('Loss Ratio')
  })

  it('is empty on a surface with no title', () => {
    const eq = new Node()
    new Node().add(new Node().add(eq))
    expect(focusTitle(eq)).toBe('')
  })
})
