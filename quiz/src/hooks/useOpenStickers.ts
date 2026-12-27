import { useMemo } from 'react'
import type { StickerDef } from '@/data/stickers'
import { useAuth } from '@/hooks/useAuth'
import { useProjectsAccess } from '@/hooks/useProjectsAccess'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import { canUseClasses } from '@/lib/classAccess'
import { CLASSES_ENABLED, CLASSES_OPEN_TO_ALL, GAMES_ENABLED } from '@/lib/featureFlags'
import { openStickers, type StickerState } from '@/lib/stickers'

/** The stickers in this reader's book (`openStickers`): none they have no way to earn. */
export function useOpenStickers(record: StickerState): StickerDef[] {
  const { user } = useAuth()
  const tools = useToolsAccess()
  const projects = useProjectsAccess()
  const classes = CLASSES_ENABLED && canUseClasses({ signedIn: !!user, email: user?.email }, CLASSES_OPEN_TO_ALL)
  return useMemo(
    () => openStickers(record, { games: GAMES_ENABLED, classes, tools, projects }),
    [record, classes, tools, projects],
  )
}
