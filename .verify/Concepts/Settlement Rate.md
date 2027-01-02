---
target: Concepts/Settlement Rate.md
created: 2026-10-31
---

## [F-001] Drivers attributed to Ch. 4 alone
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 'Drivers to ask about'
- claim: Drivers to ask about (Friedland Ch. 4): staffing ..., changes in settlement authority, a 'close the old inventory' initiative, ...
- evidence: Caseload, independent vs company adjusters, vigorous defence of suits, staffing disruption and the legal/economic environment are Ch. 4 (pp. 44-47). Delegating a higher settlement limit to a TPA and clearing the backlog before a system change are Ch. 6 (p. 75 list and footnote 29).
- source_rank: 2
- proposed_action: Cite Chs. 4 and 6.
- applied: true
- fingerprint: 14cf514b85bf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Citation changed to '(Friedland Chs. 4 and 6)'.

## [F-002] Worked restatement interpolates linearly; Friedland's B-S paid adjustment fits exponentials
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- severity: minor
- status: open
- locus: example 'Restating a Paid Triangle'
- claim: Adjusted paid is interpolated linearly between the 24- and 36-month points ('paid losses move linearly with the disposal rate').
- evidence: Friedland Ch. 13 pp. 292-293: Berquist and Sherman fit Y = a*e^(bX) between each pair of successive (closed counts, paid) points and interpolate/extrapolate on that curve (e.g. AY1970 age 48: 215*e^(0.000468*8,231) = 10,156). The page's arithmetic is right for a linear interpolation (88,889 per point; 4,977,8xx), and it flags the linear assumption, but it does not say this differs from the textbook's method.
- source_rank: 2
- proposed_action: Add a note that Friedland/B-S use two-point exponential fits, or rework the example on an exponential curve; author's call.
- applied: false
- fingerprint: 92f3e1834bda

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:31Z/75be
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: disposal rate = closed / ultimate counts vs Ch. 11 p. 206 and Ch. 13 p. 291 (definition differs among authors); closed-to-reported as diagnostic vs Ch. 6 p. 75; direction of bias vs Ch. 13 p. 291 (slowdown -> paid development understates); drivers vs Chs. 4 and 6; CNP treatment vs Ch. 6 p. 76; B-S remedy vs Ch. 13; both examples recomputed
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 4 pp. 44-47; Ch. 6 pp. 75-76; Ch. 7 p. 96; Ch. 11 p. 206 (disposal rate definition); Ch. 13 pp. 291-293 (B-S paid adjustment), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Citation fixed (F-001). One minor open: the worked restatement is linear where Friedland's is exponential (F-002).

## [F-003] The example understates the history behind the 24-month paid factors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: first example, answer, third line
- claim: The historical 24-month paid factors were built when only about 45% to 52% had closed.
- evidence: With accident year 2022 at 24 months, accident year 2021 is at 36 months, so its 24-36 factor is in the history. Its 24-month disposal rate is 58%. The factors come from accident years 2018 to 2021, at 45%, 47%, 52% and 58% closed. The conclusion, that the factors overstate 2022, is unchanged.
- source_rank: 5
- proposed_action: Change 52% to 58%.
- applied: true
- fingerprint: 3af53df0aca3

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The line now says about 45% to 58%.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The page now gives both: linear interpolation between the actual points, 'or the two-point exponential fits that Berquist and Sherman used' (Friedland Ch.13 p.289, PDF p.295), and the example says it interpolates linearly.

## [F-004] No source found for disposal rates measured against reported counts
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: paragraph after the disposal rate formula, first sentence
- claim: The definition differs among authors, and some divide by reported counts instead.
- evidence: Friedland Ch.13 p.288 (PDF p.294) says 'the definition of disposal rate differs among different authors in published actuarial papers' but does not say how. None of the sources read divides by reported counts and calls the result a disposal rate. Friedland calls that ratio closed-to-reported claim counts (Ch.6 p.71, PDF p.77).
- source_rank: 2
- proposed_action: Delete 'and some divide by reported counts instead', or cite a paper that does it.
- applied: false
- fingerprint: 4d4c9278e8ed

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read: disposal rate (pp.206, 288), closed-to-reported diagnostic (p.71), assumption behind paid development (p.96), a slowdown understates (pp.288-289), selected rates, adjusted counts, no change on the latest diagonal, exponential fits (pp.288-289), Thorne on size of claim (p.290), disposal rate technique and its independence from case reserves (pp.206-212), its limits (Exam 5 Fall 2016 Q20), stability test and remedies (Venter pp.831-832, Exam 7 Spring 2018 Q9). Recomputed 630 and 4,000,000 + 110/180 x 1,600,000 = 4,977,778. Checked algebraically that after a slowdown paid development misses by the CDF times the amount paid BF misses by.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-47 (PDF pp.50-53); Ch.6 pp.68-76 (PDF pp.74-82); Ch.7 pp.96-97 (PDF pp.102-103); Ch.11 pp.200, 206-213 (PDF pp.206, 212-219); Ch.13 pp.284, 288-290 (PDF pp.290, 294-296), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), pp.831-832 (PDF pp.25-26), sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/database/proceed_proceed98_980807.pdf; CAS Exam 7 Spring 2018, sample answers and examiner's report, Q9 (PDF pp.65-66), sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf; CAS Exam 5 Fall 2016, sample answers and examiner's report, Q20 (PDF pp.74-75), sha256:ca09c50a744a462ecef90f59e436daec7da51ede0493cd5ebadc65f761e826f7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f16-5.pdf
- note: One minor finding opened and fixed, one minor left open, and F-002 closed. Medium: the examples, the linear interpolation through zero and the comparison of paid development with paid BF are not in Friedland.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: three paragraphs split, no words changed; 'then unaffected' still follows its condition of adequate, unchanged case reserves. Opened Friedland pp.206, 288-289 (disposal rate, latest diagonal selected, adjusted closed counts, exponential fits, a slowdown understates) and p.71. They agree with the page. Not reopened: the other Friedland pages, Venter and the two examiners' reports. Unchanged claims stand on the earlier pass of 2027-01-02 (run 2027-01-02T03:00Z/6066).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.4 pp.44-47 (PDF pp.50-53); Ch.6 pp.68-76 (PDF pp.74-82); Ch.7 pp.96-97 (PDF pp.102-103); Ch.11 pp.200, 206-213 (PDF pp.206, 212-219); Ch.13 pp.284, 288-290 (PDF pp.290, 294-296), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Venter, Testing the Assumptions of Age-to-Age Factors (PCAS 1998), pp.831-832 (PDF pp.25-26), sha256:58523222aa33f1b8c82455818e8c2da1b8f24aee7d83badf8c88d2f71a638dcb — https://www.casact.org/sites/default/files/database/proceed_proceed98_980807.pdf; CAS Exam 7 Spring 2018, sample answers and examiner's report, Q9 (PDF pp.65-66), sha256:b5f6e6454919cfb04da8295ac4a70c89af58e770707daa4faf575bdca8a4fa6b — https://www.casact.org/sites/default/files/2021-03/18-7_0.pdf; CAS Exam 5 Fall 2016, sample answers and examiner's report, Q20 (PDF pp.74-75), sha256:ca09c50a744a462ecef90f59e436daec7da51ede0493cd5ebadc65f761e826f7 — https://www.casact.org/sites/default/files/2021-02/admissions_studytools_exam5_f16-5.pdf
- note: Only split since the earlier pass. F-004 stays open.
