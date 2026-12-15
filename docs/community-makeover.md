# Community makeover: pictures, people and live profiles

Proposed 2026-12-15 (roadmap X18). **Phase 1 is built** (2026-12-15, §4.1); Phases 2 and 3 are
not. `community.md` says what the code does. The design and 100 further ideas are on the canvas
<https://claude.ai/artifact/25dMTthe5iCK4nZ4VmqqZw> (all readers, handles, counts and posts there
are sample data; events, groups and logos are real catalogue entries).

## 1. The maintainer's decisions (2026-12-15)

1. **The colour rule is reversed.** Community uses colour and pictures again, carefully and with
   intention (§2). This replaces the *No colour* rule of the 2026-11-30 redesign.
2. **Public profiles are off by default.** Nothing about a reader shows in Community until they
   turn it on.
3. **A reader can go live** to connect and post. Going live means accepting the community
   guidelines, and what is posted is checked (`community-content-policy.md`).

## 2. Colour with intention

Colour in Community carries identity, never a verdict. The rules:

1. **Every colour means one thing.** The kind colours already in the code (`GROUP_FILTER_COLOUR`:
   blue society, orange local club, purple students, teal forum and so on) mark *what kind of
   thing* a row is. Presence is blue. No second meaning for any of them.
2. **Green and red stay out.** They mean right and wrong everywhere else in the app.
3. **Pictures carry the colour; text doesn't.** Body text stays one colour on the ground. Colour
   lives in avatars, logos, kind dots, monogram tiles and the date tile's month.
4. **One filled button a screen** still holds. A colourful card is not a second call to action.
5. **Contrast as drawn.** Text on a tint passes 4.5:1; a colour that must be told apart from
   another also differs in lightness.
6. **No decoration for its own sake.** No gradient heroes, flames or glow. If a colour can't say
   what it means in a word, it goes.

## 3. The picture for each thing

| Thing | Picture | Source |
|---|---|---|
| A reader | Their Gem Shop character and colourway | `AvatarDisplay`, already on the account. No photo uploads in v1, which also keeps image moderation off the table |
| An r/actuary author | A symmetric pattern hashed from the username | Drawn, never a face, so it claims nothing about the person |
| An organiser or group | Its own logo | Copied into `quiz/public/community-logos/` with its source, as the Store does; a monogram tile in the kind's colour when there is none |
| An event | A date tile on a map of the venue city | Cut from `communityMapDetail.json`; an online event gets a plain tile |
| Who else | Face piles, a *studying now* dot, credential level squares | Live profiles only, and no pile below three |

## 4. The live profile

**Off** (the default): the reader uses Community exactly as today. Their replies and follows are
private, kept in the browser, and they appear nowhere.

**Going live** is one flow from Community or Settings → *Your profile*:

1. **Choose what shows.** Character (always), handle (required, unique, checked by the word rules;
   never derived from the email), then switches: exams and sitting, city, credential path, streak,
   public replies to events, groups followed. Each starts off except exams and sitting.
2. **Read and accept the guidelines** (`community-content-policy.md` §1).
3. **Live.** The profile shows on People, in face piles and on posts. A *Live* mark on the
   reader's own avatar on Community says so.

**Pause** turns it off at once: the profile, piles and posts disappear from other readers'
screens immediately. Posts are kept for 30 days in case the reader comes back, then deleted
(D52).

**What a live reader can do**, in phases:

| Phase | Adds | Why this order |
|---|---|---|
| 1 | Live profile, public replies, follows of groups and readers, the People tab, face piles | No free text beyond the handle: almost nothing to moderate |
| 2 | Study-together requests (both accept before contact details or messages) | The first contact between readers, accept-gated |
| 3 | Posts and replies inside an exam's cohort | Free text, held and checked as the guidelines say (D51) |

Signed-in accounts only, 18 or older (D49, settled 2026-12-15: the reader confirms it when they
first go live, and the database refuses a live profile without it).

### 4.1 Phase 1, as built (2026-12-15)

