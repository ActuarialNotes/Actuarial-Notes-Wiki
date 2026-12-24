---
target: questions/exam-atpa/atpa-an-016.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T00:44Z/fc9f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: solved from the stem before reading the key, answers agree; every option judged; IQR 4,000, fences -5,200 and 10,800; 8,800 at one IQR; both parts read
- sources_checked: NIST/SEMATECH e-Handbook of Statistical Methods, §7.1.6 What are outliers in the data? (inner fences at 1.5 IQ; investigate before eliminating), sha256:925a3859ae65bad6159af193dc82c9875c315cc65c593bde634ec260128a7ade — https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm; Goldburd, Khare, Tevet & Guller, Generalized Linear Models for Insurance Rating, CAS Monograph 5, 2nd ed., §5.1.3 PDF p.55 (cap large losses at a threshold), sha256:89b203ea55208911c4d8f6ef1ede4dd6c0206d47999b5e8aff96fe233c0ff757 — https://www.casact.org/sites/default/files/2021-01/05-Goldburd-Khare-Tevet.pdf; Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS), ch.14 PDF p.335 (some insurers record recoveries as negative claim payments; net or gross), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
