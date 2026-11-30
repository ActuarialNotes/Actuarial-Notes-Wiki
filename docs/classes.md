# Classes, taught by Ami

_Status: **Proposed** (2026-11-30), nothing built. Roadmap item **L31**. The prototype of Ami's
visual is `docs/classes-ami-prototype.html` (open it in a browser; it needs no build)._

A **class** is one learning objective of an exam, taught out loud: each of its concepts
introduced, its worked example walked through, and a question put to the reader before the class
moves on. **Ami** leads every class. She is a voice and a shape: the app's recorded voice, drawn
as a moving line of ink that answers to every word she says.

A class is what the daily podcast becomes when the reader is looking at the screen and can
answer. The podcast is for a commute; a class is for a desk.

---

## 1. Why classes

The app has the pieces of a lesson and no lesson. A reader on an exam page sees an objective, its
concepts as pills, and **Practice**. Between the pill and the question there is only reading, and
the reader decides alone how much of it to do. Three things are missing:

1. **A pace.** Reading has none. A class has a length printed before it starts ("14 min") and a
   bar that fills, which is what gets a tired reader through the first five minutes.
2. **Retrieval inside the lesson.** The research the Tutor is built on (`docs/tutor.md` §2) says
   a question right after a short explanation is worth more than a re-read. Today that question
   is on another screen.
3. **A second channel.** Formulas heard while they are drawn are remembered better than
   formulas only read (dual coding). The voice already exists: about 1,380 concept briefs are
   recorded, with exact word timings (`docs/daily-podcast.md`).

## 2. The rules

These hold the design up. A change that breaks one is a decision for the maintainer (§10).

1. **No model writes or says anything.** Ami is not a chatbot and the app still calls no model
   (decision D2). Every word she says is the concept page's own, read through the Listen
   pipeline, or one of a short list of fixed sentences recorded once for everyone (§4.3). "AI
   voice" means a neural text-to-speech model run when the clip is recorded, never at class time. The one exception would be the chat's level 2 (§6a.3, decision C6).
2. **Every word on screen is the word being said.** The board shows the line Ami is reading,
   marked word by word from the recorded timings, so the text and the audio cannot disagree.
3. **A clip is shared; only the order is personal.** As with the podcast: Bayes' Theorem's brief
   is one recording, heard in every class and every episode that reaches it.
4. **A stale clip is never played.** The podcast's rule, unchanged: a clip is named by its
   script's hash, and a class leaves out any clip the page has outgrown.
5. **Ami never marks a mistake.** A wrong answer at a check gets no sound, no shake and no change
   in Ami's shape (the sound rule "silent mistakes", `docs/sound-design.md`). She replays the
   part that answers it instead (§5.4).
6. **A class counts.** Its answers are banked like the Tutor's (`recordReviewAnswers`), so they
   move the mastery ladder, the streak and XP exactly as a quiz answer does. A class pays no
   reward of its own.

## 3. Ami

### 3.1 Who she is

Ami is the teacher. She is a **Tutor character**, but not the reader's own one: the Tutor in the
corner is the animal the reader dressed in the Gem Shop, and it stays theirs. Ami belongs to the
classroom. The two meet in one place: the corner Tutor's one line can offer a class as its
button ("Ami teaches this objective in 14 minutes." **Start class**). During a class the corner
Tutor is not drawn, by the quiet rule that already hides it during a quiz.

Her name is the French *amie*, a friend, shortened. On screen she is named once, in the class's
title row ("With Ami"), and otherwise referred to by what she does.

### 3.2 Her voice

Ami's voice is the voice the app already records with: **Kokoro-82M, `af_heart`**. A formula box
is read by the second voice, `bf_emma` (`FORMULA_VOICE`). In a class that second voice is **Ami
writing on the board**: her shape changes register while a formula is read (§3.4), and the
formula is drawn on the board as it is heard. This lets a class reuse every podcast clip as it is.
Ami keeps this voice, the podcast's, whatever the recorder moves to (decided, C1).

### 3.3 Her shape

