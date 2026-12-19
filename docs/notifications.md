# Notifications

What the app tells a reader it has done, kept in one list they can read again
at `/you/notifications`. Built 2026-12-18, first for the change to how levels
move (`docs/concept-learning-progression.md`, "What an answer counts for") and
for Pro extended by hand (`docs/pro-extensions.md`).

## What is in it

Two sources, merged newest first by `inboxItems` in `quiz/src/lib/notifications.ts`:

1. **Announcements**, authored in `quiz/src/data/announcements.ts`: a change to
   the app a reader would notice. Each has an `id` (never reused or changed: the
   read marks are kept by it), a `date` it shows from, a `title`, the `body` as
   paragraphs and an optional `link`. `audience: 'existing'` shows it only to a
   reader who started before its date (`announcementsFor`): the account's
   `created_at`, or for a visitor the first answer this browser recorded
   (`readLocalMastery('guest')`). A visitor with no answers sees none of them; a
   new account never hears about how things used to work.
2. **Pro extensions**, the account's `pro_extensions` rows (the last five,
   `hooks/useProExtensions.ts`), in `extensionNotice`'s words, listed as
   `pro:<row id>`.

## Where it shows

- **Today**: the newest unread item, as a `Notice`
  (`components/today/NotificationNotice.tsx`). An announcement shows its first
  paragraph and **Read more** (to the item on the page); a Pro extension shows
  in full. With more unread, a second pill says how many. The ✕ marks the item
  read.
- **The character's ring**: a dot on the profile button (phone) and the rail's
  way to You (wide screen) while anything is unread (`UnreadDot` in
  `components/nav/ProfileButton.tsx`), and a count beside **Notifications** in
  the account menu and on You.
- **`/you/notifications`** (`pages/Notifications.tsx`): every item, the unread
  ones marked **New** for that visit and read from then on. `?item=<id>`
  scrolls to one.

## Read marks

`stores/notifications.ts` keeps `item id → when read` in the browser (one key
for a visitor, one per account) and in the account's
`user_metadata.notifications_read`, written a few seconds after a change.
`components/NotificationSync.tsx` joins the visitor's marks into the account's
on sign-in, the way the sticker book does. A Pro item marked read also calls
`mark_pro_extension_seen`, and a row with `seen_at` reads as read everywhere.

## Writing one

Follow `docs/writing-style.md` and the `app-copy` skill: the title says what
changed, the paragraphs what it means for the reader with the app's real
figures, and the last one what stays the same. Date it the day it ships, add it
at the top of `ANNOUNCEMENTS`, and use `audience: 'existing'` when the news is
only news to someone used to the old way. Nothing is sent by email or push.
