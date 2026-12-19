import { createElement, useId } from 'react'
import type { AnimalPalette } from '@/lib/cosmetics'
import type { AnimalType } from '@/lib/avatar'
import type { Worn } from '@/lib/accessories'
import { ACCESSORY_ANCHORS, hatRoom } from '@/lib/accessoryAnchors'
import { animalShapes, backdropShapes, headTransform, plateColour, reactAttrs, wornShapes, type Shape } from '@/lib/cosmeticArt'

// The characters, Bauhaus-style: each head a few circles, half-discs,
// triangles and bars in the flat colours of lib/bauhaus.ts, on a round plate
// of another colour, with a composition of its own behind it, the head
// close up, cropped and a little off true. No outlines: one shape is told
// from the next by colour.
// The shapes are lib/cosmeticArt.ts; this draws them. Every skin in the Gem
// Shop is the same shapes in another palette.
//
// At 32 px and under a drawing drops its smallest pieces (ear inners, spots,
// whiskers), so what is left still reads.

const SMALL_SIZE = 32

/** Shapes as SVG elements. */
export function ShapeList({ shapes }: { shapes: Shape[] }) {
  return (
    <>
      {shapes.map((s, i) =>
        createElement(s.t, { key: i, ...reactAttrs(s.a) }, s.c ? <ShapeList shapes={s.c} /> : undefined))}
    </>
  )
}

interface AnimalIconProps {
  animal: AnimalType
  palette: AnimalPalette
  size: number
  /** Draw the round plate behind the head (default). Off, the head alone: the Gem Shop's silhouettes. */
  plate?: boolean
  /** What the character wears. With a hat, the head is drawn smaller and lower, so the hat fits. */
  worn?: Worn
  /**
   * Draw only what is worn, where it sits on this character's head (sized and
   * placed as with the head): the Gem Shop lays it over a faint character to
   * show an item's shape before it is owned.
   */
  wornOnly?: boolean
}

/** One character as a round icon, `size` px across. */
export function AnimalIcon({ animal, palette, size, plate = true, worn, wornOnly = false }: AnimalIconProps) {
  const clipId = `animal${useId().replace(/:/g, '')}`
  const detail = size > SMALL_SIZE
  // A hat needs room above the head: the head shrinks about the circle's foot.
  const room = worn?.hat ? hatRoom(animal) : 1
  const shapes = [
    ...(wornOnly ? [] : animalShapes(animal, palette, detail)),
    ...(worn ? wornShapes(ACCESSORY_ANCHORS[animal], worn, detail) : []),
  ]
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {plate && !wornOnly && <circle cx="32" cy="32" r="32" fill={plateColour(palette)} />}
        {plate && !wornOnly && <ShapeList shapes={backdropShapes(animal, palette)} />}
        <g transform={headTransform(animal, worn)}>
          {room === 1
            ? <ShapeList shapes={shapes} />
            : <g transform={`translate(32 64) scale(${room}) translate(-32 -64)`}><ShapeList shapes={shapes} /></g>}
        </g>
      </g>
    </svg>
  )
}
