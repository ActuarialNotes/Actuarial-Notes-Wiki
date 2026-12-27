// The clipping tool's button (docs/actuarial-tools.md §20): scissors that
// start a clip over whatever is on screen. Drawn only for the accounts Tools
// is open to, since a clip is something a tool takes.

import { Scissors } from 'lucide-react'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import { startClip } from '@/stores/clips'

export function ClipButton({ className }: { className?: string }) {
  const allowed = useToolsAccess()
  if (!allowed) return null
  return (
    <button type="button" onClick={startClip} className={className} title="Clip (Ctrl Shift X)" aria-label="Clip" data-testid="clip-start">
      <Scissors className="h-5 w-5" aria-hidden />
    </button>
  )
}
