---
target: Concepts/High-Frequency Low-Severity Risk.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/dac9
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: CV formula derived from the compound Poisson mean and variance and compared with the full credibility formula in Werner & Modlin; both lines and the 1,082 standard recomputed in code; every link opened
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), PDF pp.36, 102, 431 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf (sha256 5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464); SOA, General Insurance Operations (Study Note, May 2025), PDF p.22 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/study-note/2025-11-gi-201-study-note-gi-operations.pdf (sha256 8c08a87d1564bbc3745ba4bb69e18fdcf361c85eb2135ddbb4f94d84b4130bd2); Werner & Modlin, Basic Ratemaking (CAS, 5th ed., May 2016), PDF pp.230-231 — https://www.casact.org/sites/default/files/2021-03/5_Werner_Modlin.pdf (sha256 6b214d4db52674df2e83343920c06781e491254bd77f27e32ba312faaff3782c)
- note: The CV formula is not printed in this form in the reading. It follows from the variance and credibility formulas there.
