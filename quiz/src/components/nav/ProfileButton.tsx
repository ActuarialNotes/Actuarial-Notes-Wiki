// The profile button (docs/redesign-spec.md R2, §7b): the reader's character in
// a ring, at the top right of a place on a phone. It opens the account menu:
// You (or Sign in, for a visitor), Settings, Community (for the accounts that
// have it), the Store, Updates, About, Send feedback, light or dark, and Sign out. Each
// row leads with its icon, the one the app draws for the same thing elsewhere
// (`MENU_ICON`). On a wide screen the rail's foot opens the same menu
// (`RailYou` in Places.tsx, through `useAccountMenu`). A visitor, who has no character yet, gets an empty ring.
//
// It is the same control on every page, in the same place (20px in from the
// right, 12px down: `PlaceTopRow` and Learn's search bar both put it there),
// and `paper-chrome-profile` holds it still while the page under it moves.

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { Bell, Info, LogOut, MessageSquare, Moon, Newspaper, Scissors, Settings, ShoppingBag, Sun, Users, type LucideIcon } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { toggleTheme, useTheme, type Theme } from '@/hooks/useTheme'
import { OverlayPortal } from '@/components/ui/OverlayPortal'
import { INK_MENU, inkMenuDanger, inkMenuItem } from '@/components/ui/ink'
import { AvatarDisplay } from '@/components/AvatarDisplay'
import { ABOUT_PATH, NOTIFICATIONS_PATH, YOU_PATH } from '@/lib/you'
import { useNotifications } from '@/hooks/useNotifications'
import { useFeedback } from '@/stores/feedback'
import { useCommunityAccess } from '@/hooks/useCommunityAccess'
import { useToolsAccess } from '@/hooks/useToolsAccess'
import { UPDATES_PATH } from '@/lib/updatesPath'
import updatesLive from 'virtual:updates-live'
import { startClip } from '@/stores/clips'
import { cn } from '@/lib/utils'
import { readerInitials } from '@/lib/you'

/** The name You is opened under: the account's, or "You" for a visitor. */
export function useProfileName(): { name: string; avatarUrl: string; initials: string; signedIn: boolean } {
  const { user } = useAuth()
  const name =
    (user?.user_metadata?.full_name as string | undefined) ||
    (user?.user_metadata?.display_name as string | undefined) ||
    user?.email?.split('@')[0] ||
    'You'
  return {
    name,
    avatarUrl: (user?.user_metadata?.avatar_url as string | undefined) ?? '',
    initials: readerInitials(name),
    signedIn: !!user,
  }
}

/** The character in its ring, or a dashed ring for a visitor, who has none yet. */
export function ProfileRing({ size }: { size: number }) {
  const { avatarUrl, initials, signedIn } = useProfileName()
  if (!signedIn) {
    return (
      <span
        style={{ width: size, height: size }}
        className="block shrink-0 rounded-full border-2 border-dashed border-foreground"
        aria-hidden="true"
      />
    )
  }
  return (
    <span
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-foreground"
      aria-hidden="true"
    >
      <AvatarDisplay avatarUrl={avatarUrl} initials={initials} size={size - 4} />
    </span>
  )
}

/**
 * A filled dot at the top right of the character's ring while a notification
 * is unread (docs/notifications.md). The ring is the way to it on every page.
 */
export function UnreadDot({ className }: { className?: string }) {
  return (
    <span
      data-testid="unread-dot"
      aria-hidden="true"
      className={cn('pointer-events-none absolute h-3 w-3 rounded-full border-2 border-ground bg-foreground', className)}
    />
  )
}

