// A posting's details, each led by the icon of its kind, the same one wherever
// Jobs prints it: a row, a posting's facts, the filter, the head offices
// (docs/jobs.md, "An icon for each detail").

import type { ReactNode } from 'react'
import {
  Award, Briefcase, Building2, CalendarDays, CheckCircle2, CircleOff, FileText, Globe2, GraduationCap, Home, Languages, MapPin, Route, Signal, Sparkles, Umbrella,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export type JobMetaKind =
  | 'place' | 'remote' | 'distance' | 'level' | 'area' | 'exams' | 'credentials' | 'language' | 'posted'
  | 'new' | 'applied' | 'gone' | 'company' | 'country' | 'site' | 'students' | 'jobs'

const META_ICON: Readonly<Record<JobMetaKind, LucideIcon>> = {
  place: MapPin,
  remote: Home,
  distance: Route,
  level: Signal,
  area: Umbrella,
  exams: FileText,
  credentials: Award,
  language: Languages,
  posted: CalendarDays,
  new: Sparkles,
  applied: CheckCircle2,
  gone: CircleOff,
  company: Building2,
  country: Globe2,
  site: Globe2,
  students: GraduationCap,
  jobs: Briefcase,
}

/** The icon alone, beside words that already say what it is. */
export function JobMetaIcon({ kind, className }: { kind: JobMetaKind; className?: string }) {
  const Icon = META_ICON[kind]
  return <Icon className={cn('h-5 w-5 shrink-0', className)} aria-hidden />
}

/** One detail in a line of them: its icon and its words, kept together when the line wraps. */
export function JobMeta({ kind, children, className, testId }: { kind: JobMetaKind; children: ReactNode; className?: string; testId?: string }) {
  return (
    <span className={cn('inline-flex min-w-0 max-w-full items-start gap-1', className)} data-meta={kind} data-testid={testId}>
      <JobMetaIcon kind={kind} className="mt-[0.15em] h-3.5 w-3.5" />
      <span className="min-w-0">{children}</span>
    </span>
  )
}

/** A line of details. The icons part them on screen. */
export const JOB_META_LINE = 'flex flex-wrap items-start gap-x-3 gap-y-0.5'