Ami is drawn as an abstract audio visualization in the line of the old media-player
visualizers, cut down to the redesign's rules (`docs/style-guide.md` §13): **ink on the ground,
no fills, no hue**.

- **The loop.** A closed line around a centre, 120 points, its radius pushed out and in by a sum
  of slow waves (harmonics 2 to 7 around the circle). Each harmonic's height is one band of the
  voice's spectrum, so a low vowel swells her and a sibilant ruffles her edge.
- **The ribbon.** Seven copies of the loop, each a little smaller, a little later in time and a
  little fainter, so what she said a moment ago trails inside what she is saying now. This is
  where the depth comes from. One stroke weight (1.25 px at the stage size), opacity falling from
  the text colour to a sixth of it.
- **The core.** A small ring at the centre that pulses on **every word**, struck at the exact time
  the recorder wrote for that word. No other visualizer can do this: it knows when each word
  begins rather than guessing from loudness.
- **The drift.** Even silent, each harmonic's phase turns slowly (smooth noise, a cycle of a few
  seconds), so she is never a still circle while a class is open.

She is drawn on a canvas, at the device's pixel ratio, and costs about 1,000 line segments a
frame. Her colour is read from the text colour (`getComputedStyle`), so she is black on white and
white on black and follows the theme the moment it changes.

### 3.4 Her states

| State | When | What she does |
|---|---|---|
| **Resting** | Class open, not started; or paused | A near-circle, breathing on a 4 s cycle; on pause the ribbon closes up to one line |
| **Speaking** | A concept page's words are playing | The loop follows the voice's bands; the core pulses on each word |
| **Writing** | A formula line (the formula voice) is playing | The loop's harmonics snap to whole symmetric orders (3, 4, 6), so she turns crystalline while the formula is drawn |
| **Asking** | A check is on the board, waiting | The loop pulls in to a thin ring with an opening in it that turns slowly: her turn is over |
| **Got it** | A check answered right | One ring leaves her edge and fades (600 ms), the only flourish she has |
| **Missed** | A check answered wrong | Nothing. She goes back to Speaking as the replay starts (rule 5) |
| **Done** | The class is finished | The ribbon gathers into one circle, then one ring leaves it |

Moves between states take the app's one curve (`--paper-ease`, the smear cut, `lib/motion.ts`),
over 320 ms. Under `prefers-reduced-motion` she is one still loop whose stroke thickens with the
voice's loudness; the drift, the rings and the turning opening are off.

### 3.5 Where her signal comes from

Two sources, the second always there:

1. **The live spectrum.** The class plays through the podcast's one `<audio>` element
   (`stores/podcastStore.ts`), whose track is a joined blob on the app's own origin, so a Web
   Audio `AnalyserNode` can read it with no CORS question. Seven bands, log-spaced from 90 Hz to
   6 kHz, smoothed (attack 40 ms, release 180 ms).
2. **The word timings.** Each clip's `.json` gives every word's start. An envelope built from them
   (a 30 ms rise and 220 ms fall per word, longer words louder) drives her whenever the analyser
   reads nothing: on iOS with the screen locked, in a browser that refuses `createMediaElementSource`,
   or before the first frame of audio.

The core's pulse always comes from the timings, never from the spectrum, so it is exact.

### 3.6 Sizes

| Size | Where | Drawn |
|---|---|---|
| Stage, 240 px | The class screen | Everything |
| Card, 72 px | A class's row on the exam page, Today | Resting only, three strokes |
| Pill, 28 px | The resume dock, while a class is minimised | The loop and the core, no ribbon |

## 4. What a class is made of

### 4.1 One class per objective

A class is one learning objective of an exam page (`lib/examPage.ts`: the objective's concepts,
in the order the page lists them, each once). An objective with more concepts than fit in 20
minutes is split into parts at a concept boundary ("Part 1 of 2"). Nothing is authored per class:
the list of classes is read off the exam page at build time, like the objectives themselves.

### 4.2 The running order

```
Welcome ─► for each concept:  Brief ─► Worked example ─► Check ─►  Recap ─► Practice these N
 (fixed)                      (page)    (page)            (bank)    (pages)    (hands off to a quiz)
```

