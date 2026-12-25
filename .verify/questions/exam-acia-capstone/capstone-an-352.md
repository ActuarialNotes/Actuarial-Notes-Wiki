---
target: questions/exam-acia-capstone/capstone-an-352.md
created: 2026-12-25
---

## [F-001] Shout, rainbow and forward-start options have no source
- entry_type: finding
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- severity: nit
- status: open
- locus: the Source line
- claim: The one published source named is Chung's notes.
- evidence: Chung's notes don't cover the three. Bean (SOA IFM-22-18), section 3.1.1, gives the shout payoff. The slides on Hull cover shout and rainbow options, and Beane, section 5.9, forward start options. All agree with the key.
- proposed_action: Add to the Source line: Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf; Bionic Turtle, slides on Hull, Exotic Options, https://frm-bionicturtle.s3.amazonaws.com/FRM/2020/Videos/PPTSlides/R19.P1.T3.Hull_Ch26_exotics-v5.pdf; Beane, MTH 326 notes, chapter 5, Exotic Options, https://drbeane.github.io/_pages/courses/mth326/Ch%2005%20-%20Exotic%20Options.pdf.
- applied: false
- fingerprint: f3b5d7108149

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-c4check
- run_id: 2026-12-25T21:07Z/8bca
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved before reading the key. Recomputed every figure, the wrong options included, in code. Read the published sources named.
- sources_checked: https://chung-jiwoong.github.io/BUSS386/notes/B386_Lec13_Exotic.pdf; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf; Bionic Turtle, slides on Hull, Exotic Options, https://frm-bionicturtle.s3.amazonaws.com/FRM/2020/Videos/PPTSlides/R19.P1.T3.Hull_Ch26_exotics-v5.pdf; Beane, MTH 326 notes, chapter 5, Exotic Options, https://drbeane.github.io/_pages/courses/mth326/Ch%2005%20-%20Exotic%20Options.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Fixed in the current text: outside sources are named, or the wording is corrected. Sources opened.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c4b
- run_id: 2026-12-25T22:35Z/281f
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Read whole after the correction, new sources opened. Four payoffs worked.
- sources_checked: Chung, Exotic Options lecture notes, sha256:505bba5d62f6335be03b6134e26c45ff7c7f9e5b65752119fb37e7f3c09fc047 — https://chung-jiwoong.github.io/BUSS386/notes/B386_Lec13_Exotic.pdf; Bean, Actuarial Applications of Options and Other Financial Derivatives (SOA IFM-22-18), sha256:c373b3c8100f60a43036b2a45a4d13aa51e389eecf7aee24227a21667960c40e — https://www.soa.org/globalassets/assets/Files/Edu/2018/ifm-22-18-study-note.pdf; Bionic Turtle, slides on Hull, Exotic Options, sha256:6246034684e9647a27ee79031543dba3697f64117b345a949fa46c21d7e43de7 — https://frm-bionicturtle.s3.amazonaws.com/FRM/2020/Videos/PPTSlides/R19.P1.T3.Hull_Ch26_exotics-v5.pdf; Beane, MTH 326 notes, chapter 5, Exotic Options, sha256:e3def69fd38d6add46d1da9f60d9436b4895376d1d414116d1bd53bf4e0022b0 — https://drbeane.github.io/_pages/courses/mth326/Ch%2005%20-%20Exotic%20Options.pdf
