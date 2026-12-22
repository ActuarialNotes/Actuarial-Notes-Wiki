# The communications guide

How Actuarial Notes speaks to the people who use it: the voice, the phrases, the emails, the
sounds and the recorded voice, and how text looks. Written 2026-12-22 from what the app, its
emails and its recordings do today.

This page is the overview. Four documents hold the detail, and each wins on its own subject:

| Subject | Detail |
|---|---|
| Writing rules, and the list of tells to cut | `docs/writing-style.md` |
| The app's nouns, and the log of copy decisions (which outranks everything) | `.claude/skills/app-copy/SKILL.md` |
| Sound cues | `docs/sound-design.md` |
| Type, colour and components | `docs/style-guide.md` (§13 for redesigned screens) |

What only this page holds: which channel a message goes in (§2), the email standard (§5), the
rules for recorded speech (§6.2) and the type scale for text on screen and in email (§7).

**Proposed** marks something that isn't how the product works yet and is waiting on the
maintainer. Everything else describes what is there now. The proposals are listed in §9.

## 1. The voice

One person who knows the material, talking to a candidate across a desk. Plain, specific and a
little dry. It never sells harder than the thing deserves.

- **Plain.** Short, ordinary words. Contractions are fine.
- **Specific.** A number, a name or a thing on screen in place of an adjective.
- **Dry.** Humour is one actuarial fact said deadpan, and it stays in the Gem Shop and the
  stickers. An error, a price or an email about someone's account carries no joke.
- **Fair.** It says what it doesn't know, and claims only what the code or the source supports.

The voice is the same on a button, in an email and in a recording. The tone changes with what the
reader is doing.

## 2. Which channel

| The message | Where it goes |
|---|---|
| The result of something the reader just did | On the screen where they did it, with its sound |
| Something about this page that they need to know now | A notice on the page (style guide §13.11) |
| A change to how the app behaves | Notifications (`data/announcements.ts`) |
| Why something works the way it does | An info button. Never a caption under every row |
| Something the account can't work without: confirm an address, reset a password | Email |
| Something the reader asked to be sent, or a person's answer to them | Email |
| A change to what they pay for or hold | Email and Notifications |

**Proposed:** an email goes out only if the reader asked for it, their account needs it, or a
person is answering them. The exam countdown is the one email that fits none of these, and whether
it is sent is decision D47 in the roadmap.

## 3. Tone, by situation

Every line here is in the app or was approved for it, except the reply to a report.

| The reader is | Tone | It sounds like |
|---|---|---|
| Stuck on an error | Flat and exact: what went wrong, what to do | "Couldn't load the questions. Check your connection and try again." |
| Reading about money or their account | Flat and exact | "Your Pro now runs to February 15, 2027." |
| Using a control | As few words as do the job | "Check" · "Start 12 questions" |
| Looking at an empty list | A fact | "No resources match these filters." |
| Learning a rule | Patient. "You" is the subject, and the answer comes first | "You can only go up one level a day. Get a question on Ratemaking right tomorrow and you'll reach Level 2." |
| Considering Pro | A little warmer, every claim checkable | "Pro spreads the syllabus across the 42 days you have left and sets what each day's session covers." |
| Finished with something | What happened, in the past tense. No praise | "Levelled up" · "Fix these 3" |
| Told us they passed | The one place outside a game for an exclamation mark | "Congratulations on passing Exam P!" |
| Waiting on an answer to a report | A person writing back: the outcome, then the reason | "Fixed. The answer key had B and the solution works out to C." |
| Browsing the Gem Shop | Deadpan | "I don't guess. I estimate, with a confidence interval." |

A wrong answer is never commented on. The screen marks it, no sound plays, and the next thing
offered is **Try a similar one**.

## 4. Phrases

### 4.1 Names

One thing, one name, everywhere it is written or spoken. The full glossary is in `app-copy`.

