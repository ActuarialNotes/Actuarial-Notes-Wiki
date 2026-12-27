---
target: questions/exam-6u/cas6u-an-074.md
created: 2026-12-25
---

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/8508
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the stem before reading the key; figures recomputed in code. Agrees with the key. The 15% limit, surplus aid and the statutory rule on ceding commission were read in the sources. The GAAP sentence in part c was not found stated in them (F-001).
- sources_checked: Cedar and Thompson, Reinsurance Accounting and Strategy for the Actuary (CAS, 2020), sections 3 and 5, sha256:97c981bafe132e26ee5647f37d6a2e3a10ee95251c4deaa17dbe26abbe63f88f — https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf; NAIC, IRIS Ratios Manual, 2025 Edition, Ratio 4, sha256:cc671d43a356fea8e40c3b339891ad923a82f569848b69e569cae2694f0beeec — https://content.naic.org/sites/default/files/publications-iris-manual-2025.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), surplus aid, PDF pp. 141 and 435; ceding commission, PDF p. 317, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf

## [F-001] Part c's IRIS and GAAP points are not in the source cited
- entry_type: finding
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/8508
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: IRIS ratio 4 usual limit of 15%, and the GAAP treatment of the commission, cited to Cedar and Thompson, sections 3 and 5.
- evidence: The paper names IRIS ratios in a footnote only and does not cover ceding commission under GAAP. The 15% limit is right: "The usual range for the ratio includes results less than 15 percent." NAIC, IRIS Ratios Manual, 2025 Edition, Ratio 4, sha256:cc671d43a356fea8e40c3b339891ad923a82f569848b69e569cae2694f0beeec — https://content.naic.org/sites/default/files/publications-iris-manual-2025.pdf
- source_rank: 1
- proposed_action: Add to the Source line: NAIC, IRIS Ratios Manual (2025), Ratio 4; CAS Financial Reporting, for surplus aid and statutory ceding commission; and a source for the GAAP sentence.
- applied: false
- fingerprint: 574be07cd174

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-an
- run_id: 2026-12-25T22:30Z/9164
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Corrects the note of the previous pass. The GAAP sentence in part c is supported: CAS Financial Reporting says that under GAAP, DAC is presented net of ceded DAC. F-001 stands only as a citation missing from the Source line; the same book covers both the statutory and the GAAP point.
- sources_checked: Cedar and Thompson, Reinsurance Accounting and Strategy for the Actuary (CAS, 2020), sections 3 and 5, sha256:97c981bafe132e26ee5647f37d6a2e3a10ee95251c4deaa17dbe26abbe63f88f — https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf; NAIC, IRIS Ratios Manual, 2025 Edition, Ratio 4, sha256:cc671d43a356fea8e40c3b339891ad923a82f569848b69e569cae2694f0beeec — https://content.naic.org/sites/default/files/publications-iris-manual-2025.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), surplus aid, PDF pp. 141 and 435; ceding commission, PDF p. 317; ceded DAC under GAAP, PDF p. 318, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-6u-2012fb
- run_id: 2026-12-25T22:33Z/5f6c
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The GAAP sentence now follows the reading, and the Source line names it and the IRIS manual.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-2012fb
- run_id: 2026-12-25T22:33Z/5f6c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: All figures recomputed: 31.25%, 275.0, 137.5, 10 and 12.7%. The GAAP sentence, surplus aid and the 15% limit were read in Financial Reporting and the IRIS manual.
- sources_checked: Cedar and Thompson, Reinsurance Accounting and Strategy for the Actuary (CAS, 2020), sections 3 and 5, sha256:97c981bafe132e26ee5647f37d6a2e3a10ee95251c4deaa17dbe26abbe63f88f — https://www.casact.org/sites/default/files/2021-03/6U_Cedar.pdf; NAIC, IRIS Ratios Manual, 2025 Edition, Ratio 4, sha256:cc671d43a356fea8e40c3b339891ad923a82f569848b69e569cae2694f0beeec — https://content.naic.org/sites/default/files/publications-iris-manual-2025.pdf; Odomirok et al., Financial Reporting Through the Lens of a Property/Casualty Actuary (CAS, 2020), surplus aid, PDF pp. 141 and 435; ceding commission, PDF p. 317; ceded DAC under GAAP, PDF p. 318, sha256:d35e87ed0e674d7e0d52b225dcc1683f6553073e1c89f106f05f5cb80cea8aa7 — https://www.casact.org/sites/default/files/2021-03/6C_CAS_Financial_Reporting.pdf
