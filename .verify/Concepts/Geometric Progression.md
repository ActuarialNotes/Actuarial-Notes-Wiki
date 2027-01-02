---
target: Concepts/Geometric Progression.md
created: 2026-09-28
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-09-28T14:47Z/aa33
- date: 2026-09-28
- status_set: verified
- confidence: medium
- checks_run: Definition (each payment (1+g) times the previous) vs FIN §26 p.238 and SYL p.3 ('Geometric progression, finite term and perpetuity'); PV = v(1-r^n)/(1-r), r = (1+g)/(1+i), = (1-(1+g)^n(1+i)^{-n})/(i-g), i ≠ g vs FIN p.238 and SOA-S Q451 p.118 (image: the same geometric-sum form); two forms equal numerically (13.331663 at i = 7%, g = 3%, n = 20); perpetuity 1/(i-g), i > g vs FIN p.239 and SOA-S Q460 p.122 (image). Example recomputed: 5,000/0.06 = 83,333.33 (page 83,333; brute-force partial sum agrees). Links, figure, LaTeX resolve. Medium: example is the vault's own.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 Varying Annuity-Immediate, geometric progression, PDF p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 451, solutions PDF p.118, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 460, solutions PDF p.122, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf

## [F-001] K used for a percentage, K is the FM level payment
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/7228
- date: 2026-12-11
- severity: nit
- status: open
- locus: Opening, growth-rate sentence
- claim: A payment K% larger
- evidence: vault-mechanics Exam FM notation table: K is a level payment
- proposed_action: Use k%
- applied: true
- fingerprint: 6f14ce3e3b99

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/7228
- date: 2026-12-11
- resolves: F-001
- status: resolved
- note: Changed K% to k%.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-11T14:20Z/7228
- date: 2026-12-11
- status_set: verified
- confidence: medium
- checks_run: Geometric annuity PV, g = i case and perpetuity vs Finan pp.238-239; AV and perpetuity-due re-derived; examples recomputed (1,125.51; 409.51; 1,000; 9,508.28; 95,678.58; 83,333.33; trap 1,159.27)
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2009), §26 Varying Annuity-Immediate, geometric progression, PDF p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 451, solutions PDF p.118, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 460, solutions PDF p.122, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://departments.central.edu/actsci/files/2011/08/Exam_FM_Study_GuideFinan.pdf

## [C-003] Finan's citation moved to the author's own copy
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-26T00:21Z/c8b2
- date: 2026-12-26
- locus: sources
- note: The citations of Finan's A Basic Course in the Theory of Interest and Derivatives Markets linked to a copy on Central College's site. They now link to the file as its author posted it at faculty.atu.edu/mfinan (Internet Archive capture of 15 May 2011, https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf). The two files are the same bytes (sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93, the edition of February 27, 2011), so the page numbers and earlier checks stand. Nothing else was checked.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T02:33Z/b791
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Diff re-pass: conditions added to all five sums: x ≠ 1, |x| < 1, g ≠ i twice and g < i. The source sums the finite series for r ≠ 1, gives the annuity and its future value with i − g in the denominator and the g = i case apart, and the perpetuity only for i > g. Wikipedia has the infinite sum for |r| < 1. Recomputed by adding terms for random x in (−0.95, 0.95) and random g and i: all agree to 10⁻¹². The earlier Finan citations are kept from earlier passes; its archive copy could not be reopened today. Whole page read.
- sources_checked: Finan, A Basic Course in the Theory of Interest and Derivatives Markets (Arkansas Tech, 2011), §26 Varying Annuity-Immediate, geometric progression, PDF p.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 451, solutions PDF p.118, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Exam FM Sample Solutions (rev. Aug 2026), Q 460, solutions PDF p.122, sha256:ae4ec6082b43944a0c44cefaf02cdc24cf2e011dcd57366ea5f9cb32d3323f69 — https://www.soa.org/globalassets/assets/files/edu/2018/2018-10-exam-fm-sample-solutions.pdf; SOA Financial Mathematics Exam syllabus, December 2026, Topic 2 Annuities/cash flows with non-contingent payments (20-30%), learning outcomes a)-b), PDF p.3, sha256:b4189b65d60ab3c9250a8bf5ed48a28a8365c92ab7d673aba25d50ee339edb39 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/syllabi/2026-12-exam-fm-syllabus.pdf; Finan, A Basic Course in the Theory of Interest and Derivatives Markets, pp.238-239, sha256:41664968f8b6dcf60e4af92ed71bad63eda94dded40bc63e619fd3c2755efa93 — https://web.archive.org/web/20110515191344/http://faculty.atu.edu/mfinan/actuarieshall/mainf.pdf; Alghamdi, ACTU 371 (King Saud University), Chapter 2: Annuities, Finite geometric series for r ≠ 1 (PDF p.9); geometric annuity, future value and perpetuity for i > g (PDF pp.97-100), read 2027-01-02, sha256:8f8f11da08f1858aae9b2c613448d9def5a89335f820f838a18b6413e5a02fa4 — https://faculty.ksu.edu.sa/sites/default/files/__ACTU371_CH2MN_5.pdf; Wikipedia, Geometric series: the infinite series converges when |r| < 1, read 2027-01-02, sha256:1cabd0bc04cd7876feccba5cc830a792dc6a7d9e23ceeb3067f28c3f9b388bfb — https://en.wikipedia.org/wiki/Geometric_series