- **Data.** `supabase/migrations/20261218_community_profiles.sql`: `community_profiles` (one row
  per account, readable by its owner only; written through `save_community_profile`,
  `pause_community_profile`, `delete_community_profile`), the reader's replies and group follows
  (`community_rsvps`, `community_group_follows`, the owner's own rows), reader follows and blocks
  (written through functions), reports, moderators and the append-only `community_mod_actions`.
  Another reader is only ever read through a function that returns a live, unhidden, unblocked
  profile's switched-on fields: `community_people`, `community_profile`, and the face piles
  (`community_event_readers`, `community_group_readers`, from three readers up). Tested by
  `supabase/tests/community_profiles.sql`.
- **The app.** `lib/community/profile.ts` (fields, handle format, rows, lines),
  `guidelines.ts` (the seven rules and the version, held to the migration by its test),
  `identicon.ts` (a post author's pattern) and `followSync.ts` (replies and group follows joined
  into the account once per device, then the account wins). Hooks:
  `hooks/useCommunityProfile.ts`, `hooks/useCommunityFollowSync.ts`.
- **The screen.** A **People** tab (`components/community/People.tsx`): the reader's own profile
  card (or *Set up your profile*), then the live readers on the exam in focus, the reader's own
  sitting first and readers they follow first within it. A reader who isn't live can see the
  list; no one sees them. **Your profile** (`ProfileSheet.tsx`): handle, the Gem Shop character
  (never a photo), a switch per detail (the exam on, the rest off), then the guidelines and *I am
  18 or older* before going live; *Turn off your profile* and *Delete your profile*. A reader
  (`ReaderPopup.tsx`): what they show, Follow, Report (which rule, a note) and Block. Event and
  group popups show the face pile of readers going or following. Posts lead with the author's
  pattern; a group with no logo has its kind's icon washed in the kind's colour.
- **Moderation** (D50, settled 2026-12-15: the maintainer alone). `/community/moderate`
  (`pages/CommunityModerate.tsx`), linked from People for a moderator: open reports and review
  requests with Hide, Replace handle, Dismiss or Restore, and the hidden profiles. A hidden reader
  sees which rule on People and can ask for another look. The block list of words is loaded into
  `community_blocked_terms` with the service role and never committed.
- **Not yet.** An unblock list, profile settings outside Community, the analytics events (§5.7)
  and the privacy-policy section (§5.5).

## 5. What else is recommended

1. **Pilot on one cohort.** Exam 5, Spring 2027 sitting, invited readers, before anyone else
   sees People. A cohort feature can't be tested by one person, and an empty People tab teaches
   readers the feature is dead. Open a cohort only once it has a dozen live profiles.
2. **Move Community out from under You.** A row inside the profile is hard to find. Give it a
   card on Today (one line a day: your cohort, an event near you, a thread on your exam).
3. **Move the reader's state to the server.** Replies, follows and the city are localStorage
   today (`community.v1`). Live profiles need a table with row-level security, and the private
   state should move with it so it follows the account (the open item under D26).
4. **Build moderation before posting.** The queue, the append-only action log, reports and the
   word rules come in Phase 1, so Phase 3 starts with them working.
5. **Write the privacy section first.** What is public, what is kept and for how long, how
   deletion covers it. Account deletion and the data export must include everything here.
6. **Count with a threshold.** No count, face pile or city figure below three readers (five for
   a city), so no one can be singled out.
7. **Measure it.** `community_profile_live`, `community_rsvp`, `study_request_sent` /
   `_accepted`, `community_report`, with no personal data in a parameter
   (`analytics-and-monitoring.md`), and a Community section in the usage report.
8. **Exam-window care.** During a sitting's window, hold that cohort's posts that touch the exam
   and show a one-line reminder of rule 2 above the composer.

## 6. Open decisions

| # | Decision | Default until decided |
|---|---|---|
| D48 | Who can go live in the pilot: invited readers, Pro, or every signed-in reader | Invited readers in one cohort |
| D51 | Whether Phase 3 (free-text posts) is built, or Community stays structured | Phases 1–2 only |
| D52 | How long a paused profile's posts are kept before deletion | 30 days |