| Part | Words | Audio |
|---|---|---|
| Welcome | fixed sentence | `class/welcome` (shared) |
| **Brief** of each concept | the podcast brief: name, definition, two formulas, a few bullets, *The idea*, the first trap | the existing `brief/<slug>` clip |
| **Worked example** | the concept page's first `> [!example]- … {Example}` callout: its question, then its working | a new kind, `example/<slug>` (§4.4) |
| **Check** | a question from the exam's own bank (§5) | `class/your-turn` (shared); the question is shown, not read |
| Recap | the refresher of every concept in the class | the existing `refresher/<slug>` clips |
| Close | fixed sentence, then **Practice these N** | `class/close` (shared) |

A concept with no recorded brief is left out of the class and listed under *Not in this class*,
as the podcast lists the concepts it can't read. A concept with no worked example goes straight
from its brief to its check. A concept with no question goes straight on.

### 4.3 The fixed sentences

Recorded once, for everyone, by the same recorder as the podcast bridges. They name nothing,
because they are shared:

- `welcome`: "Let's begin."
- `example`: "Here's one worked through."
- `your-turn`: "Your turn. Take your time."
- `right`: "That's it."
- `again`: "Let's hear that part again."
- `recap`: "To finish, the short version of each."
- `close`: "That's the class. Practice is next."

Each is held to `docs/writing-style.md` by the `app-copy` skill before it is recorded, since a
recording is far harder to change than a string.

### 4.4 The new clip kind: worked examples

1,392 of the vault's 1,403 concept pages have a worked example. `lib/podcastScripts.ts` gains
`exampleScript(page)`: the callout's title (the question), then its body through the Listen
pipeline, formula lines marked for the formula voice as a brief's are, and a boxed answer read
last. `podcast-segments.mjs sync --kinds example` records them in the nightly job, the concepts on
a Pro reader's next classes first. How much audio that is should be measured
before Phase 1 (`sync --kinds example --all --dry-run` prints it); if the examples run about as long
as the briefs, it is another ~35 hours of audio and two nights of the job's 5-hour budget, as the
briefs were.

### 4.5 One track, stopping at the checks

A class is joined like an episode (`joinClips`): one MP3, one scrubber, one track a phone keeps
playing. The plan (`planClass` in a new `lib/classes.ts`, pure and tested, in the shape of
`planEpisode`) also returns the **stops**: the time each check begins. The player pauses itself at
a stop and Ami goes to Asking. Answering plays on.

## 5. The check

### 5.1 Which question

