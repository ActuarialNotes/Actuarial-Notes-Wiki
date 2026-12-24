# Launching the Exam P and Exam FM projects

Proposed 2026-12-24 (roadmap X19). Nothing here is built. How projects work today is
`docs/pcpa-project.md`.

**Where it stands.** The six briefs can be worked end to end, and their arithmetic is right. They
are not ready to launch: one brief marks sound methods wrong, several sentences are false, and the
browser tests that should guard them have been failing.

## 1. What was checked

| Check | Result |
|---|---|
| Each brief solved again from its CSV files by a separate Python program, 200 draws each | All 18 figures agree with the app on all 1,200 data sets |
| The Fraud Flag worked in the real app, in Python (Pyodide) | Ran in 11 s, handed back, 3 of 3 right |
| The Serial Bond Issue worked in the real app, in R (webR) | Ran in 4 s, handed back, 3 of 3 right |
| Unit tests for the projects | 259 pass |
| Browser tests for the projects | 13 PCPA tests pass; the Exam P, Exam FM and MAS-I specs fail |
| The 31 concepts the briefs link | All have pages; 2 are not on the Exam P page |

Not checked yet: the other four briefs in the app, the spreadsheet route, a phone, two devices on
one account, and what a reader sees when R or Python can't download.

## 2. What was found

### Blocks launch

| # | Where | Finding | Fix |
|---|---|---|---|
| 1 | Will the Pool Hold?, what the couples add | The correlation depends on which spouse is listed first, and the brief doesn't say. Entering each couple both ways, a standard choice, misses the 1% tolerance on 96 of 200 draws. Using the couples' own covariance misses on 185 | Say in the scope how to enter a couple (lower `employee_id` first) and that Cov = ρσ² with everyone's σ. Accept the both-ways correlation too |
| 2 | Will the Pool Hold?, the stop-loss chance | The scope says couples are correlated, but the answer treats all 400 people as independent. Allowing for the couples misses the tolerance on 113 of 200 draws | Tell the candidate to treat everyone as independent for this figure |
| 3 | The Deductible Menu | "Most bills never reach the deductible" is false: 79% to 84% of bills do | Rewrite: about one bill in five never reaches it |
| 4 | The Deductible Menu | About 7% of bills are declined, and the scope doesn't say whether next year's average includes them. Including them moves a figure by 7 tolerances | Say the figures are for bills the plan accepts |
| 5 | The Refinance | The Ortegas ask "is this worth it?". On all 200 draws the new 30-year loan costs $9,000 to $100,000 more in total payments than finishing the old one. The strong answer never says so | Add it to the strong answer and the results |
| 6 | Hand back | 0.52 typed for 0.52% is read as 52%, with nothing on screen to show it. One Fraud Flag answer is about 0.5% | Show how each figure was read, under its field |
| 7 | Results | The page opens part-way down, at the Hand back page's scroll position, so the score is off screen | Open at the top |
| 8 | Results | A result is worked out again each time it is opened. Any later fix to a data generator would change past scores, and could leave a result that doesn't match the files | Save the grade at hand-back, and a data version on the attempt |
| 9 | Tests | The three figures specs still press an "On the syllabus" button removed on 2026-12-20. Main's CI was already failing, so nobody was told | Fix the specs first |

### Fix in the content review

| # | Where | Finding |
|---|---|---|
| 10 | The Fraud Flag, results | The page says the model's figures differ from the sample "by sampling noise". The fraud rate doesn't: it averages 2.4% in closed claims against 3.05% in the model, because the claims still open are mostly flagged ones |
| 11 | The Fraud Flag, strong answer | "About thirty to one" is the model's ratio. The file gives about forty to one |
| 12 | The Deductible Menu, strong answer | "The payment rises by more than 6%" holds per bill (6.4% to 7.2%) but not per payment (5.3% to 5.7%) |
| 13 | Will the Pool Hold? | It needs the lognormal's parameters, which the Exam P page doesn't cover. Lognormal Distribution and Truncation still appear under "On the syllabus" |
| 14 | Fund the Settlement | Sam says bond C15 has the best yield. Every bond on the menu is priced at the same yield, and C15 returns only 1.5% to 3.8% if called |
| 15 | The Refinance | 23 of 200 draws date payments in January or February 2027. A 6% to 7.2% mortgage is also high for 2019 |
| 16 | The Serial Bond Issue | A comma is missing in the memo: "Our advisor's curve the term sheet" |
| 17 | The Refinance | The Ortegas' letter is headed "Internal memo" |
| 18 | Upgrade, and the Coming soon popup | Upgrade describes the project as a model and a report under a word limit. The popup says Exam 5's projects come first |

