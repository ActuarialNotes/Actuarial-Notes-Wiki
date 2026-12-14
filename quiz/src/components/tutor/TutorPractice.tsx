import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { ANSWER_SOLID } from '@/lib/answerState'
import { OUTLINE_TILE } from '@/components/ui/OutlineCard'
import { MarkdownText, READING_MD_CLASS } from '@/components/MarkdownText'
import { ExaminerReportCard, SampleAnswerCards } from '@/components/AnswerReference'
import { SelfGradeButtons } from '@/components/SelfGradeButtons'
import { useSoundEffects } from '@/hooks/useSoundEffects'
import type { SelfGrade } from '@/lib/parser'
import type { Confidence } from '@/lib/tutor/memory'
import { PART_KIND_LABEL, type TutorItem } from '@/lib/tutor/items'
import { conceptNotes } from '@/lib/tutor/examinerNotes'
import { REASON_LABEL, REASON_LINE, formatMinutes } from '@/lib/tutor/copy'
import type { StepReason } from '@/lib/tutor/scheduler'
import { FIX_LEAD_MS } from '@/lib/soundConfig'

// The practice card (docs/tutor.md §5.3): the quiz's own furniture, so a part
// looks the same wherever it is answered. Write it, say how sure you are —
// before the reveal, because a judgement made after seeing the answer measures
// nothing — reveal the examiners' answer and report, mark it, and on a miss
// see where candidates lose points on the concept. The mark can be changed
// until Next: it is recorded then (or if the card is closed half-way), so a
// slip of the finger doesn't stand in the record.

const CONFIDENCE: { value: Confidence; label: string }[] = [
  { value: 'sure', label: 'Sure' },
  { value: 'unsure', label: 'Unsure' },
  { value: 'guess', label: 'Guessing' },
]

interface Props {
  item: TutorItem
  concept: string
  reason: StepReason
  /** Every item on the concept — where its examiners' notes come from. */
  conceptItems: readonly TutorItem[]
  onGraded: (grade: SelfGrade, confidence: Confidence | null, answer: string, seconds: number) => void
  onNext: () => void
  onRead: (concept: string) => void
}

export function TutorPractice({ item, concept, reason, conceptItems, onGraded, onNext, onRead }: Props) {
  const { play } = useSoundEffects()
  const shownAt = useRef(Date.now())
  const [scratch, setScratch] = useState('')
  const [choice, setChoice] = useState<string | null>(null)
  const [confidence, setConfidence] = useState<Confidence | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [grade, setGrade] = useState<SelfGrade | null>(null)
  const choosing = item.options.length > 0
  const notes = useMemo(() => conceptNotes(conceptItems, 4), [conceptItems])

  // The latest answer, read by the record on Next and on the way out.
  const latest = useRef({ grade, confidence, answer: '', committed: false })
  latest.current = { ...latest.current, grade, confidence, answer: choosing ? choice ?? '' : scratch }
  const record = useRef(() => {})
  record.current = () => {
    const l = latest.current
    if (l.committed || !l.grade) return
    l.committed = true
    onGraded(l.grade, l.confidence, l.answer, Math.round((Date.now() - shownAt.current) / 1000))
  }
  useEffect(() => () => record.current(), [])

  // The right-answer chime; a miss stays silent (docs/sound-design.md). A Full
  // pressed by hand rings the answer in red pen first (SelfGradeButtons'
  // `gradeFull`), so the chime waits for the pen to lift, as after `fix`.
  function mark(g: SelfGrade, pressed = false) {
    if (g === 'correct' && grade !== 'correct') {
      if (pressed) window.setTimeout(() => play('correct'), FIX_LEAD_MS)
      else play('correct')
    }
    setGrade(g)
  }

  function reveal() {
    setRevealed(true)
    if (choosing && choice) mark(choice === item.answerKey ? 'correct' : 'incorrect')
  }

  function next() {
    record.current()
    onNext()
  }

  const canReveal = confidence !== null && (!choosing || choice !== null)

  return (
    <article className="space-y-4" aria-label={`Practice: ${concept}`}>
      <header className="space-y-1">
        <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
          <span className="rounded-full border border-foreground px-2 py-0.5 font-semibold text-foreground">{REASON_LABEL[reason]}</span>
          <span className="text-foreground">
            {PART_KIND_LABEL[item.kind]} · {item.points} {item.points === 1 ? 'point' : 'points'} · {formatMinutes(item.minutes)}
            {item.sitting ? ` · ${item.sitting}${item.partLabel ? `, part ${item.partLabel}` : ''}` : ''}
          </span>
        </div>
        <h3 className="text-[17px] font-bold leading-snug">{concept}</h3>
        <p className="text-[15px] text-foreground">{REASON_LINE[reason]}</p>
      </header>

      {item.preamble && (
        <div className={cn(OUTLINE_TILE, 'p-3 text-[15px] overflow-x-auto')}>
          <MarkdownText className={READING_MD_CLASS}>{item.preamble}</MarkdownText>
        </div>
      )}
      <MarkdownText className={READING_MD_CLASS}>{item.prompt}</MarkdownText>

      {choosing ? (
        <div className="space-y-2" role="radiogroup" aria-label="Answer choices">
          {item.options.map(o => {
            const picked = choice === o.key
            const right = revealed && o.key === item.answerKey
            const wrong = revealed && picked && o.key !== item.answerKey
            return (
              <button
                key={o.key}
                type="button"
                role="radio"
                aria-checked={picked}
                disabled={revealed}
                onClick={() => setChoice(o.key)}
                className={cn(
                  'flex min-h-12 w-full items-start gap-2.5 rounded-[14px] border-[1.5px] px-3.5 py-2.5 text-left text-[15px] transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  right ? cn('border-transparent font-semibold', ANSWER_SOLID.correct)
                    : wrong ? 'border-answer-incorrect'
                      : picked ? 'border-foreground bg-foreground font-semibold text-ground'
                        : revealed ? 'border-border' : 'border-border hover:border-foreground',
                )}
              >
                <span className="font-semibold">{o.key}</span>
                <MarkdownText inline>{o.text}</MarkdownText>
              </button>
            )
          })}
        </div>
      ) : (
        <div className="space-y-1.5">
          <label htmlFor={`tutor-scratch-${item.id}`} className="text-[15px] font-medium text-foreground">
            Type your answer, or work it on paper. Nothing reads it but you.
          </label>
          <textarea
            id={`tutor-scratch-${item.id}`}
            value={scratch}
            onChange={e => setScratch(e.target.value)}
            disabled={revealed}
            rows={4}
            className="w-full resize-y rounded-[14px] border-[1.5px] border-foreground bg-ground px-3 py-2 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-70"
          />
        </div>
      )}

      {!revealed && (
        <div className="space-y-2">
          <p className="text-[15px] font-semibold">How sure are you?</p>
          <div role="radiogroup" aria-label="How sure are you?" className="grid grid-cols-3 gap-1 rounded-full border-[1.5px] border-foreground p-1">
            {CONFIDENCE.map(c => (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={confidence === c.value}
                onClick={() => setConfidence(c.value)}
                className={cn(
                  'h-10 rounded-full text-[15px] font-semibold transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  confidence === c.value ? 'bg-foreground text-ground' : 'text-foreground hover:bg-foreground/5',
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
          <Button size="main" className="w-full" disabled={!canReveal} onClick={reveal}>
            {choosing ? 'Check' : 'Reveal the answer'}
          </Button>
        </div>
      )}

      {revealed && (
        <div className="space-y-3">
          {!choosing && item.answerKey && (
            <p className="text-[15px]"><span className="font-semibold">Answer: </span><MarkdownText inline>{item.answerKey}</MarkdownText></p>
          )}
          {item.sampleAnswer && <SampleAnswerCards markdown={item.sampleAnswer} />}
          {item.examinerReport && <ExaminerReportCard markdown={item.examinerReport} />}

          {!choosing && (
            <SelfGradeButtons
              value={grade}
              onChange={g => mark(g, true)}
              prompt={grade ? 'Marked. You can change it until you go on.' : 'Mark it against the sample answer'}
            />
          )}

          {grade && grade !== 'correct' && notes.length > 0 && (
            <section className={cn(OUTLINE_TILE, 'space-y-2 p-3')} aria-label="Where candidates lose points">
              <h4 className="text-[15px] font-bold">Where candidates lose points on {concept}</h4>
              <ul className="space-y-2">
                {notes.map(n => (
                  <li key={`${n.itemId}:${n.text.slice(0, 24)}`} className="text-[15px]">
                    <MarkdownText className="text-[15px] leading-relaxed text-foreground">{n.text}</MarkdownText>
                    {n.sitting && (
                      <span className="text-[13px] text-foreground">
                        Examiners’ report, {n.sitting}{n.partLabel ? `, part ${n.partLabel}` : ''}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {grade && (
            <div className="flex gap-2">
              {grade !== 'correct' && (
                <Button variant="edge" className="flex-1" onClick={() => onRead(concept)}>
                  <BookOpen className="h-4 w-4" /> Read the page
                </Button>
              )}
              <Button className="flex-1" onClick={next}>Next</Button>
            </div>
          )}
        </div>
      )}
    </article>
  )
}
