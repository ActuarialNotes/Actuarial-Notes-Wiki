---
name: concept-comprehension-questions
description: Write the three basic comprehension questions for a concept in Actuarial Notes — short, easy multiple-choice questions that test whether the reader read and understood the concept's own page (`Concepts/<Concept>.md`), filed as `comprehension-questions/<exam-id>/<prefix>-cq-<nnn>.md`, in the question bank's file format but outside the bank. They are the app's Comprehension Check: getting a concept's three right marks its page read. Use whenever the user asks for comprehension questions, reading checks, "did you read the page" questions, basic or warm-up questions for a concept, or for every concept of an exam ("add 3 comprehension questions for each Exam FM concept", "comprehension questions for Macaulay Duration", "do Exam P next"). Not for exam-style practice questions at any difficulty or Bloom level (question-writer), not for importing a past paper (soa-exam-converter / cas-exam-converter), and not for the parked single-question flashcard checks under `comprehension-checks/` (flashcard-comprehension-check).
---

# Concept comprehension questions

Three questions per concept that a reader who has just read the concept page gets right, and a
reader who skipped it or skimmed it does not. The app asks them from **Check**, in the foot of the concept's page
as its **Comprehension Check** (`quiz/src/lib/comprehensionQuestions.ts`): all three right marks
the page read. They are kept apart from the question bank: no quiz draws one and no level moves. They are **not** exam questions: no multi-step
calculation, no calculator, nothing the page doesn't say. Exam-style questions are
`question-writer`'s; this skill borrows its fork, its distractor rules and its checks.

Read `docs/writing-style.md` and `.claude/skills/question-writer/SKILL.md` before the first
question of a session.

## What one is

- **Answerable from the concept page alone.** Before writing a question, point to the sentence,
  formula, example or trap card on `Concepts/<Concept>.md` that settles it. If the page doesn't
  say it, don't ask it. Nothing is brought in from memory of a textbook.
- **Understood, not matched.** The stem paraphrases; it never quotes the page's sentence with a
  word blanked. The concept's name is not the answer and is not in the correct option. A reader
  who only recognises the term should not be able to pick it out.
- **Small.** A stem of one or two sentences. Any arithmetic is one step with numbers a reader
  does in their head (10% of 500, doubling, 1 − 0.06). No calculator, no table.
- **One fact each.** Each question tests one thing the page says.

## The three questions

Write one of each, in this order, so a concept's three ids always run *what it is*, *how it
works*, *what it is not*.

1. **What it is.** The idea in other words: which of four short cases is an instance of the
   concept, what it measures, or what it is for. `bloom: understand` (or `remember` for a pure
   convention such as a symbol, where there is nothing more to understand).
2. **How it works.** One relationship the page states: what a term in the boxed formula stands
   for, which way the result moves when one input changes, what two quantities sum or multiply
   to, or the result of a one-step use with clean numbers. `bloom: understand`.
3. **What it is not.** The page's nearest lookalike: the neighbouring concept it links, the
   condition under which it applies, or the mistake its trap card names. The stem sets up the
   case where the concept and the lookalike give different answers. `bloom: understand`.

A page with no formula takes a second *what it is* question on another section for question 2.
A page too thin for three questions on three different facts is a finding: say so in the
hand-over and write only the questions it supports.

The three must not answer each other: no stem states the fact another question asks for.

## Workflow

### 1. Plan

```bash
python3 .claude/skills/concept-comprehension-questions/scripts/plan_comprehension.py \
    "Exam FM-2 (SOA).md" exam-fm fm
```

One row per concept the exam page links, in syllabus order: the learning objective that first
names it, the comprehension questions already written for it, the ids for the missing ones,
and whether a parked check exists at `comprehension-checks/<exam-id>/<Concept>.md`. Use the ids
it gives; never renumber an existing question. Add `--json` to hand a slice to a subagent.

### 2. Read

The whole concept page, and the parked check where there is one. A parked check is a good
start for question 3 (it was written around a misconception) once it is rewritten to this
skill's format; it is not copied across.

### 3. Write

Each file is `comprehension-questions/<exam-id>/<id>.md`, where `<exam-id>` is the exam's bank
folder name (`exam-fm`):

