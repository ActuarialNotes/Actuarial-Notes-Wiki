---
paths:
  - "quiz/src/pages/Community*"
  - "quiz/src/components/community/**"
  - "quiz/src/lib/community*"
  - "quiz/src/lib/community/**"
  - "quiz/src/hooks/useCommunity*"
  - "quiz/src/data/community*"
  - "quiz/api/community-*.js"
  - "quiz/scripts/community-*.mjs"
  - "quiz/e2e/community.spec.ts"
---

# Community

- `docs/community.md` — **Community** (`/community`, a row of the account menu and of You, and a
  card on Today once out of Preview — `COMMUNITY_TODAY_CARD`, `components/today/CommunityTodayRow.tsx`;
  Preview: one approved account — `COMMUNITY_APPROVED_EMAILS` in `lib/community/access.ts`, behind
  `COMMUNITY_ENABLED`). **Since 2026-12-19 it is map first**: the map behind three tabs, **Nearby**
  (layers Events / Groups / Your sitting and *Next 3 months*, the map and the list pointing at each
  other), **Following** (one list by kind, Events as List or Month, unfollow in place) and the **Feed**
  (posts and media together, Your exams first); the logic is `lib/community/hub.ts`, old tabs land
  through `resolveHubTab`, every event and group has an address (`/community/event|group/<id>`),
  readers on a sitting are counted per city from 5 (`20261220_community_presence.sql`,
  `hooks/useCommunityPresence.ts`), the city is kept on the account (`user_metadata.community_city`).
  **Since 2027-01-02 it is drawn as Jobs is** (`docs/community.md`, *The look*): the globe behind, the list a
  panel or a three-stop sheet, filled rows, an icon a detail (`CommunityMeta.tsx`). The frame is shared with
  Jobs in `components/community/MapScreen.tsx`, so a change there changes both: run both specs
  (`e2e/community.spec.ts`, `e2e/apply.spec.ts`).
  Some of what follows describes the tabs before that and is kept for its parts. Where actuaries
  gather — r/actuary's newest posts, read live through the
  Arctic Shift archive by `quiz/api/community-feed.js` and shown as posted; upcoming meetings and
  the communities themselves (forums, the CAS regional affiliates, local clubs, student
  associations), transcribed from their own pages into `data/communityEvents.ts` /
  `data/communityPlaces.ts` with `source` and `checked`. Since 2026-11-30 it is tabs —
  Events, Groups, **Calendar** (2026-12-14), **Media** (2026-12-15) and Posts (`lib/community/screen.ts`): one city, chosen from the *Near <city>* heading, sorts events and
  groups by distance (`lib/community/places.ts`; an affiliate matched by the territory it names,
  `servingHome`), Posts alone has a **topic** filter (`lib/community/topics.ts` — plain word
  patterns, never a model) and opens on the reader's own exams (`examTopics`), and a row opens a
  popup whose one filled button goes out (`components/community/`). An event's and a group's popup open on a **photo** of the venue or the city (2026-12-15): freely licensed Wikimedia Commons files, copied locally and credited, written by `quiz/scripts/community-photos.mjs` into `data/communityPhotos.json` (`lib/community/photos.ts`; never hand-edit it). An event is replied to (Going,
  Interested, Not going) and a group followed from their popups, listed on Events and Groups under
  **Following** (after *Near <city>*), and an event goes on the reader's calendar (Google, Outlook, or an .ics file:
  `lib/community/calendar.ts`, all-day entries). The **Calendar** tab
  (`components/community/CommunityCalendar.tsx` over `lib/community/calendarView.ts`) shows the
  reader's own calendar, the groups followed together, one group's or every event as a month, days
  with an event marked by the reply, filtered by reply. City,
  radius, last tab, filter and follows are localStorage (`hooks/useCommunity.ts`). **Media** is the
  podcasts, YouTube videos and articles the bodies publish, read off their own RSS and Atom feeds by
  `quiz/api/community-media.js` (`MEDIA_FEEDS`, each with the page it was found on) and played,
  embedded (youtube-nocookie, playing muted as soon as its popup opens, YouTube's controls off and the popup's own Sound on and pause buttons over it) or read in a popup
  (`components/community/Media.tsx` over `lib/community/media.ts`); a group with a feed lists its
  latest in its popup; the tab has a search field and a **Source** filter beside its kind chips (`searchMedia`, `fromSources`; the address carries `q` and `source`). Events and Groups open on a
  **map** (`components/community/CommunityMap.tsx` over `lib/community/map.ts`, d3-geo on a canvas): a
  slowly turning globe with the catalogue's cities marked while no city is chosen, zoomed in on the
  city and its reach once one is, with borders, rivers and nearby towns faded in; its geography is
  Natural Earth's, `data/communityMap.json` (the globe) and `data/communityMapDetail.json` (fetched
  once a city is chosen), written by `quiz/scripts/community-map.mjs` (never hand-edit them).
  **Live profiles** (roadmap X18, Phase 1, `docs/community-makeover.md` §4.1, guidelines
  `docs/community-content-policy.md`): off by default; a reader 18 or older who accepts the
  guidelines goes live with a handle, their Gem Shop character (never a photo) and the details
  they switch on, and shows on the **People** tab (off the tab row since 2026-12-15, `PEOPLE_TAB_SHOWN` in `lib/community/screen.ts`) and in face piles (three readers up). Another
  reader is read only through the functions in `20261218_community_profiles.sql` (tested by
  `supabase/tests/community_profiles.sql`); replies and group follows sync to the account
  (`lib/community/followSync.ts`); reports go to `/community/moderate`, the maintainer's alone. Read before touching
  anything named `community*` or `Community`.
