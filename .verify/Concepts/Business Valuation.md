---
target: Concepts/Business Valuation.md
created: 2026-12-23
---

## [F-001] Unsourced list of non-financial factors
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Financial and non-financial factors
- claim: Strategy fit, regulatory approval, credit rating and staff retention can change the ranking; some are put in the cash flows and others stated beside the number.
- evidence: OpenStax Managerial Accounting 11.1 says only that financial and non-financial factors are both weighed after ranking. No source opened gives the list or the rule for handling it, so both were cut.
- source_rank: 3
- applied: true
- fingerprint: c4174c93500a

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected on the page.

## [F-002] Vague weakness for real options
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- severity: minor
- status: open
- locus: Methods compared, real option row
- claim: Option inputs are hard to estimate for a business.
- evidence: Damodaran, The Promise and Peril of Real Options, pp. 21-22, gives the reasons: the underlying asset is not traded, and its variance is difficult to estimate. The row now says so.
- source_rank: 3
- applied: true
- fingerprint: d3b2ed4ebbe0

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: Corrected on the page.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: Damodaran, An Introduction to Valuation (Spring 2024), pp. 5-16 — https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/ValIntroSpr24.pdf (sha256 3b65ab67106d6ea56274c12ecdb3a3b18d57191e91f3f87784029ec08032ae76); OpenStax: 11-1-multiple-approaches-to-stock-valuation, multiples — https://openstax.org/books/principles-finance/pages/11-1-multiple-approaches-to-stock-valuation (sha256 8d9737feedabf4a05b42c34f8fbda1244e328724f470df3d8aa25cf3469be1a7); OpenStax: 11-3-discounted-cash-flow-dcf-model, DCF model — https://openstax.org/books/principles-finance/pages/11-3-discounted-cash-flow-dcf-model (sha256 57e3bf82d41b4adaaedfb7f858a4405155933afb01005ab1571a6ce3d10c4157); Damodaran, Valuation Approaches and Metrics: A Survey, pp. 50-51 — https://people.stern.nyu.edu/adamodar/pdfiles/papers/valuesurvey.pdf (sha256 9bb7f22c1a7a6b10e37421e126ff0c07b062425fe0b1f23d409516c3386897eb); Damodaran, Growth and Terminal Value slides, slides 37-40 — https://pages.stern.nyu.edu/~adamodar/pdfiles/ovhds/dam2ed/growthandtermvalue.pdf (sha256 8922f7644962b9a69dd7c8aa8d2fb3786a2219ea2a82a070c19912d6d7b16429); Damodaran, Investment Valuation, 2nd ed., ch. 18, EV/EBITDA — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch18.pdf (sha256 a864e654892586e6d0ab936c5c0777cfd7fe1a23c4b8e9bd81dffc89e1652e28); Damodaran, The Promise and Peril of Real Options, pp. 21-22, 27 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/realopt.pdf (sha256 44041e99736124f299ebe605c677ace2c56435e31653d38184293c0c21019113); OpenStax, Managerial Accounting 11.1, whole page — https://openstax.org/books/principles-managerial-accounting/pages/11-1-describe-capital-investment-decisions-and-how-they-are-applied (sha256 1d47f282174671e7c4e41b2b8a08e115059c9a46b8b6fa9f8803658faffd415b); Thompson, Financial Management (Thompson Rivers University), Module 7, 7.3 (sensitivity of the terminal value), 7.6 — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723); Thompson, Financial Management (Thompson Rivers University), Module 8, introduction (synergies) — https://financialmanagement.pressbooks.tru.ca/chapter/module-8-merging-and-acquisitions-and-corporate-restructuring/ (sha256 d518478bf4ddc281456acf61b40a0abfab16ffc8f93ce9ea5b7d6b788a793cf2)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: Damodaran, An Introduction to Valuation (Spring 2024), pp. 5-16 — https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/ValIntroSpr24.pdf (sha256 3b65ab67106d6ea56274c12ecdb3a3b18d57191e91f3f87784029ec08032ae76); OpenStax: 11-1-multiple-approaches-to-stock-valuation, multiples — https://openstax.org/books/principles-finance/pages/11-1-multiple-approaches-to-stock-valuation (sha256 8d9737feedabf4a05b42c34f8fbda1244e328724f470df3d8aa25cf3469be1a7); OpenStax: 11-3-discounted-cash-flow-dcf-model, DCF model — https://openstax.org/books/principles-finance/pages/11-3-discounted-cash-flow-dcf-model (sha256 57e3bf82d41b4adaaedfb7f858a4405155933afb01005ab1571a6ce3d10c4157); Damodaran, Valuation Approaches and Metrics: A Survey, pp. 50-51 — https://people.stern.nyu.edu/adamodar/pdfiles/papers/valuesurvey.pdf (sha256 9bb7f22c1a7a6b10e37421e126ff0c07b062425fe0b1f23d409516c3386897eb); Damodaran, Growth and Terminal Value slides, slides 37-40 — https://pages.stern.nyu.edu/~adamodar/pdfiles/ovhds/dam2ed/growthandtermvalue.pdf (sha256 8922f7644962b9a69dd7c8aa8d2fb3786a2219ea2a82a070c19912d6d7b16429); Damodaran, Investment Valuation, 2nd ed., ch. 18, EV/EBITDA — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch18.pdf (sha256 a864e654892586e6d0ab936c5c0777cfd7fe1a23c4b8e9bd81dffc89e1652e28); Damodaran, The Promise and Peril of Real Options, pp. 21-22, 27 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/realopt.pdf (sha256 44041e99736124f299ebe605c677ace2c56435e31653d38184293c0c21019113); OpenStax, Managerial Accounting 11.1, whole page — https://openstax.org/books/principles-managerial-accounting/pages/11-1-describe-capital-investment-decisions-and-how-they-are-applied (sha256 1d47f282174671e7c4e41b2b8a08e115059c9a46b8b6fa9f8803658faffd415b); Thompson, Financial Management (Thompson Rivers University), Module 7, 7.3 (sensitivity of the terminal value), 7.6 — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723); Thompson, Financial Management (Thompson Rivers University), Module 8, introduction (synergies) — https://financialmanagement.pressbooks.tru.ca/chapter/module-8-merging-and-acquisitions-and-corporate-restructuring/ (sha256 d518478bf4ddc281456acf61b40a0abfab16ffc8f93ce9ea5b7d6b788a793cf2); American Academy of Actuaries, Practice Note on Embedded Value Reporting (exposure draft, March 2008), Q25-Q26 — https://www.actuary.org/sites/default/files/pdf/practnotes/fin_march08.pdf (sha256 c6e3c99cd078a9bee818ec31e509a7a0dc42c4d3646320eb3043210f76153fe7)
- note: Adds the source for the embedded value sentence.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:13Z/b91f
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every sentence read against a source; worked figures recomputed; links and headings
- sources_checked: Damodaran, An Introduction to Valuation (Spring 2024), pp. 5-16 — https://pages.stern.nyu.edu/adamodar/pdfiles/eqnotes/ValIntroSpr24.pdf (sha256 3b65ab67106d6ea56274c12ecdb3a3b18d57191e91f3f87784029ec08032ae76); OpenStax: 11-1-multiple-approaches-to-stock-valuation, multiples — https://openstax.org/books/principles-finance/pages/11-1-multiple-approaches-to-stock-valuation (sha256 8d9737feedabf4a05b42c34f8fbda1244e328724f470df3d8aa25cf3469be1a7); OpenStax: 11-3-discounted-cash-flow-dcf-model, DCF model — https://openstax.org/books/principles-finance/pages/11-3-discounted-cash-flow-dcf-model (sha256 57e3bf82d41b4adaaedfb7f858a4405155933afb01005ab1571a6ce3d10c4157); Damodaran, Valuation Approaches and Metrics: A Survey, pp. 50-51 — https://people.stern.nyu.edu/adamodar/pdfiles/papers/valuesurvey.pdf (sha256 9bb7f22c1a7a6b10e37421e126ff0c07b062425fe0b1f23d409516c3386897eb); Damodaran, Growth and Terminal Value slides, slides 37-40 — https://pages.stern.nyu.edu/~adamodar/pdfiles/ovhds/dam2ed/growthandtermvalue.pdf (sha256 8922f7644962b9a69dd7c8aa8d2fb3786a2219ea2a82a070c19912d6d7b16429); Damodaran, Investment Valuation, 2nd ed., ch. 18, EV/EBITDA — https://pages.stern.nyu.edu/~adamodar/pdfiles/valn2ed/ch18.pdf (sha256 a864e654892586e6d0ab936c5c0777cfd7fe1a23c4b8e9bd81dffc89e1652e28); Damodaran, The Promise and Peril of Real Options, pp. 21-22, 27 — https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/realopt.pdf (sha256 44041e99736124f299ebe605c677ace2c56435e31653d38184293c0c21019113); OpenStax, Managerial Accounting 11.1, whole page — https://openstax.org/books/principles-managerial-accounting/pages/11-1-describe-capital-investment-decisions-and-how-they-are-applied (sha256 1d47f282174671e7c4e41b2b8a08e115059c9a46b8b6fa9f8803658faffd415b); Thompson, Financial Management (Thompson Rivers University), Module 6, 6.2 (net present value rule) — https://financialmanagement.pressbooks.tru.ca/chapter/module-6-capital-budgeting/ (sha256 b182f7d604670428170a47d9a54650da7e11cbc5554480c4db78b4907fad597b); Thompson, Financial Management (Thompson Rivers University), Module 7, 7.3 (sensitivity of the terminal value), 7.6 — https://financialmanagement.pressbooks.tru.ca/chapter/module-7-business-valuation/ (sha256 dca99574ece2c0774e4598287c19d111bbbeaaacce6dcbfcea9c1176bd63c723); Thompson, Financial Management (Thompson Rivers University), Module 8, introduction (synergies) — https://financialmanagement.pressbooks.tru.ca/chapter/module-8-merging-and-acquisitions-and-corporate-restructuring/ (sha256 d518478bf4ddc281456acf61b40a0abfab16ffc8f93ce9ea5b7d6b788a793cf2); American Academy of Actuaries, Practice Note on Embedded Value Reporting (exposure draft, March 2008), Q25-Q26 — https://www.actuary.org/sites/default/files/pdf/practnotes/fin_march08.pdf (sha256 c6e3c99cd078a9bee818ec31e509a7a0dc42c4d3646320eb3043210f76153fe7)
- note: Adds the source for the net present value rule.
