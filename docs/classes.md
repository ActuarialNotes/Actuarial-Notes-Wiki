# Classes, taught by Ami

_Status: **built** (2026-11-30), Pro only, behind `CLASSES_ENABLED`. Roadmap item **L31**. Ami
answering the room is planned, not built (§7). The first sketch of Ami's look is
`docs/classes-ami-prototype.html` (open it in a browser; it needs no build)._

A **class** is one learning objective of an exam, taught out loud: each of its concepts
introduced, its worked example read through, and a question put to the room before the class
moves on. **Ami** leads every class. She is a voice and a shape: the podcast's recorded voice,
drawn as a ribbon of ink that moves with every word she says.

A class is **live**. Everyone who opens the same class at about the same time is in one sitting:
they hear the same moment, answer the same questions in the same window, and talk to each other
in the room's chat. Ami is a recording for now; she doesn't read the chat (§7 is the plan for
her to).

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
| `card` | An objective's class row on the exam page | Three loops, resting |
| `pill` | (For the resume dock, not used yet) | One loop and the core |

## 4. What a class is made of

### 4.1 One class per objective, in parts

A class is one learning objective of an exam page (`classesForExam` in `lib/classes.ts`: the
objective's concepts in the page's order, each once). An objective longer than about 20 minutes is
cut into parts at a concept boundary (`classParts`, `CLASS_TARGET_SECONDS`); a short last part
joins the one before. Exam 5's two objectives are a few parts each. Nothing is authored per class.

Its address is `/class/<exam page>/<class id>[/<part>]` (`classPath`), the id being the
objective's name as a slug.

### 4.2 The running order

```
Welcome ─► for each concept:  Brief ─► "Here's one worked through." Example ─► "Your turn." Check
        ─► "To finish, the short version of each." Refreshers ─► Close ─► Practice these N
```

`planClass` builds it from the recordings' index. Whatever isn't recorded is left out, never
filled in: a concept with no brief is not taught (it is listed under *Not in this class yet*), a
missing example or sentence is skipped, a concept with no question has no check. The recap needs
two concepts or more.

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

### 4.5 One track, stopping at the checks

A class is the clips joined into one MP3 (`joinClips`), one track a phone keeps playing. At each
check the track stops for `CHECK_SECONDS` (30) of the room's clock. That is what makes a class
live with no device in charge: **where a class is depends only on when its sitting started**
(`livePosition`). `elapsedAt` and `elapsedAfterCheck` map the other way.

## 5. The check

### 5.1 Which question

`pickCheck`: from the exam's own quiz pool (`checkBank`: nothing withheld for an open critical
finding, nothing off the syllabus), tagged with the concept, multiple choice marked with a tap
(Quiz Battle's `isBattleQuestion`), easy before medium, never hard. **Everyone taking a class on
one day gets the same question** (the choice among the easiest is fixed by a seed of exam, class,
part and date), so a room's answers can be counted together.

### 5.2 On the board

The stem, the options, **Check** as the screen's one filled button, and over them how many in the
sitting have answered, with the seconds left in the window.

### 5.3 After answering

The right option fills green, a wrong pick is outlined red, and each option shows how many in the
room picked it. The explanation is folded under it. A wrong answer offers **Listen again**, which
goes back to the concept's example (or its brief) and puts the reader behind the room.

## 6. The room and the screen

### 6.1 Sittings

One Realtime channel per class part (`classRoomChannel`), with presence: each device tracks its
id, its name and **when its sitting started** (`RoomEntry`). On opening, a device listens for
1.5 s, then joins the most recently started sitting still running, or starts one
(`pickSitting`). Two devices that both found the room empty meet in the earlier sitting if they
started within 8 s of each other (`mergeSitting`). A reader arriving mid-class can **Join** where
the room is, or **Start from the beginning**, a new sitting in the same room (the chat is the
room's, every sitting's).

Without Realtime (a refused channel, no network) the class plays on its own and the chat says no
one can join.

### 6.2 Following the room, or behind it

A reader is **following** the room unless they pause, go back 15 seconds or listen again. Behind
the room, **Back to live** catches up; a check waits for them (to answer, then **Continue**)
instead of running its window. Following, the window runs for everyone, answered or not.
`stores/classStore.ts` keeps the reader's place and drives the `<audio>` to it.

### 6.3 The chat

The room's chat (`ChatPanel` in `pages/Class.tsx`, `hooks/useClassRoom.ts`):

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
- **Phone**: Ami above the board; the chat opens as a sheet.
- **Foot**: back 15 s, Play / Pause (the filled button, outlined at a check), forward 15 s.
- **Before joining**: the class's title, its concepts, length and questions, who is in the room,
  **Start the class** or **Join the class**, and the concepts listed.
- **At the end**: **Practice these N** (a quiz on the class's concepts) and the way back.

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

Classes are **Pro**, with no free class (decided, C2). The objective's class row on the exam page
is drawn for everyone; a reader without Pro sees the dashed edge of a locked Pro feature and the
Pro tag, and the row opens Upgrade. `/class/…` without Pro shows what a class is and **Upgrade to
Pro**.

## 9. What is built, and what is next

| | What | State |
|---|---|---|
| Ami | `lib/ami.ts`, `components/ami/Ami.tsx` | Built |
| Recordings | `examplePieces`, `CLASS_BRIDGES`, the recorder's `example` kind and `--kinds` | Built; the clips are recorded by the nightly job |
| The class | `lib/classes.ts`, `hooks/useClassData.ts`, `stores/classStore.ts`, `pages/Class.tsx`, the objective card's row (`components/learn/ClassRow.tsx`) | Built |
| The room | `lib/classRoom.ts`, `lib/classTransport.ts`, `hooks/useClassRoom.ts` | Built |
| Tests | `ami.test.ts`, `classes.test.ts`, `classRoom.test.ts`, `podcast.test.ts`; `e2e/class.spec.ts` (two readers in one room: chat, the check's count) | Built |
| Next | Ami answering the room (§7); the dock pill while minimised; the Media Session's controls; Today's row and the Tutor's offer; the daily email's link; a written-answer check | Not built |

Measured by `class_start` (with how many were in the sitting), `class_check`, `class_complete`
and `class_chat` (a count, never the words). The question worth answering after a month: does a
concept taught in a class hold its level longer than one only quizzed? `concept_retention`
(`lib/learningSignals.ts`) measures it.

## 9a. Classes and leagues

Main's roadmap X14 (`docs/community-strategy.md`, written the same day) says classes will be taken
by joining a league, and leagues are *Coming soon*. The classes built here **don't depend on
leagues**: a class opens from its objective's card, and its room is whoever opens it at the same
time. When leagues reopen as cohorts by sitting, a cohort can become a class's room (the channel
keyed by the cohort instead of the class part) without changing the class itself. Two of X14's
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

Open:

| | Question | Default if not decided |
|---|---|---|
| C8 | How is the chat moderated? Mute is all there is: no report, no ban, nothing stored | Mute only while classes are Pro; before they open wider, a report that stores the reported message alone, and §7's model flagging abuse |
| C9 | Does §7 change D2 for the app as a whole, or only for Ami's asides? | Only for Ami's asides, behind a server function |
