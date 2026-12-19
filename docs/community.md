# Community

Community (`/community`, a row of You) is a hub for connecting with other actuaries. It doesn't
host a conversation of its own. It links to the places where actuaries already gather and
answers three questions, one tab each:

1. **Events:** what is coming up near me? Upcoming meetings, sorted by distance from the
   reader's city.
2. **Groups:** where can I join in? Forums, the CAS regional affiliates, local actuaries'
   clubs and student associations.
3. **Posts:** what are actuaries saying? The newest posts on r/actuary, exactly as they were
   posted.
4. **Media:** what can I listen to, watch and read? The newest podcast episodes, videos and
   articles from the feeds the actuarial bodies publish, played and read in the app (below).

The screen is in **Preview**. It is open only to the accounts on `COMMUNITY_APPROVED_EMAILS` in
`quiz/src/lib/community/access.ts`, which is one account today. Anyone else sees no row on You,
and `/community` sends them to the dashboard. `COMMUNITY_ENABLED` in `featureFlags.ts` turns it
off. The e2e build opens it to every viewer with `VITE_COMMUNITY_PREVIEW=on`. Who sees it next is
decision D26 in the roadmap.

## The rule: transcribed, never constructed

The vault's rule applies here as everywhere else (roadmap §6.2).

- **Posts.** A post's title, author, flair, counts and text are passed through exactly as the
  archive states them. The excerpt is the start of the post's own text, cut at a word and
  marked with an ellipsis. Nothing is summarised or reworded. The endpoint drops any post the
  archive marks removed, deleted or NSFW.
- **Replies.** A post's top replies are its top-level replies as the archive holds them, the
  highest scored first (the score as the archive read it, usually soon after the reply was
  written), each cut at a word past 600 characters. A moderator's, a bot's, a removed or a
  deleted reply is dropped.
- **Links into the app.** What a post leads to is read off its words by plain rules too
  (`lib/community/studyLinks.ts`): each exam topic it is tagged with, and each syllabus concept
  whose name of two words or more it writes out. One-word names are left out, since in a post
  they are as often plain English.
