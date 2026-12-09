import { useNavigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

// ── No-exam / loading placeholders ────────────────────────────────────────────

export function ActiveExamCardLoading() {
  return (
    <Card className="border-0">
      <CardContent className="flex items-center justify-center py-10">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </CardContent>
    </Card>
  )
}

/**
 * The dashboard with nothing on it.
 *
 * Three different situations used to land here under one message ("No active
 * exam yet"), which is why "I added an exam and nothing happened" was so hard
 * to act on: the exam list failed to load, or the exams the learner *has*
 * marked in progress have no material in the vault, or they genuinely haven't
 * added one. Say which.
 */
export function ActiveExamCardEmpty({ onChooseExam, unsupportedExams = [], loadError }: {
  onChooseExam?: () => void
  /** Exams marked in progress that have no syllabus page, so can't be shown. */
  unsupportedExams?: string[]
  /** Set when the exam syllabi couldn't be loaded at all. */
  loadError?: string | null
}) {
  const navigate = useNavigate()
  const choose = () => onChooseExam ? onChooseExam() : navigate('/settings#exams')

  if (loadError) {
    return (
      <Card className="border-0">
        <CardContent className="py-8 text-center space-y-3">
          <p className="text-sm font-medium">Couldn&apos;t load the exam list.</p>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Your progress is saved. The syllabus pages didn&apos;t load, and reloading usually
            fixes it.
          </p>
          <Button onClick={() => window.location.reload()}>Reload</Button>
        </CardContent>
      </Card>
    )
  }

  if (unsupportedExams.length > 0) {
    return (
      <Card className="border-0">
        <CardContent className="py-8 text-center space-y-3">
          <p className="text-sm font-medium">
            No study material for {unsupportedExams.join(', ')} yet.
          </p>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            {unsupportedExams.length === 1 ? "It's" : "They're"} still on your credential track.
            Add an exam that has study material to start studying.
          </p>
          <Button onClick={choose}>Add exam</Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-0">
      <CardContent className="py-8 text-center space-y-3">
        <p className="text-sm font-medium">Add the exam you&apos;re studying for.</p>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          The dashboard fills in once you add one.
        </p>
        <Button onClick={choose}>Add exam</Button>
      </CardContent>
    </Card>
  )
}
