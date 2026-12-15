// The icons and vault pictures a Community Project is drawn with
// (lib/teamMedia.ts): the lucide icon behind each `TeamIcon`, and the URLs of
// a concept's figure and a resource page's cover, from the build's list.

import {
  AlertTriangle, BookOpen, Calculator, CloudRain, Code2, Database, FileText, Flag, Home,
  LineChart, Map as MapIcon, Presentation, Scale, ShieldOff, Target, Users, Wallet, Waves, type LucideIcon,
  CircleDot, SlidersHorizontal,
} from 'lucide-react'
import media from 'virtual:team-media'
import { conceptFigurePath, sourcePagePath, type TeamIcon } from '@/lib/teamMedia'
import { vaultMediaUrl } from '@/lib/vaultAssets'

export const TEAM_ICON: Record<TeamIcon, LucideIcon> = {
  flood: Waves,
  storm: CloudRain,
  premium: Calculator,
  deductible: SlidersHorizontal,
  wallet: Wallet,
  gap: ShieldOff,
  people: Users,
  home: Home,
  scale: Scale,
  trend: LineChart,
  map: MapIcon,
  data: Database,
  report: FileText,
  slides: Presentation,
  code: Code2,
  risk: AlertTriangle,
  target: Target,
  book: BookOpen,
  flag: Flag,
  objective: CircleDot,
}

const FIGURES = new Set(media.figures)

/** The figures the build carries, as a set. */
export function useTeamFigures(): ReadonlySet<string> {
  return FIGURES
}

/** A resource page's cover, as a URL the app serves, or null. */
export function coverUrl(pagePath: string | undefined): string | null {
  if (!pagePath) return null
  const pic = media.covers[pagePath]
  return pic ? vaultMediaUrl(pic) ?? null : null
}

/** The vault page a public source opens in the reader, or undefined (`sourcePagePath`). */
export function sourcePage(source: { page?: string; url?: string }): string | undefined {
  return sourcePagePath(source, media.links)
}

/** A concept's figure, as a URL the app serves, or null when the vault draws none. */
export function figureUrl(concept: string): string | null {
  const path = conceptFigurePath(concept, FIGURES)
  return path ? vaultMediaUrl(path) ?? null : null
}
