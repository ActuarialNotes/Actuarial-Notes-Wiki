import { Button } from '@/components/ui/button'
import { Popup, PopupTitle } from '@/components/ui/Popup'

interface QuizSignInPromptProps {
  onSignIn: () => void
  onContinue: () => void
}

/**
 * Shown to a signed-out reader who opened today's quiz from the daily email,
 * once they start it: sign in so the answers count toward their plan, or go
 * on as a guest — the quiz works either way.
 */
export function QuizSignInPrompt({ onSignIn, onContinue }: QuizSignInPromptProps) {
  return (
    <Popup onClose={onContinue} labelledBy="quiz-sign-in-title" layer="z-50">
      <div className="space-y-1">
        <PopupTitle id="quiz-sign-in-title">Sign in to save your progress</PopupTitle>
        <p className="text-[15px]">
          Your answers will count toward today's plan. You can also take the quiz without an account.
        </p>
      </div>
      <div className="flex flex-col gap-2.5">
        <Button size="main" className="w-full" onClick={onSignIn}>
          Sign in
        </Button>
        <Button variant="edge" size="lg" className="w-full text-[17px]" onClick={onContinue}>
          Continue without signing in
        </Button>
      </div>
    </Popup>
  )
}
