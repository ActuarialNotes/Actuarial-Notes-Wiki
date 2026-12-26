# Classes, taught by Ami

_Status: **built** (2026-11-30; v2, §11, 2026-12-01), Pro only, behind `CLASSES_ENABLED`; in **Preview** since 2026-11-30, open to no account since 2026-12-15 (the list was emptied; `CLASSES_APPROVED_EMAILS` in `quiz/src/lib/classAccess.ts`; the e2e build opens it with `VITE_CLASSES_PREVIEW=on`). Roadmap item **L31**.
Reworked the same day: one class per exam, on demand, opened from Today, steered by the room's
votes (C10 to C12). Ami answering the room is planned, not built (§7). The first sketch of Ami's
look is `docs/classes-ami-prototype.html` (open it in a browser; it needs no build)._

A **class** is an exam taught out loud, one concept at a time: the concept introduced, its worked
example read through, and a question put to the room. Then **the room votes on what comes next**:
the next concept of the objective it is in, a concept from another objective, or Finish. **Ami**
leads every class. She is a voice and a shape: the podcast's recorded voice, drawn as a ribbon of
ink that moves with every word she says.

There is **one class per exam**, opened from **Today** (§6.5), and it is **on demand**. Nothing is
scheduled: the first reader into an empty room starts it, anyone who opens it while someone is in
it joins it where it is, and when the last one leaves it is gone. Everyone in it hears the same
moment, answers the same questions in the same window, votes in the same vote and talks in the
room's chat. Ami is a recording for now; she doesn't read the chat (§7 is the plan for her to).

A class is what the daily podcast becomes when the reader is looking at the screen, can answer,
and isn't alone.

---

## 1. Why classes

The app has the pieces of a lesson and no lesson. A reader on an exam page sees an objective, its
concepts as pills, and **Practice**. Between the pill and the question there is only reading, and
the reader decides alone how much of it to do. Four things are missing:

1. **A pace.** Reading has none. A class has a length printed before it starts and a bar that
   fills, which is what gets a tired reader through the first five minutes.
2. **Retrieval inside the lesson.** The research the Tutor is built on (`docs/tutor.md` §2) says
   a question right after a short explanation is worth more than a re-read.
3. **A second channel.** Formulas heard while they are shown are remembered better than formulas
   only read (dual coding). The voice already exists: about 1,380 concept briefs are recorded,
   with exact word timings (`docs/daily-podcast.md`).
4. **Other people.** Studying for these exams is lonely, and a room where others are working the
   same objective at the same moment is a reason to start, and to stay to the end.

## 2. The rules

1. **No model writes or says anything, yet.** Every word Ami says is a concept page's own, read
   through the Listen pipeline, or one of seven fixed sentences recorded once for everyone
   (§4.3). "AI voice" means a neural text-to-speech model run when a clip is recorded, never at
   class time. §7 is where a model would come in, and it is the maintainer's to approve (D2).
2. **Every word on the board is the word being said.** The board shows the clip playing, marked
   word by word from the recorded timings, so the text and the audio cannot disagree.
3. **A clip is shared; only the order is personal.** As with the podcast: a concept's brief is one
   recording, heard in every class and every episode that reaches it.
4. **A stale clip is never played.** A clip is named by its script's hash, and a class leaves out
   any clip its page has outgrown (`isCurrentClip`).
5. **Ami never marks a mistake.** A wrong answer gets no sound and no change in her shape (the
   sound rule "silent mistakes", `docs/sound-design.md`). **Listen again** replays the part that
   answers it instead.
6. **A class counts.** Its answers are banked through `recordReviewAnswers`, like the Tutor's, so
   they move the mastery ladder, the streak and XP as a quiz answer does. A class pays no reward
   of its own.
7. **Nothing said in a room is kept.** Chat and answers travel over a Realtime broadcast channel,
   as Quiz Battle's rooms do: relayed to whoever is in the room and forgotten. No table, no log.