## 3. Ready means

A brief launches when all six hold. The record is a table in this file, a row per brief.

1. **True.** Every sentence holds on every draw. A number in the prose is computed or tested.
2. **Agreed.** A separate solution, written from the brief and the CSV files alone, matches every figure.
3. **Fair.** Every method the scope allows is marked right. Every other method is ruled out in the scope.
4. **Explained.** Each planted problem that moves a figure is named when a candidate misses it.
5. **Works.** The browser test passes from New project to Results.
6. **Read.** The maintainer has read the brief and its results page (the README's rule on AI-written content).

## 4. The work

### Phase 0: Tests that can be trusted

- Fix the Exam P, Exam FM and MAS-I specs.
- Run the project tests as their own CI job, so a failure elsewhere on main can't hide them.

### Phase 1: Content review

One pass per brief, in this order: Will the Pool Hold?, The Deductible Menu, The Refinance, The
Fraud Flag, Fund the Settlement, The Serial Bond Issue.

1. **Solve it blind.** A reviewer who hasn't seen the code gets only what a candidate gets. Every
   question they have to ask is a gap in the scope.
2. **Compare methods.** List the other reasonable methods, run each over 200 draws, then accept it or rule it out.
3. **Check each sentence** in the memo, notes, scope, dictionary, strong answer and results against the draws.
4. **Check the syllabus** against the SOA's posted Exam P and Exam FM syllabi and the linked concept pages.
5. **Edit the words** to `docs/writing-style.md`.

### Phase 2: Submission and grading

- Each field shows how its figure was read ("Reads as 52.0%"), and won't accept a chance above 100% or a negative amount.
- A figure can have more than one accepted answer, each with a name the results can print.
- Hand back saves the grade, the data version and the code. The Projects list then shows "2 of 3 right".
- Results open at the top.
- The note gets a self-check: the strong answer's points as boxes to tick. It adds nothing to the score.

### Phase 3: Tests

| Layer | What it proves | When it runs |
|---|---|---|
| Second solution, 200 draws a brief | The answers are right, read from the files a candidate gets | Every PR |
| Grader | Rounding as the scope asks is right; every accepted method is right; every named mistake is named; odd typing is read or refused | Every PR |
| Prose | Numbers in the strong answers hold on every draw | Every PR |
| Browser, all six briefs | Start, read, open the files, hand back right answers, get 3 of 3; then wrong ones, and see the mistake named | Every PR |
| Browser, saving | Reload mid-way keeps the work; a second device picks it up; a handed-back attempt can't be changed | Every PR |
| Browser, phone size | Brief, workspace, hand back and results at 390 px | Every PR |
| R, Python and spreadsheet for real | A worked solution to each brief runs in the workspace and scores 3 of 3; a failed download says what to do | Nightly, and before launch (they download from outside sites) |
| Access | Exam P and FM are open; MAS-I, PCPA and Community Projects stay closed | Every PR |

### Phase 4: Launch

1. Give each exam's projects their own switch. Today one rule opens Exam P, FM, MAS-I, PCPA and
   Community Projects together (`lib/projectsAccess.ts`).
2. Apply's card, the Exams list, New project, search and the Projects page show only open exams.
3. Correct the Upgrade and Coming soon text.
4. Record `project_submitted` with the score. Today only starts are recorded.
5. Try it on the live site with a real Pro account: start on a laptop, finish on a phone.
6. Open Exam P and FM, post the announcement, and update `docs/pcpa-project.md` and the roadmap.

To undo the launch, turn the switch off. Attempts stay saved.

## 5. Decisions for the maintainer

| | Question | Default |
|---|---|---|
| 1 | Who can start a project? | Pro only, and anyone can read a brief, as decided 2026-11-23 |
| 2 | How is the note marked? | Self-check against the strong answer, no score |
| 3 | What happens to the lognormal in Will the Pool Hold? | Keep it, give its two parameter formulas in the scope, and drop it from "On the syllabus" |

Out of scope: new briefs, MAS-I's and PCPA's content, and the unrelated failures in main's CI
(`examFocus`, `tracks`, `conceptCraftVault`, `questionIndex`).
