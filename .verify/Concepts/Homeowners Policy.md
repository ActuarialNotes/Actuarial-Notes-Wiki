---
target: Concepts/Homeowners Policy.md
created: 2026-12-25
---

## [F-001] The IBC page doesn't say Canadian insurers don't use the HO forms
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- severity: minor
- status: open
- locus: Home insurance in Canada, first sentence
- claim: Canadian insurers sell home insurance under their own names for each level of cover, not under the HO forms above.
- evidence: The IBC page lists the levels of cover. It says nothing about the names insurers use or about the HO forms.
- source_rank: 1
- proposed_action: Cut the sentence. Start with: "The Insurance Bureau of Canada describes four levels of home insurance:"
- applied: false
- fingerprint: 00c06b74c821

## [F-002] The HO-3 trap card is in the Canadian section
- entry_type: finding
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- severity: nit
- status: open
- locus: Home insurance in Canada, last card
- claim: The card on open perils and contents follows the Canadian example.
- evidence: The card is about the HO-3 only, and its sixteen named perils are the HO-3's.
- source_rank: 1
- proposed_action: Move the card up, to the end of the section on the HO forms.
- applied: false
- fingerprint: e8fa53f68bf2

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-25T23:00Z/chkc2b
- date: 2026-12-25
- status_set: in_review
- checks_run: Only the section Home insurance in Canada was checked. The four levels, the optional covers, the liability part and the example agree with the IBC page. The first sentence has no source. The U.S. sections weren't checked.
- sources_checked: Insurance Bureau of Canada, Types of home insurance coverage, sha256:20fb464db37059f73dd56d4ef24cb7d9681a4990bd918c25b0cddf2a19397969 — https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage
