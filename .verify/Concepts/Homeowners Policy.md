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

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T00:30Z/chkc2c
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The unsupported sentence is gone. The section now opens with what the Insurance Bureau of Canada describes.

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T00:30Z/chkc2c
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The trap card is now under The HO forms, beside the HO-3 it describes.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T00:30Z/chkc2c
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The HO-3's coverages, perils, exclusions, conditions and liability terms were read against the form's pages 3 to 22, the other forms against the NAIC report, and the Canadian levels against the Insurance Bureau of Canada's page. All three worked examples were calculated again.
- sources_checked: Insurance Services Office, Homeowners 3 – Special Form, HO 00 03 05 11 (copy on Munich Re's site), sha256:327bfafeb851d314170233bed729ffddc9a4dec97a8cfe089bf73f2611bf2685 — https://www.munichre.com/content/dam/munichre/mram/content-pieces/pdfs/binding-autorities-clauses/high-value-homes/HO-00-03-05-11-Homeowners-3_Special-form.pdf; National Association of Insurance Commissioners, Homeowners Insurance Report: Data for 2023 (2026), printed pp. 3 and 4, sha256:b157866e6656e17041416665557867f4effe77b7b124656a747d2833ea9f4739 — https://content.naic.org/sites/default/files/publication-hmr-zu-homeowners-report.pdf; Insurance Bureau of Canada, Types of home insurance coverage, sha256:20fb464db37059f73dd56d4ef24cb7d9681a4990bd918c25b0cddf2a19397969 — https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-cap-c2b
- run_id: 2026-12-26T01:00Z/chkc2d
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: Only the HO-3 link in Sources changed since the last check. It now opens the Nevada Division of Insurance's copy, which the Division's list of policy forms links to. All 24 pages have the same words as the copy the page was checked against, so its facts and page numbers stand.
- sources_checked: Insurance Services Office, Homeowners 3 – Special Form, HO 00 03 05 11 (Nevada Division of Insurance's copy), sha256:b9d12f77739341d9d8a77b32c8d23746f0cf1bf277e7f7a882ea6daa7b287f9f — https://doi.nv.gov/uploadedFiles/doinvgov/_public-documents/Consumers/Home/American_Family/Homesite_HO_00_03_05_11.pdf; National Association of Insurance Commissioners, Homeowners Insurance Report: Data for 2023 (2026), printed pp. 3 and 4, sha256:b157866e6656e17041416665557867f4effe77b7b124656a747d2833ea9f4739 — https://content.naic.org/sites/default/files/publication-hmr-zu-homeowners-report.pdf; Insurance Bureau of Canada, Types of home insurance coverage, sha256:20fb464db37059f73dd56d4ef24cb7d9681a4990bd918c25b0cddf2a19397969 — https://www.ibc.ca/insurance-basics/home/types-of-home-insurance-coverage