For each concept, one question from the exam's own bank tagged with it (`wiki_link`), chosen in
this order: multiple choice that marks with a tap (Quiz Battle's rule, `isBattleQuestion`), not
withheld for an open critical finding, not off the syllabus, easy before medium, never hard;
then one the reader has not answered, else the one answered longest ago. A concept on no
multiple-choice question has no check. Written answers wait for a later phase (§9).

### 5.2 On the board

The board becomes the question card the session draws (`docs/style-guide.md` §13.6): the stem,
the options, **Check** as the screen's one filled button. Ami sits above it in Asking.

### 5.3 Right

`class/right` plays, Ami lets one ring go, the progress bar's segment for the concept fills green
(`ANSWER_FILL`), and the class plays on.

### 5.4 Wrong

The segment fills red, the right option is marked as the session marks it, and **Listen again**
appears beside **Continue**. Listen again plays `class/again` and then seeks back to the line of the
brief or example nearest the question: the first line holding a formula when the question is a
calculation, else the definition. The audio already exists, so a miss costs no new recording.
Continue goes on. Either way the miss goes to Fix mistakes in Today's next session, as any miss
does.

## 6. The class screen

A session route (`isSessionRoute` gains `/class`): no rail, no place bar, no app header.

**Phone, top to bottom**

1. One row: leave, the progress bar cut into a segment per concept (`NavProgressBar` with
   `segments`, scrubbable), the minutes left, **More** (speed, captions off, the reading list,
   report an issue).
2. **Ami**, centred, 240 px, in the upper third.
3. **The board**: the concept's name, then the line being read with the spoken word marked
   (`components/wiki/ListenText.tsx`, as Read along draws it); a formula box appears when its line
   starts and stays until the next one. At a check, the question card.
4. The foot: −15 s, **Play / Pause** (the one filled button while playing), +15 s. At a check, the
   foot is **Check**.

**Wide screen**: Ami on the left third, the board on the right two thirds, the foot under the board.

**Leaving.** The leave arrow asks *Keep the class for later?* with **Come back later** and
**End class**, as a quiz does. Come back later minimises it into the resume dock as a pill with
Ami at 28 px, and the class keeps playing until its next check, where it waits. The lock screen
shows the class through the Media Session, as the podcast does.

**One player.** A class and an episode share the one `<audio>`: starting one ends the other, with
a toast saying so.

## 6a. Asking Ami: the chat

A reader can stop a class and ask. **Ask** sits in the class's foot beside the player's buttons;
it pauses the class and opens the chat under the board (a sheet on a phone, a column beside the
board on a wide screen). Ami answers in her voice, her shape speaking at 28 px beside each answer,
and **Back to class** plays on from where it stopped.

### 6a.1 The rules of the chat

1. **Every answer names its page.** An answer ends in its source, the concept and the heading
   ("Pure Premium · Projected pure premium"), and **Open page** opens it in the reader.
2. **It never gives a check away.** While a check waits, the chat answers nothing about it: "Check
   your answer first, then ask me." The connector's rule, that practice never shows the answer
   first, kept in the classroom.
3. **"Not in these notes" is an answer.** A question the vault can't answer says so and offers the
   one search with the question typed in. Nothing is made up to fill the gap.
4. **The chat is part of the class.** Questions and answers are kept with the class for the day
   (localStorage), and asking costs the class nothing: no level moves, no XP.

### 6a.2 Level 1: the notes answer (no model; buildable now)

The question is read against the pages, never written about:

- **What it is about.** The words are matched by the one search's ranking (`rankMatch` in
  `lib/appSearch.ts`), the class's own concepts first, then the exam's, then the vault.
- **What it asks for.** Fixed word patterns, like Community's topics: *formula, equation* → the
  formula box; *example, worked, show me* → the worked example; *mistake, trap, wrong* → the trap
  card; *why, idea* → *The idea*; anything else → the definition paragraph, or the bullet that
  defines the term asked about (a formula's terms are bullets, so "what is LAE" lands on LAE's).
- **What is said.** The passage, verbatim. Where it is a line of a recorded clip (a brief, a
  refresher, an example), Ami plays that stretch of the clip, found by its line timings, so the
  answer is in her recorded voice at no cost. Where it isn't, it is shown and not spoken, until
  level 2's in-browser voice exists.

This answers "what is severity", "give me the formula", "show me an example" and "what's the trap"
for every concept in the vault. It cannot answer "why did my answer differ from the example", or
anything that needs reasoning across two pages. That is level 2.

### 6a.3 Level 2: live chat (a model)

**Yes, live chat is possible**, with the voice the podcast uses, but it puts a model in the app,
which the roadmap has kept out (D2). What it takes:

| Piece | How |
|---|---|
| The answer | Claude, through a server function that holds the key (the shape of `api/chat.js`, which already proxies Anthropic with a rate limit), streamed. Pro accounts only, checked against Supabase, with a per-account daily limit |
| Grounding | The same tools the AI connector serves (`quiz/api/_mcp/`): search, get_concept, the exam page. The model answers from what the tools return and cites it, with its fact-check status, as the connector does |
| The check | The class sends the id of the question waiting, and the function withholds it (rule 2) |
| Her voice, live | Kokoro running in the reader's browser (kokoro-js: the same model and `af_heart` voice, a one-time download of roughly 90 MB, WebGPU or WebAssembly), reading each sentence as it streams in, so a live answer sounds like the class. No server cost for speech. Word times are estimated rather than recorded, so the core's pulse is near the word rather than on it |
| Speaking to her | Optional (C7): the browser's own speech recognition, which in Chrome sends the audio to Google, or Whisper in the browser |
| Latency | The first words a second or two after the question: the model's first sentence, then the voice |
| On screen | Level 1's answer shows first when there is one; a model's answer is labelled as written by Claude from these notes, with its sources |

