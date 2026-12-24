---
target: Concepts/Return on Capital.md
created: 2026-10-18
---

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T15:04Z/6bfb
- date: 2026-10-18
- status_set: in_review
- checks_run: independent recomputation of every worked example before comparing (all reproduce to the stated rounding); algebra of every displayed identity; wiki links resolve; Mildenhall & Major terms and notation checked for existence against the book's index and the authors' 2020 arXiv paper; task wording against the Fall 2026 outline
- sources_checked: Mildenhall & Major, Pricing Insurance Risk (Wiley 2022), Chapter 1 excerpt, pp.1-11, sha256:af37057d34a0c9b927fa8d0246eaf121a500e385c6902a8f8db8b08e6a55fe2c — https://media.wiley.com/product_data/excerpt/70/11197556/1119755670-5.pdf; Mildenhall & Major, Pricing Insurance Risk (Wiley 2022), Index excerpt, pp.523-546, sha256:4e7a560b390d357308ca1274a4c35f13e03d3d7c36555455dd25125f675f3517 — https://media.wiley.com/product_data/excerpt/70/11197556/1119755670-10.pdf; Major & Mildenhall, Pricing and Capital Allocation for Multiline Insurance Firms With Finite Assets in an Imperfect Market (arXiv:2008.12427v1, 2020), pp.5-6 (notation), 19-24 (eqs 18-25), sha256:a68e6551421c0861f18fdaebef82591dd173af6a781c66f6b2758a809994cca4 — https://arxiv.org/pdf/2008.12427v1; CAS Exam 9 Content Outline, Fall 2026 (v01 2026-03-18), pp.4-5, 7 (Domains B and C; text references; study-note and errata hyperlinks), sha256:be1980d41470fed30dec1b9af9412f4e936d666e65d01237684acde11f3e7fc8 — https://www.casact.org/sites/default/files/2026-03/Exam_9_CO_2026_Fall.pdf
- note: Rests on chapters not read: B5: Mildenhall & Major §10.2-10.5 (index: risk discount factor and risk discount rate, p.237). The book is commercial and only its front matter, Chapter 1 and Index are published free; Cummins 2000 had no reachable free copy. Nothing here is verified against the reading; no arithmetic or algebraic error found. Layer return (g(s)-s)/(1-g(s)) agrees with arXiv p.22 iota(a) = (g(S(a))-S(a))/(1-g(S(a))), and 'return falls as capital increases for most distortions' with arXiv p.19 (rank 3, the authors' paper, not the reading). Names 'risk discount factor/rate' occur in the book's index (p.237).

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-18T18:53Z/f1ee
- date: 2026-10-18
- status_set: verified
- confidence: medium
- checks_run: every worked example recomputed from the stem before comparing; every formula checked against a cited open source or the CAS practice items; every factual sentence matched to a source or cut/restated; wiki links resolve; scope against the Fall 2026 outline
- sources_checked: CAS Exam 9 Practice Items and Solutions (2026; retired Spring 2026 items), Items 3 (M&M 11.3: cost of capital i = [g(s)-s]/[1-g(s)], g(s) = (s+i)/(1+i), LR = s/g(s)) and 4 (M&M pp.317-318: Shapley allocation), sha256:9cf61c6c2597a9a1a6d2d548d83f78a1a56e73778226176ab30308aa85f615fb — https://www.casact.org/sites/default/files/2026-08/Exam9_PracticeItems_2026.xlsx; Major & Mildenhall, Pricing and Capital Allocation for Multiline Insurance Firms With Finite Assets in an Imperfect Market (arXiv:2008.12427v1, 2020), pp.1-9 (notation p.5-6), 18-24 (eqs 18-25), sha256:a68e6551421c0861f18fdaebef82591dd173af6a781c66f6b2758a809994cca4 — https://arxiv.org/pdf/2008.12427v1; Mildenhall & Major, Pricing Insurance Risk (Wiley 2022), Chapter 1 excerpt, pp.4-11, sha256:af37057d34a0c9b927fa8d0246eaf121a500e385c6902a8f8db8b08e6a55fe2c — https://media.wiley.com/product_data/excerpt/70/11197556/1119755670-5.pdf; Mildenhall & Major, Pricing Insurance Risk (Wiley 2022), Index excerpt, pp.523-546, sha256:4e7a560b390d357308ca1274a4c35f13e03d3d7c36555455dd25125f675f3517 — https://media.wiley.com/product_data/excerpt/70/11197556/1119755670-10.pdf; CAS Exam 9 Content Outline, Fall 2026, pp.4-5, 7 (Domains B and C; text references), sha256:be1980d41470fed30dec1b9af9412f4e936d666e65d01237684acde11f3e7fc8 — https://www.casact.org/sites/default/files/2026-03/Exam_9_CO_2026_Fall.pdf
- note: D22 method: verified on open texts at D7's medium ceiling. Scope check: the concept sits in Fall 2026 outline task B5 (p.4), whose readings include Mildenhall & Major (§§10.2-10.5 (risk discount factor and rate, index p.237)) and Cummins Capital; the book's own Chapter 1 and Index excerpts are the readable parts of the assigned reading. iota = M/Q, layer return (g(s) - s)/(1 - g(s)) and the CCoC distortion g = (s + i)/(1 + i): CAS practice item 3 (rank 1) and arXiv pp.9, 19, 22; return falls with more capital for most distortions: arXiv p.19; return = margin x leverage: outline task B5 ('return on equity, margin on premium, leverage'). The names 'risk discount factor/rate' are in the book's index (p.237); nu = 1/(1 + iota), delta = iota/(1 + iota) and their identities are algebra from those definitions. Weighted average over the capital used, debt and reinsurance at known costs, better-capitalised insurer has a lower percentage cost: M&M Ch 1 pp.7-8. Edits: 'cheaper, fixed costs' -> 'known costs' (Ch 1's words); the bond-market analogy replaced by Ch 1's statement. Examples recompute (iota 13.33%, nu 0.88235, delta 0.11765, 105.00; g 0.3807/0.1657/0.0631, returns 29.2/13.9/5.7%, LR 52.5/30.2/15.8%, CCoC layer 0.139).

## [C-003] Comment
- entry_type: comment
- author: agent:validate-v1
- run_id: f2gb-2026-12-24
- date: 2026-12-24
- note: The new group insurance section was checked and is right. 0.2205, 11.0% and 15.8% agree. Read against: Smith, pricing in a return-on-equity environment, SOA monograph (1999), pp. 82-88; OSFI, LICAT 2025, chapter 1, Total Ratio, Core Ratio and Surplus Allowance. The page was already stale before that section was added, so the rest still needs its own check.
