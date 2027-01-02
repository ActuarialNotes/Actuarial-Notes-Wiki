// Community's details, each led by the icon of its kind, the same one in a row
// and in a popup's facts (docs/community.md, "The look"), as Jobs does.

import type { ReactNode } from 'react'
import {
  ArrowBigUp, Award, CalendarCheck, CalendarDays, CircleDollarSign, Clock, Flag, Map as MapIcon, MapPin, MessageCircle, Repeat, Route, Shapes, Tag, Ticket, Timer,
  UserRound, UserRoundPlus, Users, Video, Rss,
  type LucideIcon,
} from 'lucide-react'
import { Detail } from '@/components/ui/Detail'
import { cn } from '@/lib/utils'

export type CommunityMetaKind =
  | 'when' | 'time' | 'place' | 'distance' | 'online' | 'serves' | 'country' | 'organiser' | 'kind' | 'going' | 'audience' | 'cost' | 'credit'
  | 'registration' | 'cadence' | 'join' | 'reply' | 'author' | 'posted' | 'score' | 'comments' | 'flair' | 'feed' | 'length'

const META_ICON: Readonly<Record<CommunityMetaKind, LucideIcon>> = {
  when: CalendarDays,
  time: Clock,
  place: MapPin,
  distance: Route,
  online: Video,
  serves: MapIcon,
  country: Flag,
  organiser: Users,
  kind: Shapes,
  going: Users,
  audience: UserRound,
  cost: CircleDollarSign,
  credit: Award,
  registration: Ticket,
  cadence: Repeat,
  join: UserRoundPlus,
  reply: CalendarCheck,
  author: UserRound,
  posted: Clock,
  score: ArrowBigUp,
  comments: MessageCircle,
  flair: Tag,
  feed: Rss,
  length: Timer,
}

/** The icon alone, beside words that already say what it is. */
export function CommunityMetaIcon({ kind, className }: { kind: CommunityMetaKind; className?: string }) {
  const Icon = META_ICON[kind]
  return <Icon className={cn('h-5 w-5 shrink-0', className)} aria-hidden />
}

export function CommunityMeta({ kind, icon, colour, children, className }: {
  kind: CommunityMetaKind
  /** In place of the kind's own: a group's kind has an icon each. */
  icon?: LucideIcon
  colour?: string | null
  children: ReactNode
  className?: string
}) {
  return <Detail icon={icon ?? META_ICON[kind]} kind={kind} colour={colour} className={className}>{children}</Detail>
}
