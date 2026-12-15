// A pattern drawn from an r/actuary username (docs/community-makeover.md §3):
// the archive gives no avatar, so a post's author is shown as a 5 × 5 grid,
// mirrored left to right, hashed from the name. The same name always draws the
// same pattern; it is never a face, so it says nothing about the person.
// Its colours are the kind colours' family, never green or red (style guide:
// those mean right and wrong).

export interface Identicon {
  fg: string
  bg: string
  /** Filled cells, as [column, row] in a 5 × 5 grid. */
  cells: [number, number][]
}

const PALETTES: readonly [string, string][] = [
  ['#2F6FDE', '#E6EEFC'],
  ['#C26A1E', '#FBEEDF'],
  ['#7A4FD6', '#EEE8FB'],
  ['#1F7F7F', '#E0F2F1'],
  ['#B23A76', '#FAE6EF'],
  ['#3D4451', '#ECEDEF'],
]

/** FNV-1a, 32-bit: stable across browsers and runs. */
export function hashName(name: string): number {
  let h = 2166136261
  for (let i = 0; i < name.length; i++) {
    h ^= name.charCodeAt(i)
    h = Math.imul(h, 16777619) >>> 0
  }
  return h >>> 0
}

export function identicon(name: string): Identicon {
  const key = name.trim().toLowerCase()
  const h = hashName(key)
  const [fg, bg] = PALETTES[h % PALETTES.length]
  // Fifteen bits pick the left three columns; the right two mirror them.
  const bits = hashName(`${key}#cells`)
  const cells: [number, number][] = []
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 3; x++) {
      if ((bits >>> (y * 3 + x)) & 1) {
        cells.push([x, y])
        if (x < 2) cells.push([4 - x, y])
      }
    }
  }
  // A blank grid draws nothing; give it the centre column.
  if (!cells.length) for (let y = 0; y < 5; y++) cells.push([2, y])
  return { fg, bg, cells }
}
