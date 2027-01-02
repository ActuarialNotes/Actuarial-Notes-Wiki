---
target: comprehension-questions/exam-fm/fm-cq-118.md
created: 2027-01-02
---

## [F-001] The question does not say the annuity must have a finite term
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: major
- status: open
- locus: stem and option B's explanation
- claim: The stem asks "Which stream of payments is a level annuity?" and option B, $500 a year "with no last payment", is marked wrong because "It is a level perpetuity."
- evidence: A perpetuity is itself an annuity in common usage: the University of Texas notes on perpetuities (p.2) say "A perpetuity is an annuity whose payment take place forever, i.e., it is an annuity whose term is infinite", and the BYU annuities lecture (slide 3) lists the perpetuity among the types of annuity. A level perpetuity is then a level annuity too, so option B could also be right. The SOA syllabus (Topic 2, outcome b, p.3) avoids this by writing "Level annuity, finite term" beside "Level perpetuity".
- source_rank: 1
- proposed_action: Change the stem to: "Which stream of payments is a level annuity with a finite term?"
- applied: true
- fingerprint: 734b597241ce

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Corrected on 2 January 2027. The question was then answered again without the key, and the answer matches.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: answered A without seeing the key, and it matches; compared with the source: the finite and infinite terms of options A and B; the increasing payments of C and D; every explanation line read; answered again after the correction without seeing the key: A, matches
- sources_checked: SOA Financial Mathematics Exam syllabus, December 2026, Topic 2, learning outcome b, level annuity with a finite term listed apart from level perpetuity, PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Hartman, Theory of Interest Lecture 3: Annuities (Brigham Young University), types of annuities, slide 3, sha256:a1dd8de2e2620e96606c71bfd18bda5137526131344366e6d330e63da536f67a — https://hartman.byu.edu/docs/274Files/Stat274_Lecture3.pdf; Cudina, Perpetuities (University of Texas at Austin), definition of a perpetuity, p.2, sha256:b0a0fd8e5f1852c2ffe1c1c91dbe639f99757db1e07f1d5485e8338b9bf8bc9b — https://web.ma.utexas.edu/users/mcudina/Lecture3_4.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
