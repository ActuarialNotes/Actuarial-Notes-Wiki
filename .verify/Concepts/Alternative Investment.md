---
target: Concepts/Alternative Investment.md
created: 2026-12-23
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the sources; worked figures recomputed in code; links and headings
- sources_checked: CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), printed pp. 3-8, 23-25, 48-49, 72-73, 88-89; ch. 15.7; ch. 16.1 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85); Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 73-78 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458); Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 14, sections 14.1.1-14.1.3 (two-asset variance, percent contributions) — https://bookdown.org/compfinezbook/introFinRbook/Risk-Budgeting.html (sha256 04daf5fde6c0c8e5ae3c0aaefecd79c348d06528f8974378eb969e5c4363362e); Milliman, Alternative asset classes: Why and what to model, and considerations for risk management (February 2022), pp. 1-2 — https://ie.milliman.com/-/media/milliman/pdfs/2022-articles/2-16-22_alternative_asset_classes.ashx (sha256 4f1e05d10757d1119a6db5ad04b19867a8f81125efd6acced6613154afd2cfd1)

## [F-001] A cap on illiquid assets that no source states
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: minor
- status: open
- locus: Limits for insurers and pension plans
- claim: Assets that cannot be sold are limited to the part of the portfolio the liability payments will not call on.
- evidence: CAIA, ch. 16.1, says insurers and pension funds base their asset mix on projected liability cash flows. Milliman (February 2022, p. 1) says those with long, predictable payments are more willing to hold illiquid assets. Neither states the cap.
- source_rank: 3
- applied: true
- fingerprint: bcac3ff58c8f

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The section now says what the two sources say.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: page re-read sentence by sentence against the sources; statements with no source cut or reworded; worked figures recomputed; links and headings
- sources_checked: CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), printed pp. 3-8, 23-25, 48-49, 72-73, 88-89; ch. 15.7; ch. 16.1 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85); Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 73-78 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458); Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 14, sections 14.1.1-14.1.3 (two-asset variance, percent contributions) — https://bookdown.org/compfinezbook/introFinRbook/Risk-Budgeting.html (sha256 04daf5fde6c0c8e5ae3c0aaefecd79c348d06528f8974378eb969e5c4363362e); Milliman, Alternative asset classes: Why and what to model, and considerations for risk management (February 2022), pp. 1-2 — https://ie.milliman.com/-/media/milliman/pdfs/2022-articles/2-16-22_alternative_asset_classes.ashx (sha256 4f1e05d10757d1119a6db5ad04b19867a8f81125efd6acced6613154afd2cfd1)
