// Spotlight's rows in a concept's More menu (lib/spotlight.ts): the switch,
// and while it is on, how far the rest of the page dims. The menu stays open,
// so the reader sees the page change as they choose.

import { ScanText } from 'lucide-react'
import { ACTION_MENU_ICON, ACTION_MENU_ROW_CLASS } from '@/components/ConceptActionMenu'
import { inkChip, INK_MENU_VALUE } from '@/components/ui/ink'
import { setSpotlightOn, setSpotlightStrength, useSpotlightPref } from '@/hooks/useSpotlight'
import { SPOTLIGHT_LABEL, SPOTLIGHT_STRENGTHS } from '@/lib/spotlight'

export function SpotlightRows() {
  const { on, strength } = useSpotlightPref()
  return (
    <>
      <button
        type="button"
        role="menuitemcheckbox"
        aria-checked={on}
        onClick={() => setSpotlightOn(!on)}
        className={ACTION_MENU_ROW_CLASS}
      >
        <span className={ACTION_MENU_ICON}><ScanText /></span>
        <span className="flex-1 whitespace-nowrap text-left">Spotlight</span>
        <span className={INK_MENU_VALUE}>{on ? 'On' : 'Off'}</span>
      </button>
      {on && (
        <div role="group" aria-label="Dim the rest" className="flex flex-wrap items-center gap-1.5 px-4 py-2.5">
          {SPOTLIGHT_STRENGTHS.map(s => (
            <button
              key={s}
              type="button"
              role="menuitemradio"
              aria-checked={s === strength}
              onClick={() => setSpotlightStrength(s)}
              className={inkChip(s === strength)}
            >
              {SPOTLIGHT_LABEL[s]}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
