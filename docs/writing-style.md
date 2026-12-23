# Writing for readers

The one set of rules for every word a person reads from this project: the app's screens,
its emails and server errors, the AI connector's descriptions, Fact Check findings, and
the vault's own prose (concept pages, explanations, resource pages, guides). It was written
from the UI copy review (`docs/ui-copy-review.md`, 2026-11-08) and the maintainer's
decisions on it.

Each skill that writes for readers points here and adds only what is particular to its kind
of text. App copy has its own skill, `.claude/skills/app-copy/`, which holds the glossary of
the app's nouns and **the decisions log; that log outranks this page** when the two disagree.
Text transcribed from someone else (a past paper, a syllabus, a seller's page, a review) is
copied as written and is outside these rules.

## The voice and its tone

One person who knows the material, talking to a candidate across a desk: plain, specific,
a little dry, never selling harder than the thing deserves. Short, ordinary words ("use",
not "leverage"); contractions are fine; vary the rhythm, since three sentences of one length
and shape read as generated; and it is allowed to be modest.

It speaks to the reader directly: "you" is the subject wherever it can be, and "we" is what
Actuarial Notes did.

The voice never changes. The **tone** moves with what the reader is doing, as Mailchimp's
and Material's guides set it ([Sources](#sources)):

| Where | Tone |
|---|---|
| Errors, warnings, anything about money or data | Flat and exact: what happened, what to do. No warmth that delays the fix |
| Controls, captions, empty states | As few words as do the job |
| Explanations, guides, concept pages | Patient; a term explained the first time it appears, even for specialists |
| The Upgrade page and other Pro offers | The same voice, a little warmer, still only facts the code supports (`app-copy`, "Selling Pro") |
| Inside a game | The game's own words and figures (Shapes, below) |

## Rules for all reader-facing text

1. **Every sentence is a claim. Check it.** Before keeping or writing a sentence, check it
   against the code, the source or the data. Copy that promises more than the thing does
   breaks the vault's first rule, nothing invented. A tooltip describes what happens, not
   what was planned.
2. **Never hand-type a list of what is covered.** Lists of exams, features and counts go
   stale. Derive them (`examStatus`, `scripts/exam_catalog.json`, the constants), or leave
   them out.
3. **One thing, one name.** Use the app's nouns exactly as the glossary in `app-copy` spells
   them. A synonym makes the reader wonder whether it is a second thing.
4. **No code words.** Gate and engine vocabulary ("reach", "tagged", "cycle", "the engine",
   a tool's call name, a field key, an environment variable) never reaches a reader.
5. **Things don't act like people.** A quiz doesn't "live" in a browser, progress doesn't
   "come with you", a catalogue doesn't "carry" a document, a boss isn't "using" anything.
   Say what is stored, where, and what the reader can do about it.
6. **The reader's things are theirs.** Say "your results", not "this quiz". Talk to the
   reader, not about the system.
7. **Say it once.** One sentence that states the fact does the job. Don't follow it with a
   second sentence that says the same thing with more feeling, and don't repeat a notice
   elsewhere on the same screen or page.
8. **Concrete over abstract.** Use a number, a name, a thing on screen. "Under the real 1,250-word
   limit" beats "under realistic exam conditions". Define a number by what 100% means.
9. **A status word is never bare.** "Beta", "In Development" and the like get their plain
   meaning beside them, on screen, not only in a hover tooltip (the app is read on phones).
10. **Not "mastered".** The app's levels are New, Level 1, Level 2, Level 3 and Forgotten.
    Use them.
11. **A line that doesn't apply to this reader is removed, not reworded.**
12. **Start from the reader's words.** Before writing a benefit, a heading or a help line,
    look for how candidates themselves say it (r/actuary posts, reviews, a reader's report)
    and use their words where they are true of the app. Their question is the heading; our
    feature name is the answer.
13. **British spelling**, as the app is written: levelled, personalised. Two exceptions, both
    as most often written in Canada: **practice**, with a *c* as noun and verb (practice,
    practiced, practicing; decided 2026-11-15), and **analyze** (analyze, analyzed,
    analyzing; decided 2026-11-29).
14. **When you explain a rule, tell the reader what they can do.** Make "you" the subject, not
    the rule, the score or "it". "You can only go up one level a day" beats "a concept moves up
    one level a day at most". The same goes for news and status: "You have 30 days until Exam P"
    beats "Exam P is 30 days away" (the maintainer, 2026-12-22; `docs/communications.md` §4.3).
15. **Answer first, then the reason.** The title or first sentence is what the reader wanted to
    know ("Ratemaking can reach Level 2 tomorrow"). A title that repeats their question ("Why
    Ratemaking won't level up") makes them read on for it.
16. **One condition a sentence.** Being exact (rule 1) doesn't mean fitting every exception in.
    Say what is true for this reader now, leave the rest to the page that explains it in full,
    and link there. Leaving a detail out is fine; getting it wrong isn't.
17. **Read it aloud.** If you wouldn't say it to a candidate across the desk, rewrite it. Text can
    pass every row of the table below and still sound like a rulebook.

## Tells to cut

These patterns make text read as model-written. Check every draft against them.

| Tell | Example | Instead |
|---|---|---|
| An em dash as the main hinge of a sentence | "each day's concepts are waiting — sized to your pace" | A full stop, a comma, or "and". A dash in a range or as a `·` separator is fine. |
| "No more X" | "No more staring at a syllabus." | Say what happens now |
| A rule of three | "every level gained, every slip caught, every question" | Pick the one that matters, or list plainly |
| A closing aphorism | "Either way, every day moves you closer." / "The letters are not the finish line." | Stop after the fact |
| "Not X, it's Y" | "Points per minute, not questions per minute." | Say what it is |
| A colon reveal | "The result: confidence." | A plain sentence |
| Inflated words | unlock, elevate, empower, supercharge, seamless, journey, effortless, master | The ordinary word, or nothing |
| Inflated importance | "plays a vital role", "stands as a testament", "a key part of your prep" | Say what it does |
| Feelings on the reader's behalf | "walk in confident", "feel your progress" | Show what they'll see |
| Rhetorical questions | "Ready to pass?" / "Find someone else?" | A statement, or a button |
| Exclamation marks and praise | "Quest complete!", "Great work!" | "Quest complete". (Inside a game, a game moment such as "Steal!" may keep one.) |
| "Whether you're X or Y" | "Whether you're just starting or nearly done…" | Talk to one reader |
| A title that is vague, not specific | "Make it yours", "See what's sticking" | The specific payoff or name: "Analyze Where You're Losing Marks", "Follow Topics" |
| A clever word for a plain fact | "Its twin on the lists", "Vintage", "sorted" | "Also allowed", "Syllabus edition", "done" |
| Packed fragments | "of 40 · retry 60% of 12" | One fact, with its unit visible |
| Personification | "This quiz only lives in this browser", "it comes with you" | What is stored, where, and what to do |
| A rulebook sentence: a rule or a number as the subject, "it" doing the work | "A perfect score gives it enough points for Level 2, but a concept moves up one level a day at most." | "You can only go up one level a day." |
| Stacked qualifiers | "tomorrow or later", "one level a day at most", "mainly tests … most others on it" | The case this reader is in |
| A status word on its own | "Beta" | "Beta · Questions and pages are still being added and checked." |

One em dash on a page is not a crime. A page where every other sentence hinges on one is.
The same goes for every row: a tell is a sign to look again, and a page is judged by how many
it has, as Wikipedia's editors judge suspected AI text.

## Shapes in the app

- **Title:** a verb and the most specific thing it names: the payoff, the real-world name or
  the in-app name (`app-copy`, Shapes, has the examples), usually under eight words. Title Case for
  card titles; page headings and body text stay in sentence case. No full stop.
- **Most important first:** the fact the reader came for leads the screen, the sentence and the
  list. Detail goes lower down, where a reader who wants it will scroll.
- **Card body:** one or two sentences, under about 40 words. Lead with the concrete action and end
  on the fact.
- **Subtitle:** one short sentence. The screen below explains the rest.
- **Button:** a verb and its object ("Get Pro", "Start the review"). In-world words never sit
  on a button without a plain verb.
- **Tooltip and aria-label:** a noun phrase. No dash, no list of three, no "click", "hover" or "tap".
- **Info popup** (what an ⓘ opens): the title is the answer, about this reader's own case; the
  body is one or two short sentences, the reason and what to do next; the general rules are a
  link, never a paragraph here.
- **Success:** what happened, in the past tense. No exclamation mark.
- **Completion screen:** what happened and what it earned. No praise.
- **Error:** what went wrong and what to do. Never `err.message` raw, and never a server's
  internals. An edge function's `error:` string is reader copy.
- **A tile or caption:** one fact, with its unit visible. If a screen reader is told the
  unit, the screen shows it too.
- **Inside a game:** keep the game's own nouns (card, hand, steal) and the figures as the
  screen shows them (3, 2:00). An in-world word carries its plain meaning the first time it
  appears on a screen.

## Guardrails

- `quiz/src/lib/copyGuard.test.ts` fails a build whose UI strings use an inflated word,
  "No more X", praise or "Whether you're", and holds the count of em-dash hinges in UI
  strings to a ceiling that only goes down.
- The `app-copy` skill: its glossary and its decisions log.
- Every writing skill (concept pages, questions, resource pages, Cowork sources, exam reviews,
  the converters' own notes, the validate agent's findings) links here, and adds only what is
  particular to its kind of text. Nothing here is copied into a skill.

## Sources

What these rules rest on, read 2026-11-29. A rule above that came from one names it.

- Nielsen Norman Group, ["Concise, SCANNABLE, and Objective: How to Write for the
  Web"](https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/)
  (Morkes & Nielsen, 1997): concise, scannable and objective text each measured more usable,
  124% together, and promotional writing ("marketese") cost readers' trust. Old and small
  studies; the direction, not the percentages, is the point. Behind *Say it once*, *Concrete
  over abstract* and the inflated words.
- GOV.UK, ["Writing for GOV.UK"](https://www.gov.uk/guidance/content-design/writing-for-gov-uk):
  plain English for every reader, specialists included, with a needed term explained the first
  time. Behind the tone of explanations.
- Mailchimp, [Content Style Guide: Voice and Tone](https://styleguide.mailchimp.com/voice-and-tone/):
  one voice, a tone that changes with the reader's situation. Behind the tone table.
- Google, [Material's communication principles](https://codelabs.developers.google.com/codelabs/material-communication-guidance),
  and Apple, [Human Interface Guidelines: Writing](https://developer.apple.com/design/human-interface-guidelines/writing):
  short, scannable segments, the most important thing first, consistent patterns. Behind
  *Most important first* and *One thing, one name*.
- Copyhackers, ["Copywriting research"](https://copyhackers.com/2022/06/copywriting-research/),
  and CXL, ["Voice of customer"](https://cxl.com/voice-of-customer/): write from the customer's
  own words, then test. Behind *Start from the reader's words*.
- Eugene Schwartz, *Breakthrough Advertising* (stages of awareness), and David Ogilvy,
  *Ogilvy on Advertising* (the specific fact sells): behind `app-copy`'s "Selling Pro".
- Wikipedia, [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing):
  behind the tells table, and the rule that one tell alone proves nothing.
- For further reading: Torrey Podmajersky, *Strategic Writing for UX*; Kinneret Yifrah,
  *Microcopy: The Complete Guide*.