## 3. Ami

### 3.1 Who she is

Ami is the teacher, a **Tutor character** who belongs to the classroom. The corner Tutor is the
animal the reader dressed in the Gem Shop and stays theirs (decided, C4); it is silent during a
class, as during a battle (`lib/tutor/context.ts`). Her name is the French *amie*, a friend,
shortened. On screen she is named once, "With Ami".

### 3.2 Her voice

The podcast's voice, **Kokoro-82M `af_heart`**, kept whatever the recorder moves to (decided, C1).
A formula box is read by the second voice, `bf_emma`, and in a class that is **Ami writing on the
board**: her shape turns crystalline while a formula is read (decided, C3). This is what lets a
class reuse every podcast clip as it is.

### 3.3 Her shape

An abstract audio visualization in the line of the old media-player visualizers, cut down to the
redesign's rules (`docs/style-guide.md` §13): **ink on the ground, no fills, no hue**.
`lib/ami.ts` is the geometry, pure and tested; `components/ami/Ami.tsx` draws it on a canvas.

- **The loop.** A closed line around a centre, its radius pushed out and in by six slow waves
  (harmonics 2 to 7), each one band of the voice's spectrum (`loopRadius`).
- **The ribbon.** Seven loops, each a little smaller, a little earlier and fainter, so what she
  said a moment ago trails inside what she is saying now (`RIBBON_LAYERS`, `loopStyle`).
- **The core.** A ring at the centre that pulses on **every word**, at the time the recorder wrote
  for it (`wordPulse`).
- **The drift.** Even silent, each wave's phase turns slowly, so she breathes.

Drawn in the text colour, read every frame, so she follows the theme the moment it changes.

### 3.4 Her states

| State | When | What she does |
|---|---|---|
| **Resting** | Before joining; paused | A near-circle, breathing |
| **Speaking** | A page's words are playing | The loop follows the voice; the core pulses on each word |
| **Writing** | A formula line is playing | Whole symmetric orders (3 and 6), pointed: crystalline |
| **Asking** | A check is on the board | The loop pulls in, and the three outer loops open a gap that turns |
| **Done** | The class is over | One circle |

A check answered right sends one ring off her edge (`ringAt`); a wrong one sends nothing. Moves
between states ease over about 320 ms (`stepBlend`). Under `prefers-reduced-motion` she is one
still loop whose stroke thickens with the voice.

### 3.5 Her signal

1. **The live spectrum.** The class's track is a blob on the app's own origin, so a Web Audio
   `AnalyserNode` reads it, created on the tap that joins (an `AudioContext` needs a gesture).
   Six bands, log-spaced from 90 Hz to 6 kHz (`analyserBands`).
2. **The word timings**, when the analyser reads nothing (a locked phone, a browser that won't
   analyse the element): an envelope per word, longer words louder (`wordEnvelope`).

The core's pulse always comes from the timings.

### 3.6 Sizes

| Size | Where | Drawn |
|---|---|---|
| `stage` | The class screen | Seven loops and the core |
| `card` | The class's row on Today | Three loops, resting |
| `pill` | (For the resume dock, not used yet) | One loop and the core |

## 4. What a class is made of

### 4.1 One class per exam

A class teaches an exam page's concepts (`classObjectives` in `lib/classes.ts`): each objective's
concepts in the page's order, each concept once across the exam (under the first objective that
names it), and only those whose brief is recorded and current. The rest are listed as not in the
class yet. Nothing is authored per class, and there is no length: a class goes on until the room
votes to finish or nothing is left.

Its address is `/class/<exam page>` (`classPath`). The first design's per-objective addresses
(`/class/<exam page>/<objective>[/<part>]`) open the exam's class.

### 4.2 The running order

