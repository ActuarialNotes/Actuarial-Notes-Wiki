---
target: Concepts/Expected Loss Method.md
created: 2026-10-31
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:29Z/3355
- date: 2026-10-31
- status_set: verified
- confidence: high
- checks_run: independent recomputation of both examples (1,300,000 / IBNR 1,250,000; 1.06^4 = 1.2625, 1.08×1.12×1.05×1.02^4 = 1.3748, ELR 64.3%, 70/64.3 ≈ +9%); formula and naming against Friedland p.137 fn 52 ('expected loss method'); uses against p.137 bullet list; stability/ignores-actual against p.158
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.8 Expected Claims Technique, PDF pp.137-139 (printed 131-133): key assumption, common uses, claim-ratio and exposure bases, on-level and trend adjustments, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch.9, PDF p.158 (printed 152), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Formula, uses and both examples agree with Friedland Ch.8; no findings.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Whole page against Ch.8: both formulas and exposure bases (p.132), key assumption and the four uses (p.131), statute of limitations and court decisions (p.137), claim ratio = trended, reform-adjusted claims over on-level premium and the recent years left out of the averages (pp.133-134), IBNR and unpaid claims (p.134), negative IBNR as a sign of a low ratio (p.135), no response to actual claims (pp.137-138). Recomputed: 1,300,000, 1,250,000 and 1,290,000; 7.293, 8.159 and 8.400 giving 72.9%, 78.4%, 76.4%, average 75.9%; 9.12 and 6.62; 0.70/1.10 = 63.6%.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.8 pp.131-138 (PDF pp.137-144): key assumption, common uses, claim ratio and exposure bases, on-level, trend and reform adjustments, when it works, scenarios 1-4, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.9 pp.152, 156 (PDF pp.158, 162): development and expected claims methods as credibility 1 and 0, Z = 1/CDF, sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Agrees with Friedland Ch.8 and the credibility description in Ch.9. Medium because the worked examples and the remark on stable but redundant reserves are the page's own.
