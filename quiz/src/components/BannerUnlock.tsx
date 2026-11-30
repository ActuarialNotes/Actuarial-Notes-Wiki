import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Gem } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { playSound } from '@/lib/soundEngine'
import { serializeBanner, parseBanner, GIFT_BANNER_LABEL } from '@/lib/banners'
import {
  UNLOCK_BEATS,
  credibilityAt,
  formatZ,
  markUnlockSeen,
  onBannerUnlockRequest,
  proUntilLabel,
  type BannerUnlockRequest,
} from '@/lib/bannerUnlock'
import { AvatarDisplay } from '@/components/AvatarDisplay'
import { CheckMark } from '@/components/CheckMark'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/**
 * The unlock of the **Fully Credible** banner, the one a gifted Pro
 * subscription comes with. Mounted once at the app root; when it plays is
 * `lib/bannerUnlock.ts`.
 *
 * Three beats, on the desk the app's sounds are made of: Z, the credibility
 * weight, climbs from 0.00 to 1.00 along its bar; a rubber stamp comes down
 * on it (`press`) and the card gives under the blow; then the banner, the
 * reader's character and a handful of gems (`reward`). A tap during the climb
 * goes straight to the end, and reduced motion starts there.
 */
export function BannerUnlockHost() {
  const [request, setRequest] = useState<BannerUnlockRequest | null>(null)
  useEffect(() => onBannerUnlockRequest(setRequest), [])
  if (!request) return null
  return <BannerUnlockOverlay request={request} onClose={() => setRequest(null)} />
}

type Beat = 'count' | 'stamp' | 'reveal'

function prefersReducedMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
}

