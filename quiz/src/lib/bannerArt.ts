// How each banner is drawn: a field of one flat colour, its words in a colour
// that reads on it, and a mark — a square of a few shapes from lib/bauhaus.ts —
// at one end (components/BannerArt.tsx). The same mark leads the small pill
// under the reader's name, so a banner is known by its mark at any size.
//
// The marks are a family. The CAS's credentials are discs and the SOA's are
// triangles; a fellowship is its associateship's mark with a second shape
// added. The awards draw the idea they are named after.

import { BAUHAUS as B } from './bauhaus'
import type { BannerId } from './banners'
import { circle, half, quarter, rect, tri, type Shape } from './cosmeticArt'

export interface BannerLook {
  /** The banner's colour. */
  field: string
  /** Its words' colour, chosen to read on the field. */
  text: string
  /** The mark, in a 72-unit square. */
  mark: Shape[]
}

const LOOKS: Record<BannerId, BannerLook> = {
  // One red disc on yellow.
  acas: {
    field: B.blue, text: B.white,
    mark: [rect(0, 0, 72, 72, B.yellow), circle(36, 36, 24, B.red)],
  },
  // The disc, and a blue half laid over it: the fellowship.
  fcas: {
    field: B.navy, text: B.white,
    mark: [rect(0, 0, 72, 72, B.yellow), circle(36, 36, 24, B.red), half(36, 36, 24, 'down', B.blue)],
  },
  // One blue triangle on yellow.
  asa: {
    field: B.red, text: B.white,
    mark: [rect(0, 0, 72, 72, B.yellow), tri('36,10 62,60 10,60', B.blue)],
  },
  // The triangle, and a black one inside it: the fellowship.
  fsa: {
    field: B.rose, text: B.white,
    mark: [rect(0, 0, 72, 72, B.yellow), tri('36,10 62,60 10,60', B.blue), tri('36,35 49,60 23,60', B.ink)],
  },
  // Z = 1: the whole disc.
  fully_credible: {
    field: B.ink, text: B.paper,
    mark: [rect(0, 0, 72, 72, B.blue), circle(36, 36, 26, B.yellow)],
  },
  // The loss triangle, and the yellow that develops it into a full square.
  fully_developed: {
    field: B.paper, text: B.ink,
    mark: [
      rect(0, 0, 72, 72, B.yellow),
      tri('0,0 72,0 72,18 54,18 54,36 36,36 36,54 18,54 18,72 0,72', B.blue),
    ],
  },
  // Losses rising along their curve to the ultimate, the bar across the top.
  ultimate_loss: {
    field: B.red, text: B.white,
    mark: [rect(0, 0, 72, 72, B.paper), quarter(0, 72, 56, 'tr', B.ink), rect(0, 8, 72, 8, B.vermilion)],
  },
  // The three first shapes, as a beginner draws them.
  beta_tester: {
    field: B.ink, text: B.paper,
    mark: [rect(0, 0, 72, 72, B.paper), tri('8,60 30,20 52,60', B.yellow), circle(50, 26, 13, B.red), rect(40, 44, 22, 22, B.blue)],
  },
  // The four colours, a quarter each.
  custom: {
    field: B.paper, text: B.ink,
    mark: [
      quarter(36, 36, 36, 'tl', B.red), quarter(36, 36, 36, 'tr', B.yellow),
      quarter(36, 36, 36, 'bl', B.blue), quarter(36, 36, 36, 'br', B.ink),
    ],
  },
}

export function bannerLook(id: BannerId): BannerLook {
  return LOOKS[id]
}
