---
target: Concepts/Paid Losses.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Reported = paid + case vs p.15; paid CL ultimate = paid x CDF vs Ch.7; paid data unaffected by case adequacy but sensitive to settlement rate, and the Berquist-Sherman disposal-rate adjustment, vs Ch.13; paid-to-reported diagnostic vs Ch.6; both examples recomputed independently (4,300,000; 4,920,000; 5,504,000; 12%; 1.818; 5.000; 181,800; 500,000) — agree.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Ch.1 p.15 (PDF 21); Ch.3 data types (PDF 37-44); Ch.6 pp.68-69 (PDF 74-75); Ch.7 pp.98-104 (PDF 104-110); Ch.13 pp.283-288 (PDF 289-294), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Checks against Friedland. Medium: the float/profit-provision point is ratemaking context, not checked here. No findings.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Cumulative paid claims, reported = paid + case outstanding and the incremental identity compared with Friedland pp.15 and 22-25; paid development, its leverage and its settlement rate assumption with pp.96-102; unaffected by case adequacy with p.102; Berquist-Sherman paid adjustment on closed counts with pp.288-289; paid-to-reported ratio and its limits with p.68. Recomputed $2,400,000, $2,600,000, $700,000; 1.818, 5.000, $181,800, $500,000; $4,300,000, $4,920,000, $5,504,000, $584,000.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.1 pp.15-16 (PDF pp.21-22); Ch.2 pp.22-25 (PDF pp.28-31); Ch.3 data types pp.31-38 (PDF pp.37-44); Ch.6 pp.68-70 (PDF pp.74-76), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Part 3 introduction p.80 (PDF p.86); Ch.7 pp.96-104 (PDF pp.102-110); Ch.9 pp.152-153 (PDF pp.158-159); Ch.13 pp.283-290 (PDF pp.289-296), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Whole page re-read after its rewrite; nothing wrong found. Medium: the examples are the page's own.