function BannerUnlockOverlay({ request, onClose }: { request: BannerUnlockRequest; onClose: () => void }) {
  const { user } = useAuth()
  const reduced = useMemo(prefersReducedMotion, [])
  const [beat, setBeat] = useState<Beat>(reduced ? 'reveal' : 'count')
  const [z, setZ] = useState(reduced ? 1 : 0)
  const [wearing, setWearing] = useState(() => parseBanner(user?.user_metadata?.banner_data as string | undefined)?.id === request.banner)
  const [busy, setBusy] = useState(false)
  const timers = useRef<number[]>([])
  const frame = useRef(0)

  const avatarUrl = (user?.user_metadata?.avatar_url as string | undefined)?.startsWith('{')
    ? user!.user_metadata.avatar_url as string
    : JSON.stringify({ type: 'animal', value: 'fox' })
  const until = proUntilLabel(request.proUntil)

  const finish = useCallback(() => {
    timers.current.forEach(t => window.clearTimeout(t))
    timers.current = []
    cancelAnimationFrame(frame.current)
    setZ(1)
    setBeat('reveal')
  }, [])

  useEffect(() => {
    if (user) markUnlockSeen(user.id, request.banner)
  }, [user, request.banner])

  useEffect(() => {
    if (reduced) { playSound('reward'); return }
    const start = performance.now()
    let quarter = 0
    const step = (now: number) => {
      const elapsed = now - start
      const next = credibilityAt(elapsed)
      setZ(next)
      // A pencil tick at each quarter of the way.
      if (next >= (quarter + 1) * 0.25 && quarter < 3) { quarter++; playSound('tick') }
      if (elapsed < UNLOCK_BEATS.count) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
    timers.current = [
      window.setTimeout(() => { setBeat('stamp'); playSound('press') }, UNLOCK_BEATS.stamp),
      window.setTimeout(() => { setBeat('reveal'); playSound('reward') }, UNLOCK_BEATS.reveal),
    ]
    return () => {
      timers.current.forEach(t => window.clearTimeout(t))
      cancelAnimationFrame(frame.current)
    }
  }, [reduced])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (beat === 'reveal') onClose()
      else finish()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [beat, finish, onClose])

  async function wear() {
    if (!user) return
    setBusy(true)
    const { error } = await supabase.auth.updateUser({
      data: { banner_data: serializeBanner({ id: request.banner }) },
    })
    setBusy(false)
    if (!error) {
      setWearing(true)
      window.setTimeout(onClose, 650)
    }
  }

  const stamped = beat !== 'count'
  const revealed = beat === 'reveal'

  return (
    <div
      className="streak-celebrate-overlay fixed inset-0 z-[90] flex items-center justify-center bg-ground/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${GIFT_BANNER_LABEL} unlocked`}
      onClick={() => { if (!revealed) finish() }}
      data-testid="banner-unlock"
    >
      <div
        className={cn(
          'relative w-full max-w-[380px] overflow-hidden rounded-[22px] border-[1.5px] border-foreground bg-ground px-6 pb-6 pt-6 text-center text-foreground',
          beat === 'stamp' && 'credible-thud',
        )}
        onClick={e => e.stopPropagation()}
      >
        <p className="text-[13px] font-bold uppercase tracking-[0.2em]">{request.replay ? GIFT_BANNER_LABEL : 'A gift'}</p>

        {/* The weight climbing to 1, and the stamp that comes down on it. */}
        <div className="relative mt-4 h-[132px]">
          <div className={cn('transition-opacity duration-300', revealed && 'opacity-20')}>
            <p className="text-[56px] font-bold leading-none tracking-[-0.03em] tabular-nums" aria-live="off">
              <span className="font-semibold italic">Z</span> = {formatZ(z)}
            </p>
            <div className="relative mx-auto mt-5 h-2 w-full max-w-[260px] rounded-full bg-border">
              <span className="absolute inset-y-0 left-0 rounded-full bg-foreground" style={{ width: `${z * 100}%` }} />
              <span className="absolute -top-1.5 right-0 h-5 w-[2px] bg-foreground" aria-hidden="true" />
            </div>
            <div className="mx-auto mt-1.5 flex max-w-[260px] justify-between text-[13px] font-semibold tabular-nums" aria-hidden="true">
              <span>0</span><span>1</span>
            </div>
          </div>

          {stamped && (
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden={revealed ? undefined : true}>
              <span className={cn('credible-stamp text-[26px]', !reduced && beat === 'stamp' && 'credible-slam')}>
                {GIFT_BANNER_LABEL}
              </span>
              {!reduced && <InkSpatter />}
            </div>
          )}
        </div>

        {revealed && (
          <div className="credible-rise flex flex-col items-center">
            <div className="relative">
              <AvatarDisplay avatarUrl={avatarUrl} initials="" size={88} />
              {!reduced && <GemShower />}
            </div>
            <h2 className="mt-4 text-[22px] font-bold leading-tight">You’re fully credible</h2>
            <p className="mt-2 text-[15px] leading-snug">
              {request.replay
                ? 'Given with a gift of Pro. Z = 1, so no complement of credibility is needed.'
                : 'Someone gave you Pro, and it comes with this banner. Z = 1, so no complement of credibility is needed.'}
            </p>
            {until && !request.replay && <p className="mt-2 text-[15px] font-semibold">Pro is yours until {until}.</p>}

            <Button
              size="main"
              className="mt-6 w-full"
              onClick={wear}
              disabled={wearing || busy}
              data-sound="none"
              data-testid="banner-unlock-wear"
              autoFocus
            >
              {wearing ? <><CheckMark className="h-5 w-5" /> Wearing</> : 'Wear it'}
            </Button>
            <button type="button" onClick={onClose} className="mt-3 h-11 w-full rounded-full text-[15px] font-semibold">
              {wearing ? 'Close' : 'Not now'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/** Flecks of ink thrown out where the stamp lands. */
function InkSpatter() {
  const flecks = useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2 + (i % 3) * 0.3
    const reach = 90 + ((i * 29) % 40)
    return {
      '--gem-dx': `${Math.round(Math.cos(angle) * reach)}px`,
      '--gem-dy': `${Math.round(Math.sin(angle) * reach * 0.6)}px`,
      '--gem-spin': '0deg',
      width: 4 + (i % 3) * 2,
      height: 4 + (i % 3) * 2,
    } as CSSProperties
  }), [])
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
      {flecks.map((style, i) => <span key={i} className="gem-fly absolute rounded-full bg-foreground" style={style} />)}
    </span>
  )
}

/** Gems thrown up behind the character. */
function GemShower() {
  const gems = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const angle = -Math.PI / 2 + ((i / 13) - 0.5) * Math.PI * 1.4
    const reach = 80 + ((i * 37) % 50)
    return {
      '--gem-dx': `${Math.round(Math.cos(angle) * reach)}px`,
      '--gem-dy': `${Math.round(Math.sin(angle) * reach)}px`,
      '--gem-spin': `${(i % 3 - 1) * 200}deg`,
      animationDelay: `${(i % 5) * 50}ms`,
    } as CSSProperties
  }), [])
  return (
    <span className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden="true">
      {gems.map((style, i) => (
        <span key={i} className="gem-fly absolute -ml-2 -mt-2" style={style}>
          <Gem className="h-4 w-4" strokeWidth={2.25} />
        </span>
      ))}
    </span>
  )
}