```
Welcome ─► Vote: where do we start?
        ─► for each concept the room chooses:  Brief ─► "Here's one worked through." Example
                                               ─► "Your turn." Check ─► "What next? You choose." Vote
        ─► once the room chooses Finish (or nothing is left): "To finish, the short version of each."
           Refreshers ─► Close ─► Practice these N
```

`planExamClass` builds it from the recordings' index and the **path**, the list of what the
room has chosen (a concept, or the end), each with how long its vote was open. Whatever isn't
recorded is left out, never filled in: a missing example or sentence is skipped, a concept with no
question has no check, the recap needs two concepts or more. A choice the vote didn't offer ends
the path there, so a path heard from the channel can't add anything a vote couldn't.

### 4.3 The fixed sentences

`CLASS_BRIDGES` in `lib/podcast.ts`, recorded once for everyone by the podcast's recorder, keyed
`bridge/class-…`:

| Key | Sentence |
|---|---|
| `class-welcome` | Let's begin. |
| `class-example` | Here's one worked through. |
| `class-your-turn` | Your turn. Take your time. |
| `class-right` | That's it. (recorded, not played yet) |
| `class-again` | Let's hear that part again. (recorded, not played yet) |
| `class-vote` | What next? You choose. |
| `class-recap` | To finish, the short version of each. |
| `class-close` | That's the class. Practice is next. |

### 4.4 Worked examples, a new kind of clip

