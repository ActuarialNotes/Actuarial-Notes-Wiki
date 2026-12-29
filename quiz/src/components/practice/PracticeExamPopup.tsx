// The Practice Exam card's popup (Practice's home, pages/PracticeHome.tsx): a
// paper drawn from the whole bank of the exam in focus, in the real paper's
// shape. It is mounted only while open, so the home never fetches the bank
// until the reader asks for an exam.

import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useExamQuestions } from '@/hooks/useAllQuestions'
import { useQuizBuilderSettings } from '@/hooks/useQuizBuilderSettings'
import { PRACTICE_EXAM_LABEL, practiceExamQuestions } from '@/lib/pastExams'
import { rowDuration } from '@/lib/practiceHome'
import { builderPool, quizLaunchUrl } from '@/lib/quizBuilder'
import { formatPace, paceForExam, practiceExamSeconds } from '@/lib/quizTiming'
import { PaperPopup } from './PaperPopup'

export function PracticeExamPopup({
  topic,
  examLabel,
  expected,
  onClose,
}: {
  /** The exam's bank label, as the quiz builder names it. */
  topic: string
  examLabel: string
  /** The size the card printed, shown until the bank has loaded. */
  expected: number
  onClose: () => void
}) {
  const navigate = useNavigate()
  const settings = useQuizBuilderSettings('mock-exam')
  const { questions, loading } = useExamQuestions(topic)
  const pool = useMemo(
    () => builderPool({
      questions, topic, source: 'custom', sitting: null, concept: '', concepts: [], todaysPlanPool: null, mode: 'mock-exam',
    }),
    [questions, topic],
  )
  const count = loading ? expected : Math.min(practiceExamQuestions(topic), pool.length)
  const seconds = practiceExamSeconds(topic, count)
  const pace = paceForExam(topic)

  return (
    <PaperPopup
      title={PRACTICE_EXAM_LABEL}
      questionCount={count}
      duration={seconds === null ? null : rowDuration(seconds)}
      note={count > 0
        ? `Drawn from the whole ${examLabel} bank, in the real paper's shape and mix of difficulty.`
        : 'This exam has no questions to draw a Practice Exam from yet.'}
      settings={settings}
      timedPace={pace ? formatPace(pace) : undefined}
      canStart={!loading && count > 0}
      onStart={() => navigate(quizLaunchUrl(
        { kind: 'exam', exam: topic, concepts: [], levels: null, count },
        { mode: 'mock-exam', reveal: settings.reveal, links: settings.conceptLinks ? '1' : '0', timed: settings.timed },
      ))}
      onClose={onClose}
    />
  )
}
