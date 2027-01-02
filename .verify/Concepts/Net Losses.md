---
target: Concepts/Net Losses.md
created: 2026-10-31
---

## [F-001] 'Derived, not developed' contradicts Friedland
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- severity: major
- status: open
- locus: bullets, second bullet
- claim: Page says net 'should be derived, not developed': each component projected separately and net falls out of the subtraction.
- evidence: Friedland Ch. 14 p.330 (PDF 336): 'When required to estimate unpaid claims on a net of reinsurance basis, actuaries vary in their approach. Some actuaries analyze gross (i.e., direct and assumed) and ceded experience separately; others analyze gross and net experience separately. The choice ... may depend on data availability, characteristics of the gross versus ceded program, and also personal preferences of the actuary.' Ch. 3 p.34 (PDF 40) says the same and requires the implied net or ceded estimate to be reviewed for reasonableness.
- source_rank: 2
- proposed_action: Replace the rule with Friedland's two approaches and the reasonableness review; keep the caveat that a net triangle embeds historical reinsurance structures.
- applied: true
- fingerprint: c33968923463

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- resolves: F-001
- status: resolved
- note: Applied in this run: bullet now transcribes Friedland's two approaches (gross+ceded → net, or gross+net → ceded) and the reasonableness review.

## [F-002] Example says ceded and recoveries develop 'faster' than gross
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- severity: minor
- status: open
- locus: example 'Deriving Net Rather Than Developing It', closing paragraphs
- claim: Page says 'both the ceded layer and the recoveries develop faster than gross', and that the component approach is 'the difference between an 11% error and none'.
- evidence: The example's own CDFs (ceded 1.90, S&S 1.45, gross 1.35) mean ceded and S&S have MORE development to come, i.e. emerge more slowly than gross (rank 5, recomputed: the arithmetic 7,602,000 vs 8,451,000 is right). The 11% error comes from applying gross factors to net data, not from developing net per se: Friedland Ch. 14 pp.331-332 (PDF 337-338) treats a gross-and-net analysis with its own net factors as legitimate.
- source_rank: 5
- proposed_action: Change 'faster' to 'more slowly (larger CDFs)', and reframe the conclusion as the error of applying gross factors to net data rather than of developing net.
- applied: false
- fingerprint: 0bb107d368a6

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-10-31T13:28Z/eaf1
- date: 2026-10-31
- status_set: verified
- confidence: medium
- checks_run: definition and identities vs Friedland Ch. 3 Recoveries/Reinsurance and Ch. 14; net-vs-gross premium/claims checks vs Ch. 14 p.331; both examples recomputed (800,000; 7,602,000 vs 8,451,000)
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, 2010), Ch. 3 pp.33-34 (PDF pp.39-40); Ch. 14 pp.329-332 (PDF pp.335-338), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Major contradiction (derive-only rule) corrected to Friedland's wording. One minor wording finding in the second example left open: it needs rewording, which is authoring.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- resolves: F-002
- status: resolved
- note: The example is no longer on the page, and nothing there now says ceded claims or recoveries develop faster than gross.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:00Z/6066
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Net = gross - ceded and the check that net does not exceed gross compared with Friedland pp.34 and 331; net of salvage and subrogation, the ratio and the recoverable with pp.329-330; net analyzed or derived with pp.34 and 330; tail factor, development pattern and IBNR relationships and exceptions with pp.331-332 and footnotes 80-81; stop-loss as a last step with p.332 and Exhibit II Sheet 3. Recomputed $1,000,000, $850,000; $324,000, $10,476,000, $124,000; $3,000,000, $9,000,000; $4.4M, $4.0M, $0.4M.
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.33-34 (PDF pp.39-40); Ch.14 pp.329-332, footnotes 80-81, and Exhibits I and II (PDF pp.335-338, 346-350), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Whole page re-read after its rewrite; nothing wrong found, and one older finding closed. Medium: the examples are the page's own.

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:47Z/4016
- date: 2027-01-02
- status_set: verified
- confidence: medium
- checks_run: Check of the tidy only, by an agent that did not write it. Diff read: one paragraph split, no words changed. Opened Friedland pp.33-34 and 330-332: net equal to or less than gross, tail factors, net IBNR generally not above gross, stop-loss applied last, and the $4 million combined limit. They agree with the page. Not reopened: Friedland footnotes 80-81 and the exhibits. Unchanged claims stand on the earlier pass of 2027-01-02 (run 2027-01-02T03:00Z/6066).
- sources_checked: Friedland, Estimating Unpaid Claims Using Basic Techniques (CAS, Version 3, July 2010), Ch.3 pp.33-34 (PDF pp.39-40); Ch.14 pp.329-332, footnotes 80-81, and Exhibits I and II (PDF pp.335-338, 346-350), sha256:5e9830823346d2001d9bdcebecd0d0d399cac32a9a63d5cf021a6c7f03d50464 — https://www.casact.org/sites/default/files/2021-03/5_Friedland.pdf
- note: Only split since the earlier pass.
