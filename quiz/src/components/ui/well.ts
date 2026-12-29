/**
 * **A box means it can be typed in** (docs/style-guide.md §13.17). Every number
 * and table cell in Tools and Workflows is one of these, so a reader can tell
 * what is theirs to change from what was read or worked out:
 *
 * - `WELL`: the reader's own value, or one nobody has filled. A shaded box.
 * - `WELL_SUPPLIED`: filled by another step or a file. An outlined box, since
 *   it can still be typed over; once it is, it becomes a `WELL`.
 * - `WELL_MISSING`: the tool can't run while it is empty. A box outlined in the
 *   text colour, holding the word.
 *
 * Anything with no box can't be typed in: a figure read from a file is plain,
 * and one worked out is bold, after `WORKED_OUT_EDGE` where it shares a table
 * with what it was worked out from.
 *
 * The fill is the one filled surface on a redesigned screen's ground that isn't
 * an answer state. It is a field, never a card. On a workflow's page the shade
 * is a wash of the step's practice area (`.family-wells`, index.css, §14.2).
 */
const BOX = 'outline-none transition-shadow focus:ring-2 focus:ring-inset focus:ring-ring'

export const WELL = `${BOX} well bg-muted/60 dark:bg-muted hover:ring-[1.5px] hover:ring-inset hover:ring-foreground`
export const WELL_SUPPLIED = `${BOX} bg-ground ring-1 ring-inset ring-border hover:ring-[1.5px] hover:ring-foreground`
export const WELL_MISSING = `${BOX} bg-ground ring-[1.5px] ring-inset ring-foreground placeholder:text-[13px] placeholder:font-bold placeholder:text-foreground placeholder:opacity-100`

/** The line a table's worked-out columns start at. */
export const WORKED_OUT_EDGE = 'border-l-[1.5px] border-foreground'

/** Which box an input is drawn in. */
export function wellFor({ supplied = false, missing = false }: { supplied?: boolean; missing?: boolean }): string {
  return missing ? WELL_MISSING : supplied ? WELL_SUPPLIED : WELL
}