| Say | Not |
|---|---|
| Today, Learn, Practice, Apply | Dashboard, Wiki, Quiz tab, Lab |
| today's session | daily quiz, workout |
| Today's Study Plan (Pro's) | Custom Study Plan |
| exam date | exam day, sitting (for the reader's own date) |
| Level 1, Level 2, Level 3, Forgotten | mastered, L1, decayed |
| Practice Exam | mock exam |
| Fact checked, Not fact checked | verified |
| Daily email | reminder, newsletter |
| character | avatar, mascot |
| Create account, Sign in | Sign up, Log in |
| Collect | Claim, Unlock |

### 4.2 Lines for the same moment

| Moment | Pattern | Example |
|---|---|---|
| It didn't work | Couldn't + verb. What to do. | "Couldn't load the episode. Try again." |
| It worked | Past tense | "Link copied" |
| Nothing here | No + things + why | "No resources match these filters." |
| Not available yet | The status and its plain meaning | "In Development · Syllabus outline only. No practice questions yet." |
| Needs an account | What is stored where, then what an account keeps | "Your results are only saved in this browser. Create an account to keep your scores, concept levels and streak, and see them on any device." |
| Needs Pro | The button names the action | "Upgrade to start" |
| Before leaving | The question, then buttons that say what each does | "Leave this quiz?" · Keep going · Come back later |
| Thanks | Once, to someone who has paid | "You're on Pro. Thank you." |

**Proposed:** failures always say "Couldn't", never "Could not". The app has both today: "Could
not save that. Try again." is in the reports screens.

### 4.3 Never

"No more…", "unlock", "effortless", "journey", "master" · "Great work!" · "Ready to pass?" ·
"Whether you're just starting or…" · "Oops" · a closing line that sums up the feeling · an em dash
as the hinge of a sentence · an emoji standing in for a word. `quiz/src/lib/copyGuard.test.ts` catches
several of these.

### 4.4 Figures and dates

- Digits for anything counted: "3 questions", "7 days". Every figure has its unit in view.
- "Jan 14" on a control or a row; "January 14" in a sentence; the year where it isn't this one or
  where money is involved.
- An en dash for a range (23–30%), a middle dot between facts on one line ("Day 12 of 54 · On
  track"), ½ rather than 0.5 for points.
- British spelling (levelled, personalised), with two exceptions: practice, noun and verb, and
  analyze.

## 5. Email

### 5.1 What is sent

| Email | Sent when | Who sends it | State |
|---|---|---|---|
| Confirm your email address | An account is created | Supabase Auth | On |
| Reset your password | It is asked for | Supabase Auth | On, with Supabase's default text |
| Daily study plan | Each day at the hour the reader chose, for Pro | `daily-plan-email` | On, opt-in |
| Pro extended | The maintainer extends Pro by hand | `extend-pro` | On |
| Reply to a report | An admin answers | `report-reply` | On |
| Exam countdown | An exam is 7 to 60 days away and the account hasn't practiced | `exam-countdown-email` | Off (D47) |

`docs/communications-report.md` counts how many of each go out.

### 5.2 Rules (proposed)

1. **The sender is Actuarial Notes.** The name is in the From line, so the subject doesn't repeat it.
2. **The subject is the fact the email exists for**, in sentence case, under about 50 characters:
   "Exam P is 30 days away". No emoji, no exclamation mark, no question.
3. **The heading says the same thing as the subject.** The reader knows they opened the right one.
4. **One job, one filled button.** A second action is outlined. The button names what it opens.
5. **Everything needed is in the email.** A reader who never presses the button has still learned
   the thing.
6. **The footer says why they got it and how to stop it**, naming where in the app
   ("Settings › Daily email"). An email the account can't work without says what to do if it
   wasn't them.
7. **Every email has a plain text version** with the same words in the same order.
8. **Nothing private in a subject line.** It shows on a locked phone: no reply text, no scores.
9. **Links carry `utm_source`** for an email that is a reminder, so its visits are measured.

### 5.3 The template (proposed)

Today no two of the six emails have the same button. Body text is 14, 15 or 16px, and the footers are in three
greys. The lightest, `#9ca3af`, is 2.5:1 on white, below the 4.5:1 that WCAG asks of small text.

| Part | Setting |
|---|---|
| Column | 560px at most, 32px above, 20px at the sides, on white |
| Type | The system font stack |
| Heading | 22px bold, `#111111` |
| Text | 16px, line height 1.5, `#111111` |
| Footer | 13px, `#555555` (7.5:1) |
| Filled button | `#111111`, white 16px semibold, fully rounded, 14px by 24px padding |
| Second button | The same, white with a 1.5px `#111111` edge |
| Quoted words, a note, one exam of several | A 1px `#dddddd` outline, 12px corners |
| Sign-off | The logo at 32px beside "Actuarial Notes", above the footer |

No images but the logo, and no colour. The template would be one shared file for the four edge
functions, and pasted into Supabase's auth settings for the other two.

### 5.4 The words (proposed)

**Confirm your email address**
> Confirm this address to finish setting up your Actuarial Notes account.
> [Confirm email]
> *If you didn't create an account, you can ignore this email.*

Drops "Welcome to Actuarial Notes!", "Thanks for signing up" and "Good luck with your exams!".

**Reset your password**
> Choose a new password for your Actuarial Notes account. The link works once, for 1 hour.
> [Choose a new password]
> *If you didn't ask for this, ignore this email. Your password stays the same.*

Replaces "Follow this link to reset the password for your user:".

**Exam 5 today: Pure Premium and 2 more** (the daily study plan)
> Exam 5
> Day 12 of 54 · On track · Ready date in 42 days
> **Today's concepts** Pure Premium, Exposure Base, Loss Ratio
> **Worth a refresher** Trend, Credibility
> [Start today's quiz] [Listen to today's plan · 4 min]
> *You get this because the Daily email is on. Change the time or turn it off in Settings.*

The subject was "Your study plan for Monday, December 21", which is the same every day but for the
date. The footer today sends readers to "the bell on your Dashboard", and neither exists now. The
headphones emoji and the indigo buttons go.

**Exam P is 30 days away** keeps its words. **Your Pro now runs to February 15, 2027** takes its
heading as its subject. **Your report on Ratemaking got a reply** keeps its words.

## 6. Audio

### 6.1 Sounds

The app is a desk, and every sound is an object on it. `docs/sound-design.md` is the full account.

- **Small for what is frequent.** A press is a wooden key, checking an answer is a rubber stamp, a
  ticked row is a pencil, a page is paper.
- **Bright for what is rare.** Gems and the end of a session are the only metal.
- **Mistakes are silent.** A right answer gets a pencil tick and one wooden note.
- **No sound without a cause on screen**, and none that is the only sign of something. A reader
  with the sound off misses nothing.

### 6.2 The recorded voice

One voice, Ami's (Kokoro-82M, `af_heart`), reads the podcast, the classes and the lines at key
moments. A second voice (`bf_emma`) reads formula boxes, so an equation is heard as one. The lines
at key moments are recorded but switched off (`GUIDE_VOICE_ENABLED`), and classes are in Preview.

What is said about a concept is the concept page's own words. The rest is a fixed set of
sentences, and a new one follows these rules:

1. **About ten words at most** for a line at a moment, under twenty for one that opens or closes an episode.
2. **It says what is happening or what comes next.** "Here's one worked through." "Your turn. Take
   your time."
3. **It is true for everyone.** One recording is played to every reader, so it names no reader, exam,
   date or figure they didn't just reach.
4. **It may say "let's".** Speech is warmer than the screen, and Ami is teaching. The screen says "you".
5. **It never says an answer was wrong.** "Let's hear that part again."
6. **No praise beyond the fact.** "Five in a row." "That's it."
7. **A line heard often has more than one version**, taken in turn.
8. **Write it to be heard.** No brackets, no abbreviation the voice would spell badly, symbols
   as words. Print the script and read it aloud:
   `node scripts/podcast-segments.mjs script "Pure Premium"`.
9. **The screen shows the words** wherever the voice speaks for more than a line (Read along).

**Proposed:** "There's your plan, from today to exam day." becomes "There's your plan, from today
to your exam date.", since the app says *exam date* everywhere.

## 7. How text looks

### 7.1 On screen

The system font, in one colour: black on white, or white on black. Size and weight say what matters.
This is the scale the redesigned screens use:

| Role | Size | Weight |
|---|---|---|
| A figure that is the point of the screen | 28 to 64px | Bold, lining up in columns (`tabular-nums`) |
| A screen's or a popup's title | 22px | Bold |
| A row's or card's title, a popup's text, a button | 17px | Regular; semibold for a title |
| Text and labels | 15px | Regular; semibold for a label |
| The smallest: a unit, a tag, a date | 13px | Regular |

- **One title a block.** Two sizes and two weights are enough for a card.
- **Nothing under 13px** on a redesigned screen. **Proposed:** the 10, 11 and 12px text left in the
  app goes up to 13 as each screen is next touched.
- **Colour is for answers**: green correct, red incorrect, amber partial. An exam's logo
  and its study plan carry the exam's own colour. Never to make a sentence
  stand out.
- **Sentence case** for headings and text, Title Case for card titles and named features. No all
  caps.
- **Bold marks the word a reader would scan for**, at most one run in a paragraph. Italic is for a
  title of a work. Underline is a link.
- **Left aligned.** Centred text only for an empty state or a moment that fills the screen.
- **About 65 characters a line** for reading, line height 1.5 or more; 1.2 for a title.
- **A caption has to earn its place** (`docs/visual-noise-review.md`). If it explains a control, fix
  the control.

### 7.2 On a concept page

The opening sentence defines the term, in bold once. The formula has a box to itself, with a
bullet for each term the sentence didn't define. A worked example is folded under its question. A
word that has its own page is a link the first time.

### 7.3 In an email

§5.3: 22, 16 and 13px. Text is a size up from the app's because an email is read in someone else's
app, where the reader can't change it.

### 7.4 Text that is spoken

Read along sets the clip's words at reading size and marks the one being said. The mark is the only
thing that moves.

## 8. Before it goes out

1. Is every sentence true of what the code does today?
2. Is the first line the thing the reader wanted to know?
3. Does it use the app's names?
4. Would you say it to a candidate across a desk? Read it aloud.
5. Does it apply to everyone who will see it? Take out the line that doesn't.
6. Is this the right channel (§2)?
7. An email: does the footer name a place that still exists?

## 9. Waiting on a decision

| | Proposal | Where |
|---|---|---|
| C1 | The email rules, and one template for all six emails | §5.2, §5.3 |
| C2 | New words for the password reset and confirmation emails | §5.4 |
| C3 | The daily email: a subject that names the exam and the first concept, no emoji, a footer that points to Settings | §5.4 |
| C4 | "Couldn't" for every failure | §4.2 |
| C5 | Re-record one voice line to say "exam date" | §6.2 |
| C6 | Raise text under 13px as screens are touched | §7.1 |
| C7 | The rule on when an email may be sent | §2 |

When one is decided, record it in `app-copy`'s decisions log if it is about words, and take
**Proposed** off it here.
