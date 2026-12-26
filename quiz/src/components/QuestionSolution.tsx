// A question's answer for a reader who asked to see it without answering: on
// the question's own page (pages/wiki/WikiQuestion.tsx) and under its row in a
// list of questions (components/search/QuestionRow.tsx).

import { SolutionSteps } from '@/components/SolutionSteps'
import { SolutionCalculator } from '@/components/SolutionCalculator'
import { ExaminerReportCard, SampleAnswerCards } from '@/components/AnswerReference'
import { MarkdownText, READING_MD_CLASS } from '@/components/MarkdownText'
import { answerKeyLines, isSampleAnswerKey } from '@/lib/answerKey'
import type { Part, Question } from '@/lib/parser'
import { cn } from '@/lib/utils'

/**
 * The key, the worked solution and the examiners' report, part by part.
 * Neutral: there is no verdict, because nothing was answered.
 */
export function QuestionSolution({ question, className }: { question: Question; className?: string }) {
  const parts = question.parts ?? []
  return (
    <section aria-label="Solution" className={cn('min-w-0 space-y-4 overflow-x-auto rounded-lg bg-muted/40 p-4', className)}>
      {parts.length === 0 ? (
        <>
          <AnswerKey source={question} />
          {question.explanation && <div data-math-scope><SolutionSteps markdown={question.explanation} className={READING_MD_CLASS} /></div>}
          <SolutionCalculator question={question} />
          {question.examiner_report && <ExaminerReportCard markdown={question.examiner_report} />}
        </>
      ) : parts.map(part => (
        <div key={part.label} className="space-y-2">
          <h2 className="text-sm font-semibold">Part {part.label}</h2>
          <AnswerKey source={part} />
          {part.explanation && (part.answer
            ? <div data-math-scope><SolutionSteps markdown={part.explanation} className={READING_MD_CLASS} /></div>
            : <SampleAnswerCards markdown={part.explanation} />)}
          {part.examiner_report && <ExaminerReportCard markdown={part.examiner_report} />}
        </div>
      ))}
    </section>
  )
}

/**
 * A key: the option's letter and text, a figure, each blank or match on a line
 * (lib/answerKey.ts). When the bank keeps a written part's sample answer in its
 * key, as CAS parts do, the sample answer in the cards the quiz shows it in.
 */
function AnswerKey({ source }: { source: Question | Part }) {
  if (!source.answer) return null
  if (isSampleAnswerKey(source.answer)) return <SampleAnswerCards markdown={source.answer} />
  const lines = answerKeyLines(source)
  if (lines.length === 0) return null
  if (lines.length === 1) {
    return (
      <p className="text-sm text-muted-foreground" data-testid="answer-key">
        Answer: <MarkdownText inline className="font-semibold text-foreground">{lines[0]!}</MarkdownText>
      </p>
    )
  }
  return (
    <div className="text-sm text-muted-foreground" data-testid="answer-key">
      Answer:
      <ul className="mt-1 flex flex-col gap-1">
        {lines.map(line => (
          <li key={line}><MarkdownText inline className="font-semibold text-foreground">{line}</MarkdownText></li>
        ))}
      </ul>
    </div>
  )
}
