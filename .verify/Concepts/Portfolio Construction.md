---
target: Concepts/Portfolio Construction.md
created: 2026-12-23
---

## [F-001] Unsupported advice in the insurer example
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: minor
- status: open
- locus: Fitting the portfolio to the company, example
- claim: The move fits better if it is funded from other return-seeking assets.
- evidence: No source gives this advice. What follows from the example is that the matching bonds stay in place.
- source_rank: 5
- applied: true
- fingerprint: 5f6470cc936b

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The line now states only that.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the sources; worked figures recomputed in code; links and headings
- sources_checked: CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), ch. 16, printed pp. 157-162 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85); Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), Sessions 5-6 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458); Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 14, sections 14.1.1-14.1.3 (two-asset variance, percent contributions) — https://bookdown.org/compfinezbook/introFinRbook/Risk-Budgeting.html (sha256 04daf5fde6c0c8e5ae3c0aaefecd79c348d06528f8974378eb969e5c4363362e); Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 15, section 15.1 (estimation error) — https://bookdown.org/compfinezbook/introFinRbook/Statistical-Analysis-of-Portfolios.html (sha256 ea07e6ce943ab984382c6a261c36236dca15366745d5f00a0c71a2c6d9c5c5bb); Roncalli, Introduction to Risk Parity and Budgeting (solutions), PDF pp. 67-69 (equal risk contributions) — https://arxiv.org/pdf/1403.1889 (sha256 c8a82458ee90060f5976261becbb777ecede7b3ee5bb0201b50c28cb2f764884); King & Spalding, Raising Private Equity Capital from U.S. Insurance Companies, parts II-III (investment limits, risk-based capital) — https://www.kslaw.com/news-and-insights/raising-private-equity-capital-from-us-insurance-companies-recent-developments-relevant-rules-and-practical-guidance (sha256 27697b5af9a7ef00316af206f66a7178511f626d25c2570d98f50d879b33d6b9); Milliman, Alternative assets for life insurers (December 2022), p. 2 and pp. 10-11 — https://id.milliman.com/-/media/milliman/pdfs/2022-articles/12-15-22_alternative-assets-for-life-insurers.ashx (sha256 855b6fc4919c02d70eb9465ce893952b700b63d04dbe35251f3f8e5d10b14e1f)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: page re-read sentence by sentence against the sources; statements with no source cut or reworded; worked figures recomputed; links and headings
- sources_checked: CAIA Association, Alternative Investments: A Primer for Investment Professionals (CFA Institute Research Foundation, 2018), ch. 16, printed pp. 157-162 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2018/rf-v2018-n1-1.pdf (sha256 2d8dd546db5fd42754adbfa8a24e53864a93f99d22df7f518a1f93373ac3ce85); Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), Sessions 5-6 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458); Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 14, sections 14.1.1-14.1.3 (two-asset variance, percent contributions) — https://bookdown.org/compfinezbook/introFinRbook/Risk-Budgeting.html (sha256 04daf5fde6c0c8e5ae3c0aaefecd79c348d06528f8974378eb969e5c4363362e); Zivot, Introduction to Computational Finance and Financial Econometrics with R, ch. 15, section 15.1 (estimation error) — https://bookdown.org/compfinezbook/introFinRbook/Statistical-Analysis-of-Portfolios.html (sha256 ea07e6ce943ab984382c6a261c36236dca15366745d5f00a0c71a2c6d9c5c5bb); Roncalli, Introduction to Risk Parity and Budgeting (solutions), PDF pp. 67-69 (equal risk contributions) — https://arxiv.org/pdf/1403.1889 (sha256 c8a82458ee90060f5976261becbb777ecede7b3ee5bb0201b50c28cb2f764884); King & Spalding, Raising Private Equity Capital from U.S. Insurance Companies, parts II-III (investment limits, risk-based capital) — https://www.kslaw.com/news-and-insights/raising-private-equity-capital-from-us-insurance-companies-recent-developments-relevant-rules-and-practical-guidance (sha256 27697b5af9a7ef00316af206f66a7178511f626d25c2570d98f50d879b33d6b9); Milliman, Alternative assets for life insurers (December 2022), p. 2 and pp. 10-11 — https://id.milliman.com/-/media/milliman/pdfs/2022-articles/12-15-22_alternative-assets-for-life-insurers.ashx (sha256 855b6fc4919c02d70eb9465ce893952b700b63d04dbe35251f3f8e5d10b14e1f)
