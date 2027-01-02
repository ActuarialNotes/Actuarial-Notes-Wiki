---
target: Concepts/Claim Count Triangle.md
created: 2026-10-31
---

## [F-001] Dollar data can also split IBNR (report year analysis)
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- severity: minor
- status: open
- locus: bullet 'Counts split broad IBNR', line 31
- claim: Counts split broad IBNR into its two parts ... Dollar triangles alone cannot separate them.
- evidence: Friedland Ch.17 fn.92 (p.389, PDF 395): actuaries 'may rely on report year analysis, frequency-severity techniques, or other approaches to estimate the proportion of total IBNR that is pure IBNR'. Ch.3 p.42 (PDF 48): report year dollar data estimates 'the ultimate value of known claims' and tests case adequacy, which is the IBNER piece.
- source_rank: 2
- proposed_action: Remove 'Dollar triangles alone cannot separate them', or qualify it to accident-year dollar triangles.
- applied: false
- fingerprint: 79b189fe045f

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:30Z/1f80
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Count triangle types (reported, closed with/without payment, total closed, outstanding) vs p.61; average case outstanding and closed-to-reported diagnostics vs Ch.6; disposal rate = closed / ultimate counts vs Ch.11 and p.288 (Friedland notes other authors define it differently); count consistency (CNP exclusion, reopened) vs Ch.5 p.52 and Ch.11; F-S and B-S uses vs Ch.11/13; both examples recomputed independently (1.157, 1.048, CDF 1.225, 612, 1,000, 82%; 5,000 to 4,000; 60%; 5,000 to 3,500) — agree.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 30 2010), Ch.5 pp.60-62 (PDF 66-68); Ch.6 pp.69-77 (PDF 75-83); Ch.11 pp.195-212 (PDF 201-218); Ch.13 p.288 (PDF 294); Ch.17 p.389 (PDF 395), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Checks against Friedland. One minor overclaim open.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T17:32Z/4562
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: Added downward-development bullet vs Ch.11 p.196 (reported counts exclude CNP; fast-reporting collision; more CNP closures than new reports; factors < 1.00 at 6-12 months); count triangle types vs p.61; examples recomputed (1,070/925 = 1.157; 545/520 = 1.048; x1.010 = 1.225; 500 x 1.225 = 612; $1,000; severities 5,000/4,000; disposal 60%; avg case 5,000/3,500).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, 2010), Ch.5 p.61 (PDF 67); Ch.11 p.196 (PDF 202), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Addition checks against Friedland Ch.11. F-001 (dollar data can split IBNR) still open.

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: The sentence 'Dollar triangles alone cannot separate them' is deleted. Friedland Ch.3 pp.42-43 (PDF pp.48-49): techniques on report year claims 'only measure development on known claims and not pure IBNR'; Ch.17 fn.92 (PDF p.395) lists report year analysis as a way to find the pure IBNR share.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page read: count triangle types (p.61), average case outstanding and closed-to-reported diagnostics (Ch.6), disposal rate as closed over ultimate counts (p.206, p.288), consistent count definitions, claimant or occurrence, no-payment and reopened claims (pp.70, 73, 195-197), downward count development in the collision example (p.196), pure IBNR as unreported counts times severity (p.389). Recomputed both examples: 1,070/925 = 1.157, 545/520 = 1.048, CDF 1.2245 to 1.225, 612.2 to 612 counts, $1,000; averages $5,000 to $4,000, closed ratio 60% both years, average case $5,000 to $3,500, counts up 50%.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.42-43 (PDF pp.48-49); Ch.5 pp.60-62 (PDF pp.66-68); Ch.6 pp.69-76 (PDF pp.75-82); Ch.11 pp.195-199, 206 (PDF pp.201-205, 212); Ch.13 p.288 (PDF p.294); Ch.17 p.389 (PDF p.395), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: F-001 closed. No new findings. Medium: the examples and the remark that count factors are usually smaller than dollar factors are the page's own. Friedland p.62 supports the remark indirectly, since reported claims need more development periods than counts.