The risks are the vault's own principles: a model's answer is not fact checked (P1), and an exam
candidate may trust it over the page. Keeping every answer tied to a quoted page is what makes it
safe to try. Cost per question should be measured on the Preview before Pro's price carries it.

Other kinds of live interaction, if that is what's wanted: live classes with other candidates in
the room (Quiz Battle's Realtime channel would carry the shared position and the chat), or a
human tutor joining. Neither is designed here.

## 7. Where classes are found

- **The exam page.** Each objective's card (`components/learn/ObjectiveCard.tsx`) gains one row
  above **Practice**: Ami at 72 px, *Class · 14 min · 6 concepts*. Its level squares show what the
  reader already knows, so a class on an objective they have at Level 3 reads as a review.
- **Today.** Where the session's Learn concepts sit in one objective, the session card offers that
  objective's class as a row under Start. It never replaces the session.
- **The Tutor.** Its one line can offer a class (§3.1).
- **The daily email** links a class the same way it links an episode: `/class/<exam>/<objective>`.

## 8. Who can use it

Classes are **Pro**, like the podcast whose clips they are made of (decided, C2). There is no free
class. A reader without Pro sees every class's row, with its length, and the dashed edge of a
locked Pro feature (`PRO_LOCKED_EDGE`); the row opens Upgrade.

## 9. The build, in phases

| Phase | What | Done when |
|---|---|---|
| **0. Ami** | `lib/ami.ts` (pure: the loop's points from bands and time, the state machine and its eases, the envelope from word timings), `components/ami/Ami.tsx` (the canvas, the analyser hook, the three sizes), `/design/ami` on the dev server beside `/design/base` | Tests on the geometry and envelope; her states shown in both themes |
| **1. The recordings** | `exampleScript`, the `example` kind and the class sentences in `podcast-segments.mjs`; the nightly job records them | Every Exam 5 example recorded with timings |
| **2. The class** | `lib/classes.ts` (`planClass`, the stops, the check's choice), `pages/Class.tsx`, the row on the objective card, answers banked | An Exam 5 objective taught end to end in `e2e/class.spec.ts` |
| **3. Everywhere** | The dock pill, the Media Session, Today's row, the Tutor's offer, the email link | The podcast's and the class's player cannot play over each other |
| **4. Ask Ami** | §6a's level 1, the chat over the notes | A question about a class's concepts answered from their pages, spoken in her voice |
| **5. Later** | A written-answer check (the reader writes, then grades against the sample answer, as a quiz does); §6a's level 2, if C6 says yes; classes for the exams without bank questions | — |

Measured by `class_start`, `class_check` (right or not), `class_complete` and `class_leave` (at which
concept), each with the exam, the objective and the minutes. The question worth answering after a
month: does a concept taught in a class hold its level longer than one only quizzed?
`concept_retention` (`lib/learningSignals.ts`) already measures it, split by whether the concept was
in a class first.

## 10. Decisions

Decided by the maintainer on 2026-11-30:

| | Question | Decided |
|---|---|---|
| C1 | Ami's voice | The podcast's voice, Kokoro `af_heart`, kept |
| C2 | Who can take a class | Pro only, no free class |
| C3 | A formula read by the second voice, as Ami writing on the board | Yes, so every podcast clip is reused |
| C4 | Is Ami ever the corner Tutor? | No: the corner stays the reader's own character |
| C5 | Does Ami read a check's question aloud? | No: shown, not read |

Open:

| | Question | Default if not decided |
|---|---|---|
| C6 | Does Ask Ami get level 2, a model answering live (§6a.3)? It reopens D2, the rule that the app calls no model | Level 1 first; level 2 built behind a Preview flag for one account, measured, then decided |
| C7 | Can a reader ask out loud (speech to text)? | Not until level 2; typed only |
