---
target: Concepts/Post-Employment Benefit.md
created: 2026-12-23
---

## [F-001] Adverse selection stated as a certainty
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- severity: minor
- status: open
- locus: Managing the cost
- claim: Those who expect high claims are more likely to take coverage they must pay for.
- evidence: ASOP No. 6 section 3.12.1(d) says those choosing to participate may have a higher average benefit cost. It gives no reason based on what they expect.
- source_rank: 2
- proposed_action: Use the standard's wording.
- applied: true
- fingerprint: e3c6eff81eb0

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page in this check.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:15Z/6d2b
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against the sources; worked numbers recomputed in code; links, headings and exam objective lines read
- sources_checked: IAS 19 Employee Benefits (IFRS Foundation, 2026 issued), paragraphs 5, 8, 26-27, 120-130, 135-147 and 153-162 — https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2026/issued/ias19.html (sha256 4f81a67b8200dd707b75b034bf847f2f351a2e7dffba5d098a9785eb711113df); SOA study note GHVR-650-23, Supplemental Calculation Note for IAS 19 (Smart, updated by Kennedy, 2023), PDF pp.3-4, 14-16 and 18-20 — https://www.soa.org/globalassets/assets/files/edu/2024/spring/study-note/ghvr-650-f23revised.pdf (sha256 526245e0f3e6563a39c5fe6606ebfdd1de80d8d8757ff37a8adee5c3fe1e7b0d); PwC Viewpoint, Pensions and employee benefits guide, 8.4 to 8.4.5 (22 September 2026) — https://viewpoint.pwc.com/dt/us/en/pwc/accounting_guides/pensions-and-employee-benefitspeb/peb_guide/Chapter-8-PEB/84_Other_postemployment_benefits_4.html (sha256 df4dbad0fe36fd4959933bf6424697024f8f8496b1fa55628b5b81dd5afac215); ASOP No. 6, Measuring Retiree Group Benefits Obligations (ASB, May 2014), section 3.12.1(d) — https://www.actuarialstandardsboard.org/wp-content/uploads/2015/04/asop006_177-3.pdf (sha256 30b457cef15641fc02fc10514ea2f2c056348b1abc7e043a098c5f6c6fb75f4e)
- note: Placing health coverage during long-term disability with other long-term benefits is supported by the SOA study note, which includes medical and dental benefits paid to employees on LTD in its LTD valuations. The Canadian exam F3GB uses the word for benefits while not actively at work; the table shows which standard uses which term.
