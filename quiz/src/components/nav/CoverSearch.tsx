// A place's search on its cover (style guide §14.1, §14.7): the field in glass
// under the title, as Workflows' starting page has. The page under it is the
// result list, so the field only holds the query; it is tracked as every
// other search is.

import { useRef } from 'react'
import { Search, X } from 'lucide-react'
import { COVER_GLASS } from '@/components/ui/Cover'
import { useSearchTracking } from '@/hooks/useSearchTracking'
import { cn } from '@/lib/utils'

export function CoverSearch({ value, onChange, onClear, placeholder, ariaLabel }: {
  value: string
  onChange: (q: string) => void
  /** What the cross does, where it clears more than the words (a filter too). */
  onClear?: () => void
  placeholder: string
  ariaLabel: string
}) {
  const ref = useRef<HTMLInputElement>(null)
  useSearchTracking(value)
  return (
    <label className={cn(COVER_GLASS, 'flex h-[50px] w-full items-center gap-2.5 rounded-2xl pl-3.5 pr-1 focus-within:ring-2 focus-within:ring-white/70')}>
      <Search className="h-5 w-5 shrink-0" aria-hidden />
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        autoComplete="off"
        spellCheck={false}
        className="h-full w-0 min-w-0 flex-1 bg-transparent text-[17px] text-white outline-none placeholder:text-white/75"
      />
      {value && (
        <button
          type="button"
          onClick={() => { if (onClear) onClear(); else onChange(''); ref.current?.blur() }}
          aria-label="Clear search"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <X className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        </button>
      )}
    </label>
  )
}
