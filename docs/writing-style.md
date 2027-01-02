# Writing for readers

How every word a person reads from this project should sound: the app's screens, its emails
and errors, the AI connector's descriptions, Fact Check findings, and the vault's own prose.
Text transcribed from someone else (a past paper, a syllabus, a seller's page) is copied as
written and is outside this page.

Read the examples first. They matter more than the rules, and a draft that follows every rule
but doesn't sound like them is wrong. `app-copy` holds the app's nouns and the decisions log,
which wins where the two disagree.

## Two ways of writing

**In the app, talk.** Screens, emails, notices and help are one person explaining something to
a candidate across a desk. Leave out whatever the reader doesn't need right now.

**On a concept page, be precise.** It reads like a good textbook: the defined terms, the exact
relationship, complete sentences. Don't make it chatty. This rests on one choice, the last row
below; question explanations and resource pages follow it until the maintainer says otherwise.

## What it sounds like

The maintainer chose these blind, each against the other wording of the same thing
(2026-12-26), except the learning order's and the
problem question, which they wrote (2027-01-02).

| About | Chosen | Turned down |
|---|---|---|
| Practice done early | If you practiced before adding an exam, the questions you got right now count towards that day's session. | Practice an exam and then add it, and what you got right that day counts towards its first session, whichever concepts it was on. If it was as much as the session holds, today is done. |
| Partly right answers | You don't need full marks to earn points any more. Get half the marks on a question and you'll get about half the points. | Get part of a question right and its concepts now earn that share of their points, rounded to the nearest half. On a question about a concept, 7 marks out of 8 earn 1 point and 4 out of 8 earn ½. Before, you earned nothing without full marks. |
| Losing levels | Levels fade if you don't practice. A Level 3 concept drops to Level 2 after 30 days without a right answer, and it drops faster from there. | You lose levels with time too. If you go 30 days without a right answer on a Level 3 concept, you drop to Level 2. After 14 more days you drop to Level 1, and after 7 more the concept is Forgotten. |
| Fact checked | "Fact checked" means we compared the page with the official exam material or the syllabus reading. You can look up the source yourself. | "Fact checked" means it was checked against a source you can look up: the official exam material first, then the syllabus reading. |
| In Development | We're still writing the material for exams marked In Development. You can read the syllabus, but don't rely on the rest yet. | An exam marked In Development isn't ready to study from. You can read its syllabus, but many of its pages and questions are missing or haven't been checked. |
| What the learning order is based on | In the knowledge graph, concepts are connected by a line if one is referenced in the other. That basic information is used to determine which concepts are the most important. | You’re ready for a concept once you’ve learned every linked concept on this list that comes earlier in the syllabus. |
| Asking about a problem | What happened? | What happened, and what did you expect? |
| **Credibility, on its concept page** | Credibility reflects how much predictive value the experience has, given its volume and stability. Its role in ratemaking is to make a rate change reflect the signal in the data rather than the noise in sparse or erratic data. | The more data you have, the more you can trust it. With only a few claims, one bad year can swing the result, so you give your data less weight and lean on the complement. |

In the maintainer's own words, from earlier reviews: "Today's Exam 5 Study Plan is ready" (an
email's title) and, of a draft with several figures in it, "too much! Just one simple sentence
with one stat".

## Writing something for the app

1. Decide the **one thing** the reader needs to know.
2. Write it the way you'd say it out loud, before looking at the code's conditions.
3. Then check that it's true. If it isn't, change the claim. Don't add the exceptions: "about
   half" is better than the rounding rule. The help page can hold the detail.
4. Ask whether the screen needs the line at all. Often it doesn't.

## Rules

1. **Nothing untrue.** Leaving a detail out is fine; getting it wrong isn't.
2. **Talk to the reader.** "You" does things, and "we" is Actuarial Notes. A rule, a score or
   "it" is rarely the subject.
3. **Say it once,** answer first. No second sentence that repeats the first with more feeling.
4. **One figure** in a sentence, and only if it helps.
5. **One name per thing,** as the `app-copy` glossary spells it. No code words.
6. **Don't type out lists or counts** of exams or features. They go stale; derive them.
7. **Sell nothing with adjectives.** No praise, slogans, rhetorical questions, "not X, it's Y",
   lists of three for rhythm, or sentences hinged on an em dash. No "unlock", "seamless",
   "journey", "master" or "No more X". `copyGuard.test.ts` catches some of these.
8. **British spelling** (levelled, personalised), except **practice** as noun and verb, and
   **analyze**.

## Shapes in the app

- **Title:** the specific thing, usually under eight words. Title Case on cards, sentence case
  on pages. No full stop.
- **Card body:** one or two sentences.
- **Button:** a verb and its object ("Start the review").
- **Tooltip and aria-label:** a noun phrase.
- **Info popup:** the title is the answer; then one or two sentences, and a link for the rest.
- **Success:** what happened, in the past tense.
- **Error:** what went wrong and what to do. Never a raw `err.message`.
- **Figure on a tile:** its unit is visible.
- **Status word:** its plain meaning beside it, on screen.
- **In a game:** the game's own nouns, each explained the first time.

## When the maintainer rewords a line

Save their exact words in the table above, with the line they replaced. Don't turn them into a
new rule. If the table passes about a dozen rows, drop the weakest.
