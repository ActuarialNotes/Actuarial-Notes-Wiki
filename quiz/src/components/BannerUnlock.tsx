import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { Gem } from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { supabase } from '@/lib/supabase'
import { playSound } from '@/lib/soundEngine'
import { serializeBanner, parseBanner } from '@/lib/banners'
import {
  DEVELOPMENT_PATTERN,
  TRIANGLE_SIZE,
  ageToUltimate,
  awardById,
  developedAt,
  triangleCells,
  wavesFilled,
  type Award,
} from '@/lib/awards'
import {
  UNLOCK_BEATS,
  credibilityAt,
  enqueueUnlock,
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
import { readerInitials, readerName } from '@/lib/you'

/**
 * An award's unlock (lib/awards.ts), mounted once at the app root; when it
 * plays is `lib/bannerUnlock.ts`. Awards earned together play one after the
 * other.
 *
 * Three beats, on the desk the app's sounds are made of. First the award's
 * own scene: Z climbing to 1.00 (Fully Credible), a loss triangle filling to
 * a rectangle a diagonal at a time (Fully Developed), or losses developing to
 * ultimate along their curve (Ultimate Loss). Then a rubber stamp comes down
 * on it (`press`) and the card gives under the blow. Then the reader's
 * character, a handful of gems (`reward`) and Wear it. A tap during the scene
 * goes straight to the end, and reduced motion starts there.
 */
export function BannerUnlockHost() {
  const [line, setLine] = useState<BannerUnlockRequest[]>([])
  useEffect(() => onBannerUnlockRequest(r => setLine(l => enqueueUnlock(l, r))), [])
  const request = line[0]
  const award = request ? awardById(request.banner) : undefined
  if (!request || !award) return null
  return (
    <BannerUnlockOverlay
      key={`${request.banner}:${line.length}`}
      request={request}
      award={award}
      onClose={() => setLine(l => l.slice(1))}
    />
  )
}

type Beat = 'scene' | 'stamp' | 'reveal'

function prefersReducedMotion(): boolean {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches } catch { return false }
}

