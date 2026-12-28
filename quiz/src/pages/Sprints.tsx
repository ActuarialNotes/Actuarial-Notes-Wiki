import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { PracticeHeader } from '@/components/practice/PracticeHeader'
import { SprintCard } from '@/components/sprint/SprintCard'
import { SkillRow } from '@/components/sprint/SprintParts'
import { Button } from '@/components/ui/button'
import { GROUND } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { MIXED_SET, skillFormulas, SPRINT_SETS, type SprintSet } from '@/data/sprintSkills'
import { usePageLabel } from '@/hooks/useBack'
import { useQuizExamScreen } from '@/hooks/useQuizExamScreen'
import { quizExamFor } from '@/lib/quizBuilder'
import { AUTOMATIC_SECONDS, isAutomatic, slowestFirst } from '@/lib/sprint'
import { loadSprints, saveSprints, SPRINT_EXAMS, sprintUrl, type SprintRecord } from '@/lib/sprintStore'
import { cn } from '@/lib/utils'

// Sprints (docs/sprints.md), opened from Practice's Sprints card: a card for
// each sprint of the exam in focus, under what to know first and then the
// syllabus's own learning objectives. A card opens the sprint's popup, with
// its formulas, the reader's times and Start sprint (pages/Sprint.tsx).

export default function Sprints() {
  const { topic, focusLoading, focusWithoutBank } = useQuizExamScreen()
  const exam = topic ? quizExamFor(topic) : undefined
  usePageLabel('Sprints')

  if (!topic && focusLoading) return null
  if (!topic && !focusWithoutBank) return <Navigate to="/" replace />
  if (!exam || !SPRINT_SETS[exam.progressKey]) {
    return (
      <div className={cn(GROUND, 'min-h-full')}>
        <div className="mx-auto w-full max-w-xl px-5 pb-24 pt-3 lg:pt-8">
          <PracticeHeader title="Sprints" />
          <p className="mt-5 text-base">Sprints cover Exams {SPRINT_EXAMS.join(' and ')} so far.</p>
        </div>
      </div>
    )
  }
  return <Sets key={exam.progressKey} exam={exam.progressKey} topic={topic} />
}

/** The cards in the order they are read: what to know first, each objective, then every objective at once. */
function groups(sets: readonly SprintSet[]): { heading: string; sets: SprintSet[] }[] {
  const objectives = [...new Set(sets.flatMap(s => s.objective ?? []))]
  return [
    { heading: 'What you should know first', sets: sets.filter(s => !s.objective && s.id !== MIXED_SET) },
    ...objectives.map(heading => ({ heading, sets: sets.filter(s => s.objective === heading) })),
    { heading: 'All objectives', sets: sets.filter(s => s.id === MIXED_SET) },
  ]
}

function Sets({ exam, topic }: { exam: string; topic: string }) {
  const sets = SPRINT_SETS[exam]!
  const [record, setRecord] = useState(() => loadSprints(exam))
  const [open, setOpen] = useState<SprintSet | null>(null)
  const all = groups(sets)

  function setClock(clock: boolean) {
    const changed = { ...record, clock }
    setRecord(changed)
    saveSprints(exam, changed)
  }

  return (
    <div className={cn(GROUND, 'min-h-full')} data-testid="sprints">
      <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-3 lg:pt-8">
        <PracticeHeader title="Sprints" />
        <p className="mt-1.5 max-w-xl text-base">
          One-step calculations, done in your head. A formula is automatic when your last five answers are right
          and take you {AUTOMATIC_SECONDS} seconds or less.
        </p>
        {all.map((group, i) => (
          <section key={group.heading} className="mt-8" aria-labelledby={`sprints-group-${i}`}>
            <h2 id={`sprints-group-${i}`} className="text-lg font-bold leading-snug">{group.heading}</h2>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {group.sets.map(set => (
                <li key={set.id} className={cn('min-w-0', set.id === MIXED_SET && 'sm:col-span-2')}>
                  <SprintCard set={set} tone={set.objective ? i : 0} times={record.times} onOpen={() => setOpen(set)} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-6 text-sm">Your times are kept in this browser.</p>
      </div>

      {open && <SetPopup set={open} record={record} topic={topic} onClock={setClock} onClose={() => setOpen(null)} />}
    </div>
  )
}

/** One sprint before it starts: its formulas, slowest first, the clock and Start sprint. */
function SetPopup({ set, record, topic, onClock, onClose }: {
  set: SprintSet
  record: SprintRecord
  topic: string
  onClock: (clock: boolean) => void
  onClose: () => void
}) {
  const navigate = useNavigate()
  const automatic = set.skills.filter(s => isAutomatic(record.times[s.id])).length
  const best = record.bests[set.id]
  return (
    <Popup onClose={onClose} labelledBy="sprint-set-title">
      <div>
        <PopupTitle id="sprint-set-title">{set.title}</PopupTitle>
        <p className="mt-1 text-base" data-testid="sprints-automatic">
          {automatic} of {set.skills.length} automatic{best !== undefined && ` · Best ${best} right`}
        </p>
      </div>
      <ul className="-my-3">
        {slowestFirst(set.skills, record.times).map(s => (
          <SkillRow key={s.id} name={s.name} formulas={skillFormulas(s)} times={record.times[s.id]} />
        ))}
      </ul>
      <PopupFoot>
        <Button
          variant="edge"
          className="w-full"
          role="switch"
          aria-checked={record.clock}
          aria-label="90-second clock"
          data-sound={record.clock ? 'toggleOff' : 'toggleOn'}
          onClick={() => onClock(!record.clock)}
        >
          {record.clock ? '90 seconds' : 'No clock'}
        </Button>
        <Button size="main" className="w-full" onClick={() => navigate(sprintUrl(topic, set.id))}>Start sprint</Button>
      </PopupFoot>
    </Popup>
  )
}
