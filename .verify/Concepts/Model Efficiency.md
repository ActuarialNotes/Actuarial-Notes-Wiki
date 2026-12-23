---
target: Concepts/Model Efficiency.md
created: 2026-12-23
---

## [F-001] Random sampling described the wrong way round
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: minor
- status: open
- locus: inforce compression section, last paragraph
- claim: The page described a random sample of policies for each scenario.
- evidence: SOA, CP 312 solutions, March 2026, question 4 part b: in random sampling a different sample of scenarios is chosen for each policy. The paragraph now says that.
- source_rank: 1
- applied: true
- fingerprint: c76aec18cb33

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: Fixed on the page from the source named in the finding.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: Every statement and formula compared with the sources; every worked figure recomputed; objective and concept tags read against the text.
- sources_checked: SOA Research Institute, Predictive Analytics and Machine Learning: Practical Applications for Actuarial Modeling (Nested Stochastic), May 2023, pp. 44–49, sha256:d8896a39b78415cbcd94c211452487b30bb5271daead2905c6ba5a80d3c3cac1 — https://www.soa.org/globalassets/assets/files/resources/research-report/2023/predictive-analytics-and-machine-learning.pdf; Institute and Faculty of Actuaries, Heavy Models, Light Models and Proxy Models, February 2014, pp. 7–11 and 31–34, sha256:6d76d4f5a90382b49a35135e49c65d9366f41958572734450c663a74465b0bdc — https://www.actuaries.org.uk/system/files/documents/pdf/proxy-models-working-party-paper-240214.pdf; SOA, CP 312 solutions, November 2025, p. 14, sha256:21649ddbca50579bdde867bd8c678f18abf9bd2076609567fc1aa03f06c7f191 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-cp312-solutions.pdf; SOA, CP 312 solutions, March 2026, pp. 15–19, sha256:273e884f22a8c7569969298a8f0a39154b224356224e2fc9940c7efc5ad5a772 — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2026-03-cp312-solution.pdf; SOA, CP 312 curated past exam solutions, PDF pp. 8–10 and 43–47, sha256:dd6974f1322d3433c20d48deaae9d8aaa57ff926c2c6b727ee7aba707db9fa7c — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-cp-312-solutions.pdf
