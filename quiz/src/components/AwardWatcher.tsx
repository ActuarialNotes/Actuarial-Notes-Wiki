import { useEffect } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useExamProgress } from '@/contexts/examProgress'
import { passedExam } from '@/lib/awards'
import { grantAward } from '@/lib/awardGrant'

/**
 * Grants **Ultimate Loss** when an exam is marked as passed, from wherever it
 * was marked (the exam switcher can be opened on any page). Mounted once at
 * the app root. Fully Developed is granted by Today, which has the levels.
 */
export function AwardWatcher() {
  const { user } = useAuth()
  const { progress } = useExamProgress()
  const exam = passedExam(progress)
  const userId = user?.id
  useEffect(() => {
    if (userId && exam) void grantAward(userId, 'ultimate_loss', exam)
  }, [userId, exam])
  return null
}