`examplePieces` in `lib/podcastScripts.ts` reads a concept page's first
`> [!example]- <question> {Example}` callout: the question, then the working in the callout's own
order (a long question's setup, then "The answer." and its nested answer card), a line of display
math read by the formula voice. 1,392 of the vault's 1,403 concept pages have one. The build's
script hashes carry it as each page's third hash (`PodcastScriptHashes`), and the recorder records
it as `example/<slug>`:

```bash
node scripts/podcast-segments.mjs script "Pure Premium" --example     # what the voice is given
node scripts/podcast-segments.mjs sync --kinds example --all --dry-run  # what is missing
```

The nightly job's `--plans` records the plan's concepts' examples with their briefs, and `--all`
records the rest after the refreshers. Until a concept's example is recorded, its class goes from
the brief straight to the check.

### 4.5 One track, stopping at the checks and votes

A class is the clips joined into one MP3 (`joinClips`), one track a phone keeps playing. At each
check the track stops for `CHECK_SECONDS` (30) of the room's clock, and at each vote for as long as
the vote was open (`VOTE_SECONDS`, 20, at most). That is what makes a class live with no device in
charge of the clock: **where a class is depends only on when its sitting started and the path it
has voted for** (`livePosition`). A longer path plans the same class as a shorter one up to where
the shorter one ended, so a vote decided never moves what anyone has heard; the player joins the
track again with the new clips (each fetched once). An open vote whose window has run out holds
the room (`waiting`) until it is decided. `stopElapsed`, `elapsedAt` and `elapsedAfterCheck` map
the other way.

## 5. The check

### 5.1 Which question

`pickCheck`: from the exam's own quiz pool (`checkBank`: nothing withheld for an open critical
finding, nothing off the syllabus), tagged with the concept, multiple choice marked with a tap
(Quiz Battle's `isBattleQuestion`), easy before medium, never hard. **Everyone taking a class on
one day gets the same question** (the choice among the easiest is fixed by a seed of exam and
date), so a room's answers can be counted together.

### 5.2 On the board

The stem, the options, **Check** as the screen's one filled button, and over them how many in the
sitting have answered, with the seconds left in the window.

### 5.3 After answering

The right option fills green, a wrong pick is outlined red, and each option shows how many in the
room picked it. The explanation is folded under it. A wrong answer offers **Listen again**, which
goes back to the concept's example (or its brief) and puts the reader behind the room.

### 5.4 The vote

After the welcome, and after each concept, a vote puts what comes next on the board
(`voteOptions`):

- **The first vote**, where to start: the first concept of each objective, up to four.
- **After a concept**: the next concept of the objective the class is in (around to its start,
  past what is taught), then the next concept of each objective after it, up to `VOTE_CONCEPTS`
  (3), and **Finish the class**.
- **Nothing left**: no vote; the class finishes.

A tap is a vote, and another tap changes it while the vote is open; each option shows how many
picked it. The vote closes after `VOTE_SECONDS` (20), or as soon as everyone in the sitting has
voted (after at least 1.5 s, so the last voter sees their pick land). The most votes wins; a tie
goes to the option listed first, and a vote nobody cast takes the first option, so a class left
playing goes on through its objective in the page's order. A reader behind the room sees what the
room chose and goes on with **Continue**.

**Who decides.** Votes ride the channel like answers (`VoteMessage`) and every device counts
them, but one decides: the sitting's **leader**, whoever has been in it longest (`sittingLeader`).
It appends the winner, with how long the vote was open, to its path, sends the path
(`PathMessage`) and tracks it in its presence entry. Every device holds the longest path its
sitting has that extends its own (`longestPath`; where two disagree, the leader's), so a reader
who joins late, or misses a message, gets the path from presence. When the leader leaves, the
next longest-present takes over with the same path.

## 6. The room and the screen

### 6.1 The room and its sitting

One Realtime channel per exam (`classRoomChannel`), with presence: each device tracks its id, its
name, **when its sitting started**, when it came into the sitting and the path the sitting has
voted for (`RoomEntry`). On opening, a device listens for 1.5 s, then joins the biggest sitting
still running, with its path (`pickSitting`), or starts one. That is the whole of "on demand": the
class runs while someone is in it. Two devices that both found the room empty meet in the earlier
sitting if they started within 8 s of each other (`mergeSitting`). A finished class's sitting is
not joined: the next reader starts a new one.

Without Realtime (a refused channel, no network) the class plays on its own, the reader deciding
every vote, and the chat says no one can join.

### 6.2 Following the room, or behind it

A reader is **following** the room unless they pause, go back 15 seconds or listen again. Behind
the room, **Back to live** catches up; a check waits for them (to answer, then **Continue**)
instead of running its window. Following, the window runs for everyone, answered or not.
`stores/classStore.ts` keeps the reader's place and drives the `<audio>` to it.

### 6.3 The chat

The room's chat (`ChatPanel` and `ChatStrip` in `pages/Class.tsx`, `hooks/useClassRoom.ts`) is
**open**: beside the board on a wide screen, and under it on a phone (the newest two messages and
the box; tapping the messages opens the whole chat). It can be read and written before joining.

- Messages go under the name the reader set in Settings, never anything from their email
  (`roomName`; "Candidate" otherwise).
- One message every 2 seconds and six in 30 on the sender's side (`canSend`); a receiver drops a
  sender heard more often than that (`overLimit`). 280 characters.
- Every message is parsed field by field (`parseRoomMessage`): the channel is public to anyone
  who knows its name.
- **Mute** hides a person's messages for the reader. There is no report and no ban yet, because
  nothing is stored to act on (decision C8).

Answers ride the same channel (`AnswerMessage`), counted per sitting and question
(`tallyAnswers`), never shown as a person's.

### 6.4 The screen

A session route (`isSessionRoute`): no rail, no place bar, no app header, and the resume dock
stays off it.

- **Top row**: leave (asks first, once joined), the bar cut into a segment per concept, green or
  red once its check is answered (`conceptSegments`), the minutes left, and on a phone the chat
  button with the room's count.
- **Wide screen**: Ami on the left, the board in the middle, the chat on the right.
- **Phone**: Ami above the board, the chat's newest messages and box under it; the whole chat
  opens as a sheet.
- **Foot**: back 15 s, Play / Pause (the filled button, outlined at a check), forward 15 s.
- **Before joining**: the class's title ("Exam 5 class"), what a class is, who is in the room and
  what it is on, **Start the class** (an empty room) or **Join the class**, and what the sitting
  has taught so far.
- **At a vote**: "Where do we start?" or "What next?", the options with their counts, how many
  have voted and the seconds left.
- **At the end**: **Practice these N** (a quiz on the class's concepts), **Back to Today** and the
  study guide.

### 6.5 On Today

Today has a row for the exam in focus's class, under the podcast (`components/today/ClassTodayRow.tsx`,
lazy): Ami resting and **Class with Ami**. While anyone is in the room the title carries **LIVE**
(the pick, the inverted solid, its dot pulsing), the line under it is the concept the room is on
("On **Pure Premium**"), and a foot under a hairline gives how many are in it as a figure ("**3** in
it") beside **Join**. An empty room reads "No one's in class yet. Join to get class started." with
Join beside it: the first reader to join starts the class. Every state is one word, Join, drawn as
an edge button; the whole tile is the link. It reads the room's presence without tracking
(`useClassRoomPeek`), so looking from Today doesn't put anyone in the class. It is drawn only for an
exam with a concept the class can teach. A reader without Pro sees the locked row (dashed edge, Pro
tag, a chevron), leading to Upgrade; the room is not peeked for them.

Starting a class stops the podcast and the reverse (`lib/audioFocus.ts`).

## 7. Ami in the room (planned: a model)

What the maintainer asked for (2026-11-30): **Ami watches the chat and, when it is worth it,
works what the room is asking into her lesson.** That needs a model, and so a change to D2 (the
app calls no model). It is the next phase, not built.

### 7.1 What she would do

- **At a natural pause** (a check's window, the start of the recap) Ami looks at what the room
  said since the last pause, about the concepts just taught.
- **If a question is worth answering for everyone** (several asked it, or it names a concept of
  the class and isn't small talk), she answers it out loud, once, for the whole sitting, in a
  short **aside** (20 to 40 seconds), then goes on. Otherwise she says nothing: most pauses pass
  with no aside.
- **She never answers a check** while its window is open, and never gives a question's answer
  before the room has answered it (the connector's rule).
- **Everything she says is grounded** in the vault: the model answers from the pages the AI
  connector serves (`quiz/api/_mcp/`), and the board shows the aside's words with the page they
  came from, and its fact-check status.

### 7.2 How it would work

| Piece | How |
|---|---|
| Who asks | One device per sitting (the earliest to join still present) sends the pause's messages to a server function; the function dedupes by sitting and pause, so a room makes one call |
| The answer | Claude through a server function holding the key (the shape of `api/chat.js`), with the connector's tools, asked for one short spoken answer or none |
| The voice | Kokoro `af_heart` on the server (C1: her one voice), about four times faster than real time on a CPU, so a 30-second aside is ready in under 10 seconds; the clip and its word timings go to the room's storage |
| The room's clock | The aside is announced on the channel with its length; every device inserts it after the pause, so the timeline stays one function of the start plus the asides announced |
| Ami | The aside plays through the same player, so she speaks it in the same shape; the board labels it as an answer to the room |
| Moderation | The same call can flag abuse in the messages it reads (C8) |
| Cost | One call per pause with an aside worth giving, per sitting; measured on a Preview before Pro carries it |

### 7.3 A step before the model

Without a model, Ami could still answer the room from the notes at a pause: the question matched
to a passage of a class concept's page by the one search's ranking, and that passage's recorded
stretch replayed (the brief and example clips already hold most of what a class's concepts say).
This was level 1 of the chat designed before the room existed; it is cheap and could ship first.

## 8. Who can use it

Classes are **Pro**, with no free class (decided, C2). Today's class row is drawn for everyone; a
reader without Pro sees the dashed edge of a locked Pro feature and the Pro tag, and the row opens
Upgrade. `/class/…` without Pro shows what a class is and **Upgrade to
Pro**.

## 9. What is built, and what is next

| | What | State |
|---|---|---|
| Ami | `lib/ami.ts`, `components/ami/Ami.tsx` | Built |
| Recordings | `examplePieces`, `CLASS_BRIDGES`, the recorder's `example` kind and `--kinds` | Built; the clips are recorded by the nightly job |
| The class | `lib/classes.ts` (the exam's concepts, the vote's options, the plan for a path), `hooks/useClassData.ts`, `stores/classStore.ts`, `pages/Class.tsx` | Built |
| The room | `lib/classRoom.ts` (sittings, the leader, paths, votes), `lib/classTransport.ts`, `hooks/useClassRoom.ts` | Built |
| Today | `components/today/ClassTodayRow.tsx`, `useClassRoomPeek` | Built |
| Tests | `ami.test.ts`, `classes.test.ts`, `classRoom.test.ts`, `podcast.test.ts`; `e2e/class.spec.ts` (from Today; two readers in one room: the votes, chat, the check's count) | Built |
| Next | Ami answering the room (§7); the dock pill while minimised; the Media Session's controls; the Tutor's offer; the daily email's link; a written-answer check | Not built |

Measured by `class_start` (with how many were in the sitting), `class_check`, `class_vote` (the
round, and whether it was for Finish), `class_complete` and `class_chat` (a count, never the
words). The question worth answering after a month: does a
concept taught in a class hold its level longer than one only quizzed? `concept_retention`
(`lib/learningSignals.ts`) measures it.

## 9a. Classes and leagues

Main's roadmap X14 (`docs/community-strategy.md`, written the same day) says classes will be taken
by joining a league, and leagues are *Coming soon*. The classes built here **don't depend on
leagues**: a class opens from Today, and its room is whoever is in it. When leagues reopen as cohorts by sitting, a cohort can become a class's room (the channel
keyed by the cohort instead of the exam) without changing the class itself. Two of X14's
decisions are touched: D39 (free, Pro or paid) is answered by C2, Pro; and D41 (a live class's
conduct rules, default "nothing live until decided") covers this chat, which ships with Mute
alone (C8).

## 10. Decisions

Decided by the maintainer on 2026-11-30:

| | Question | Decided |
|---|---|---|
| C1 | Ami's voice | The podcast's voice, Kokoro `af_heart`, kept |
| C2 | Who can take a class | Pro only, no free class |
| C3 | A formula read by the second voice, as Ami writing on the board | Yes |
| C4 | Is Ami ever the corner Tutor? | No |
| C5 | Does Ami read a check's question aloud? | No: shown, not read |
| C6 | Does Ami talk with the room? | Yes, with a model, as a later phase (§7). For now she is a recording |
| C7 | Can a reader ask out loud (speech to text)? | No |
| C10 | How many classes? | One per exam (not one per objective), opened from Today |
| C11 | When does a class run? | On demand: while someone is in it, joined where it is |
| C12 | Who chooses what is taught? | The room, by a vote after each concept |

Open:

| | Question | Default if not decided |
|---|---|---|
| C8 | How is the chat moderated? Mute is all there is: no report, no ban, nothing stored | Mute only while classes are Pro; before they open wider, a report that stores the reported message alone, and §7's model flagging abuse |
| C9 | Does §7 change D2 for the app as a whole, or only for Ami's asides? | Only for Ami's asides, behind a server function |

## 11. Ami, v2 (built 2026-12-01)

The maintainer's round of 2026-11-30, first sketched in `docs/classes-ami-v2-prototype.html` (open
it in a browser; the room is simulated), now built. The rules are pure and tested in
`lib/classSitting.ts` and `lib/classSilence.ts`; the room is `hooks/useClassRoom.ts`, the player
`stores/classStore.ts`, the screen `pages/Class.tsx`. The new sentences are in `CLASS_BRIDGES`, so
the nightly job records them; until one is recorded it is skipped. The flows are in
`e2e/class.spec.ts` (two readers' hands stop the class for both).

### 11.1 It keeps going, then pauses

Once started, a class plays on for `LINGER_SECONDS` (600) after the last reader leaves, its votes
taking their first option (`unattendedPath`, the rule `voteWinner` already gives a vote nobody
cast). Then it **pauses** where it got to, and the next reader resumes it there rather than
starting a new sitting.

That needs a record of the sitting that outlives its last device: `class_sittings`
(`supabase/migrations/20261201_class_sittings.sql`), one row per exam with the sitting's start,
its path, its holds and when someone was last in it. The sitting's leader writes it every 20 s and
as the page is left (`lib/classSittingSync.ts`); no chat, answer or name is stored (rule 7 stands).
A reader who finds the room empty reads it (giving up after 1.5 s) and `resumeSitting` says what
to do: still **lingering**, join it where it is now; **paused**, add a hold from the pause to now
(§11.2), so the class's clock reads where it stopped; over, or no record, start a new sitting. The
join card says which ("No one's here, but the class kept going…", "The class paused on … when
everyone left"), and Leave says the class goes on for ten minutes.

### 11.2 A raised hand, not a pause

Following the room, the foot's Play / Pause is **Raise hand** (−15 s and +15 s stay; a reader
behind the room keeps Play / Pause and Back to live, C15).

- **A hold** is how the class stops for everyone: a stretch of the sitting's raw clock taken out
  of the class's clock (`Hold`, `heldClock`). Only the leader writes holds; every device takes the
  leader's (presence and a `holds` message), so the room stops and goes on together.
- **Hands** ride the channel (`HandMessage`). The leader opens a hold when they are enough:
  one for a reader alone, two in a room (`handsNeeded`, `handsStop`, C14). Until then the button
  reads "Lower hand · 1 of 2" and the chat says who raised one.
- **The first hand chooses** (`HoldCard`): the concept's recorded parts (`clarifyParts`: the
  definition, the formula with its terms, the idea, the trap, the worked example, each with where
  it is on the track) or **Never mind, carry on**. Everyone else sees who is choosing and the
  seconds left; after `HOLD_PICK_SECONDS` (30) the class carries on. The pick (`PickMessage`)
  closes the hold for the stretch's length plus a beat (`closeHold`), and every device **replays
  that stretch of the track** (`replayAt`), the board marking the words again. No model, no new
  words.

### 11.3 The spoken word, in solid ink

The board marks the word being said inverted, the text colour behind it and the ground in front
(`.tts-tok--active` in `index.css`, the one mark the Listen view and the podcast's read-along use
too), so it reads in daylight and from across a desk.

### 11.4 It sounds like a class

Ami says a line between the parts, every one a fixed sentence recorded once:

| Key | Sentence | When |
|---|---|---|
| `class-write-down` | This one is worth writing down. | On the track, after the brief of a concept whose brief reads a formula box (`buildFormulaSlugs`, built with the script hashes so every device plans the same class) |
| `class-most-got-it` | Most of you got that one. | An aside in a check's last seconds, 75% or more of two or more right (`interludeAfterCheck`) |
| `class-split` | That one split the room. Listen again if it was you. | The same, half or fewer right |
| `class-hand` | A hand is up. Let's stop there. | An aside as a hold opens |
| `class-again` | Let's hear that part again. | An aside as a hold closes on a part |
| `class-carry-on` | Good. Carrying on. | An aside as a hold closes with nothing chosen |

An **aside** plays on a second audio element (`playAside`) over the track's silence, so it never
moves the room's clock; each device picks it from its own count, which differ by at most a late
answer.

### 11.5 An easier chat

- **One-tap replies** for what is on the board (`quickReplies`): Got it / Slower, please / Lost me
  there while she teaches, Thinking… / Need a hint at a check (nothing that names an option),
  Same here / Tricky one / Makes sense now after it, and two for a vote. They are ordinary
  messages, under the same limits.
- **Reactions** (👍, ❓) on every message (`ReactMessage`, `tallyReactions`: each reader once, a
  second tap taking it back).
- **Ami's lines and the hands are in the chat**, in time order with the messages: every fixed
  sentence as she says it (on the track or aside), and "Priya raised a hand". Her mark there is a
  still drawing of her loops.

### 11.6 Playing with the screen locked

The track now **holds every stop as silence** (`trackLayout`, `lib/classSilence.ts`): MP3 frames
in the clips' own format (MPEG-1 Layer III, 44.1 kHz, mono, 48 kb/s) with empty side information,
which decode as silence and join byte for byte. So the audio's time is the class's clock
(`audioAt`), the element plays straight through a check or a vote, and a phone with its screen
locked keeps hearing the class; an open vote is followed by `VOTE_TAIL_SECONDS` of silence while
it is decided. A check not answered in the background passes as for anyone who doesn't answer,
and a vote takes the room's choice. The Media Session carries play, pause and ±15 s for the lock
screen. When a vote grows the plan the track is joined again and the element restarted; a phone
that won't restart audio from the background then picks up when the screen is next on. A closed
browser plays nothing: it is the room that goes on (§11.1).

### 11.7 Ami's canvas (built)

Above the words on the board, a canvas fills in as Ami speaks about a concept, and clears for the
next one (`lib/classCanvas.ts`, drawn by `components/ami/ClassCanvas.tsx`):

| Piece | Where it comes from | When it appears |
|---|---|---|
| The figure | The concept page's own generated figure (`pageFigure`: its first `Media/Figures/*.svg` embed) | Drawn in left to right, a pen line at its edge, from the brief's start to the end of its first sentence |
| A formula box | The brief's formula lines, the page's own LaTeX | When its first word is read |
| The example's question | The example clip's title block, the page's words | When she starts reading it |
| A line of working | Each inline equation in the example's working that states a number (`isWorking`) | At the word timing of that equation, numbered 1, 2, 3 |

`canvasCues` builds the cues from the steps' read-alongs (the same word timings the highlight
uses), so the canvas and the voice cannot disagree; `canvasAt` says what is up at a track time and
how much of the figure is drawn. The newest piece is underlined in ink. Nothing is drawn for the
class: a concept with no figure and no example shows only its formulas, and one with neither shows
no canvas. Refreshers and bridges add nothing. The prototype shows it with the real Pure Premium
and Loss Ratio figures.

### 11.8 Players as icons, and bigger controls (built)

Every reader in a class is drawn as their **Gem Shop animal** in its colourway (`AvatarDisplay`),
their initials on a disc if they have none: overlapping under Ami (the reader first, six at most
and a count past that, names spelled out for three or fewer), on the way in, at the head of the
chat and beside every message (`RoomPeople`, `PlayerIcon` in `pages/Class.tsx`). The icon rides
presence and each chat message as `avatar`, through `roomAvatar` in `lib/classRoom.ts`, which
lets only an animal and a plain colourway id onto the channel: **a photo's URL is never sent**,
and anything else arriving is dropped. Old clients ignore the field, so `ROOM_VERSION` is unchanged.

The controls a thumb uses are larger: the foot's buttons are 56 px (Play / Pause fills the row on
a phone), the top row's leave and chat buttons 48 px, Back to live 44 px, every answer and vote
option at least 60 px, and the chat's box and Send 48 px.

### 11.9 Open questions

| | Question | Default if not decided |
|---|---|---|
| C13 | Store a sitting (§11.1) in Supabase? It is the class's first table | Yes, one row per exam, no chat (built so) |
| C14 | Does a second hand in a big room become "two hands" or a share of the room? | Two, at any size (built so) |
| C15 | Does Raise hand replace Pause for a reader behind the room too? | No: behind the room, Pause stays (built so) |
