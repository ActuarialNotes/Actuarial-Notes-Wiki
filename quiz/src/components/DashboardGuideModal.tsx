import { useMemo, useState, type ComponentType } from 'react'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  CalendarDays,
  Gauge,
  TrendingUp,
} from 'lucide-react'
import {
  HowItWorksSlide,
  ConceptLevelsSlide,
  StudyPlanSlide,
  ExamReadinessSlide,
} from '@/components/DashboardGuideSlides'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ReadinessProjectionSlide } from '@/components/HeatmapInfoPanel'
import type { ConceptMasteryRecord } from '@/lib/mastery'
import type { StudyPlan } from '@/lib/studyPlan'
import type { WikiExamSyllabus } from '@/lib/wikiParser'

// The single place the Dashboard explains itself. The per-card info buttons
// that used to open their own panels are gone — everything instructional now
// lives here, behind the "?" icon in the Dashboard header: how the app works
// as a whole, the concept levels, the study plan, the readiness score, and
// where the plan projects your readiness to land (last, since it's the
// data-driven payoff of the rest).

interface Props {
  open: boolean
  onClose: () => void
  /** Active exam data — enables the data-driven readiness-projection slide. */
  syllabus?: WikiExamSyllabus | null
  masteryRecords?: ConceptMasteryRecord[]
  examDate?: string | null
  plan?: StudyPlan | null
}

interface GuideSlide {
  Icon: ComponentType<{ className?: string }>
  title: string
  Content: ComponentType
}

export function DashboardGuideModal({ open, onClose, syllabus, masteryRecords, examDate, plan }: Props) {
  const [slide, setSlide] = useState(0)
  const [touchStart, setTouchStart] = useState(0)

  // The readiness projection needs an active exam to compute against, so it's
  // appended only when there is one.
  const slides = useMemo<GuideSlide[]>(() => {
    const list: GuideSlide[] = [
      { Icon: Compass, title: 'How It Works', Content: HowItWorksSlide },
      { Icon: Layers, title: 'Concept Levels', Content: ConceptLevelsSlide },
      { Icon: CalendarDays, title: "Today's Study Plan", Content: StudyPlanSlide },
      { Icon: Gauge, title: 'Exam Readiness', Content: ExamReadinessSlide },
    ]
    if (syllabus) {
      list.push({
        Icon: TrendingUp,
        title: 'Projected Readiness',
        Content: () => (
          <ReadinessProjectionSlide
            syllabus={syllabus}
            masteryRecords={masteryRecords ?? []}
            examDate={examDate ?? null}
            plan={plan ?? null}
          />
        ),
      })
    }
    return list
  }, [syllabus, masteryRecords, examDate, plan])

  if (!open) return null

  const total = slides.length
  const safe = Math.min(slide, total - 1)
  const { Icon, title, Content } = slides[safe]
  const prev = () => setSlide(s => Math.max(0, s - 1))
  const next = () => setSlide(s => Math.min(total - 1, s + 1))

  return (
    <Popup onClose={onClose} label="Dashboard help" layer="z-[70]" className="sm:max-w-lg">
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
        <div className="flex gap-1.5 items-center">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn('rounded-full transition-all duration-200', i === safe ? 'w-4 h-1.5 bg-foreground' : 'w-1.5 h-1.5 bg-foreground/25 hover:bg-foreground/50')}
            />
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