/** Light or dark, as two words the reader picks between in the menu. */
const THEMES: readonly { value: Theme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

/**
 * The menu's icons. Send feedback is the rail's (`RailFeedback` in Places.tsx),
 * Community the people Apply's Community Projects card and Community's groups
 * draw, About the info mark every info button wears.
 */
const MENU_ICON = {
  notifications: Bell,
  settings: Settings,
  community: Users,
  store: ShoppingBag,
  updates: Newspaper,
  about: Info,
  feedback: MessageSquare,
  clip: Scissors,
  signOut: LogOut,
} satisfies Record<string, LucideIcon>

/** A row's icon, in a slot as wide as the character's ring on You's row, so every label starts in one column. */
function MenuIcon({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex w-7 shrink-0 justify-center" aria-hidden="true">
      <Icon className="h-5 w-5" />
    </span>
  )
}

/** Where the account menu hangs: fixed offsets from the viewport's edges. */
export type AccountMenuPlace = { top?: number; bottom?: number; left?: number; right?: number }

/**
 * The account menu's open state, for any control that opens it: the phone's
 * profile button (under it, right edges together) and the foot of the rail
 * (above it, left edges together). `placeFor` reads the control's box.
 */
export function useAccountMenu(placeFor: (rect: DOMRect) => AccountMenuPlace) {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [place, setPlace] = useState<AccountMenuPlace | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => setOpen(false), [])
  const toggle = () => {
    const rect = buttonRef.current?.getBoundingClientRect()
    if (rect) setPlace(placeFor(rect))
    setOpen(o => !o)
  }
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node
      if (menuRef.current?.contains(t) || buttonRef.current?.contains(t)) return
      setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const menu = open && place ? <AccountMenu menuRef={menuRef} place={place} onClose={close} /> : null
  return { open, toggle, buttonRef, menu }
}

