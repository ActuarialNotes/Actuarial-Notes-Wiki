// Today's surfaces, in whichever look the flag picks (style guide §14.6).
// Every card and tile on Today takes its classes from here, so the screen is
// one look throughout: the cover look's filled cards on the grey ground, or
// the redesign's outlines on the one ground.

import { TODAY_COVER_ENABLED } from '@/lib/featureFlags'
import { FILLED_CARD, FILLED_CARD_PRESSABLE, SHELF_GROUND } from '@/components/ui/FilledCard'
import { GROUND, OUTLINE_CARD, OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, PRO_LOCKED_EDGE } from '@/components/ui/OutlineCard'

/** Whether Today is drawn in the cover look. */
export const TODAY_COVER = TODAY_COVER_ENABLED

export const TODAY_GROUND = TODAY_COVER ? SHELF_GROUND : GROUND
export const TODAY_CARD = TODAY_COVER ? FILLED_CARD : OUTLINE_CARD
export const TODAY_TILE = TODAY_COVER ? FILLED_CARD : OUTLINE_TILE
export const TODAY_TILE_PRESSABLE = TODAY_COVER ? FILLED_CARD_PRESSABLE : OUTLINE_TILE_PRESSABLE
/** A Pro feature drawn for a reader without Pro: a dashed outline, which a filled card needs given to it. */
export const TODAY_LOCKED_EDGE = TODAY_COVER ? 'border-[1.5px] border-dashed border-border' : PRO_LOCKED_EDGE
/** A row that is a link or a button (Quiz history for a free reader): an outlined pill, or a filled card. */
export const TODAY_ROW = TODAY_COVER ? FILLED_CARD : 'rounded-2xl border-[1.5px] border-border'
/** A notice above the day's card (`Notice`, which is outlined): filled like the cards under it. */
export const TODAY_NOTICE = TODAY_COVER ? 'rounded-[22px] border-0 bg-card shadow-[var(--shadow-card)]' : ''
