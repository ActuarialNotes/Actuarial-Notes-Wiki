---
target: Concepts/Forward Measure.md
created: 2026-12-23
---

## [F-001] The rounded figures in the example do not give the stated price
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- severity: minor
- status: open
- locus: The Vasicek model, example
- claim: 1,000,000 × 0.8228 × 0.04420 = $36,360, to the nearest ten dollars.
- evidence: With the rounded mean of 4.420% the product is $36,368, which rounds to $36,370. The unrounded mean is 4.4196%, and that gives $36,360. The answer was right and the figures shown did not lead to it.
- source_rank: 5
- proposed_action: Show the means as 4.5537% and 4.4196%.
- applied: true
- fingerprint: 539c4ab6910d

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Corrected in the page: Show the means as 4.5537% and 4.4196%.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:42Z/3bdd
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Pricing formula, density, the sign in the change of Brownian motion, the negative bond volatility and the lower drift under the forward measure all matched to equations (19.8)-(19.10). The reduction in the mean was derived by integration. Every example figure was recomputed with separate code and agrees after any fix logged in this run.
- sources_checked: Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 16, Definition 16.1, Propositions 16.4, 16.5 and 16.7, sha256:71475a521fdd89bc4e00b909e3dc192ec927326b4e80966fdffa1cc2b021618c — https://personal.ntu.edu.sg/nprivault/MA5182/change-of-numeraire-forward-measures.pdf; Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 19, Propositions 19.1 and 19.2, equations (19.1)-(19.10), pp.696-698, sha256:5aa21c9327bc877bc35b42c7b9984cbccde867dd79ccfdd0088377917be6491d — https://personal.ntu.edu.sg/nprivault/MA5182/pricing-interest-rate-derivatives.pdf; Privault, Notes on Stochastic Finance (May 2, 2026), Chapter 17, equations (17.1)-(17.3) and (17.30), sha256:3ff44894bcc442a707b359681391a7bccbec41a3a56236e49d1f248bae550cf4 — https://personal.ntu.edu.sg/nprivault/MA5182/short-rates-bond-pricing.pdf
- note: Hull (2021), the assigned text, is not freely available and was not opened. The formula for the reduction in the mean, one half of sigma squared times B squared, is a derivation and is not printed in a source read.
