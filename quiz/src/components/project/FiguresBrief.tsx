// A figures project's brief (an Exam P, FM or MAS-I project), laid out as a
// Community Project's is (`FoldedBrief`): the question it asks, where the
// attempt stands, then Ask, Background, Scope, Data and Deliverables as folded
// cards. Ask is the email that asks for the work, with the files attached, and
// Background is the colleagues' replies. Ask is open the first time. With no
// attempt it is only being read (`/project/brief/<case id>`): no date, no
// standing, no files to open.

import { BookOpenText, Crosshair, Database, FileText, Send, type LucideIcon } from 'lucide-react'
import { ConceptChips, SectionLabel } from '@/components/team/TeamParts'
import { IconTile } from '@/components/team/TeamMedia'
import { useTeamFigures } from '@/components/team/teamPictures'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD, OUTLINE_ROW_RULE } from '@/components/ui/OutlineCard'
import type { FigureUnit, ProjectCase } from '@/data/pcpaProjects'
import type { AttemptView } from '@/lib/attemptViews'
import { senderParts, weightTally, weightsKey } from '@/lib/briefWeights'
import { scoreLine } from '@/lib/figureGrade'
import { figuresFilled, figuresTasks, nextFiguresTask } from '@/lib/figuresTasks'
import type { ProjectAttempt } from '@/lib/pcpaAttempt'
import { projectFigure } from '@/lib/teamMedia'
import { cn } from '@/lib/utils'
import { EmailMessage, EmailReply } from './BriefPapers'
import { Attachments, DataFiles } from './FiguresData'
import { FoldedBrief, type FoldSpec } from './FoldedBrief'
import { LeadCard, StandingRow, UpNextRow } from './ProjectParts'
import { useBriefWeights } from './useBriefWeights'

type Section = 'ask' | 'background' | 'scope' | 'data' | 'deliverables'

const ICONS: Record<Section, LucideIcon> = {
  ask: FileText,
  background: BookOpenText,
  scope: Crosshair,
  data: Database,
  deliverables: Send,
}

const UNIT_WORDS: Record<FigureUnit, string> = {
  probability: 'A probability',
  dollars: 'In dollars',
  rate: 'A rate',
  years: 'In years',
  number: 'A number',
}

