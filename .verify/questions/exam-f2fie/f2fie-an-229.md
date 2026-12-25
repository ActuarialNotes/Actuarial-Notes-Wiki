---
target: questions/exam-f2fie/f2fie-an-229.md
created: 2026-12-25
---

## [F-001] Moving the forwards alone doesn’t fit 32% and 26%
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: minor
- status: open
- locus: Part c, explanation
- claim: Forwards of 47 and 52 are the example of the change that fits the market’s 32% and 26%.
- evidence: Computed in code with the question’s weights and volatilities: forwards of 47 and 52 give 30.2%, 28.6% and 27.8% at 45, 50 and 55, and 45 and 53.33 give 32.2%, 29.9% and 28.4%. The slope is right but 26% at 55 isn’t reached. With volatilities refitted too, forwards of 43 and 54.67 and volatilities of 34% and 17% give 31.7% and 26.0%.
- proposed_action: Add after the example: "Moving the forward prices gives the slope. To match both quotes the component volatilities have to be refitted as well: 43 and 54.67 with volatilities of 34% and 17% give 31.7% and 26.0%."
- applied: false
- fingerprint: ef36be50e70c

## [F-002] Better source for lognormal mixtures
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- severity: minor
- status: open
- locus: Source line
- claim: The source is arXiv 2211.05014, on randomized short-rate models.
- evidence: That paper is about short-rate models and mentions lognormal mixtures only through its references. Brigo (arXiv 0812.4052, section 3) derives that a lognormal mixture’s option price is the weighted average of Black-Scholes prices, and arXiv 1512.04741, section 2, that with equal means the smile’s minimum is at the forward price.
- proposed_action: Cite Brigo, https://arxiv.org/pdf/0812.4052, section 3, and https://arxiv.org/pdf/1512.04741, section 2.
- applied: false
- fingerprint: cbea0decb487

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:04Z/a871
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Solved before reading the key; the answers agree. Every figure recomputed in code; the method and the facts read in the source. The three prices and implied volatilities (28.45%, 27.98%, 28.37%) hold; see the findings on part c and the source.
- sources_checked: Brigo, The general mixture-diffusion SDE and its relationship with an uncertain-volatility option model, sha256:dc078f769dfd71d6040f81e51457998e84f6d084dc5deb04ab6bfb2cdfcf4b2b — https://arxiv.org/pdf/0812.4052; Brigo, Pisani and Rapisarda, The Multivariate Mixture Dynamics Model: Shifted dynamics and correlation skew, sha256:9bea7132f25100a3ba501db187806039cf98649ba6f16e65a5be75b33f096d3d — https://arxiv.org/pdf/1512.04741

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Changing the forwards and volatilities as the answer now does gives implied volatilities of 31.7% and 26.0%, as stated.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The two papers on lognormal mixtures are cited.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2fie-b
- run_id: 2026-12-25T22:25Z/07b4
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Recheck by an agent that had no part in writing the file or in the first check. Solved from the stem before reading the key, and every figure agrees.
- sources_checked: Brigo, The general mixture-diffusion SDE and its relationship with an uncertain-volatility option model, sha256:dc078f769dfd71d6040f81e51457998e84f6d084dc5deb04ab6bfb2cdfcf4b2b — https://arxiv.org/pdf/0812.4052; Brigo, Pisani and Rapisarda, The Multivariate Mixture Dynamics Model: Shifted dynamics and correlation skew, sha256:9bea7132f25100a3ba501db187806039cf98649ba6f16e65a5be75b33f096d3d — https://arxiv.org/pdf/1512.04741
