import { blankKeys, readMatches, type Question, type Part } from '@/lib/parser'
import { MarkdownText, QUESTION_MD_CLASS } from '@/components/MarkdownText'
import { ExplanationPanel } from '@/components/ExplanationPanel'
import { WikiContent } from '@/components/WikiContent'
import { readingStem } from '@/lib/fillBlanks'

// A fill-in question's answers, one a blank, in order.
function BlankAnswers({ answerKey }: { answerKey: string }) {
  return (
    <div className="rounded-lg bg-green-50 dark:bg-green-950 px-4 py-3 text-sm">
      <span className="text-muted-foreground">Correct answers: </span>
      {blankKeys(answerKey).map((key, i) => (
        <span key={i} className="mr-3 font-semibold text-foreground">
          <span className="text-muted-foreground font-normal">{i + 1}.</span> {key}
        </span>
      ))}
    </div>
  )
}

// A matching's answer, each item's letter in item order.
function MatchAnswers({ answerKey }: { answerKey: string }) {
  return (
    <div className="rounded-lg bg-green-50 dark:bg-green-950 px-4 py-3 text-sm">
      <span className="text-muted-foreground">Correct matches: </span>
      {Object.entries(readMatches(answerKey)).map(([n, letter]) => (
        <span key={n} className="mr-3 font-semibold text-foreground">
          <span className="text-muted-foreground font-normal">{n}.</span> {letter}
        </span>
      ))}
    </div>
  )
}

// One part of a multi-part question, rendered read-only with its correct answer.
function PartReveal({ part }: { part: Part }) {
  const isEssay = part.answer === ''
  return (
    <div className="rounded-md border border-border p-3 space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Part {part.label.toUpperCase()}
        {part.points > 0 && (
          <span className="ml-1 font-normal">({part.points} pt{part.points !== 1 ? 's' : ''})</span>
        )}
      </p>

      {part.stem && <MarkdownText className={QUESTION_MD_CLASS}>{readingStem(part.stem, part.items)}</MarkdownText>}

      {part.type === 'fill-in' ? (
        <BlankAnswers answerKey={part.answer} />
      ) : part.type === 'matching' ? (
        <>
          <div className="space-y-1">
            {part.options.map(opt => (
              <div key={opt.key} className="flex gap-2 text-sm px-2 py-1">
                <span className="font-medium text-muted-foreground shrink-0">{opt.key})</span>
                <span><MarkdownText inline>{opt.text}</MarkdownText></span>
              </div>
            ))}
          </div>
          <MatchAnswers answerKey={part.answer} />
        </>
      ) : part.type !== 'free-entry' ? (
        <div className="space-y-1">
          {part.options.map(opt => {
            // A multiple selection's key is every right letter ("ACE").
            const isCorrect = part.type === 'multiple-select' ? part.answer.includes(opt.key) : opt.key === part.answer
            return (
              <div
                key={opt.key}
                className={`flex gap-2 text-sm rounded px-2 py-1 ${
                  isCorrect ? 'bg-green-100 dark:bg-green-900/50 text-green-900 dark:text-green-200 font-medium' : ''
                }`}
              >
                <span className="font-medium text-muted-foreground shrink-0">{opt.key})</span>
                <span><MarkdownText inline>{opt.text}</MarkdownText></span>
              </div>
            )
          })}
        </div>
      ) : !isEssay ? (
        <p className="text-sm">
          <span className="text-muted-foreground">Answer: </span>
          <span className="font-semibold text-foreground"><MarkdownText inline>{part.answer}</MarkdownText></span>
        </p>
      ) : null}

      {part.explanation && (
        <div className="space-y-1">
          {isEssay && (
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Sample Answer</p>
          )}
          <MarkdownText className={QUESTION_MD_CLASS}>{part.explanation}</MarkdownText>
        </div>
      )}

      {part.examiner_report && (
        <div className="space-y-1.5 border-t border-foreground/10 pt-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Examiner&apos;s Report
          </p>
          <MarkdownText className={QUESTION_MD_CLASS}>{part.examiner_report}</MarkdownText>
        </div>
      )}
    </div>
  )
}

// Read-only answer reveal used by the question browsers (Search page + quiz
// floating search + concept modal). Handles every question type: multiple-choice
// (explanation only — the row itself highlights the correct option), free-entry
// (the correct answer value + explanation), and multi-part (per-part answers).
export function QuestionAnswerReveal({ question }: { question: Question }) {
  // ── multi-part ────────────────────────────────────────────────────────────
  if (question.type === 'multi-part') {
    const parts = question.parts ?? []
    return (
      <div className="rounded-lg p-4 mt-4 space-y-3 bg-green-50 dark:bg-green-950">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="text-lg">✓</span>
          <span className="font-semibold text-green-800 dark:text-green-300">Sample Answer</span>
        </div>

        {parts.map(part => <PartReveal key={part.label} part={part} />)}

        {question.wiki_link.length > 0 && (
          <div className="space-y-2 pt-1">
            {question.wiki_link.map(link => (
              <WikiContent key={link} link={link} />
            ))}
          </div>
        )}
      </div>
    )
  }

  // ── fill in the blank, and matching ───────────────────────────────────────
  if (question.type === 'fill-in' || question.type === 'matching') {
    return (
      <div className="mt-4 space-y-2">
        {question.type === 'fill-in' ? <BlankAnswers answerKey={question.answer} /> : <MatchAnswers answerKey={question.answer} />}
        <ExplanationPanel
          explanation={question.explanation}
          wikiLinks={question.wiki_link}
          verification={question.verification}
          questionId={question.id}
          examinerReport={question.examiner_report}
        />
      </div>
    )
  }

  // ── free-entry ────────────────────────────────────────────────────────────
  if (question.type === 'free-entry') {
    return (
      <div className="mt-4 space-y-2">
        {question.answer && (
          <div className="rounded-lg bg-green-50 dark:bg-green-950 px-4 py-3 text-sm">
            <span className="text-muted-foreground">Correct answer: </span>
            <span className="font-semibold text-foreground"><MarkdownText inline>{question.answer}</MarkdownText></span>
          </div>
        )}
        <ExplanationPanel
          explanation={question.explanation}
          wikiLinks={question.wiki_link}
          verification={question.verification}
          questionId={question.id}
          examinerReport={question.examiner_report}
        />
      </div>
    )
  }

  // ── multiple-choice ───────────────────────────────────────────────────────
  return (
    <ExplanationPanel
      explanation={question.explanation}
      wikiLinks={question.wiki_link}
      verification={question.verification}
      questionId={question.id}
      examinerReport={question.examiner_report}
    />
  )
}
