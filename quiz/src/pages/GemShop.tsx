import { createContext, useCallback, useContext, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ChevronDown, Gem, Loader2, Lock, Sparkles } from 'lucide-react'
import { Notice } from '@/components/ui/Notice'
import { useAuth } from '@/hooks/useAuth'
import { useGems } from '@/hooks/useGems'
import { useSubscription } from '@/hooks/useSubscription'
import { useExamProgress } from '@/contexts/examProgress'
import { supabase } from '@/lib/supabase'
import { playSound } from '@/lib/soundEngine'
import { AvatarDisplay } from '@/components/AvatarDisplay'
import { AnimalIcon } from '@/components/AnimalIcon'
import { BannerCard, BannerPill } from '@/components/BannerArt'
import { getAnimalPalette } from '@/lib/cosmetics'
import { AnimatedNumber } from '@/components/AnimatedNumber'
import { CheckMark } from '@/components/CheckMark'
import { type AnimalType } from '@/lib/avatar'
import { noteSticker } from '@/lib/stickerStore'
import { STICKERS_ENABLED } from '@/lib/featureFlags'
import {
  DESIGNATION_BANNERS,
  CUSTOM_BANNER_PRICE,
  CUSTOM_BANNER_PURCHASE_ID,
  CUSTOM_BANNER_MAX_CHARS,
  isBannerEarned,
  bannerProgress,
  serializeBanner,
  parseBanner,
  type BannerEquip,
} from '@/lib/banners'
import { hasSeenUnlock, requestBannerUnlock } from '@/lib/bannerUnlock'
import { SLOTS, isWorn, readWorn, withAccessory, type Worn } from '@/lib/accessories'
import { AWARDS, awardById, type AwardId } from '@/lib/awards'
import {
  ACCESSORY_ITEMS,
  ALL_ITEMS,
  CHARACTER_ITEMS,
  MYTHICAL_CHARACTERS,
  REAL_CHARACTERS,
  SHOP_FAMILIES,
  mythicalOpen,
  mythicalSeenKey,
  affordableCount,
  characterOf,
  collection,
  gemsToGo,
  itemById,
  itemState,
  loadGoal,
  rarityLabel,
  saveGoal,
  savingGoal,
  type ItemState,
  type ShopItem,
  type Wearing,
  awayLine,
  formatGems,
  purchaseErrorMessage,
} from '@/lib/gemShop'
import { MAX_STREAK_FREEZES, STREAK_FREEZE_PRICE, daysAway } from '@/lib/gemEconomy'
import { useGemPace } from '@/hooks/useGemPace'
import { earnedLines, recentAwards, reasonLabel, spentLines, type LedgerAward, type LedgerLine } from '@/lib/gemLedger'
import { useStreak } from '@/hooks/useStreak'
import { Button } from '@/components/ui/button'
import { OUTLINE_CARD, OUTLINE_TILE, OUTLINE_TILE_PRESSABLE, PRO_LOCKED_EDGE } from '@/components/ui/OutlineCard'
import { Popup, PopupTitle } from '@/components/ui/Popup'
import { Meter, Row, RowGroup, YouScreen } from '@/components/you/rows'
import { cn } from '@/lib/utils'

type StoreTab = 'characters' | 'skins' | 'items' | 'banners'

const STORE_TABS: { value: StoreTab; label: string }[] = [
  { value: 'characters', label: 'Characters' },
  { value: 'skins', label: 'Skins' },
  { value: 'items', label: 'Items' },
  { value: 'banners', label: 'Banners' },
]

function tabFromParam(value: string | null): StoreTab {
  return STORE_TABS.find(t => t.value === value)?.value ?? 'characters'
}


const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ground'

/** An avatar as `avatar_url` holds it: the character, its skin and what it wears (lib/avatar.ts). */
function avatarJson(animal: AnimalType, variantKey: string | null | undefined, worn: Worn): string {
  return JSON.stringify({ type: 'animal', value: animal, ...(variantKey ? { variant: variantKey } : {}), ...worn })
}

/** What the reader wears, for the drawings that put an item on their character. */
const WearingContext = createContext<Wearing>({ animal: 'fox', variantKey: null, worn: {} })

/**
 * How a thing on the shelf is drawn: a character or skin as itself; an item
 * on the reader's own character, in place of what it wears in that slot.
 */
function avatarOf(item: ShopItem, wearing: Wearing): string {
  if (item.accessory) {
    return avatarJson(wearing.animal ?? 'fox', wearing.variantKey, withAccessory(wearing.worn ?? {}, item.accessory, true))
  }
  return avatarJson(item.animal!, item.variantKey, {})
}

/** A price as the shop prints it: the figure and a gem. */
function Price({ gems, className }: { gems: number; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 tabular-nums', className)}>
      {formatGems(gems)}
      <Gem className="h-[15px] w-[15px]" strokeWidth={2.25} aria-hidden="true" />
      <span className="sr-only">gems</span>
    </span>
  )
}

/**
 * A thing on the shelf, drawn. Owned, in its colours on its plate; not yet,
 * the head's shape alone inside a dashed ring, so the shelf reads as a
 * collection with gaps to fill.
 */
function Portrait({ item, owned, size }: { item: ShopItem; owned: boolean; size: number }) {
  const wearing = useContext(WearingContext)
  if (owned) return <AvatarDisplay avatarUrl={avatarOf(item, wearing)} initials="" size={size} />
  if (item.accessory) {
    // An item not yet owned: the reader's character, faint, and the item's
    // shape on it, solid, so what it is reads at a glance.
    const animal = wearing.animal ?? 'fox'
    const palette = getAnimalPalette(animal, wearing.variantKey ?? undefined)
    const worn = withAccessory({}, item.accessory, true)
    return (
      <span
        className="relative inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-border"
        style={{ width: size, height: size }}
      >
        <span className="gem-ghost gem-ghost-faint absolute inset-0 inline-flex">
          <AnimalIcon animal={animal} palette={palette} size={size} plate={false} worn={worn} />
        </span>
        <span className="gem-ghost gem-ghost-item absolute inset-0 inline-flex">
          <AnimalIcon animal={animal} palette={palette} size={size} plate={false} worn={worn} wornOnly />
        </span>
      </span>
    )
  }
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-dashed border-border"
      style={{ width: size, height: size }}
    >
      <span className="gem-ghost inline-flex">
        <AnimalIcon animal={item.animal!} palette={getAnimalPalette(item.animal!, item.variantKey)} size={size} plate={false} />
      </span>
    </span>
  )
}

/**
 * The **Gem Shop** — where the gems earned for right answers are spent on
 * characters, skins, banners and streak freezes. The database charges the
 * prices (gem_prices, supabase/migrations/20261130_gem_economy.sql). It is a corner of the Store (`/store/gems`):
 * the Store itself is real products, bought from their sellers
 * (`pages/Store.tsx`); this is the one place in it where something is bought
 * here, with gems. What it sells and what each button says is `lib/gemShop.ts`.
 *
 * The reader's character stands on a stage at the top, wearing what they wear;
 * a thing not yet owned is drawn as its shape alone, so the shelf reads as a
 * collection to fill; and the next thing out of reach is the goal, counted in
 * the reader's own days of study (hooks/useGemPace.ts).
 */
