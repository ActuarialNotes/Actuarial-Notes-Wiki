import { MarkdownText } from '@/components/MarkdownText'
import { solutionSteps } from '@/lib/solutionSteps'
import { cn } from '@/lib/utils'

/**
 * A worked solution as numbered steps, cut where its own paragraphs break
 * (lib/solutionSteps.ts), with the paragraph naming the answer after them. A
 * solution that doesn't cut into steps is drawn whole. The vault's text is
 * never changed; only how it is laid out.
 */
export function SolutionSteps({ markdown, className }: { markdown: string; className?: string }) {
  const cut = solutionSteps(markdown)
  if (!cut) return <MarkdownText className={className}>{markdown}</MarkdownText>
  return (
    <>
      <ol className="solution-steps" aria-label="Solution">
        {cut.steps.map((step, i) => (
          <li key={i} className="solution-step">
            <span aria-hidden="true" className="solution-step-number">{i + 1}</span>
            <div className="min-w-0 flex-1">
              {step.title && <MarkdownText inline className="solution-step-title">{step.title}</MarkdownText>}
              {step.body && <MarkdownText className={className}>{step.body}</MarkdownText>}
            </div>
          </li>
        ))}
      </ol>
      {cut.conclusion && (
        <MarkdownText className={cn(className, 'solution-conclusion')}>{cut.conclusion}</MarkdownText>
      )}
    </>
  )
}
