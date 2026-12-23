---
target: Concepts/Mortality Risk.md
created: 2026-12-23
---

## [F-001] Wrong example of a policy hurt by longer lives
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T01:41Z/49b2
- date: 2026-12-23
- severity: major
- status: open
- locus: LICAT section, life and death supported business
- claim: The page said a policy with a low level premium at old ages and few lapses can be hurt by longer lives.
- evidence: A policy that pays only on death gains when lives are longer, since the claim comes later and more premiums are paid. OSFI, LICAT 2025, chapter 6, pp. 132–137, defines the test by whether lower mortality raises the net outflow. An endowment whose maturity value is much larger than its death benefit does meet it, and is now the example.
- source_rank: 1
- applied: true
- fingerprint: 6bd83428c16d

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
- sources_checked: OSFI, Life Insurance Capital Adequacy Test 2025, chapter 6, pp. 132–137, and p. 200, sha256:4953dacbdecc6e2b248447bfe65ebfef59788988c6cb02f905f12eabebd459f5 — https://www.osfi-bsif.gc.ca/sites/default/files/documents/2025-licat-guideline-ligne-directrice-tsav-en.pdf; Milliman, Diversification of longevity and mortality risk, March 2016, pp. 1–6, sha256:af493ebcb8b4546bfc32f769e94d558a8900066e813ae74185f950ad229106ba — https://media.milliman.com/v1/media/edge/images/millimaninc5660-milliman6442-prod27d5-0001/media/Milliman/importedfiles/uploadedFiles/insight/2016/Diversification-longevity-mortality-risk.pdf; SOA, ILA 201I curated past exam solutions, PDF pp. 238–241, sha256:87ff63d6c625116f400c5723d46c42ae0665fbd91af73b7d2131a631fd184cc4 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-201i-solutions.pdf
