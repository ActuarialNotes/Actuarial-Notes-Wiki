// One sticker as drawn (docs/stickers.md): its icon on a coloured shape with a
// white die-cut edge, set at a small tilt of its own. A sticker not yet
// unlocked is its outline, dashed, with the icon faint inside.

import {
  Album, Award, BookOpen, Calculator, CalendarCheck, Check, ClipboardCheck, Crown, Dumbbell, FileText,
  Flag, Flame, FolderKanban, Footprints, GraduationCap, Headphones, HeartPulse, Layers, Library, Medal,
  Moon, Mountain, Network, RotateCcw, School, Search, Shirt, Sparkles, Star, Sunrise, Swords, Target,
  Trophy, UserPlus, type LucideIcon,
} from 'lucide-react'
import type { StickerDef, StickerShape } from '@/data/stickers'
import { hashString } from '@/lib/hash'
import { cn } from '@/lib/utils'

const ICONS: Record<string, LucideIcon> = {
  Album, Award, BookOpen, Calculator, CalendarCheck, Check, ClipboardCheck, Crown, Dumbbell, FileText,
  Flag, Flame, FolderKanban, Footprints, GraduationCap, Headphones, HeartPulse, Layers, Library, Medal,
  Moon, Mountain, Network, RotateCcw, School, Search, Shirt, Sparkles, Star, Sunrise, Swords, Target,
  Trophy, UserPlus,
}

/** A closed outline of `n` points round the centre, at radius `r(θ)`. */
function ring(n: number, r: (theta: number, i: number) => number): string {
  const pts: string[] = []
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2 - Math.PI / 2
    const radius = r(t, i)
    pts.push(`${(50 + radius * Math.cos(t)).toFixed(2)},${(50 + radius * Math.sin(t)).toFixed(2)}`)
  }
  return `M${pts.join('L')}Z`
}

const SHAPES: Record<StickerShape, string> = {
  circle: ring(72, () => 41),
  square: 'M28 9H72Q91 9 91 28V72Q91 91 72 91H28Q9 91 9 72V28Q9 9 28 9Z',
  shield: 'M50 7L88 20V49C88 72 71 86 50 94C29 86 12 72 12 49V20Z',
  burst: ring(28, (_t, i) => (i % 2 === 0 ? 44 : 35)),
  flower: ring(96, t => 39 + 5 * Math.cos(8 * t)),
}

/** The tilt a sticker sits at, in degrees: its own, and the same every time. */
export function stickerTilt(id: string): number {
  return (hashString(id) % 15) - 7
}

export function Sticker({
  sticker, unlocked, size = 72, className,
}: {
  sticker: StickerDef
  unlocked: boolean
  size?: number
  className?: string
}) {
  const Icon = ICONS[sticker.icon] ?? Star
  const path = SHAPES[sticker.shape]
  return (
    <span
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{
        width: size,
        height: size,
        transform: unlocked ? `rotate(${stickerTilt(sticker.id)}deg)` : undefined,
        filter: unlocked ? 'drop-shadow(0 2px 3px rgb(0 0 0 / 0.28))' : undefined,
      }}
      aria-hidden="true"
      data-sticker={sticker.id}
      data-unlocked={unlocked ? 'true' : 'false'}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        {unlocked ? (
          <path
            d={path}
            fill={`hsl(${sticker.hue} 82% 66%)`}
            stroke="#fff"
            strokeWidth={7}
            strokeLinejoin="round"
            paintOrder="stroke"
          />
        ) : (
          <path
            d={path}
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeDasharray="6 5"
            strokeLinejoin="round"
            opacity={0.55}
          />
        )}
      </svg>
      <Icon
        className={cn('relative', unlocked ? 'text-[#161616]' : 'opacity-35')}
        style={{ width: size * 0.42, height: size * 0.42 }}
        strokeWidth={2.25}
      />
    </span>
  )
}
