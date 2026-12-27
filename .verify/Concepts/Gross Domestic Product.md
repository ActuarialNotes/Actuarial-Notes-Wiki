---
target: Concepts/Gross Domestic Product.md
created: 2026-12-25
---

## [F-001] The opening article reads wrongly
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- severity: nit
- status: open
- locus: First sentence
- claim: A **Gross Domestic Product** is
- evidence: Ordinary English usage: this term takes no article, or "the".
- proposed_action: **Gross domestic product** (GDP) is the market value
- applied: false
- fingerprint: 9ced610c756b

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:09Z/4a07
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Definitions, formulas and dated figures compared with the sources; worked examples reworked.
- sources_checked: Statistics Canada, The Daily, 30 November 2026, Table 1, sha256:4747b2f38488ef3881a76edd06149f14f06bfba273cab33c03b619d3b9b30c59 — https://www150.statcan.gc.ca/n1/daily-quotidien/261130/t001a-eng.htm; CORE Econ, The Economy 2.0: Macroeconomics, s. 3.2, sha256:dc07576c8a52bff882d83ae4f9999f7eb971eed1b130e6f9fa3b779b8b480de9 — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-02-gross-domestic-product.html; CORE Econ, The Economy 2.0: Macroeconomics, s. 3.3, sha256:3fea42567f8d6b05b1e4594854c20e1ab309860c4a8209c1444523b7bfdff53c — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-03-components-of-gdp.html; CORE Econ, The Economy 2.0: Macroeconomics, s. 3.4, sha256:b31ff6ac9eb70ffa01e4711309420a4037d857f0059d3fffcb4b3d78682a5f9e — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-04-interpreting-gdp.html

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The opening sentence now reads correctly.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c3b
- run_id: 2026-12-25T22:31Z/81ba
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. The changes were compared with the sources and every example was recalculated.
- sources_checked: Statistics Canada, The Daily, 30 November 2026, Table 1, sha256:4747b2f38488ef3881a76edd06149f14f06bfba273cab33c03b619d3b9b30c59 — https://www150.statcan.gc.ca/n1/daily-quotidien/261130/t001a-eng.htm; CORE Econ, The Economy 2.0: Macroeconomics, s. 3.2, sha256:dc07576c8a52bff882d83ae4f9999f7eb971eed1b130e6f9fa3b779b8b480de9 — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-02-gross-domestic-product.html; CORE Econ, The Economy 2.0: Macroeconomics, s. 3.3, sha256:3fea42567f8d6b05b1e4594854c20e1ab309860c4a8209c1444523b7bfdff53c — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-03-components-of-gdp.html; CORE Econ, The Economy 2.0: Macroeconomics, s. 3.4, sha256:b31ff6ac9eb70ffa01e4711309420a4037d857f0059d3fffcb4b3d78682a5f9e — https://books.core-econ.org/the-economy/macroeconomics/03-aggregate-demand-04-interpreting-gdp.html
