import { cn } from '@/lib/utils'

/**
 * **Ink** — the app's control style (style guide §7.0), as class strings for
 * the controls that aren't a `<Button>`: dropdown triggers and their menus,
 * the labelled tool tiles of an exam's header strip, and filter chips.
 *
 * Three rules, and every helper here is one of them:
 * - **Nothing is filled at rest.** A control is its words or its icon; a press
 *   or hover lays a light wash (`bg-muted`) under it.
 * - **What is chosen goes solid** in the *pick* — `bg-pick text-pick-foreground`:
 *   black on white / white on black. A selected chip, an open dropdown and an
 *   active tool take it. Inside a menu the chosen row is marked instead: it
 *   keeps the ground and ends in the `CheckMark`.
 * - **A dropdown is a bold label and a chevron**, the same everywhere.
 *
 * The view's committing action stays the inverted solid of `buttonVariants`'
 * `default`, so colour reads as "chosen" and black/white as "do it".
 */

/** The fill of what is chosen. */
export const PICK = 'bg-pick text-pick-foreground'

/**
 * A **parameter**: a value that sets how something on this screen behaves
 * (a session's length, a span of days), changed where it stands. It is drawn
 * as the value itself, underlined, with no outline, fill or chevron, so it
 * never reads as a button to another place or to more information
 * (style guide §7.0a).
 */
export const PARAMETER =
  'inline-flex items-center rounded-md font-semibold tabular-nums underline decoration-2 underline-offset-[5px] transition-colors hover:decoration-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

/** A dropdown's trigger: a bold label and a chevron, solid while its menu is open. */
export function inkTrigger(open: boolean, className?: string): string {
  return cn(
    'not-prose inline-flex h-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2 text-base font-semibold transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-40',
    FOCUS,
    open ? PICK : 'text-foreground enabled:hover:bg-muted',
    className,
  )
}

/** The chevron inside a trigger; it turns over while the menu is open. */
export function inkChevron(open: boolean, className?: string): string {
  return cn('h-4 w-4 shrink-0 transition-transform', open && 'rotate-180', className)
}

/**
 * A menu's panel, in the redesign's popup shape (style guide §7.0, §13.5): the
 * ground, a 1px edge in the line colour as a sheet has (§14.7), 22px corners,
 * its rows parted by hairlines as an outlined list's are. One text colour, no fills. Every menu
 * draws it, so a dropdown, a ⋯ menu and a + menu are the same object.
 */
export const INK_MENU =
  'overflow-hidden rounded-[22px] border border-border bg-ground text-foreground shadow-[var(--shadow-card)] divide-y divide-border'

/** A menu's heading line ("Sitting"), or a group's name inside a long menu. */
export const INK_MENU_HEADING = 'px-4 pt-3 pb-2 text-[15px] font-bold text-foreground'

/** The wash under the pointer on a menu row. */
export const INK_MENU_HOVER = 'hover:bg-foreground/[0.06]'

/** The icon's slot at the start of a row: a 20px icon, no tile behind it. */
export const INK_MENU_ICON =
  'flex h-5 w-5 shrink-0 items-center justify-center [&>svg]:h-5 [&>svg]:w-5'

/** A setting, count or verdict at the end of a row, as plain text. */
export const INK_MENU_VALUE = 'shrink-0 whitespace-nowrap text-[15px] font-normal tabular-nums'

/** A second line under a row's label (a hint, a count, why it is disabled). */
export const INK_MENU_DETAIL = 'block text-[15px] font-normal leading-snug'

/**
 * One row of a menu: 48px, 17px semibold words in the text colour, a light
 * wash under the pointer. A chosen row keeps the ground: the caller ends it in
 * the `CheckMark`; `selected` sets its words in bold.
 */
export function inkMenuItem(selected = false, className?: string): string {
  return cn(
    'flex w-full min-h-12 items-center gap-3 px-4 py-2 text-left text-[17px] font-semibold text-foreground transition-colors',
    INK_MENU_HOVER,
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
    'disabled:cursor-default disabled:opacity-40 disabled:hover:bg-transparent',
    selected && 'font-bold',
    className,
  )
}

/** A destructive row (Delete): red words, the same row otherwise. */
export function inkMenuDanger(className?: string): string {
  return inkMenuItem(false, cn('text-destructive', className))
}

/** An add button at the end of a row: a 26px circle outlined in the text colour. */
export const INK_MENU_ADD =
  'flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-foreground [&>svg]:h-4 [&>svg]:w-4'

/** A search field inside a menu: an outlined pill, as the search's own field. */
export const INK_MENU_SEARCH =
  'flex items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 py-2 text-[15px]'

/**
 * A labelled tool: an icon over an 11px word, in an exam's header strip
 * (Info, Syllabus, Quiz, Project, Study Guide). Solid while the panel it
 * opens is open (`aria-expanded`), or when `active`.
 */
export function inkToolTile(active = false, className?: string): string {
  return cn(
    'not-prose inline-flex h-11 min-w-12 shrink-0 flex-col items-center justify-center gap-0.5 rounded-[10px] px-1.5 pt-0.5',
    'text-[11px] font-medium leading-none no-underline transition-colors',
    FOCUS,
    active
      ? PICK
      : 'text-muted-foreground hover:bg-muted hover:text-foreground aria-expanded:bg-pick aria-expanded:text-pick-foreground',
    className,
  )
}

/** A filter chip: words at rest, a solid pill when on. */
export function inkChip(on: boolean, className?: string): string {
  return cn(
    'inline-flex h-9 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors',
    'disabled:cursor-not-allowed disabled:opacity-40',
    FOCUS,
    on ? cn(PICK, 'font-semibold') : 'text-muted-foreground enabled:hover:bg-muted enabled:hover:text-foreground',
    className,
  )
}