export default function GemShop() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { isPro, isBetaTester, loading: subLoading } = useSubscription()
  const { balance, totalEarned, totalSpent, loading: gemsLoading, refresh: refreshGems } = useGems()
  const { progress } = useExamProgress()
  const [searchParams] = useSearchParams()

  const [shownTab, setActiveTab] = useState<StoreTab>(() => tabFromParam(searchParams.get('tab')))

  // All owned IDs from user_cosmetics (characters + paints + banner:custom)
  const [ownedIds, setOwnedIds] = useState<Set<string>>(new Set())
  // Free banner ownership from user_banners
  const [ownedBanners, setOwnedBanners] = useState<Set<string>>(new Set())

  // What is worn, parsed from user metadata
  const [equippedAnimal, setEquippedAnimal] = useState<AnimalType | null>(null)
  const [equippedVariant, setEquippedVariant] = useState<string | null>(null)
  const [equippedWorn, setEquippedWorn] = useState<Worn>({})
  const [equippedBanner, setEquippedBanner] = useState<BannerEquip | null>(null)

  const [busyId, setBusyId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [customBannerText, setCustomBannerText] = useState('')

  const [openId, setOpenId] = useState<string | null>(null)
  const [justBought, setJustBought] = useState<string | null>(null)
  const [pinned, setPinned] = useState<string | null>(() => loadGoal())
  const [ledgerOpen, setLedgerOpen] = useState(false)
  // Only what the balance buys now (the shelves' tiles in state 'affordable').
  const [affordOnly, setAffordOnly] = useState(() => searchParams.get('afford') === '1')

  const userId = user?.id
  const signedIn = !!user
  // The reader's own gems a day of study, which a goal is counted in.
  const pace = useGemPace(userId ?? null, balance)
  const streak = useStreak()
  const actionsReady = !subLoading

  useEffect(() => {
    const raw = user?.user_metadata?.avatar_url as string | undefined
    if (!raw?.startsWith('{')) { setEquippedAnimal(null); setEquippedVariant(null); return }
    try {
      const parsed = JSON.parse(raw)
      if (parsed.type === 'animal') {
        setEquippedAnimal(parsed.value as AnimalType)
        setEquippedVariant(parsed.variant ?? null)
        setEquippedWorn(readWorn(parsed))
      }
    } catch {
      setEquippedAnimal(null); setEquippedVariant(null)
    }
  }, [user])

  useEffect(() => {
    const raw = user?.user_metadata?.banner_data as string | undefined
    const b = parseBanner(raw)
    setEquippedBanner(b)
    if (b?.id === 'custom' && b.text && !customBannerText) setCustomBannerText(b.text)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const fetchOwned = useCallback(async () => {
    if (!userId) { setOwnedIds(new Set()); setOwnedBanners(new Set()); return }
    const [cosmResult, bannerResult] = await Promise.all([
      supabase.from('user_cosmetics').select('cosmetic_id').eq('user_id', userId),
      supabase.from('user_banners').select('banner_id').eq('user_id', userId),
    ])
    if (!cosmResult.error) setOwnedIds(new Set((cosmResult.data ?? []).map((r: { cosmetic_id: string }) => r.cosmetic_id)))
    if (!bannerResult.error) setOwnedBanners(new Set((bannerResult.data ?? []).map((r: { banner_id: string }) => r.banner_id)))
  }, [userId])

  useEffect(() => { void fetchOwned() }, [fetchOwned])

  // The mythical shelf opens once every real animal is collected, and the
  // first time it is seen open (on this device) it breaks its lock. It waits
  // for the popup the last purchase was made in to close.
  const mythOpen = mythicalOpen(ownedIds)
  const [mythOpening, setMythOpening] = useState(false)
  useEffect(() => {
    if (!userId || !mythOpen || openId) return
    let seen = true
    try { seen = localStorage.getItem(mythicalSeenKey(userId)) !== null } catch { /* treat as seen */ }
    if (seen) return
    try { localStorage.setItem(mythicalSeenKey(userId), new Date().toISOString()) } catch { /* plays again, at worst */ }
    setActiveTab('characters')
    setMythOpening(true)
    playSound('press')
    const reveal = window.setTimeout(() => playSound('reward'), 700)
    const done = window.setTimeout(() => setMythOpening(false), 2200)
    return () => { window.clearTimeout(reveal); window.clearTimeout(done) }
  }, [userId, mythOpen, openId])

  // An award this device hasn't celebrated (earned before the unlock existed,
  // or on another device) is unlocked here, once.
  const unseenAwards = userId ? AWARDS.filter(a => ownedBanners.has(a.id) && !hasSeenUnlock(userId, a.id)).map(a => a.id).join(',') : ''
  useEffect(() => {
    if (!unseenAwards) return
    for (const id of unseenAwards.split(',')) requestBannerUnlock({ banner: id as AwardId })
  }, [unseenAwards])

  // The fox until the reader picks a character (lib/tutor/character.ts does the same).
  const wearing: Wearing = { animal: equippedAnimal ?? 'fox', variantKey: equippedVariant, worn: equippedWorn }
  const worn = CHARACTER_ITEMS.find(c => c.animal === wearing.animal)!
  const wornAvatar = avatarJson(wearing.animal!, wearing.variantKey, equippedWorn)
  const wornSkin = wearing.variantKey ? itemById(`${wearing.animal}:${wearing.variantKey}`) : undefined

  const tally = collection(ownedIds, ALL_ITEMS)
  const goal = signedIn ? savingGoal(ownedIds, balance, pinned, ALL_ITEMS) : null
  const buyable = signedIn ? affordableCount(ownedIds, balance, ALL_ITEMS) : 0
  const stateCtx = { signedIn, owned: ownedIds, wearing, balance, isPro }
  const filtering = signedIn && affordOnly
  const shelf = (items: readonly ShopItem[]) => filtering ? items.filter(i => itemState(i, stateCtx) === 'affordable') : items
  const nothingAffordable = (
    <p className="py-6 text-center text-[17px]" data-testid="gem-afford-empty">
      Nothing here is within reach yet.
    </p>
  )

  function signIn() { navigate('/auth', { state: { from: '/store/gems' } }) }

  function pin(id: string | null) {
    saveGoal(id)
    setPinned(id)
  }

  // ── Characters and skins ───────────────────────────────────────────────────

  async function buy(item: ShopItem) {
    if (!userId) { signIn(); return }
    setBusyId(item.id); setError(null)
    // The database charges its own price (gem_prices) and checks what the
    // item needs: its character, or for a mythical one, every animal.
    const { error: rpcError } = await supabase.rpc('purchase_item', { p_item_id: item.id })
    if (rpcError) { setError(purchaseErrorMessage(rpcError.message)); setBusyId(null); return }
    playSound('reward')
    if (STICKERS_ENABLED) noteSticker('shop')
    await Promise.all([refreshGems(), fetchOwned()])
    if (pinned === item.id) pin(null)
    setJustBought(item.id)
    setBusyId(null)
  }

  /** Wear a character or skin (keeping the items on), or put an item on or take it off. */
  async function wear(item: ShopItem) {
    if (!userId) return
    setBusyId(`wear:${item.id}`); setError(null)
    const animal = item.accessory ? wearing.animal! : item.animal!
    const variant = item.accessory ? wearing.variantKey : item.variantKey ?? null
    const worn = item.accessory ? withAccessory(equippedWorn, item.accessory, !isWorn(item.accessory, equippedWorn)) : equippedWorn
    const { error: updateError } = await supabase.auth.updateUser({
      data: { avatar_url: avatarJson(animal, variant, worn) },
    })
    if (updateError) { setError(updateError.message); setBusyId(null); return }
    setEquippedAnimal(animal)
    setEquippedVariant(variant)
    setEquippedWorn(worn)
    setBusyId(null)
  }

  // ── Streak freezes ─────────────────────────────────────────────────────────

  async function buyFreeze() {
    if (!userId) { signIn(); return }
    setBusyId('streak-freeze'); setError(null)
    const { error: rpcError } = await supabase.rpc('buy_streak_freeze')
    if (rpcError) { setError(purchaseErrorMessage(rpcError.message)); setBusyId(null); return }
    playSound('reward')
    await refreshGems()
    streak.refresh()
    setBusyId(null)
  }

  // ── Banners ────────────────────────────────────────────────────────────────

  async function handleEquipBanner(equip: BannerEquip) {
    if (!userId) return
    setBusyId(`equip-banner:${equip.id}`); setError(null)
    const { error: updateError } = await supabase.auth.updateUser({
      data: { banner_data: serializeBanner(equip) },
    })
    if (updateError) { setError(updateError.message); setBusyId(null); return }
    setEquippedBanner(equip)
    setBusyId(null)
  }

  async function handleUnlockBanner(bannerId: string) {
    if (!userId) return
    setBusyId(`unlock-banner:${bannerId}`); setError(null)
    const { error: insertError } = await supabase
      .from('user_banners')
      .insert({ user_id: userId, banner_id: bannerId })
    if (insertError && insertError.code !== '23505') {
      setError(insertError.message); setBusyId(null); return
    }
    setOwnedBanners(prev => new Set([...prev, bannerId]))
    const equip: BannerEquip = { id: bannerId as BannerEquip['id'] }
    const { error: updateError } = await supabase.auth.updateUser({
      data: { banner_data: serializeBanner(equip) },
    })
    if (!updateError) { setEquippedBanner(equip); playSound('reward') }
    setBusyId(null)
  }

  async function handleBuyCustomBanner() {
    if (!userId) { signIn(); return }
    const text = customBannerText.trim()
    if (!text) { setError('Type your banner’s words first.'); return }
    setBusyId(CUSTOM_BANNER_PURCHASE_ID); setError(null)
    const { error: rpcError } = await supabase.rpc('purchase_item', { p_item_id: CUSTOM_BANNER_PURCHASE_ID })
    if (rpcError) { setError(purchaseErrorMessage(rpcError.message)); setBusyId(null); return }
    playSound('reward')
    await refreshGems()
    setOwnedIds(prev => new Set([...prev, CUSTOM_BANNER_PURCHASE_ID]))
    const equip: BannerEquip = { id: 'custom', text }
    const { error: updateError } = await supabase.auth.updateUser({
      data: { banner_data: serializeBanner(equip) },
    })
    if (!updateError) setEquippedBanner(equip)
    setBusyId(null)
  }

  async function handleUpdateCustomBanner() {
    const text = customBannerText.trim()
    if (!text) { setError('A banner needs words.'); return }
    await handleEquipBanner({ id: 'custom', text })
  }

  const bannerWords = bannerText(equippedBanner)
  const openItem = openId ? itemById(openId) ?? null : null

  return (
    <WearingContext.Provider value={wearing}>
    <YouScreen
      title="Gem Shop"
      way="back"
      to="/store"
      label="Store"
      testId="gem-shop"
      sticky
      trailing={signedIn && (
        <button
          type="button"
          onClick={() => setLedgerOpen(true)}
          aria-haspopup="dialog"
          className={cn('inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-3.5 text-[17px] font-bold tabular-nums', FOCUS)}
          aria-label={`${balance} gems. Where they came from and went`}
          data-testid="gem-balance"
        >
          <Gem className="h-[18px] w-[18px]" strokeWidth={2.25} aria-hidden="true" />
          {gemsLoading ? '…' : <AnimatedNumber value={balance} />}
          <ChevronDown className="-mr-1 h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}
    >
      <div className="flex flex-col gap-7 px-5 pb-[calc(var(--place-bar-height,0px)+3rem)] pt-4">

        {/* The stage: the reader's character, wearing what they wear. */}
        <section className={cn(OUTLINE_CARD, 'relative overflow-hidden px-5 pb-5 pt-7 text-center')} aria-label="You">
          <div className="relative mx-auto flex w-fit flex-col items-center">
            <div className="gem-bob">
              <AvatarDisplay avatarUrl={wornAvatar} initials="" size={128} />
            </div>
            <span aria-hidden="true" className="gem-shadow mt-2 block h-3 w-24 rounded-[50%] bg-foreground" />
          </div>
          <p className="mt-3 text-[22px] font-bold leading-tight">{wornSkin?.name ?? worn.name}</p>
          {bannerWords && equippedBanner && (
            <p className="mt-3"><BannerPill id={equippedBanner.id} label={bannerWords} /></p>
          )}
          <div className="mt-5 flex items-baseline justify-between gap-3 text-left">
            <span className="text-[15px] font-bold">Collection</span>
            <span className="text-[15px] tabular-nums" data-testid="gem-collection">
              <span className="font-bold">{tally.owned}</span> of {tally.total}
            </span>
          </div>
          <Meter ratio={tally.owned / tally.total} className="mt-2" label={`${tally.owned} of ${tally.total} collected`} />
          {!signedIn && (
            <Button variant="edge" className="mt-5 w-full" onClick={signIn}>
              Sign in to earn gems
            </Button>
          )}
        </section>

        {error && (
          <Notice tone="alert" icon={AlertCircle} title={error} onDismiss={() => setError(null)} />
        )}

        {/* What the reader is saving for, counted in their own days of study. */}
        {signedIn && !gemsLoading && (
          <GoalCard
            goal={goal}
            pinned={!!goal && goal.id === pinned}
            balance={balance}
            pace={pace}
            buyable={buyable}
            complete={tally.owned === tally.total}
            showing={affordOnly}
            onShowAffordable={() => { setAffordOnly(true); if (shownTab === 'banners') setActiveTab('characters') }}
            onOpen={id => setOpenId(id)}
            onUnpin={() => pin(null)}
          />
        )}

        {/* The shelf. */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Shelf" className="flex gap-1 self-start rounded-full border-[1.5px] border-foreground p-[3px]">
            {STORE_TABS.map(tab => {
              const on = shownTab === tab.value
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActiveTab(tab.value)}
                  className={cn('flex h-9 items-center rounded-full px-4 text-[15px]', FOCUS, on ? 'bg-foreground font-bold text-ground' : 'font-semibold')}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
          {signedIn && shownTab !== 'banners' && (
            <button
              type="button"
              aria-pressed={affordOnly}
              onClick={() => setAffordOnly(on => !on)}
              data-testid="gem-afford-filter"
              className={cn(
                'flex h-[42px] items-center gap-1.5 rounded-full border-[1.5px] border-foreground px-4 text-[15px] tabular-nums',
                FOCUS,
                affordOnly ? 'bg-foreground font-bold text-ground' : 'font-semibold',
              )}
            >
              Can afford
              <span className={cn('font-bold', !affordOnly && 'opacity-70')}>{buyable}</span>
            </button>
          )}
          </div>

          {shownTab === 'characters' && (
            <div className="flex flex-col gap-7">
              <section aria-labelledby="gem-characters" className="flex flex-col gap-3">
                <ShelfHeading id="gem-characters" title="Characters" count={collection(ownedIds, REAL_CHARACTERS)} />
                {shelf(REAL_CHARACTERS).length === 0 ? nothingAffordable : (
                <div className="grid grid-cols-3 gap-2.5">
                  {shelf(REAL_CHARACTERS).map(item => (
                    <ItemTile key={item.id} item={item} state={itemState(item, stateCtx)} onOpen={() => setOpenId(item.id)} />
                  ))}
                </div>
                )}
              </section>
              {(!filtering || shelf(MYTHICAL_CHARACTERS).length > 0) && <MythicalShelf
                open={mythOpen}
                opening={mythOpening}
                collected={collection(ownedIds, REAL_CHARACTERS).owned}
                tiles={shelf(MYTHICAL_CHARACTERS).map(item => (
                  <ItemTile key={item.id} item={item} state={itemState(item, stateCtx)} onOpen={() => setOpenId(item.id)} />
                ))}
              />}
            </div>
          )}

          {shownTab === 'skins' && (
            <div className="flex flex-col gap-6">
              {filtering && SHOP_FAMILIES.every(f => shelf(f.items).length === 0) && nothingAffordable}
              {SHOP_FAMILIES.filter(f => shelf(f.items).length > 0).map(family => (
                <section key={family.animal} aria-labelledby={`gem-family-${family.animal}`} className="flex flex-col gap-3">
                  <ShelfHeading id={`gem-family-${family.animal}`} title={family.name} count={collection(ownedIds, family.items)} />
                  <div className="grid grid-cols-3 gap-2.5">
                    {shelf(family.items).map(item => (
                      <ItemTile
                        key={item.id}
                        item={item}
                        label={item.kind === 'character' ? 'Classic' : undefined}
                        state={itemState(item, stateCtx)}
                        onOpen={() => setOpenId(item.id)}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {shownTab === 'items' && (
            <div className="flex flex-col gap-6">
              {filtering && shelf(ACCESSORY_ITEMS).length === 0 && nothingAffordable}
              {SLOTS.map(({ slot, title }) => {
                const slotItems = ACCESSORY_ITEMS.filter(i => i.accessory!.slot === slot)
                const shown = shelf(slotItems)
                if (shown.length === 0) return null
                return (
                  <section key={slot} aria-labelledby={`gem-slot-${slot}`} className="flex flex-col gap-3">
                    <ShelfHeading id={`gem-slot-${slot}`} title={title} count={collection(ownedIds, slotItems)} />
                    <div className="grid grid-cols-3 gap-2.5">
                      {shown.map(item => (
                        <ItemTile key={item.id} item={item} state={itemState(item, stateCtx)} onOpen={() => setOpenId(item.id)} />
                      ))}
                    </div>
                  </section>
                )
              })}
            </div>
          )}

          {shownTab === 'banners' && (
            <Banners
              signedIn={signedIn}
              onSignIn={signIn}
              progress={progress}
              ownedBanners={ownedBanners}
              ownsCustom={ownedIds.has(CUSTOM_BANNER_PURCHASE_ID)}
              pace={pace}
              equipped={equippedBanner}
              isBetaTester={isBetaTester}
              busyId={busyId}
              balance={balance}
              customText={customBannerText}
              onCustomText={setCustomBannerText}
              onEquip={handleEquipBanner}
              onUnlock={handleUnlockBanner}
              onBuyCustom={handleBuyCustomBanner}
              onUpdateCustom={handleUpdateCustomBanner}
            />
          )}
        </div>

        {/* Where gems come from. */}
        <RowGroup title="Earn gems">
          <Row label="A right answer" value="10 gems a point" to="/" testId="gem-earn-answer" />
          {/* The plan bonus is paid only where there is a plan: Pro's (hooks/useDailyPlanBonus.ts). */}
          {isPro && <Row label="Today’s Study Plan" value="Pays the day’s quiz gems again" to="/dashboard" />}
        </RowGroup>

        {/* The one thing bought again: a freeze covers a missed day of the streak. */}
        {signedIn && (
          <RowGroup title="Spend gems">
            <FreezeRow
              held={streak.freezes}
              balance={balance}
              busy={busyId === 'streak-freeze'}
              loading={streak.loading || gemsLoading}
              onBuy={buyFreeze}
            />
          </RowGroup>
        )}
      </div>

      {ledgerOpen && signedIn && (
        <GemLedgerPopup
          userId={userId!}
          balance={balance}
          totalEarned={totalEarned}
          totalSpent={totalSpent}
          owned={ownedIds}
          onClose={() => setLedgerOpen(false)}
        />
      )}

      {openItem && (
        <ItemPopup
          item={openItem}
          state={actionsReady ? itemState(openItem, stateCtx) : null}
          balance={balance}
          pace={pace}
          pinned={pinned === openItem.id}
          busy={busyId === openItem.id || busyId === `wear:${openItem.id}`}
          justBought={justBought === openItem.id}
          animalsLeft={REAL_CHARACTERS.length - collection(ownedIds, REAL_CHARACTERS).owned}
          onClose={() => { setOpenId(null); setJustBought(null) }}
          onBuy={() => buy(openItem)}
          onWear={() => wear(openItem)}
          onPin={() => pin(openItem.id)}
          onSignIn={signIn}
          onUpgrade={() => { setOpenId(null); setJustBought(null); navigate('/upgrade') }}
          onOpenCharacter={() => { setJustBought(null); setOpenId(characterOf(openItem).id) }}
        />
      )}
    </YouScreen>
    </WearingContext.Provider>
  )
}

function bannerText(banner: BannerEquip | null): string | null {
  if (!banner) return null
  if (banner.id === 'custom') return banner.text?.trim() || null
  if (banner.id === 'beta_tester') return 'Beta Tester'
  const award = awardById(banner.id)
  if (award) return award.label
  return DESIGNATION_BANNERS.find(b => b.id === banner.id)?.label ?? null
}

function ShelfHeading({ id, title, count, hideCount }: { id: string; title: string; count: { owned: number; total: number }; hideCount?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 id={id} className="text-[17px] font-bold">{title}</h2>
      {!hideCount && <span className="text-[15px] tabular-nums">{count.owned} of {count.total}</span>}
    </div>
  )
}

/**
 * The mythical animals. Sealed, it is the one filled card on the page: their
 * three shapes behind a padlock and how many real animals are left. Open, it
 * is a shelf like the others. The first time it is seen open, the padlock
 * shakes and springs and the three come out of the dark one by one.
 */
function MythicalShelf({ open, opening, collected, tiles }: { open: boolean; opening: boolean; collected: number; tiles: ReactNode[] }) {
  const total = REAL_CHARACTERS.length
  if (!open || opening) {
    return (
      <section
        aria-labelledby="gem-mythical"
        className={'relative overflow-hidden rounded-[22px] bg-foreground px-5 pb-5 pt-5 text-ground'}
        data-testid="gem-mythical"
      >
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="gem-mythical" className="text-[17px] font-bold">Mythical</h2>
          <span className="text-[15px] tabular-nums">{collected} of {total} animals</span>
        </div>
        <div className="relative mt-4 flex items-center justify-center gap-3">
          {MYTHICAL_CHARACTERS.map((item, i) => (
            <span key={item.id} className={cn('myth-ghost', opening && 'myth-ghost-reveal')} style={{ animationDelay: `${700 + i * 180}ms` }}>
              <AnimalIcon animal={item.animal!} palette={getAnimalPalette(item.animal!)} size={72} plate={false} />
            </span>
          ))}
          <span className={cn('absolute inset-0 flex items-center justify-center', opening && 'myth-lock-break')} aria-hidden="true">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ground bg-foreground">
              <Lock className="h-6 w-6" strokeWidth={2.5} />
            </span>
          </span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-ground/25" role="img" aria-label={`${collected} of ${total} animals collected`}>
          <span className="block h-full rounded-full bg-ground transition-[width] duration-500" style={{ width: `${(collected / total) * 100}%` }} />
        </div>
        <p className="mt-3 text-[15px]">
          {opening ? 'Every animal collected. The mythical ones are out.' : `Collect all ${total} animals to open it. ${total - collected} to go.`}
        </p>
      </section>
    )
  }
  return (
    <section aria-labelledby="gem-mythical" className="flex flex-col gap-3" data-testid="gem-mythical">
      <ShelfHeading id="gem-mythical" title="Mythical" count={{ owned: 0, total: 0 }} hideCount />
      <div className="grid grid-cols-3 gap-2.5">{tiles}</div>
    </section>
  )
}

/**
 * One thing on the shelf. Owned, it is drawn in its colours; not yet, it is its
 * shape alone, which is what makes the shelf a collection to fill. A rare one
 * catches the light.
 */
function ItemTile({ item, state, label, onOpen }: { item: ShopItem; state: ItemState; label?: string; onOpen: () => void }) {
  const owned = state === 'wearing' || state === 'owned'
  const name = label ?? item.name
  const rare = item.rarity === 'rare' || item.rarity === 'mythic'
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${name}. ${tileWords(item, state)}`}
      data-testid={`gem-item-${item.id}`}
      className={cn(
        OUTLINE_TILE, OUTLINE_TILE_PRESSABLE,
        'relative flex flex-col items-center gap-2 overflow-hidden px-2 pb-3 pt-4',
        state === 'wearing' && 'border-2 border-foreground',
        rare && !owned && 'gem-rare-sheen',
      )}
    >
      {state === 'wearing' && <CheckMark className="absolute right-2 top-2 h-5 w-5 text-foreground" label="Wearing" />}
      <Portrait item={item} owned={owned} size={64} />
      <span className="w-full truncate text-[15px] font-semibold leading-tight">{name}</span>
      <span className="flex h-5 items-center text-[13px] font-bold">
        {owned
          ? state === 'wearing' ? 'Wearing' : 'Yours'
          : state === 'needs-character' || state === 'needs-pro' || state === 'needs-collection'
            ? <Lock className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            : <Price gems={item.price} />}
      </span>
    </button>
  )
}

function tileWords(item: ShopItem, state: ItemState): string {
  switch (state) {
    case 'wearing': return 'Wearing'
    case 'owned': return 'Yours'
    case 'needs-character': return `Needs the ${characterOf(item).name}`
    case 'needs-pro': return 'Pro'
    case 'needs-collection': return 'Opens when every animal is collected'
    default: return `${formatGems(item.price)} gems`
  }
}

/** The next thing out of reach, and how many of the reader's days of study away it is. */
function GoalCard({
  goal, pinned, balance, pace, buyable, complete, showing, onShowAffordable, onOpen, onUnpin,
}: {
  goal: ShopItem | null
  pinned: boolean
  balance: number
  /** The reader's gems a day of study (useGemPace); null with none yet. */
  pace: number | null
  buyable: number
  complete: boolean
  /** The shelf already shows only what the balance buys. */
  showing: boolean
  onShowAffordable: () => void
  onOpen: (id: string) => void
  onUnpin: () => void
}) {
  if (!goal && !complete && buyable > 0 && !showing) {
    return (
      <button
        type="button"
        onClick={onShowAffordable}
        className={cn(OUTLINE_CARD, OUTLINE_TILE_PRESSABLE, 'flex w-full items-center gap-4 p-5 text-left', FOCUS)}
        aria-label={`Your gems buy ${buyable === 1 ? 'the next thing' : `${buyable} things`} on the shelf. Show them`}
        data-testid="gem-goal"
      >
        <Sparkles className="h-7 w-7 shrink-0" strokeWidth={2} aria-hidden="true" />
        <span className="min-w-0 flex-1 text-[17px] font-semibold leading-snug">
          Your gems buy {buyable === 1 ? 'the next thing' : `${buyable} things`} on the shelf.
        </span>
        <span className="shrink-0 text-[15px] font-bold underline underline-offset-4">Show</span>
      </button>
    )
  }
  if (!goal) {
    return (
      <section className={cn(OUTLINE_CARD, 'flex items-center gap-4 p-5')} aria-label="Saving for" data-testid="gem-goal">
        <Sparkles className="h-7 w-7 shrink-0" strokeWidth={2} aria-hidden="true" />
        <p className="text-[17px] font-semibold leading-snug">
          {complete
            ? 'Every character and skin here is yours.'
            : `Your gems buy ${buyable === 1 ? 'the next thing' : `${buyable} things`} on the shelf.`}
        </p>
      </section>
    )
  }
  const left = gemsToGo(goal.price, balance)
  return (
    <section className={cn(OUTLINE_CARD, 'p-5')} aria-label="Saving for" data-testid="gem-goal">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-bold">Saving for</h2>
        {pinned && (
          <button type="button" onClick={onUnpin} className={cn('-my-2 h-9 rounded-full px-2 text-[15px] font-semibold underline underline-offset-4', FOCUS)}>
            Stop saving
          </button>
        )}
      </div>
      <button type="button" onClick={() => onOpen(goal.id)} aria-haspopup="dialog" className={cn('mt-3 flex w-full items-center gap-4 rounded-[14px] text-left', FOCUS)}>
        <Portrait item={goal} owned={false} size={56} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[17px] font-bold">{goal.name}</span>
          <span className="mt-0.5 block text-[15px] tabular-nums">
            {formatGems(Math.min(balance, goal.price))} of <Price gems={goal.price} />
          </span>
        </span>
      </button>
      <Meter ratio={balance / goal.price} className="mt-4" label={`${formatGems(balance)} of ${formatGems(goal.price)} gems`} />
      <p className="mt-3 text-[15px]">{awayLine(left, daysAway(left, pace))}</p>
    </section>
  )
}

/** A handful of gems thrown up from the thing just bought. */
function GemBurst() {
  const gems = useMemo(() => Array.from({ length: 14 }, (_, i) => {
    const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.2 : -0.1)
    const reach = 80 + ((i * 37) % 50)
    return {
      '--gem-dx': `${Math.round(Math.cos(angle) * reach)}px`,
      '--gem-dy': `${Math.round(Math.sin(angle) * reach - 30)}px`,
      '--gem-spin': `${(i % 3 - 1) * 180}deg`,
      animationDelay: `${(i % 4) * 40}ms`,
    } as CSSProperties
  }), [])
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2">
      {gems.map((style, i) => (
        <span key={i} className="gem-fly absolute -ml-2 -mt-2" style={style}>
          <Gem className="h-4 w-4" strokeWidth={2.25} />
        </span>
      ))}
    </span>
  )
}

/** One thing, big: what it is, and the one thing to do about it. */
function ItemPopup({
  item, state, balance, pace, pinned, busy, justBought, animalsLeft,
  onClose, onBuy, onWear, onPin, onSignIn, onUpgrade, onOpenCharacter,
}: {
  item: ShopItem
  state: ItemState | null
  balance: number
  /** The reader's gems a day of study (useGemPace); null with none yet. */
  pace: number | null
  pinned: boolean
  busy: boolean
  justBought: boolean
  animalsLeft: number
  onClose: () => void
  onBuy: () => void
  onWear: () => void
  onPin: () => void
  onSignIn: () => void
  onUpgrade: () => void
  onOpenCharacter: () => void
}) {
  const wearingNow = useContext(WearingContext)
  const accessory = item.accessory
  const character = accessory ? null : characterOf(item)
  const left = gemsToGo(item.price, balance)
  const kind = accessory
    ? `${rarityLabel(item.rarity)} ${SLOTS.find(s => s.slot === accessory.slot)!.one.toLowerCase()}`
    : item.kind === 'character'
      ? `${rarityLabel(item.rarity)} character`
      : `${rarityLabel(item.rarity)} skin for the ${character!.name}`

  const main = (() => {
    if (busy || state === null) return { label: <Loader2 className="h-5 w-5 animate-spin" aria-label="Working" />, disabled: true }
    switch (state) {
      case 'wearing': return accessory
        ? { label: 'Take it off', onClick: onWear }
        : { label: <><CheckMark className="h-5 w-5" /> Wearing</>, disabled: true }
      case 'owned': return { label: 'Wear it', onClick: onWear }
      case 'sign-in': return { label: 'Sign in to buy', onClick: onSignIn }
      case 'needs-character': return { label: `See the ${character!.name}`, onClick: onOpenCharacter }
      case 'needs-pro': return { label: 'Upgrade to buy', onClick: onUpgrade }
      case 'needs-collection': return { label: `${animalsLeft} ${animalsLeft === 1 ? 'animal' : 'animals'} to go`, disabled: true }
      case 'affordable': return { label: <>Buy for <Price gems={item.price} /></>, onClick: onBuy, testId: 'gem-buy' }
      case 'short': return pinned
        ? { label: 'Saving for this', disabled: true }
        : { label: 'Save for this', onClick: onPin }
    }
  })()

  const owned = state === 'owned' || state === 'wearing'

  return (
    <Popup onClose={onClose} labelledBy="gem-item-title" className="sm:max-w-[420px]">
      <div className="flex flex-col items-center px-6 pb-6 pt-4 text-center" data-testid="gem-item-popup">
        <div className="relative mt-2 flex h-[188px] w-full items-center justify-center">
          <span aria-hidden="true" className="absolute bottom-3 h-3.5 w-28 rounded-[50%] bg-foreground opacity-15" />
          <span key={justBought ? 'bought' : 'shown'} className={cn('relative', justBought && 'gem-reveal')}>
            <AvatarDisplay avatarUrl={avatarOf(item, wearingNow)} initials="" size={160} />
          </span>
          {justBought && <GemBurst />}
        </div>
        {justBought && <p className="mt-2 text-[13px] font-bold uppercase tracking-[0.2em]" role="status">It’s yours</p>}
        <PopupTitle id="gem-item-title" className="mt-2">{item.name}</PopupTitle>
        <p className="mt-1 text-[15px]">{kind}</p>
        {item.quote && <p className="mt-4 text-[17px] italic leading-snug">“{item.quote}”</p>}

        {!owned && state !== 'sign-in' && item.price > 0 && (
          <div className="mt-6 w-full text-left">
            <div className="flex items-baseline justify-between text-[15px]">
              <span className="font-bold">Your gems</span>
              <span className="tabular-nums">{formatGems(Math.min(balance, item.price))} of {formatGems(item.price)}</span>
            </div>
            <Meter ratio={balance / item.price} className="mt-2" />
            {state === 'short' && (
              <p className="mt-2 text-[15px]">{awayLine(left, daysAway(left, pace))}</p>
            )}
            {state === 'needs-character' && (
              <p className="mt-2 text-[15px]">A skin is worn by its character. Get the {character!.name} first.</p>
            )}
            {state === 'needs-collection' && (
              <p className="mt-2 text-[15px]">The mythical animals open once you’ve collected all {REAL_CHARACTERS.length} real ones.</p>
            )}
          </div>
        )}

        <Button
          size="main"
          className={cn('mt-6 w-full', state === 'needs-pro' && PRO_LOCKED_EDGE)}
          disabled={main.disabled}
          onClick={main.onClick}
          data-testid={'testId' in main ? main.testId : undefined}
          data-sound={state === 'affordable' ? 'none' : undefined}
        >
          {main.label}
        </Button>
      </div>
    </Popup>
  )
}

/** The banners: earned by passing, given to beta testers, or bought and written. */
function Banners({
  signedIn, onSignIn, progress, ownedBanners, ownsCustom, pace, equipped, isBetaTester, busyId, balance,
  customText, onCustomText, onEquip, onUnlock, onBuyCustom, onUpdateCustom,
}: {
  signedIn: boolean
  onSignIn: () => void
  progress: Record<string, string>
  ownedBanners: Set<string>
  ownsCustom: boolean
  pace: number | null
  equipped: BannerEquip | null
  isBetaTester: boolean
  busyId: string | null
  balance: number
  customText: string
  onCustomText: (text: string) => void
  onEquip: (equip: BannerEquip) => void
  onUnlock: (id: string) => void
  onBuyCustom: () => void
  onUpdateCustom: () => void
}) {
  if (!signedIn) {
    return (
      <section aria-labelledby="gem-banners" className="flex flex-col gap-3">
        <h2 id="gem-banners" className="text-[17px] font-bold">Banners</h2>
        <p className="text-[15px]">A banner rides under your character. Sign in to earn and wear one.</p>
        <Button variant="edge" onClick={onSignIn} className="self-start">Sign in</Button>
      </section>
    )
  }

  const spin = <Loader2 className="h-4 w-4 animate-spin" aria-label="Working" />

  return (
    <div className="flex flex-col gap-7">
      <section aria-labelledby="gem-awards" className="flex flex-col gap-3" data-testid="gem-awards">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="gem-awards" className="text-[17px] font-bold">Awards</h2>
          <span className="text-[15px] tabular-nums">{AWARDS.filter(a => ownedBanners.has(a.id)).length} of {AWARDS.length}</span>
        </div>
        <p className="text-[15px]">Gems can’t buy these. Each one is stamped for something you did.</p>
        {AWARDS.map(award => {
          const owned = ownedBanners.has(award.id)
          const busy = busyId === `equip-banner:${award.id}`
          return (
            <div key={award.id} className={cn(OUTLINE_TILE, 'flex flex-col gap-3 p-4')} data-testid={`gem-award-${award.id}`}>
              <BannerCard id={award.id} label={award.label} sub={award.short} locked={!owned} />
              {owned ? (
                <>
                  {equipped?.id === award.id ? (
                    <Button variant="edge" disabled className="w-full gap-2"><CheckMark className="h-4 w-4 text-foreground" />Wearing</Button>
                  ) : (
                    <Button variant="edge" onClick={() => onEquip({ id: award.id })} disabled={busy} className="w-full">
                      {busy ? spin : 'Wear it'}
                    </Button>
                  )}
                  <button
                    type="button"
                    onClick={() => requestBannerUnlock({ banner: award.id, replay: true })}
                    className={cn('h-10 self-center rounded-full px-3 text-[15px] font-semibold underline underline-offset-4', FOCUS)}
                  >
                    Stamp it again
                  </button>
                </>
              ) : (
                <p className="flex items-center gap-2 text-[15px]"><Lock className="h-4 w-4 shrink-0" aria-hidden="true" /> {award.how}</p>
              )}
            </div>
          )
        })}
      </section>

      <section aria-labelledby="gem-designations" className="flex flex-col gap-3">
        <h2 id="gem-designations" className="text-[17px] font-bold">Designations</h2>
        <p className="text-[15px]">Free once you’ve passed every requirement.</p>
        {DESIGNATION_BANNERS.map(banner => {
          const { done, total } = bannerProgress(banner, progress)
          const earned = isBannerEarned(banner, progress)
          const owned = ownedBanners.has(banner.id)
          const isEquipped = equipped?.id === banner.id
          const busy = busyId === `unlock-banner:${banner.id}` || busyId === `equip-banner:${banner.id}`
          return (
            <div key={banner.id} className={cn(OUTLINE_TILE, 'flex flex-col gap-3 p-4')}>
              <BannerCard id={banner.id} label={banner.label} sub={banner.fullName} locked={!(earned || owned)} />
              <div className="flex items-baseline justify-between text-[15px]">
                <span className="font-bold">Requirements</span>
                <span className="tabular-nums">{done} of {total}</span>
              </div>
              <Meter ratio={done / total} />
              {isEquipped ? (
                <Button variant="edge" disabled className="w-full gap-2"><CheckMark className="h-4 w-4 text-foreground" />Wearing</Button>
              ) : owned ? (
                <Button variant="edge" onClick={() => onEquip({ id: banner.id })} disabled={busy} className="w-full">{busy ? spin : 'Wear it'}</Button>
              ) : earned ? (
                <Button variant="edge" onClick={() => onUnlock(banner.id)} disabled={busy} className="w-full">{busy ? spin : 'Collect and wear'}</Button>
              ) : (
                <p className="flex items-center gap-2 text-[15px]"><Lock className="h-4 w-4" aria-hidden="true" /> {total - done} to go</p>
              )}
            </div>
          )
        })}
      </section>

      <section aria-labelledby="gem-beta" className="flex flex-col gap-3">
        <h2 id="gem-beta" className="text-[17px] font-bold">Beta Tester</h2>
        <div className={cn(OUTLINE_TILE, 'flex flex-col gap-3 p-4')}>
          <BannerCard id="beta_tester" label="Beta Tester" sub="Early adopter" />
          {isBetaTester ? (
            equipped?.id === 'beta_tester' ? (
              <Button variant="edge" disabled className="w-full gap-2"><CheckMark className="h-4 w-4 text-foreground" />Wearing</Button>
            ) : ownedBanners.has('beta_tester') ? (
              <Button variant="edge" onClick={() => onEquip({ id: 'beta_tester' })} disabled={busyId === 'equip-banner:beta_tester'} className="w-full">
                {busyId === 'equip-banner:beta_tester' ? spin : 'Wear it'}
              </Button>
            ) : (
              <Button variant="edge" onClick={() => onUnlock('beta_tester')} disabled={busyId === 'unlock-banner:beta_tester'} className="w-full">
                {busyId === 'unlock-banner:beta_tester' ? spin : 'Collect and wear'}
              </Button>
            )
          ) : (
            <p className="flex items-center gap-2 text-[15px]"><Lock className="h-4 w-4" aria-hidden="true" /> Given to beta testers</p>
          )}
        </div>
      </section>

      <section aria-labelledby="gem-custom" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="gem-custom" className="text-[17px] font-bold">Your own words</h2>
          {!ownsCustom && <Price gems={CUSTOM_BANNER_PRICE} className="text-[15px] font-bold" />}
        </div>
        <p className="text-[15px]">
          {ownsCustom ? 'Yours. Changing the words is free.' : `Up to ${CUSTOM_BANNER_MAX_CHARS} letters and spaces. Changing them later is free.`}
        </p>
        <div className={cn(OUTLINE_TILE, 'flex flex-col gap-3 p-4')}>
          <BannerCard id="custom" label={customText.trim() || <span className="opacity-30">Your words</span>} />
          <label className="flex h-12 items-center gap-2 rounded-full border-[1.5px] border-foreground px-4 focus-within:ring-2 focus-within:ring-ring">
            <span className="sr-only">Banner words</span>
            <input
              value={customText}
              onChange={e => onCustomText(e.target.value.slice(0, CUSTOM_BANNER_MAX_CHARS))}
              placeholder="Fully credible"
              maxLength={CUSTOM_BANNER_MAX_CHARS}
              className="min-w-0 flex-1 bg-transparent text-[17px] outline-none placeholder:text-foreground/40"
            />
            <span className="shrink-0 text-[13px] tabular-nums">{customText.length}/{CUSTOM_BANNER_MAX_CHARS}</span>
          </label>
          {ownsCustom ? (
            equipped?.id === 'custom' && equipped.text === customText.trim() ? (
              <Button variant="edge" disabled className="w-full gap-2"><CheckMark className="h-4 w-4 text-foreground" />Wearing</Button>
            ) : (
              <Button variant="edge" onClick={onUpdateCustom} disabled={busyId === 'equip-banner:custom' || !customText.trim()} className="w-full">
                {busyId === 'equip-banner:custom' ? spin : equipped?.id === 'custom' ? 'Change and wear' : 'Wear it'}
              </Button>
            )
          ) : balance >= CUSTOM_BANNER_PRICE ? (
            <Button variant="edge" onClick={onBuyCustom} disabled={busyId === CUSTOM_BANNER_PURCHASE_ID || !customText.trim()} className="w-full gap-1.5">
              {busyId === CUSTOM_BANNER_PURCHASE_ID ? spin : <>Buy for <Price gems={CUSTOM_BANNER_PRICE} /></>}
            </Button>
          ) : (
            <p className="text-[15px]">
              {awayLine(gemsToGo(CUSTOM_BANNER_PRICE, balance), daysAway(gemsToGo(CUSTOM_BANNER_PRICE, balance), pace))}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}

/** A streak freeze: how many are held, and the way to buy one. */
function FreezeRow({
  held, balance, busy, loading, onBuy,
}: {
  held: number
  balance: number
  busy: boolean
  loading: boolean
  onBuy: () => void
}) {
  const full = held >= MAX_STREAK_FREEZES
  const short = balance < STREAK_FREEZE_PRICE
  return (
    <div className="flex min-h-[56px] items-center gap-3 py-2" data-testid="gem-streak-freeze">
      <span className="min-w-0 flex-1">
        <span className="block text-[17px] font-medium">Streak freeze</span>
        <span className="block text-[15px]">
          Covers a missed day. {loading ? '' : `${held} of ${MAX_STREAK_FREEZES} held.`}
        </span>
      </span>
      <Button variant="edge" onClick={onBuy} disabled={loading || busy || full || short} className="shrink-0 gap-1.5">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : full ? 'Full' : <>Buy for <Price gems={STREAK_FREEZE_PRICE} /></>}
      </Button>
    </div>
  )
}

/**
 * The balance, explained: what the reader has earned and spent, each split by
 * where it came from or went (lib/gemLedger.ts), and the latest payments.
 */
function GemLedgerPopup({
  userId, balance, totalEarned, totalSpent, owned, onClose,
}: {
  userId: string
  balance: number
  totalEarned: number
  totalSpent: number
  owned: ReadonlySet<string>
  onClose: () => void
}) {
  const [awards, setAwards] = useState<LedgerAward[] | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let cancelled = false
    void (async () => {
      const { data, error } = await supabase
        .from('gem_awards')
        .select('reason, amount, created_at, exam')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1000)
      if (cancelled) return
      if (error) { setFailed(true); setAwards([]); return }
      setAwards((data ?? []) as LedgerAward[])
    })()
    return () => { cancelled = true }
  }, [userId])

  const earned = awards ? earnedLines(failed ? [] : awards, totalEarned) : []
  const spent = spentLines(owned, totalSpent)
  const recent = awards ? recentAwards(awards) : []
  const day = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })

  return (
    <Popup onClose={onClose} labelledBy="gem-ledger-title" className="sm:max-w-[420px]">
      <div className="flex flex-col gap-6 px-6 pb-6 pt-4" data-testid="gem-ledger">
        <div className="text-center">
          <PopupTitle id="gem-ledger-title">Your gems</PopupTitle>
          <p className="mt-2 inline-flex items-center gap-2 text-[34px] font-bold tabular-nums leading-none">
            <Gem className="h-7 w-7" strokeWidth={2.25} aria-hidden="true" />
            {formatGems(balance)}
          </p>
          <p className="mt-2 text-[15px] tabular-nums">
            {formatGems(totalEarned)} earned, {formatGems(totalSpent)} spent
          </p>
        </div>

        <LedgerGroup title="Earned" total={totalEarned} lines={earned} loading={!awards} testId="gem-ledger-earned" />
        <LedgerGroup title="Spent" total={totalSpent} lines={spent} sign="−" testId="gem-ledger-spent" />

        {recent.length > 0 && (
          <section className="flex flex-col" aria-label="Latest">
            <h3 className="mb-1 text-[15px] font-bold">Latest</h3>
            <ul className={cn(OUTLINE_TILE, 'flex flex-col divide-y divide-border px-4')}>
              {recent.map((a, i) => (
                <li key={i} className="flex min-h-[48px] items-center gap-3 text-[15px]">
                  <span className="min-w-0 flex-1 truncate">
                    {reasonLabel(a.reason)}{a.exam ? ` · ${a.exam}` : ''}
                  </span>
                  <span className="shrink-0">{day.format(new Date(a.created_at))}</span>
                  <span className="w-16 shrink-0 text-right font-bold tabular-nums">+{formatGems(a.amount)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {failed && <p className="text-[15px]">The breakdown didn’t load. The totals above are still right.</p>}
      </div>
    </Popup>
  )
}

function LedgerGroup({
  title, total, lines, loading = false, sign = '+', testId,
}: { title: string; total: number; lines: LedgerLine[]; loading?: boolean; sign?: string; testId: string }) {
  return (
    <section className="flex flex-col" aria-label={title} data-testid={testId}>
      <div className="mb-1 flex items-baseline justify-between">
        <h3 className="text-[15px] font-bold">{title}</h3>
        <span className="text-[15px] font-bold tabular-nums">{formatGems(total)}</span>
      </div>
      <div className={cn(OUTLINE_TILE, 'flex flex-col px-4 py-2')}>
        {loading ? (
          <Loader2 className="my-2 h-5 w-5 animate-spin self-center" aria-label="Loading" />
        ) : lines.length === 0 ? (
          <p className="py-2 text-[15px]">Nothing yet.</p>
        ) : lines.map(line => (
          <div key={line.key} className="py-2">
            <div className="flex items-baseline justify-between gap-3 text-[15px]">
              <span className="min-w-0 truncate">
                {line.label}{line.count > 1 ? <span className="tabular-nums"> · {line.count}</span> : null}
              </span>
              <span className="shrink-0 font-semibold tabular-nums">{sign}{formatGems(line.gems)}</span>
            </div>
            <Meter ratio={total > 0 ? line.gems / total : 0} className="mt-1.5" />
          </div>
        ))}
      </div>
    </section>
  )
}
