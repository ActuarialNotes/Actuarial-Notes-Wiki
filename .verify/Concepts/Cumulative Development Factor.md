---
target: Concepts/Cumulative Development Factor.md
created: 2026-10-31
---

## [F-001] CDFs stated to decrease monotonically
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- severity: minor
- status: open
- locus: second bullet
- claim: CDFs are built backwards from the tail ... They decrease monotonically with maturity.
- evidence: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010) PDF p.101 (printed 95): 'Generally, cumulative claim development factors are the greatest for the most recent accident years and the smallest for the oldest'. Monotone decrease needs every age-to-age factor ≥ 1, and Friedland documents factors below 1.00 (PDF p.95 fn 41, p.162, p.202 — subrogation, conservative case reserves, claims closed without payment), as does the vault's own [[Age to Age Factor]] page. sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- source_rank: 2
- proposed_action: Replace 'decrease monotonically' with Friedland's 'generally decrease'.
- applied: true
- fingerprint: 7867f2f780f4

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Now reads 'They generally decrease with maturity.'

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: independent recomputation of both examples (CDFs 1.020/1.071/1.285/1.928, % reported 98.0/93.4/77.8/51.9, ultimate 1,156,800, IBNR 556,800; 4,320,000 vs 4,095,000, 5.5% gap, future payments 2,520,000/2,295,000); formula and backwards construction diffed against Friedland Step 6 (PDF p.96-97); 1/CDF against PDF p.99
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.7, PDF pp.96-99, 101, 103 (printed 90-93, 95, 97): CDF calculation, percentage reported = 1/CDF, leverage (CDF 4.00 example), paid vs reported CDFs, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Agrees with Friedland Ch.7; one over-strong clause softened to the source's wording.

## [F-002] CDFs are said to fall with age without exception
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: sentence after the ultimate claims formula
- claim: The CDF is largest for the most recent, immature accident years and smallest for the oldest.
- evidence: Friedland Ch.7 p.95 (PDF p.101): 'Generally, cumulative claim development factors are the greatest for the most recent accident years and the smallest for the oldest accident years.' The order reverses when age-to-age factors are below 1.000, which Friedland describes for salvage, subrogation and conservative case reserves (Ch.9 p.156, PDF p.162).
- source_rank: 2
- proposed_action: Restore 'generally'.
- applied: true
- fingerprint: 4f624b5759e4

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The sentence now says the CDF is 'generally' largest for the most recent years, as Friedland does.

## [F-003] The techniques preferred at high CDFs are described as developing the unreported portion
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- severity: minor
- status: open
- locus: section 'Leverage of a CDF', last sentence
- claim: Techniques that develop only the unreported portion are preferred there.
- evidence: Friedland Ch.7 p.97 (PDF p.103) says 'actuaries often seek alternative techniques for estimating unpaid claims'. The alternatives do not develop the unreported claims. Bornhuetter-Ferguson adds expected claims times the percentage unreported (Ch.9 p.153, PDF p.159), and the expected claims technique develops nothing.
- source_rank: 2
- proposed_action: Say actuaries often seek alternative techniques there.
- applied: true
- fingerprint: 7342920f66ca

## [F-003/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-003
- status: resolved
- note: The sentence now says 'Actuaries often seek alternative techniques there', in Friedland's words.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read: other names, successive multiplication from the tail and the projection of ultimate claims (pp.90-92), percentage reported as the reciprocal (p.93), payment pattern (p.94), pattern of CDFs by age and by retention (p.95), leverage at 4.00 and paid CDFs above 10.00 (p.97), paid CDFs usually above reported (p.91). Recomputed: CDFs 1.020, 1.071, 1.285, 1.928; ultimate 1,156,800 and IBNR 556,800; reported 51.9%, 77.8%, 93.4%, 98.0%; paid 4,320,000 against reported 4,095,000, 5.5% apart.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.7 pp.90-97 (PDF pp.96-103); Ch.9 pp.153, 156 (PDF pp.159, 162), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Two minor findings opened and fixed. The first undoes a change the page already had in October and lost in the rewrite. Medium: the examples are the page's own.
