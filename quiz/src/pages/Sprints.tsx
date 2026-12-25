import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { PracticeHeader } from '@/components/practice/PracticeHeader'
import { SkillRow } from '@/components/sprint/SprintParts'
import { Button } from '@/components/ui/button'
import { GROUND } from '@/components/ui/OutlineCard'
import { Popup, PopupFoot, PopupTitle } from '@/components/ui/Popup'
import { StickyFoot } from '@/components/ui/StickyFoot'
import { TickBox } from '@/components/ui/TickBox'
import { SPRINT_SKILLS } from '@/data/sprintSkills'
import { usePageLabel } from '@/hooks/useBack'
import { useConceptLevels } from '@/hooks/useConceptLevels'
import { useQuizExamScreen } from '@/hooks/useQuizExamScreen'
import { levelNumber } from '@/lib/mastery'
import { quizExamFor } from '@/lib/quizBuilder'
import { AUTOMATIC_SECONDS, chosenSkills, isAutomatic, MIN_SKILLS, slowestFirst, toggleSkill } from '@/lib/sprint'
import { loadSprints, saveSprints, SPRINT_EXAMS, SPRINT_PATH, type SprintRecord } from '@/lib/sprintStore'
import { cn } from '@/lib/utils'

// Sprints (docs/sprints.md), opened from Practice's Sprints card: the skills
// of the exam in focus, slowest first, each against the five-second line, and
// Start sprint, which opens the sprint itself (pages/Sprint.tsx).

export default function Sprints() {
  const { topic, focusLoading, focusWithoutBank } = useQuizExamScreen()
  const exam = topic ? quizExamFor(topic) : undefined
  usePageLabel('Sprints')

  if (!topic && focusLoading) return null
  if (!topic && !focusWithoutBank) return <Navigate to="/" replace />
  if (!exam || !SPRINT_SKILLS[exam.progressKey]) {
    return (
      <div className={cn(GROUND, 'min-h-full')}>
        <div className="mx-auto w-full max-w-xl px-5 pb-24 pt-3 lg:pt-8">
          <PracticeHeader title="Sprints" />
          <p className="mt-5 text-base">Sprints cover Exams {SPRINT_EXAMS.join(' and ')} so far.</p>
        </div>
      </div>
    )
  }
  return <Setup key={exam.progressKey} exam={exam.progressKey} topic={topic} />
}

function Setup({ exam, topic }: { exam: string; topic: string }) {
  const navigate = useNavigate()
  const { levelOf } = useConceptLevels()
  const skills = SPRINT_SKILLS[exam]!
  const [record, setRecord] = useState(() => loadSprints(exam))
  const [choosing, setChoosing] = useState(false)

  const pool = useMemo(
    () => chosenSkills(skills, record.skills, concept => levelNumber(levelOf(concept)) >= 1),
    [skills, record.skills, levelOf],
  )
  const on = pool.map(s => s.id)
  const automatic = pool.filter(s => isAutomatic(record.times[s.id])).length
  const timed = pool.some(s => record.times[s.id]?.right.length)

  function change(next: Partial<SprintRecord>) {
    const changed = { ...record, ...next }
    setRecord(changed)
    saveSprints(exam, changed)
  }

  return (
    <div className={cn(GROUND, 'flex min-h-[calc(100dvh_-_var(--place-bar-height,0px))] flex-col')} data-testid="sprints">
      <div className="mx-auto w-full max-w-xl flex-1 px-5 pb-8 pt-3 lg:pt-8">
        <PracticeHeader title="Sprints" />
        <p className="mt-5 text-[28px] font-bold tracking-tight" data-testid="sprints-automatic">
          {automatic} of {pool.length} automatic
        </p>
        <p className="mt-1.5 text-base">
          One-step calculations, done in your head. A skill is automatic when your last five answers are right
          and take you {AUTOMATIC_SECONDS} seconds or less.
        </p>
        <ul className="mt-3">
          {slowestFirst(pool, record.times).map(s => <SkillRow key={s.id} name={s.concept} times={record.times[s.id]} />)}
        </ul>
        <p className="mt-3 text-sm">
          {timed && <>The line marks {AUTOMATIC_SECONDS} seconds. </>}Your times are kept in this browser.
        </p>
      </div>

      <StickyFoot innerClassName="max-w-[33.5rem]">
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="edge" aria-haspopup="dialog" onClick={() => setChoosing(true)}>{pool.length} skills</Button>
          <Button
            variant="edge"
            role="switch"
            aria-checked={record.clock}
            aria-label="90-second clock"
            data-sound={record.clock ? 'toggleOff' : 'toggleOn'}
            onClick={() => change({ clock: !record.clock })}
          >
            {record.clock ? '90 seconds' : 'No clock'}
          </Button>
        </div>
        <Button
          size="main"
          className="w-full"
          onClick={() => navigate(`${SPRINT_PATH}?topic=${encodeURIComponent(topic)}`, { state: { skills: on } })}
        >
          Start sprint
        </Button>
      </StickyFoot>

      {choosing && (
        <Popup onClose={() => setChoosing(false)} labelledBy="sprint-skills-title">
          <PopupTitle id="sprint-skills-title">Skills</PopupTitle>
          <div>
            {skills.map(s => {
              const ticked = on.includes(s.id)
              return (
                <button
                  key={s.id}
                  type="button"
                  role="checkbox"
                  aria-checked={ticked}
                  data-sound="tick"
                  onClick={() => change({ skills: toggleSkill(on, s.id) })}
                  className="flex min-h-[52px] w-full items-center gap-3.5 border-b border-border py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                >
                  <TickBox state={ticked ? 'all' : 'none'} />
                  <span className="min-w-0 flex-1 text-base font-medium leading-snug">{s.concept}</span>
                </button>
              )
            })}
          </div>
          {pool.length === MIN_SKILLS && <p className="text-[15px]">A sprint needs at least {MIN_SKILLS} skills.</p>}
          <PopupFoot>
            <Button size="main" className="w-full" onClick={() => setChoosing(false)}>Done</Button>
          </PopupFoot>
        </Popup>
      )}
    </div>
  )
}
