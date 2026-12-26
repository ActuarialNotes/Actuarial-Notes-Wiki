---
target: Concepts/Insurance Market Stakeholder.md
created: 2026-12-24
---

## [F-001] Most of the table of needs has no source
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- severity: minor
- status: open
- locus: The table of stakeholders
- claim: What each stakeholder needs and brings
- evidence: The SOA's solutions support the parts played by marketing, administration and actuarial staff. No source was found for the rest of the table, though nothing in it was found to be wrong.
- proposed_action: Cite a source on product teams and their members.
- applied: false
- fingerprint: 2ce44117c840

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:31Z/88ef
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: every worked example recomputed in code; formulas derived; statements read against the sources listed
- sources_checked: SOA ILA 101 curated past exam solutions, PDF pp. 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf

## [F-002] No source for the conflict over policy wording
- entry_type: finding
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- severity: minor
- status: open
- locus: Where their needs conflict, last row
- claim: Marketing wants the policy wording short and claims wants every condition defined
- evidence: None of the sources the page cites, nor any other opened, says this.
- proposed_action: Row removed.
- applied: true
- fingerprint: 230dd71ad164

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-002
- status: resolved
- note: Removed; nothing was written in its place beyond the join.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- status_set: verified
- confidence: medium
- checks_run: Each row read against its source. Commission: producers are less motivated by lower commissions (SOA) and depend on first-year commissions (CIA Q8). Investments: asset matching, investment yield and strategy in the SOA solutions. The unsourced row on policy wording was removed and no text was written.
- sources_checked: CCIR and CISRO, Conduct of Insurance Business and Fair Treatment of Customers (Sept 2018), section 6, sha256:c159de11ed745b075d549149c109df4c0402ca854a4eb30ec621019b4778c2ea — https://www.ccir-ccrra.org/Documents/View/3450; SOA ILA 201-I solutions, November 2025, Q3(a), p. 12, sha256:64ba84bebd9825bb528b2c49a3c37ff3ffc0a2adc9ef02e8f28c158926adda2e — https://www.soa.org/globalassets/assets/files/edu/2026/spring/solutions/2025-11-ila201i-solutions.pdf; SOA ILA 101 curated past exam solutions, PDF pp. 85-86, 95-96, 142, 294-295, sha256:c4d45189e71a1478fc7b9872e9aba111f3ddec65abd5d5389aacaf9081ea0081 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-ila-101-solutions.pdf; Dochney, It Takes a Village (SOA NewsDirect, May 2023), whole article, sha256:953482d7101acddd580f11cb317850dc721c1d2c2acc3f9343e4c2f79e920ede — https://www.soa.org/sections/marketing-distribution/marketing-distribution-newsletter/2023/may/nd-2023-05-dochney/; Capgemini, Rethinking innovation for modern consumers, points 1-5, sha256:ee60e83894816079509c98a1228bab9362d533cc6845a4078d60d7b67ac6d02b — https://www.capgemini.com/ca-en/insights/research-library/rethinking-innovation-for-modern-consumers/; CIA Exam F2ILA Fall 2025 sample solutions, Q8, sha256:880fdf7f68e116e903e03025c6ffc58b937155f5310fc7c8c083eab9604e44dc — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=839029&fid=839030#member=226097/Fall%202025%20F2ILA%20Exam%20Sample%20Solutions_clean.pdf

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f2ila
- run_id: 2026-12-24T03:50Z/ea40
- date: 2026-12-24
- resolves: F-001
- status: resolved
- note: The rows now rest on sources that state them: the CCIR and CISRO guidance, the SOA's ILA 201-I and ILA 101 solutions, and the SOA and Capgemini articles on product teams.
