import { useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { authErrorMessage } from '@/lib/authMessages'
import { supabase } from '@/lib/supabase'
import { identifyUser, trackLogin, trackSignup } from '@/lib/analytics'
import { holdFollowUps, playSound } from '@/lib/soundEngine'
import { useAuth } from '@/hooks/useAuth'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Notice } from '@/components/ui/Notice'
import { GROUND } from '@/components/ui/OutlineCard'

type Mode = 'signin' | 'signup'

interface LocationState {
  from?: string
  /** The state `from` had, so Upgrade comes back over the page it was opened on. */
  fromState?: unknown
  /** Open on the sign-up form (the guest save prompt's "Create an account"). */
  mode?: Mode
}

/** How long signing in's own cue covers the page move it makes. */
const SIGN_IN_COVERS_MS = 800

export default function Auth() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading } = useAuth()
  const [mode, setMode] = useState<Mode>(
    () => ((location.state as LocationState | null)?.mode === 'signup' ? 'signup' : 'signin'),
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [signupSuccess, setSignupSuccess] = useState(false)

  const searchParams = new URLSearchParams(location.search)
  const isPopup = searchParams.get('popup') === '1'
  const popupOrigin = searchParams.get('origin') ?? ''

  const returnTo = (location.state as LocationState)?.from ?? '/dashboard'
  const returnState = (location.state as LocationState | null)?.fromState

  useEffect(() => {
    if (loading) return

    if (isPopup && user && window.opener) {
      if (!popupOrigin) {
        // No trusted origin provided — refuse to broadcast session data.
        window.close()
        return
      }
      supabase.auth.getSession().then(({ data }) => {
        window.opener.postMessage({ type: 'SUPABASE_SESSION', session: data.session }, decodeURIComponent(popupOrigin))
        window.close()
      })
      return
    }

    if (!isPopup && user) {
      navigate(returnTo, { replace: true, state: returnState })
    }
  }, [user, loading, navigate, returnTo, returnState, isPopup, popupOrigin])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (mode === 'signup' && password !== confirmPassword) {
      setError('The two passwords don’t match. Type the same one in both boxes.')
      return
    }

    setSubmitting(true)
    try {
      if (mode === 'signin') {
        const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password })
        if (authError) throw authError
        // Identify before the event, so the login carries the account's user_id.
        identifyUser(data.user)
        trackLogin('password')
        // The key turned in the drawer's lock (`lockOpen`), and the page move
        // that follows doesn't need a cue of its own.
        playSound('lockOpen')
        holdFollowUps(SIGN_IN_COVERS_MS)
        // Let the useEffect above handle the transition: in popup mode it posts
        // the session to window.opener and closes; otherwise it navigates to returnTo.
      } else {
        const { error: authError } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
        })
        if (authError) throw authError
        trackSignup('password')
        setSignupSuccess(true)
      }
    } catch (err) {
      setError(authErrorMessage(err instanceof Error ? err.message : '', mode))
    } finally {
      setSubmitting(false)
    }
  }

  if (signupSuccess) {
    return (
      <AuthScreen
        title="Check your email"
        lead={
          <>
            We sent a confirmation link to <strong className="font-semibold">{email}</strong>. Click it to activate your
            account{isPopup ? ', then return here and sign in.' : '.'}
          </>
        }
      >
        {isPopup ? (
          <Button variant="edge" size="lg" className="w-full" onClick={() => window.close()}>
            Close
          </Button>
        ) : (
          <Button variant="edge" size="lg" className="w-full" onClick={() => { setSignupSuccess(false); setMode('signin') }}>
            Back to sign in
          </Button>
        )}
      </AuthScreen>
    )
  }

  const signingIn = mode === 'signin'

  return (
    <AuthScreen
      title={signingIn ? 'Sign in' : 'Create account'}
      lead={signingIn
        ? 'Sign in to keep your progress on every device.'
        : 'Create an account to keep your results on every device.'}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-[18px]">
        <Field id="email" label="Email">
          <input
            id="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoComplete="email"
            inputMode="email"
            className={FIELD}
          />
        </Field>

        <Field id="password" label="Password">
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete={signingIn ? 'current-password' : 'new-password'}
            minLength={8}
            className={FIELD}
          />
        </Field>

        {!signingIn && (
          <Field id="confirmPassword" label="Confirm password">
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              minLength={8}
              className={FIELD}
            />
          </Field>
        )}

        {error && (
          <Notice tone="alert" icon={AlertCircle} title={error} />
        )}

        <Button type="submit" size="main" className="mt-1.5 w-full" disabled={submitting}>
          {submitting ? 'Please wait…' : signingIn ? 'Sign in' : 'Create account'}
        </Button>
      </form>

      <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6">
        <p className="text-center text-[15px]">
          {signingIn ? 'Don’t have an account?' : 'Already have an account?'}
        </p>
        <Button
          type="button"
          variant="edge"
          size="lg"
          className="w-full"
          onClick={() => { setMode(signingIn ? 'signup' : 'signin'); setError(null) }}
        >
          {signingIn ? 'Create account' : 'Sign in'}
        </Button>
      </div>
    </AuthScreen>
  )
}

/** A text field: the outlined box Settings' popups use (style guide §13). */
const FIELD =
  'h-12 w-full rounded-[14px] border-[1.5px] border-border bg-ground px-3.5 text-base text-foreground focus-visible:border-foreground focus-visible:outline-none disabled:opacity-50'

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-semibold">{label}</label>
      {children}
    </div>
  )
}

/** The page: the one ground, a big title, one line under it, then the form. No card. */
function AuthScreen({ title, lead, children }: { title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <div className={`${GROUND} min-h-full`}>
      <div className="mx-auto w-full max-w-md px-5 pb-12 pt-8 sm:pt-16">
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">{title}</h1>
        <p className="mt-2 text-[17px] leading-normal">{lead}</p>
        <div className="mt-8">{children}</div>
      </div>
    </div>
  )
}