- **Places and events.** Every name, date, venue, link and territory is copied from the
  organiser's own page. Each entry records that page (`source`) and the day it was read
  (`checked`). If a page doesn't state something, the entry leaves it out: an event with no
  venue on its page has `venue: null`, and `hybrid` is true only where the page offers a way
  to attend online.
  - A few clubs have no website. Their entry rests on the directory that lists them: the SOA's
    actuarial clubs page, the CIA's clubs and associations page, or the CAS's affiliate list.
  - Some pages list a meeting by date and venue but give it no title (SEAC's conferences, the
    Chicago Actuarial Association's workshop). For those, the title is the organiser's own
    name for the meeting.
- **The community repository sheet** (2026-12-14,
  <https://claude.ai/artifact/JiLKdepY3MtHfnCkpfCcsA>) is the second source. Its 375 rows were
  researched with each one's page, status and the day it was read. Only rows it marks **Active**
  and links to a page of their own are in the catalogue (88 groups, after leaving out what was
  already there, directories, scholarships, one-off past events and sites only next to the
  profession); its 170 Unverified, 6 Possibly inactive and 3 Defunct rows are not. A group's
  `audience`, `cost`, `cadence` and `join` are that row's cells; its one-sentence description is
  written from the same cells and says nothing they don't. Its dated meetings joined the events
  where the catalogue had none for them. The national bodies the sheet lists with no link (the
  Nordic, German, Dutch, French, Belgian, Spanish, Portuguese, Italian, Japanese, Korean and other
  associations) waited for one.
- **The sheet's second pass** (2026-12-15, by then 672 rows) added 135 more of its Active rows:
  the European, Asian and other national bodies it now links, reddits by country, student clubs,
  forums (ActEd, lifelib, the CAS's GitHub), IFoA practice boards and working parties, and the
  podcasts, newsletters, blogs and journals the profession reads, as `media` groups. Six dated
  meetings joined the events and eight feeds the Media tab (Actuarial Talk, The Actuary Podcast,
  We Are Actuaries, Critical Point, The Reinsurance Podcast and the SAI's, the IAA's and Etched
  Actuarial's YouTube channels), each read before it was added. Left out, as before: rows with no
  link of their own, directories, scholarships, one-off past events, sites only next to the
  profession, a person's own social account, and conferences the sheet gives no date for. A cell
  the sheet itself marks unconfirmed ("not stated", "not confirmed") is left out of the popup. Feeds
  the sheet names that couldn't be read when they were added (Cambridge's journal feeds, JuliaActuary,
  Actuarial Post's non-RSS file) wait, and the SOA sub-series already in SOA Podcasts aren't repeated.
- **Coordinates.** A city's coordinates are approximate city centres. They are the one thing
  worked out rather than read, they are used only to measure distance, and they are never
  printed.
- **Topic tags.** Posts' tags are matched by plain word patterns (`lib/community/topics.ts`), so they
  follow a rule a reader could apply by eye. They are never a model's judgment. The patterns
  would rather miss a post than tag it wrongly, so ambiguous words are left out: a bare "P",
  "bill", "R".

## Where things live

| Piece | File |
|---|---|
| Access rule | `lib/community/access.ts` (pure, tested) |
| The screen as data: tabs, the Posts filter, what each tab lists | `lib/community/screen.ts` (pure, tested) |
| Topics: the catalogue and the classifier | `lib/community/topics.ts` (pure, tested) |
| The feed's client half: parse, tag, sort | `lib/community/feed.ts` (pure, tested) |
| Places and events: upcoming, distance, affiliate territories, dates | `lib/community/places.ts` (pure, tested) |
| Media: the feeds, the endpoint | `quiz/api/community-media.js` (`MEDIA_FEEDS`; tested by `lib/communityMediaEndpoint.test.ts`) |
| Media: the client half, the tab and popup | `lib/community/media.ts` (pure, tested), `hooks/useCommunityMedia.ts`, `components/community/Media.tsx` |
| The feed endpoint | `quiz/api/community-feed.js` (tested by `lib/communityFeedEndpoint.test.ts`) |
| A post's top replies | `quiz/api/community-replies.js` (tested by `lib/communityRepliesEndpoint.test.ts`), `lib/community/replies.ts`, `hooks/useCommunityReplies.ts` |
| From a post to the material: exams and concepts it names | `lib/community/studyLinks.ts` (pure, tested) |
| Group figures: the endpoint, and its client half | `quiz/api/community-stats.js` (tested by `lib/communityStatsEndpoint.test.ts`); `lib/community/stats.ts` (pure, tested), read by `hooks/useCommunityStats.ts` |
| Catalogue | `data/communityPlaces.ts`, `data/communityEvents.ts` (held to their shape by `data/communityContent.test.ts`) |
| Reader's state: city, radius, last tab and filter, what is followed | `hooks/useCommunity.ts` (localStorage, `community.v1`) |
| Following and calendars: replies, the Following list, add-event links, the .ics file | `lib/community/calendar.ts` (pure, tested); `lib/community/downloadIcs.ts` |
| The Calendar tab: which calendar, the reply filter, the month and its marked days | `lib/community/calendarView.ts` (pure, tested); `components/community/CommunityCalendar.tsx` |
| The map: cities, views, the move between them, marks | `lib/community/map.ts` (pure, tested) |
| The map's drawing | `components/community/CommunityMap.tsx` (canvas, d3-geo) |
| Coastlines, lakes, borders; regions, rivers, towns | `data/communityMap.json` and `data/communityMapDetail.json`, written by `quiz/scripts/community-map.mjs` (never hand-edited) |
| Page | `pages/Community.tsx` (lazy); rows, popups and the city sheet in `components/community/` |
| Flow | `e2e/community.spec.ts` |

## The screen

Redesigned on 2026-11-30 in the redesign's base (`docs/redesign-spec.md` §2; consistency review
§3.9). The proposal and its demo are at <https://claude.ai/artifact/8KP3fZWGCTfeMXZjcUThBr>.

- **The top row** is You's: a back arrow, the title and the Preview tag. The reader's **city** is
  changed where it is used (2026-12-15): the *Near <city>* heading on Events and Groups is its
  button, a pin and a chevron, with the count and the reach under it ("21 events · within 250 km").
  With no city, the *Where are you?* card's Choose a city is the button. It opens the city popup:
  search, *Use my location*, the reach (50 km, 250 km, 1,000 km, Anywhere) and the list of cities.
  Choosing a city refilters the lists to it: a reach left on Anywhere drops to 250 km
  (`reachForCity` in `lib/community/places.ts`), unless Anywhere was tapped in the same popup.
- **Five tabs** (Calendar added 2026-12-14, between Groups and Posts; **People** 2026-12-15,
  after Events: readers with a live profile on the exam in focus — `community-makeover.md` §4.1; taken off the tab row the same day, `PEOPLE_TAB_SHOWN` in `lib/community/screen.ts`, so `?tab=people` opens Events until it is switched back on), drawn as a line of text tabs under the title, the chosen one bold and underlined, held at the top while the page scrolls, its end faded to say it scrolls (2026-12-15; it was a row of pills in an outlined capsule). The address carries the tab (`?tab=`); with none, the
  screen opens on the tab last used, and on Events the first time (`resolveTab`).
- **Events** lists *Near <city>* (in person within reach, soonest first), *Online* (online, or
  out of reach but joinable online) and *Farther away*, folded under one row with its count. With
  no city the tab first asks *Where are you?*, once.
- **Groups** opens on a row of **kinds** (2026-12-14): All, Societies, Local clubs (with the CAS
  affiliates), Sections, Affinity groups, Students, Forums and chats, Webinars and media and
  Volunteering, each with its count and only where the catalogue holds one (`groupFilterOptions`).
  The choice rides the address (`?kind=`) and is remembered. Then *Near <city>*, which holds the
  clubs in reach, the CAS regional affiliates whose territory takes in the city's province or
  state and the national bodies of the city's country (`servingCountry`), then *Online*, then
  *Everywhere else*, folded (`groupLists`). A group's tile is its kind as an icon; a national body
  with no city reads *Society · Germany*. Its popup adds the facts the source gives: who it is
  *For*, *How often*, *Cost* and *How to join*.
- **Each kind has a colour** (2026-12-14): a coloured circle leads a group's line, its popup's
  *Kind* and its filter chip, so the chips are the key (`GROUP_FILTER_COLOUR`, `kindColour`;
  `KindDot` in `CommunityRows.tsx`). An event's line and its *Organiser* take its organiser's
  colour, the organiser matched by id or by name (`eventColour`); an organiser not in the
  catalogue gets no circle. One colour per filter, none of them green or red, which mean right
  and wrong elsewhere in the app.
- **Posts** is the one list with a filter: a row of topics, led by **Your exams** (the topics of
  the exams the reader studies, the exam in focus first: `examTopics`), then All and the
  top-level topics. A reader with no exam a topic names opens on All. The choice rides the address
  (`?topic=`) and is remembered; a sort steps through Newest, Top (by score) and Most discussed
  (`?sort=top`, `?sort=discussed`). A row's line says *No replies yet* for a post nobody has
  answered, and its score when sorted by Top.
- **A post's popup** (2026-12-14) holds its start, score and comments, then **In Actuarial
  Notes** — the study guide and questions of each exam it names, and the concepts it names, each
  opening in the concept reader — then its **Top replies** (up to three, fetched when the popup
  opens and not for a post with no comments), then *Read the thread* (*Answer it* when nobody
  has).
- **A row opens a popup** (`CommunityPopups.tsx`), never another site: the facts as an outlined
  list, the page's own words, one filled button out (*Open the organiser's page*, *Visit <group>*,
  *Read the thread on r/actuary*), and a line saying where it was read and when. An event's
  organiser, when it is a group in the catalogue, opens that group; a group's next meeting opens
  the event. **A popup opened from a popup is laid over it** (2026-12-15): the page keeps a stack
  (`stack` in `pages/Community.tsx`; `push` from inside a popup, `setOpen` from a row of the page),
  and the popup on top leads with a row back to the one under it, named by its title (`Popup`'s
  `back`, `components/ui/Popup.tsx`). Closing (Esc, the backdrop, pulling the sheet down) closes them
  all. The same goes for a reader opened from a face pile, a group from a feed's popup and a feed item
  from a group's Latest.
- **Signing up** (2026-12-15): an event may carry `time`, `audience`, `cost`, `credits` and
  `registration` (`how`, and the page's own `url`, `opens`, `closes`), each only where the
  organiser's page states it, the long fee tables cut to their headline figures. The popup shows
  the time under *When* and a *Signing up* section (Who can go, Cost, Credit, Registration, then
  the steps); `registrationStatus` in `lib/community/places.ts` reads the dates against today
  (Opens, Open until, Closed). With a registration page still open, the filled button is
  *Register* and the organiser's page an outlined one. The time and the steps also go into the
  calendar entry's description (`details` in `calendar.ts`); the entry stays all-day, since the
  time is the page's words, not a parsed clock.
- **No colour.** One text colour on the ground, outlined lists, nothing under 13px, at most one
  filled button on screen. The topic hues, the gradient hero, each author's colour, the flame and
  the Live dot were removed with the redesign.
  **Reversed 2026-12-15 by the maintainer:** Community will use colour and pictures again, with
  intention (`community-makeover.md` §2: colour carries identity, never a verdict). Until that is
  built, the kind colours below are the only colour on the screen.
- **Topics are not followed.** Following a topic fed a For you list that *Your exams* replaces,
  and it was removed, as was the screen's own search box (R18, one search) and each topic's page:
  `/community/topic/<id>` opens Posts on that topic. Events and groups are followed (below).

## Following and calendars

Added 2026-12-14. A reader **replies** to an event and follows a **group** from its popup, and puts
events on their own calendar. The logic is `lib/community/calendar.ts` (pure, tested); the download is
`lib/community/downloadIcs.ts`.

- **An event's reply** (2026-12-14, replacing its Follow): *Going*, *Interested* or *Not going*, three
  outlined choices under the popup's button out, one chosen solid; choosing it again clears it
  (`withRsvp`). Going and Interested put the event on Following and on the reader's calendar; Not
  going keeps it off Following even when its group is followed. An event followed before replies
  existed reads as Interested (`parseFollows`). A row says the reply first ("Going · CAS · …").
- **Follow** on a group sits under the popup's button out, so the button out stays the one filled
  button. It reads *Following* with a tick while on (`aria-pressed`). Under it, **View its
  calendar** opens the Calendar tab on that group.
- **Following** comes after the city question and *Near <city>* on Events and Groups (2026-12-15:
  what is near leads). On Events it lists, soonest
  first and still to come, every event followed and every meeting of a group followed, each once
  (`followedEvents`), then one row, *Add all N to your calendar*, that downloads them as one file.
  On Groups it lists the groups followed (`followedGroups`). A followed item stays in its usual
  list too. With nothing followed, there is no section.
- **Add to calendar** on an event unfolds three choices: **Google Calendar** and **Outlook** open
  their own add-event pages filled in (`googleCalendarUrl`, `outlookCalendarUrl`), and **Apple
  Calendar or another** downloads an iCalendar file (`eventsIcs`, RFC 5545). A group with meetings
  coming up offers *Add N meetings*, one file with all of them (`groupEvents`).
- **Every entry is all day.** The catalogue dates its events and doesn't time them, so DTSTART is
  the first day and DTEND the day after the last (`dayAfter`). The entry holds the title, the
  venue and city, the summary and the organiser's page with a line to check the dates there,
  nothing more. Its UID is the catalogue id, so opening a file again updates the entries rather
  than copying them.
- **Kept in the browser** with the city (`follows` in `community.v1`: `rsvp` by event id and
  `groups`), like the rest of the screen while it is in Preview.

## The calendar

Added 2026-12-14 (`lib/community/calendarView.ts`, `components/community/CommunityCalendar.tsx`).
The Calendar tab shows one calendar as a month, Sunday first, with no city button. Its list's
heading carries the map's tile when the day or month listed has an event in person (see "The map").

- **Which calendar** is the first chip row, on the address as `?cal=` (`resolveSource`): **Yours**
  (the default: every event replied to, and every meeting of a group followed), **Groups you
  follow** (their meetings together; offered with a group followed), each **group followed** by its
  short name, the group opened from a popup's *View its calendar* when it isn't followed, and **All
  events**.
- **The reply filter** is the second row, `?rsvp=` (`rsvpFilterOptions`): Any, Going, Interested,
  Not going and No reply, each with its count on that calendar, a reply with none left off (the
  chosen one stays, at nought).
- **Days with an event are marked** by the strongest reply among them (`dayMark`): filled for
  Going, a ring for Interested, a dashed ring for an event with neither. A meeting over several
  days marks each (`eventsByDay`). Today carries a dot; a past day with nothing on it is dimmed. A
  legend sits under the month.
- **It opens** on this month while the calendar has something in it, else the month of the next
  event, else the last one held (`openingMonth`). The arrows step a month. Past months still show
  what was held, while the catalogue keeps it.
- **Under the month** are its events and every one after it, soonest first (*From December*,
  `eventsFromMonth`), or a tapped day's (its date, with *From this month* to go back), each row saying the reader's reply, then *Add these N to your calendar*: one
  .ics file. When nothing is on from that month on, it offers a jump to the last month with an event.

## The feed

`GET /api/community-feed` reads the newest 100 posts on r/actuary through the **Arctic Shift**
archive, which is also how the Store's reviews are read. It goes through the archive because
Reddit answers a cloud host's JSON requests with a 403. It is a server function because
neither Reddit nor the archive sends CORS headers.

- **Caching.** The CDN keeps a response for a quarter hour. A failed read is cached for only a
  minute.
- **When the archive can't be read.** The endpoint answers `{ posts: [] }`. The page then says
  plainly that the feed couldn't be read and links to the subreddit, rather than showing an
  empty feed as if nobody had posted.

`GET /api/community-replies?post=<id>` reads one post's comments through the same archive and
answers its top three top-level replies. The archive answers a busy moment with
`{ data: null, error }`; the endpoint reports that as `unavailable`, which the popup says, rather
than as a post with no replies.

## Media

Added 2026-12-15. The **Media** tab (between Calendar and Posts) lists, newest first, what the
publishers' own RSS and Atom feeds hold, a page at a time, under a kind filter (All, Podcasts,
Videos, Articles; `?media=`). A row is the item's picture (an episode's artwork, a video's frame),
its title, and the show, when, and an episode's length. A row opens a popup:

- **An episode** has one Play button, which plays the feed's audio file in **the daily podcast's
  player** (`playShow` in `stores/podcastStore.ts`, a `ShowEpisode`): the same one `<audio>`, the
  pill in the resume dock, the popup (artwork, the scrubber — `components/podcast/Scrubber.tsx` —
  speed, ±15 s, the feed's notes, End episode) and the lock-screen controls, so it keeps playing as
  the reader moves around the app. It streams from the publisher's host, and nothing downloads
  until play. Where the reader left an episode is kept in this browser
  (`lib/community/showPosition.ts`) and the button says *Resume from 10:39*. It takes the speaker
  as the podcast does, so a class stops. *Copy the feed for a podcast app* copies the show's feed
  address.
- **A video** plays as soon as its popup opens, muted (a browser starts a video on its own only
  without sound), in YouTube's player from the privacy-enhanced host (`youtube-nocookie.com`,
  `youtubeEmbedUrl`: `autoplay=1&mute=1&controls=0&playsinline=1`, captions and cards off,
  `enablejsapi=1`). **None of YouTube's own chrome shows**: the frame has no controls and takes no
  taps (a layer over it takes them, since a tap on the player raises its title bar, big pause
  button and logo). The popup draws its own two buttons in the corner, **Sound on** / **Mute** and
  pause / play (a tap on the picture pauses or plays too), and drives the player by the IFrame
  API's messages (`youtubeMessage`), reading back what it reports (`readYoutubeInfo`). Sound on
  takes the speaker through `lib/audioFocus.ts`, so the daily podcast or a class stops, and anything
  that takes it back pauses the video. Changed 2026-12-15: it was a frame with a play button, then
  YouTube's own player with its overlay.
- **An article** is read there: the feed's own words as paragraphs, cut at 12,000 characters, with
  *Read on <site>* for the rest.
- Each ends with the one filled button out, *About <group>* when the publisher is in the catalogue,
  and a line saying which feed, found on which page, and when it was read.

A group that publishes a feed shows its **Latest** three in its popup. Under the list, *Where these
come from* names every feed, and one that couldn't be read this time says so.

**The feeds** are `MEDIA_FEEDS` in `quiz/api/community-media.js`, each linked from its publisher's
own page (`source`, read 2026-12-15) and tied to a group in the catalogue (`place`, which the test
holds): the SOA's three podcasts (SOA Podcasts, Research Insights, Get Plugged In, from
soa.org/resources/podcasts), the Akur8 Academy Podcast, the YouTube channels the SOA, CAS, CIA,
Actuaries Institute and Coaching Actuaries link from their home pages, and Actuarial Review's
WordPress feed. Not yet: *The Actuary* (SOA) and *Contingencies* refuse a server's request, the
CIA's feed is empty, and Actuaries Digital was down; the Actuary Voices podcast has no feed on a
page of its publisher's that a server can read.

`GET /api/community-media` reads every feed in parallel (8 s each), keeps each one's newest 12, and
answers an hour at the CDN. The rule holds: titles, dates, links, audio files, video ids, pictures
and words pass through as the feed states them. HTML is cut to plain paragraphs (scripts, styles and
iframes dropped, entities decoded), never rendered as markup. An item without a title, date or link
is dropped; an audio file not on https can't play on our page, so that item is an article linking
out; a video id that isn't YouTube's eleven characters is dropped. WordPress's "The post … appeared
first on …" line is left out, as the software's rather than the author's. The client reads the
answer again field by field (`parseMedia`).

To add a feed: find it linked on the publisher's own page, add it to `MEDIA_FEEDS` with `source` and
`checked`, and give it the `place` of its group (add the group first if it isn't in the catalogue).

**Search and filters** (2026-12-15). Above the kind chips is one row: a **Search media** field and a
**Source** dropdown (`MultiSelectDropdown`, the question lists' and Resources shelf's control), the
feeds grouped Podcasts / YouTube channels / Magazines. The search is the app's own ranking
(`rankMatch` in `lib/appSearch.ts`) on an item's title, its feed's name and its own words, and the
list stays newest first. Each filter counts what choosing it would leave with the others applied.
All of it rides the address (`?media=episode&source=soa-podcasts&q=alm`); the field is the tab's own
state and the address follows after a pause. `searchMedia`, `fromSources`, `mediaSourceOptions` and
`resolveMediaSources` in `lib/community/media.ts`.

## Photos

An event's popup and a group's popup open on a photo of the place. It shows the venue when the
venue has a Wikipedia article with a photo (Le Centre Sheraton, the Connecticut Convention Center),
and otherwise the city the event is in or the group meets in. An event held online, and a group with
no city, get no photo. A photo shows the place, never the event: no picture of a meeting is ever
implied, and the caption names the city whenever the photo is of the city rather than the venue.

Every photo is the lead image of the place's own English Wikipedia article. It is kept only if the
file is on Wikimedia Commons under a free licence (CC BY, CC BY-SA, CC0 or public domain), is copied
into `quiz/public/community-photos/` (never hotlinked, 960 px wide, metadata stripped), and is
credited under the photo with its author and licence, linked to its file page. The rule is the
catalogue's own: the photo, its author and its licence are read from Commons, never chosen by eye
and labelled after the fact.

`quiz/scripts/community-photos.mjs` does all of it and writes `src/data/communityPhotos.json`
(never hand-edit it). Its two tables, `VENUES` (the catalogue's venue spelling → article) and
`CITIES` (`city|country` → article), are the only things to edit. A new event in a city not in
`CITIES` fails `lib/community/photos.test.ts`, which holds every in-person event and located group
to a photo, every file to its recorded sha256 and every licence to the free list. `lib/community/photos.ts`
(`eventPhoto`, `placePhoto`) is the lookup; `PlacePhoto` in `components/community/CommunityPopups.tsx`
draws it.

## Group figures

A group's row ends with one figure, set off on the right: its **members**, or, for a group that
doesn't count them, how long since its **last post**, or its **posts** (`groupHighlight`). Its
popup shows every figure its source gives as a grid (Members, Online now, Active in the last 30
days, Topics, Posts, Comments, Posts in the last 30 days), then the **last post** as a row that
opens it, and the foot says where the figures were read and when.

The figures come from `/api/community-stats`, an hour at the CDN, one public source a group:

| Group | Source | Figures |
|---|---|---|
| GoActuary | its Discourse forum's `/about.json` and `/posts.json` | members, active in 30 days, topics, posts, posts in 30 days, last post |
| Actuarial Outpost | its bbPress forum index (each forum's Topics and Posts, summed) and `/forums/feed/` | topics, posts, last post |
| r/actuary | the Arctic Shift archive's subreddit record and newest post | members, posts, comments, last post |
| Coaching Actuaries Discord | Discord's public invite, with counts | members, online now |

SOA Engage, the CAS's community and the CIA publish no counts a server can read, so they show
none. The rule holds: a figure is the source's, passed through or left out, never estimated. One
source failing removes only its group's figures, and the screen never waits on them: until they
arrive a row is drawn as it was.

## Near me

The reader picks a **city** in one of two ways:

- **From a list.** The list holds every city a community or an in-person event is in
  (`homeCities`).
- **"Use my location".** The browser's location is snapped to the nearest city in that list.
  Only the city is stored, never the location itself.

`splitByDistance` sorts events into near, online, farther and elsewhere; `eventLists` and
`groupLists` in `screen.ts` turn that into what each tab shows.

An affiliate serves a **territory** rather than a city, so `servingHome` matches the city's
province or state against the territories each affiliate names on its page. A Toronto reader
is shown OCCA under *Near Toronto, ON*.

## Keeping it current

`upcomingEvents` drops past events from every list on its own. Refreshing the catalogue takes
three steps:

1. Re-read the sources (the CAS calendar, the SOA's events pages, the CIA's events page, the
   clubs' own sites).
2. Add the new meetings, each with its `source` and `checked`.
3. Prune the ones that have passed.

`communityContent.test.ts` fails on a malformed date, a missing source, or a host id that
isn't in the catalogue.

## Next

- **A refresh routine for the events table.** Events go stale fastest.
- **More sources in the feed.** GoActuary is a Discourse forum, and Discourse serves
  `latest.json`.
- **A server table for the city and filter.** Replies and group follows are kept with the account
  since 2026-12-15 (`community_rsvps`, `community_group_follows`, `hooks/useCommunityFollowSync.ts`).
- **A calendar feed to subscribe to** (`webcal://`), so a followed event's change reaches the reader's
  calendar on its own. It needs the follows on the server first.

## The map

Events and Groups open on a map (2026-12-14, `components/community/CommunityMap.tsx` over
`lib/community/map.ts`), above the lists.

**The map opens grown** (2026-12-15, reversing the tile-first layout of the same morning): above the
*Where are you?* card with no city, above the *Near* list with one, and on Calendar above the day's or
month's events, the first in person pinned and the others as dots. Its shrink button (top right) makes it a
**tile** (`mini`: no names, no controls) in the corner of the same heading, and a tap on the tile grows it
again; the choice is kept (`mapShrunk` in `hooks/useCommunity.ts`), so a reader who shrinks it finds it
shrunk next time, and choosing a city leaves it as it is. The **full screen** button beside it lays the
same map over the whole screen (Esc or
the button again puts it back; `data-full`). On Calendar, picking another day moves the pin to that
day's events.

- **No city chosen:** a globe turning slowly (`GLOBE_SPEED`, tilted north by `GLOBE_TILT`), every
  city in the catalogue a dot (`mapCities`), the busiest six with a pulsing ring and named where
  the name fits. Tapping a city chooses it; dragging turns the globe, which picks up its spin
  again after a pause. *Where are you?* still offers the city popup.
- **A city chosen:** the globe turns to face it and zooms in until the reach fits
  (`cityView`, `viewBetween` on the app's smear cut): the reach as a dashed circle, the city as a
  ringed pin, and a dot for each other city in reach with what the open tab lists
  (`mapMarks`). Anywhere shows a region about 3,000 km across.
- **The flight** (2026-12-15): every move between views (a new city or reach, back)
  is a flight (`flightBetween`, `flightMs` in `lib/community/map.ts`): the map climbs off the first
  place, crosses on the great circle and settles on the second, each eased in and out, climbing higher
  and taking longer the farther it goes (a hop about a second, across an ocean under three). A trip
  of 3° or more (`isLongFlight`) draws its trail, a moving dashed great circle running a little ahead
  of the map, then fades it while two rings spread from the landing (`drawTrail`). Under reduced motion
  a move is still a cut.
- **View in map** (2026-12-14; in the popup since 2026-12-15): an event's *Where* row (not one held
  online) and a group's *View in map* button, for a group with a city, unfold a map **inside the
  popup** (`popupMap` in `pages/Community.tsx`, `community-popup-map`), flown to that city
  (`placeView`, a span of `PLACE_SPAN`), pinned and named with the towns round it
  (`data-view="place"`). The popup stays open and the page's own map is left where it was; the row
  again folds it away. It used to close the popup and fly the page's map, which lost the event.
- **Zoom and move** (2026-12-15), in every view: **+** and **−** in the bottom corner (by twice, round
  the centre; − off on the whole globe), a double click or tap zooms in round that point, Ctrl or ⌘
  with the wheel (and a trackpad's pinch) zooms round the cursor, two fingers pinch and move it on a
  phone, and a drag (one finger on a phone) moves it (`zoomAt`, which keeps
  the point under the cursor where it is, `panView`; closest `MIN_SPAN`, about 100 km across). The
  wheel alone scrolls the page and says *Hold Ctrl and scroll to zoom*. With the map focused, + and −
  zoom, the arrows move it and 0 goes back. Once the reader has moved off the map's own view, a
  **recentre** button above the zoom returns to the city and its reach, the place, or the whole
  globe (`sameView`). Zooming in on the globe stops its spin and brings in the detail and more city
  names; zooming back out to the whole globe starts it again. Every touch on the map is the map's
  (`touch-action: none`): sharing a vertical drag with the page's scroll cut the drag off halfway,
  so the page scrolls from above or below the map.
- **A city names itself** when pointed at (or tapped, on a zoomed city map): its name and what it
  holds (`countLine`, "2 events", "5 groups and events"). Pointing at a city on the globe holds the
  spin; clicking it still chooses it.
- Drawn on a canvas in the element's own two colours, so it follows the theme. Under reduced
  motion the globe holds still and a move is a cut. The frame loop stops while the map is off
  screen or the tab is hidden.
- **The geography** is Natural Earth's (public domain), read off its GeoJSON by
  `quiz/scripts/community-map.mjs`, simplified, delta-encoded in hundredths of a degree
  (`decodeLine`), and written with each file's URL, sha256 and the day read, in two files:
  `quiz/src/data/communityMap.json`, the globe's 1:50m land, lakes and country borders (about
  80 KB gzipped, fetched with the map, not with the page), and `communityMapDetail.json`, what
  only a city needs: 1:50m state and province lines, the larger rivers, and the 1:10m towns of
  100,000 or more (about 75 KB gzipped, fetched the first time a city is chosen). Re-run the
  script to refresh both.
- **Zoomed in, the detail fades in** (below a 40° span, whole by 15°): rivers cut into the land
  like the lakes, state and province lines dashed, borders drawn heavier, and up to ten towns
  named lighter than the marks, the biggest first (`townsInView`: in the frame, and not the city
  or a marked one, by name or within 15 km), each only where its name fits.
- The map prints no coordinate; like the distances, the dots sit on approximate city centres.