const plural = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`

export function FiguresBrief({ projectCase, attempt = null, section = null, onOpen, onOpenTask, onOpenFile }: {
  projectCase: ProjectCase
  attempt?: ProjectAttempt | null
  /** A part to open on. */
  section?: string | null
  onOpen?: (view: AttemptView) => void
  /** Opens a task in Tasks. */
  onOpenTask?: (id: string) => void
  onOpenFile?: (path: string) => void
}) {
  const key = weightsKey(projectCase.id, attempt?.id)
  const { memo, stakeholders, scope, dictionary, questions } = projectCase
  const concepts = projectCase.concepts ?? []
  const [weights, weigh] = useBriefWeights(key, stakeholders.length)
  const pictures = useTeamFigures()
  const figures = questions.filter(q => q.figure)
  const { first } = senderParts(memo.from)

  const sections: FoldSpec<Section>[] = [
    { id: 'ask', title: 'Ask', summary: `Email from ${memo.from}` },
    { id: 'background', title: 'Background', summary: `${plural(stakeholders.length, 'note')} from colleagues · ${weightTally(weights, stakeholders.length)}` },
    { id: 'scope', title: 'Scope', summary: 'The rules for working out the figures' },
    { id: 'data', title: 'Data', summary: dictionary.map(d => d.file).join(' · ') },
    { id: 'deliverables', title: 'Deliverables', summary: `${plural(figures.length, 'figure')} and a note to ${first}` },
  ]

  const standing = () => {
    if (!attempt || !onOpen || !onOpenTask) return null
    if (attempt.submittedAt !== null) {
      return (
        <UpNextRow
          title="Delivered"
          detail={attempt.grade ? `${scoreLine(attempt.grade.figures)} · See the results` : 'See the results'}
          label="Delivered. See the results"
          onClick={() => onOpen('results')}
          testId="project-next"
        />
      )
    }
    const next = nextFiguresTask(figuresTasks(attempt, projectCase, Object.keys(weights).length))
    const filled = figuresFilled(attempt, projectCase)
    const waiting = figures.filter(q => !(attempt.answers[q.id] ?? '').trim())
    return (
      <>
        {next && <UpNextRow title={next.title} detail="Up next" label={`Up next: ${next.title}. Open it in Tasks`} onClick={() => onOpenTask(next.id)} testId="project-next" />}
        <StandingRow
          icon={<IconTile icon="target" size="sm" />}
          title="Figures"
          value={`${filled.done} of ${filled.total} entered`}
          body={waiting.length ? `Still to enter: ${waiting.map(q => q.prompt).join('; ')}` : 'You’ve entered every figure.'}
          onClick={() => onOpen('submit')}
          testId="project-row-figures"
        />
      </>
    )
  }

  const body = (id: Section) => {
    switch (id) {
      case 'ask':
        return <EmailMessage projectCase={projectCase} date={attempt?.startedAt} attachments={<Attachments projectCase={projectCase} onOpenFile={onOpenFile} />} />
      case 'background':
        return (
          <>
            <p>
              Mark each note Relevant or Doubtful. Not everything your colleagues say is true.{' '}
              <b data-testid="brief-tally">{weightTally(weights, stakeholders.length)}</b>
            </p>
            <ol className="flex flex-col">
              {stakeholders.map((s, i) => (
                <EmailReply key={i} from={s.from} role={s.role} note={s.note} weight={weights[i]} onWeigh={w => weigh(i, w)} />
              ))}
            </ol>
          </>
        )
      case 'scope':
        return (
          <>
            <ol className="list-decimal space-y-2 pl-5">
              {scope.map(s => <li key={s}>{s}</li>)}
            </ol>
            {concepts.length > 0 && (
              <div className="flex flex-col gap-2.5">
                <SectionLabel>Draws on</SectionLabel>
                <ConceptChips names={concepts} />
              </div>
            )}
          </>
        )
      case 'data':
        return (
          <>
            <DataFiles projectCase={projectCase} onOpenFile={onOpenFile} />
            {!attempt && <p>The company and its data are made up.</p>}
            {onOpen && <Button variant="edge" size="sm" className="self-start" onClick={() => onOpen('data')}>Open Data</Button>}
          </>
        )
      case 'deliverables':
        return (
          <>
            <ul className={cn(OUTLINE_CARD, 'px-4')}>
              {questions.map(q => (
                <li key={q.id} className={cn(OUTLINE_ROW_RULE, 'flex min-h-14 items-center gap-3 py-2.5')} data-testid="project-deliverable">
                  <IconTile icon={q.figure ? 'target' : 'report'} />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="font-semibold leading-snug">{q.figure ? q.prompt : `A note to ${first}`}</span>
                    <span className="text-[13px] leading-snug">{q.figure ? UNIT_WORDS[q.figure.unit] : 'A few sentences on what the figures mean and what you did about the data'}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p>
              You’ll see which figures are right and, for a common mistake, what went wrong. Small rounding differences
              still count as right. Your note isn’t scored. You compare it with what a strong note does.
            </p>
            {onOpen && attempt?.submittedAt === null && (
              <Button variant="edge" size="sm" className="self-start" onClick={() => onOpen('submit')}>Open Deliver</Button>
            )}
          </>
        )
    }
  }

  const at = standing()
  return (
    <FoldedBrief
      id={`figures:${key}`}
      sections={sections}
      icons={ICONS}
      testId="project-brief"
      startOpen={['ask']}
      openOn={section}
      body={body}
      lead={() => (
        <>
          <h1 className="sr-only">{projectCase.title}</h1>
          <LeadCard label="The question" lines={[projectCase.question]} concept={projectFigure(concepts, pictures, projectCase.title)?.concept} concepts={concepts} testId="project-lead" />
          {at && <div className={cn(OUTLINE_CARD, 'px-4')} data-testid="project-standing">{at}</div>}
        </>
      )}
    />
  )
}