```markdown
---
id: "fm-cq-002"
exam: "Financial Mathematics"
topic: "Discount Factor"
learning_objective: "Time Value of Money"
difficulty: easy
type: multiple-choice
bloom: understand
wiki_link:
  - Concepts/Discount+Factor
answer: "B"
points: 1
---

The effective rate of interest rises and nothing else changes. What happens to the present value of a payment due in 5 years?

- A) It rises, because the payment earns more interest
- B) It falls, because the discount factor is smaller
- C) It is unchanged, because the payment itself is fixed
- D) It falls only if the rate was above the discount rate

## Explanation

The present value of a payment $C$ due at time $t$ is $C\,v^t$ with $v = \frac{1}{1+i}$. A larger $i$ makes $v$ smaller, so the present value falls.

**Why not the others**

- **A** describes the accumulated value, which grows with the rate. A present value moves the other way.
- **C** treats the present value as the payment. The payment is fixed, but its value today depends on the rate.
- **D** adds a condition the relationship does not have. $v$ falls whenever $i$ rises.
```

- `exam` and `learning_objective` are spelled as the bank already spells them; the planner
  prints the objective. `topic` is the concept's page name.
- The id is the bank's prefix, `-cq-` and a three-digit number (`fm-cq-002`), and is the file's
  name. The app asks a concept's questions in id order, so the three ids run *what it is*, *how
  it works*, *what it is not*.
- `wiki_link` is the concept alone, so a right answer counts for that concept and no other.
- `difficulty: easy`, `points: 1`, `type: multiple-choice`, four options **A–D**.
- No `year`, `session` or `tags`. Don't write a `verification:` block by hand:
  `python3 scripts/verify_check.py --sync` adds it, as *Not fact checked*.

Options:

- Each wrong option is something a reader who half-read the page would believe: the
  neighbouring formula, the reversed direction, the lookalike term, a rate mistaken for an
  amount. Not a joke and not an obvious throwaway.
- All four of one kind and about one length. **The key is not the longest.** If the right
  answer needs a reason clause, every option gets one.
- No "all of the above", "none of the above", and no "always" or "never" that appears only in
  wrong options.
- Spread the keys: across a concept's three questions use three different letters, and across
  a batch keep A, B, C and D about level.
- Numbers ascend. Currency is escaped (`\$500`); inline math never opens on a bare digit
  (`$v = 0.95$`, not `$0.95$`); percentages and plain numbers stay out of math.

Explanation, in the concept page's register (precise, complete sentences, nothing chatty):

1. One to three sentences that give the right answer and the page's reason for it, with the
   formula in `$…$` or `$$…$$` where the page boxes one.
2. `**Why not the others**`, then one line per wrong option that says what a reader who chose
   it believed.
3. No `[[wiki links]]` (question markdown doesn't draw them) and no mention of "the page".

Every number in a stem, option or explanation is computed by code run in the session, however
small.

### 4. Check

From the repo root, after each batch:

```bash
python3 scripts/question_lint.py comprehension-questions/<exam-id>
python3 .claude/skills/question-writer/scripts/audit_questions.py --all comprehension-questions/<exam-id>
cd quiz && npx vitest run src/lib/comprehensionQuestions.test.ts
```

The vitest file holds every question to the format (four options, the key among them, the
concept as its one link, a "Why not the others").

The audit's "tested at a single level only" line is expected for these; its longest-option,
answer-spread and `$` lines are not. Then reread each concept's three as the reader: cover the
options and answer from the page; check no stem gives away another's key.

### 5. Hand over

Run `python3 scripts/verify_check.py --sync`, then say the questions are AI-written and not fact
checked until the `validate` agent has checked them against the sources their concept pages cite
(`docs/verification.md`). The maintainer reviews them before they are published. Say per
exam how many were written, which concepts got fewer than three and why, and any concept page
that read as wrong or contradicted itself (a finding for the page, not a question written
around it).

## Gotchas

- **The page is the source, so a wrong page makes a wrong question.** Check the page's
  `verification:` status. On a page with open findings, read the log under `.verify/Concepts/`
  and keep off the disputed claim.
- **Two exams, one concept.** A concept on two syllabi gets its three questions once, in the
  folder of the earliest exam that names it; the app takes a concept's questions from the first
  folder that has any. The planner looks at one folder, so check
  `grep -rl 'topic: "<Concept>"' comprehension-questions/` before writing for a second exam.
- **A page written for another exam's sense of the word.** *Inflation* is on Exam FM's syllabus,
  but its page is about loss inflation (deductibles, limits, loss distributions) and gives FM one
  line. Questions from it would put another exam's material in FM's bank, so Exam FM has none on
  it. Write only what the page says for the exam in hand, and report the page.
- **Not a definition quiz.** "Which of these defines X?" with the page's sentence as the key
  is the matching exercise this skill exists to avoid. Ask what follows from the definition.
- **A hub page** (*Annuities*, *Bonds*, *Loans*) links many concepts. Ask about what the hub
  itself says, such as how its kinds differ, not about one kind's formula.
