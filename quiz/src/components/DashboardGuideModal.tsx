import { useMemo, useState, type ComponentType } from 'react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  ListChecks,
  CalendarDays,
  BookOpen,
} from 'lucide-react'
import {
  HowItWorksSlide,
  ConceptLevelsSlide,
  SessionSlide,
  StudyPlanSlide,
  SyllabusSlide,
} from '@/components/DashboardGuideSlides'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { computeExamReadiness } from '@/lib/readiness'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import type { StudyPlan } from '@/lib/studyPlan'
import type { WikiExamSyllabus } from '@/lib/wikiParser'

// The guide to Today, opened from Help on You: how the app works as a whole,
// the concept levels, the session, Today's Study Plan and the Syllabus figure.
// Every sentence is about what Today shows now (pages/Dashboard.tsx,
// components/today/). The readiness projection that used to end it is gone
// with the old Dashboard: Today draws no projection.

interface Props {
  open: boolean
  onClose: () => void
  /** The exam in focus: the Syllabus slide prints the reader's own figure for it. */
  syllabus?: WikiExamSyllabus | null
  masteryRecords?: ConceptMasteryRecord[]
  /** Kept for the caller; no slide reads it since the projection was removed. */
  examDate?: string | null
  /** Kept for the caller; no slide reads it since the projection was removed. */
  plan?: StudyPlan | null
}

interface GuideSlide {
  Icon: ComponentType<{ className?: string }>
  title: string
  Content: ComponentType
}

export function DashboardGuideModal({ open, onClose, syllabus, masteryRecords }: Props) {
  const [slide, setSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(0)

  // The reader's own Syllabus figure, the one Today's tile prints.
  const syllabusPct = useMemo(
    () => (syllabus ? Math.round(computeExamReadiness(syllabus, masteryRecords ?? [], new Date()).overallPct) : null),
    [syllabus, masteryRecords],
  )

  const slides = useMemo<GuideSlide[]>(() => [
    { Icon: Compass, title: 'How It Works', Content: HowItWorksSlide },
    { Icon: Layers, title: 'Concept Levels', Content: ConceptLevelsSlide },
    { Icon: ListChecks, title: "Today's Session", Content: SessionSlide },
    { Icon: CalendarDays, title: "Today's Study Plan", Content: StudyPlanSlide },
    { Icon: BookOpen, title: 'Syllabus', Content: () => <SyllabusSlide pct={syllabusPct} /> },
  ], [syllabusPct])

  if (!open) return null

  const total = slides.length
  const safe = Math.min(slide, total - 1)
  const { Icon, title, Content } = slides[safe]
  const prev = () => setSlide(s => Math.max(0, s - 1))
  const next = () => setSlide(s => Math.min(total - 1, s + 1))

  return (
    <Popup onClose={onClose} label="Guide to Today" layer="z-[70]" className="sm:max-w-lg">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Icon className="h-[22px] w-[22px] shrink-0" />
        <PopupTitle className="min-w-0 flex-1">{title}</PopupTitle>
        <button
          type="button"
          onClick={onClose}
          className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-foreground/5"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Slide content — the active slide only (slides are heterogeneous, so
          unlike the single-topic panels we don't stack them). */}
      <div
        className="text-[15px] leading-relaxed"
        onTouchStart={e => setTouchStart(e.touches[0].clientX)}
        onTouchEnd={e => {
          const diff = touchStart - e.changedTouches[0].clientX
          if (Math.abs(diff) > 40) { diff > 0 ? next() : prev() }
        }}
      >
        <Content />
      </div>

      {/* Footer: prev / dots / next-or-got-it */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={prev}
          disabled={safe === 0}
          className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-foreground text-foreground transition-colors hover:bg-foreground/10 disabled:opacity-30 disabled:hover:bg-transparent"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1 items-center">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === safe ? 'step' : undefined}
              className="group flex h-11 w-4 items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
            >
              <span
                className={cn(
                  'block h-2 rounded-full transition-all duration-200',
                  i === safe ? 'w-4 bg-foreground' : 'w-2 border-[1.5px] border-foreground group-hover:bg-foreground/40',
                )}
              />
            </button>
          ))}
        </div>
        {safe < total - 1 ? (
          <button
            type="button"
            onClick={next}
            className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-foreground text-foreground transition-colors hover:bg-foreground/10"
            aria-label="Next"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        ) : (
          <Button onClick={onClose}>Got it</Button>
        )}
      </div>
    </Popup>
  )
}
