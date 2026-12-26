---
target: questions/exam-f1fie/f1fie-an-020.md
created: 2026-12-25
---

## [F-001] The source line names no document
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: source line
- claim: Worked from the sampling distributions of the mean and standard deviation of a normal sample.
- evidence: The NIST handbook gives the interval for the mean. Ahn and Fessler (University of Michigan, 2003) give the standard error of the standard deviation as about the standard deviation divided by the square root of 2n. Both results in the answer agree.
- source_rank: 1
- proposed_action: Cite them: https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm and https://web.eecs.umich.edu/~fessler/papers/files/tr/stderr.pdf
- applied: false
- fingerprint: 8726e9c45fb7

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Solved from the question before reading the key. Every figure, including those in the working, was recalculated in code and agrees. The sources listed were opened.
- sources_checked: 1.3.5.2. Confidence Limits for the Mean, definition of the confidence interval, sha256:29730923d203905a9a43748273cf792892562cb0f26fc7ce804f6c008a86b5e9 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm; Ahn and Fessler, Standard Errors of Mean, Variance, and Standard Deviation Estimators (2003), sections II.A and II.C, sha256:7fb5078a3d363483831fcd77e56fd000e8802af934e9e5cba9af75e41e848585 — https://web.eecs.umich.edu/~fessler/papers/files/tr/stderr.pdf

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: NIST gives the interval for the mean. Ahn and Fessler, posted by an author, give a standard error of sigma over the square root of 2(n-1), which is 0.387% here against the 0.38% shown with 2n.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: new sources opened; standard error recomputed
- sources_checked: 1.3.5.2. Confidence Limits for the Mean, definition of the confidence interval, sha256:29730923d203905a9a43748273cf792892562cb0f26fc7ce804f6c008a86b5e9 — https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm; Ahn and Fessler, Standard Errors of Mean, Variance, and Standard Deviation Estimators (2003), sections II.A and II.C, sha256:7fb5078a3d363483831fcd77e56fd000e8802af934e9e5cba9af75e41e848585 — https://web.eecs.umich.edu/~fessler/papers/files/tr/stderr.pdf