/** The account menu itself: You (or Sign in), the rows, the theme and Sign out. */
function AccountMenu({ menuRef, place, onClose }: {
  menuRef: RefObject<HTMLDivElement>
  place: AccountMenuPlace
  onClose: () => void
}) {
  const { name, signedIn } = useProfileName()
  const { signOut } = useAuth()
  const { pathname, search } = useLocation()
  const navigate = useNavigate()
  const { theme } = useTheme()
  const showFeedback = useFeedback(s => s.show)
  const showCommunity = useCommunityAccess()
  const showClip = useToolsAccess()
  const { unread } = useNotifications()

  const go = (to: string, state?: unknown) => {
    onClose()
    navigate(to, state ? { state } : undefined)
  }

  return (
    <OverlayPortal>
      <div
        ref={menuRef}
        role="menu"
        aria-label="Account"
        data-overlay-sound="menu"
        data-testid="profile-menu"
        style={place}
        className={cn('fixed z-[70] w-[min(17rem,calc(100vw-1rem))]', INK_MENU)}
      >
        {signedIn ? (
          <button type="button" role="menuitem" onClick={() => go(YOU_PATH)} className={inkMenuItem(false)} data-testid="profile-menu-you">
            <ProfileRing size={28} />
            <span className="min-w-0 flex-1 truncate">{name}</span>
          </button>
        ) : (
          <div className="p-3">
            <button
              type="button"
              role="menuitem"
              onClick={() => go('/auth', { from: pathname + search })}
              data-testid="profile-sign-in"
              className="flex h-11 w-full items-center justify-center rounded-full bg-foreground text-[16px] font-bold text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Sign in
            </button>
          </div>
        )}
        {!signedIn && (
          <button type="button" role="menuitem" onClick={() => go(YOU_PATH)} className={inkMenuItem(false)} data-testid="profile-menu-you">
            <ProfileRing size={28} />
            <span className="flex-1">You</span>
          </button>
        )}
        <button type="button" role="menuitem" onClick={() => go(NOTIFICATIONS_PATH)} className={inkMenuItem(false)} data-testid="profile-menu-notifications">
          <MenuIcon icon={MENU_ICON.notifications} />
          <span className="flex-1">Notifications</span>
          {unread > 0 && (
            <span className="rounded-full bg-foreground px-2 text-[13px] font-bold leading-6 text-background tabular-nums" aria-label={`${unread} unread`}>{unread}</span>
          )}
        </button>
        <button type="button" role="menuitem" onClick={() => go('/settings')} className={inkMenuItem(false)} data-testid="profile-menu-settings">
          <MenuIcon icon={MENU_ICON.settings} />
          <span className="flex-1">Settings</span>
        </button>
        {/* Preview, approved accounts (docs/community.md), as on You. */}
        {showCommunity && (
          <button type="button" role="menuitem" onClick={() => go('/community')} className={inkMenuItem(false)} data-testid="profile-menu-community">
            <MenuIcon icon={MENU_ICON.community} />
            <span className="flex-1">Community</span>
          </button>
        )}
        {/* The clipping tool, for the accounts Tools is open to (docs/actuarial-tools.md §20). */}
        {showClip && (
          <button type="button" role="menuitem" onClick={() => { onClose(); window.setTimeout(startClip, 200) }} className={inkMenuItem(false)} data-testid="profile-menu-clip">
            <MenuIcon icon={MENU_ICON.clip} />
            <span className="flex-1">Clip</span>
          </button>
        )}
        <button type="button" role="menuitem" onClick={() => go('/store')} className={inkMenuItem(false)} data-testid="profile-menu-store">
          <MenuIcon icon={MENU_ICON.store} />
          <span className="flex-1">Store</span>
        </button>
        {/* The weekly post (docs/updates.md), once there is one to read. */}
        {updatesLive && (
          <button type="button" role="menuitem" onClick={() => go(UPDATES_PATH)} className={inkMenuItem(false)} data-testid="profile-menu-updates">
            <MenuIcon icon={MENU_ICON.updates} />
            <span className="flex-1">Updates</span>
          </button>
        )}
        <button type="button" role="menuitem" onClick={() => go(ABOUT_PATH)} className={inkMenuItem(false)} data-testid="profile-menu-about">
          <MenuIcon icon={MENU_ICON.about} />
          <span className="flex-1">About</span>
        </button>
        <button type="button" role="menuitem" onClick={() => { onClose(); showFeedback() }} className={inkMenuItem(false)} data-testid="profile-menu-feedback">
          <MenuIcon icon={MENU_ICON.feedback} />
          <span className="flex-1">Send feedback</span>
        </button>
        <div className="flex items-center gap-3 px-4 py-2.5">
          {/* The theme showing now: the sun in light, the moon in dark. */}
          <MenuIcon icon={theme === 'dark' ? Moon : Sun} />
          <span className="flex-1 text-[17px] font-semibold">Theme</span>
          <div role="radiogroup" aria-label="Theme" className="flex gap-1" data-testid="profile-menu-theme">
            {THEMES.map(t => (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={theme === t.value}
                // The desk lamp switched; the theme already chosen is a plain press.
                data-sound={theme !== t.value ? 'lampSwitch' : undefined}
                onClick={() => { if (theme !== t.value) toggleTheme() }}
                className={cn(
                  'h-9 rounded-full px-3.5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  theme === t.value ? 'bg-foreground font-bold text-background' : 'font-semibold hover:bg-foreground/10',
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        {signedIn && (
          <button
            type="button"
            role="menuitem"
            onClick={() => { onClose(); void signOut() }}
            // The drawer locked behind you: it stands for the menu closing
            // and the page move too.
            data-sound="lockShut"
            data-sound-covers=""
            className={inkMenuDanger()}
          >
            <MenuIcon icon={MENU_ICON.signOut} />
            Sign out
          </button>
        )}
      </div>
    </OverlayPortal>
  )
}

export function ProfileButton({ className }: { className?: string }) {
  const { name, signedIn } = useProfileName()
  const { unread } = useNotifications()
  // The menu hangs under the button, its right edge on the button's.
  const { open, toggle, buttonRef, menu } = useAccountMenu(rect => ({
    top: rect.bottom + 6,
    right: Math.max(8, window.innerWidth - rect.right),
  }))

  return (
    // One element carries the name for a visitor and an account alike: a named
    // element replaced while a page move is drawing ends the move on the spot.
    <span className={cn('paper-chrome-profile flex shrink-0 items-center', className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`${signedIn ? `${name}, account` : 'Account'}${unread > 0 ? `, ${unread} unread ${unread === 1 ? 'notification' : 'notifications'}` : ''}`}
        data-testid="profile-button"
        // A 44px target around a 36px ring, so the ring sits inside the top row with room above and below it.
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full outline-none transition-transform duration-150 active:scale-90 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ProfileRing size={36} />
        {unread > 0 && <UnreadDot className="right-1 top-1" />}
      </button>
      {menu}
    </span>
  )
}
