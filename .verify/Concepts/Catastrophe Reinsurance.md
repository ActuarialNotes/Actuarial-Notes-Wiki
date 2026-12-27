---
target: Concepts/Catastrophe Reinsurance.md
created: 2026-12-23
---

## [F-001] Risks-attaching example left out an assumption
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- severity: minor
- status: open
- locus: losses-occurring or risks-attaching example
- claim: On a risks-attaching basis each year's treaty pays $10 million.
- evidence: Clark (PDF p.46) says an interlocking clause can split one event between two contracts. The $10 million from each treaty holds only when each applies its own full retention and limit.
- source_rank: 2
- proposed_action: State that no clause shares the event.
- applied: true
- fingerprint: f4ddcf636369

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: both examples recomputed in code, including the two treaty bases; definitions, inuring cover, reinstatement and reserving read in Friedland and Clark; every link opened
- sources_checked: Friedland, Reserving for Reinsurance (CAS Exam 7 study note, 2022), PDF pp.21-23, 66-67 — https://www.casact.org/sites/default/files/2022-11/Exam7_Study_Note_Friedland.pdf (sha256 6da495a26206ececf40a3c3fc8fb3db04556c940242f5bcffe2b21b7e4445ceb); Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), s.5A, PDF pp.43-46 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf (sha256 1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63)

## [F-002] Reinstatement premium and pricing statements went beyond the readings
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- severity: minor
- status: open
- locus: Reinstatement and Pricing sections
- claim: Catastrophe treaties restore the limit often for an extra premium, and past losses alone rarely support a price.
- evidence: Friedland (2022, PDF p.22) says a reinstatement may be included with or without additional premium. Clark (PDF p.44) says catastrophe models are the generally accepted approach and does not discuss pricing from past losses alone.
- source_rank: 2
- proposed_action: Use the readings' wording.
- applied: true
- fingerprint: c42a7c3270b5

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page on 23 December 2026.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:16Z/1915
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence, table cell and card reread against the cited sources; statements no source supported were cut or reworded; worked numbers unchanged since the previous pass
- sources_checked: Friedland, Reserving for Reinsurance (CAS Exam 7 study note, 2022), PDF pp.21-23, 66-67 — https://www.casact.org/sites/default/files/2022-11/Exam7_Study_Note_Friedland.pdf (sha256 6da495a26206ececf40a3c3fc8fb3db04556c940242f5bcffe2b21b7e4445ceb); Clark, Basics of Reinsurance Pricing (CAS study note, rev. 2014), s.5A, PDF pp.43-46 — https://www.casact.org/sites/default/files/old/studynotes_clark_2014.pdf (sha256 1c4429fee538cc8d90157c1849ca689a3a2173a2670fc57f212d866b493e2c63)
