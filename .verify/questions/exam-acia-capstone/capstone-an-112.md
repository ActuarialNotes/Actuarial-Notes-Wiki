---
target: questions/exam-acia-capstone/capstone-an-112.md
created: 2026-12-25
---

## [F-001] The fall in forward rates is stated as certain
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- severity: minor
- status: open
- locus: part b, stem and Explanation
- claim: Because the swap has a negative value to the payer, forward rates for the last three years have fallen since it was agreed.
- evidence: Only the value today is given, not the curve when the swap was agreed. If that curve sloped down steeply, the remaining payments could have a negative value to the payer with no change in forward rates.
- source_rank: 5
- proposed_action: Change the stem to "Explain what has most likely happened to interest rates since the swap was agreed", and add to the answer: "This assumes that the curve didn't slope down steeply when the swap was agreed."
- applied: false
- fingerprint: ba8fe152f777

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T21:01Z/9afb
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Solved from the stem before reading the key. Every figure, including those in the working, was recalculated in code and agrees with the key. The cited source was opened.
- sources_checked: Beckley, Interest Rate Swaps (SOA study note FM-25-17), section 6, sha256:f780e33f64d2cb61d250bc00f94309b667632b93357d403da7aaef3564b1584f — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The explanation now says "most likely" and allows for a steep curve. The tag is Interest Rate Swap.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Every figure in the key, the explanation and the wrong options was calculated again in code, and all agree. The new wording was read against the note.
- sources_checked: Beckley, Interest Rate Swaps (SOA study note, 2017), sha256:f780e33f64d2cb61d250bc00f94309b667632b93357d403da7aaef3564b1584f — https://www.soa.org/globalassets/assets/Files/Edu/2017/fm-interest-rate-swaps.pdf