function BannerUnlockOverlay({ request, award, onClose }: { request: BannerUnlockRequest; award: Award; onClose: () => void }) {
  const { user } = useAuth()
  const reduced = useMemo(prefersReducedMotion, [])
  const [beat, setBeat] = useState<Beat>(reduced ? 'reveal' : 'scene')
  const [ms, setMs] = useState<number>(reduced ? UNLOCK_BEATS.count : 0)
  const [wearing, setWearing] = useState(() => parseBanner(user?.user_metadata?.banner_data as string | undefined)?.id === request.banner)
  const [busy, setBusy] = useState(false)
  const timers = useRef<number[]>([])
  const frame = useRef(0)
  const replay = !!request.replay

  const avatarUrl = (user?.user_metadata?.avatar_url as string | undefined)?.startsWith('{')
    ? user!.user_metadata.avatar_url as string
    : ''
  const until = award.id === 'fully_credible' ? proUntilLabel(request.proUntil) : null
  const t = Math.min(1, ms / UNLOCK_BEATS.count)

  const finish = useCallback(() => {
    timers.current.forEach(id => window.clearTimeout(id))
    timers.current = []
    cancelAnimationFrame(frame.current)
    setMs(UNLOCK_BEATS.count)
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
      setMs(elapsed)
      // A pencil tick at each quarter of the way.
      if (elapsed >= (quarter + 1) * UNLOCK_BEATS.count / 4 && quarter < 3) { quarter++; playSound('tick') }
      if (elapsed < UNLOCK_BEATS.count) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
    timers.current = [
      window.setTimeout(() => { setBeat('stamp'); playSound('press') }, UNLOCK_BEATS.stamp),
      window.setTimeout(() => { setBeat('reveal'); playSound('reward') }, UNLOCK_BEATS.reveal),
    ]
    return () => {
      timers.current.forEach(id => window.clearTimeout(id))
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

  const stamped = beat !== 'scene'
  const revealed = beat === 'reveal'
  const exam = replay ? null : request.exam ?? null

  return (
    <div
      className="streak-celebrate-overlay fixed inset-0 z-[90] flex items-center justify-center bg-ground/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${award.label} unlocked`}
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
        <p className="text-[13px] font-bold uppercase tracking-[0.2em]">{replay ? award.label : award.kicker(exam)}</p>

        {/* The award's scene, and the stamp that comes down on it. */}
        <div className="relative mt-4 h-[140px]">
          <div className={cn('transition-opacity duration-300', revealed && 'opacity-20')} aria-hidden="true">
            {award.scene === 'credibility' && <CredibilityScene ms={ms} />}
            {award.scene === 'triangle' && <TriangleScene t={t} />}
            {award.scene === 'development' && <DevelopmentScene t={t} />}
          </div>

          {stamped && (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className={cn('credible-stamp whitespace-nowrap text-[22px]', !reduced && beat === 'stamp' && 'credible-slam')}>
                {award.label}
              </span>
              {!reduced && beat === 'stamp' && <InkSpatter />}
            </div>
          )}
        </div>

        {revealed && (
          <div className="credible-rise flex flex-col items-center">
            <div className="relative">
              <AvatarDisplay avatarUrl={avatarUrl} initials={readerInitials(readerName(user))} size={88} />
              {!reduced && <GemShower />}
            </div>
            <h2 className="mt-4 text-[22px] font-bold leading-tight">{award.title(exam)}</h2>
            <p className="mt-2 text-[15px] leading-snug">{award.body(exam, replay)}</p>
            {until && !replay && <p className="mt-2 text-[15px] font-semibold">Pro is yours until {until}.</p>}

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

/** Z, the credibility weight, climbing to 1 along its bar. */
function CredibilityScene({ ms }: { ms: number }) {
  const z = credibilityAt(ms)
  return (
    <>
      <p className="text-[56px] font-bold leading-none tracking-[-0.03em] tabular-nums">
        <span className="font-semibold italic">Z</span> = {formatZ(z)}
      </p>
      <Track ratio={z} />
      <TrackEnds left="0" right="1" />
    </>
  )
}

/**
 * A loss triangle: accident years down, ages across. The known triangle is
 * filled when the scene opens; the rest fills a calendar-year diagonal at a
 * time until it is a rectangle.
 */
function TriangleScene({ t }: { t: number }) {
  const cells = useMemo(() => triangleCells(), [])
  const waves = wavesFilled(t)
  const size = 17
  const gap = 4
  return (
    <div className="flex flex-col items-center">
      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${TRIANGLE_SIZE}, ${size}px)`, gap }}
      >
        {cells.map(c => {
          const filled = c.known || c.wave < waves
          return (
            <span
              key={`${c.row}-${c.col}`}
              className={cn(
                'block rounded-[4px]',
                filled ? 'bg-foreground' : 'border-[1.5px] border-dashed border-border',
                !c.known && filled && 'credible-pop',
              )}
              style={{ width: size, height: size }}
            />
          )
        })}
      </div>
      <div className="mt-2 flex justify-between text-[13px] font-semibold tabular-nums" style={{ width: TRIANGLE_SIZE * size + (TRIANGLE_SIZE - 1) * gap }}>
        <span>12</span><span>months</span><span>72</span>
      </div>
    </div>
  )
}

/** Losses developing along their curve to the ultimate line, and the age-to-ultimate factor falling to 1. */
function DevelopmentScene({ t }: { t: number }) {
  const W = 250
  const H = 70
  const share = developedAt(t)
  const n = DEVELOPMENT_PATTERN.length - 1
  const lo = DEVELOPMENT_PATTERN[0]
  const x = (i: number) => (i / n) * W
  const y = (v: number) => H - ((v - lo) / (1 - lo)) * (H - 6) - 3
  // The curve drawn as far as `t`, finely sampled so it bends.
  const steps = Math.max(1, Math.round(t * 60))
  const points = Array.from({ length: steps + 1 }, (_, k) => {
    const s = (k / 60)
    return `${x(s * n).toFixed(1)},${y(developedAt(s)).toFixed(1)}`
  })
  const head = { x: x(t * n), y: y(share) }
  return (
    <div className="flex flex-col items-center">
      <p className="text-[40px] font-bold leading-none tracking-[-0.03em] tabular-nums">×{ageToUltimate(share)}</p>
      <svg width={W + 8} height={H + 8} viewBox={`-4 -4 ${W + 8} ${H + 8}`} className="mt-3 overflow-visible">
        <line x1={0} x2={W} y1={y(1)} y2={y(1)} stroke="currentColor" strokeWidth={1.5} strokeDasharray={t >= 1 ? undefined : '4 4'} />
        <text x={W} y={y(1) - 6} textAnchor="end" fontSize={13} fontWeight={600} fill="currentColor">Ultimate</text>
        <polyline points={points.join(' ')} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={head.x} cy={head.y} r={5} fill="currentColor" />
      </svg>
    </div>
  )
}

function Track({ ratio }: { ratio: number }) {
  return (
    <div className="relative mx-auto mt-5 h-2 w-full max-w-[260px] rounded-full bg-border">
      <span className="absolute inset-y-0 left-0 rounded-full bg-foreground" style={{ width: `${ratio * 100}%` }} />
      <span className="absolute -top-1.5 right-0 h-5 w-[2px] bg-foreground" />
    </div>
  )
}

function TrackEnds({ left, right }: { left: string; right: string }) {
  return (
    <div className="mx-auto mt-1.5 flex max-w-[260px] justify-between text-[13px] font-semibold tabular-nums">
      <span>{left}</span><span>{right}</span>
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
