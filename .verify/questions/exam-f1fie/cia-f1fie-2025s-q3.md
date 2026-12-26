---
target: questions/exam-f1fie/cia-f1fie-2025s-q3.md
created: 2026-12-25
---

## [F-001] Two more points in the participant's answer are one-sided
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c, answer items 2 and 3
- claim: Dynamic hedging costs more than static hedging and offers far more protection because it is rebalanced as often as possible.
- evidence: Nalholm and Poulsen (University of Copenhagen, 2005) tested both on barrier options under several models. Hedges that use plain vanilla options were considerably better than the usual delta hedges, though more sensitive to the choice of model. More frequent trading does not by itself protect more. The options in a static hedge also have to be paid for at the start.
- source_rank: 3
- proposed_action: Add a second point to the note under the answer, citing the paper.
- applied: false
- fingerprint: a8c3dddfbafc

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-25T20:48Z/fadf
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: The question and sample answers were compared with the CIA's paper and sample solutions. Every calculation was reworked in code. The note under part c is correct.
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.6; sample solutions p.7, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022; Nalholm and Poulsen, Static Replication and Model Risk: Razor's Edge or Trader's Hedge? (2005), abstract and introduction, sha256:c1da900f1fcec3d001c9ee5b5fb7e8c6b3c5bacf5d43bfc52450c365f8cef9b2 — https://www.economics.ku.dk/research/workingpapers/centerpapers/fru-wp/archive/2005_02.pdf

## [F-002] More frequent rebalancing does improve a delta hedge
- entry_type: finding
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c, second point of the note
- claim: Rebalancing more often doesn't by itself give more protection.
- evidence: The paper linked in the same point says that a large part of the error of a delta hedge comes from trading at separate dates (section 3.1). Trading more often therefore reduces the error, before trading costs. What the paper supports is that a delta hedge can still do worse than one built from options.
- source_rank: 1
- proposed_action: Replace the clause: rebalancing more often reduces the error of a delta hedge but raises trading costs, and it still leaves the risks the hedge does not cover, such as jumps and volatility.
- applied: false
- fingerprint: 5276f1f3bf70

## [F-001/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: The second point is there. The paper's abstract supports what is said about hedges built from options, and the copy is the university's own. One clause goes too far and has a finding of its own.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:01Z/1ccb
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: second point of the note read against the paper; one clause has an open minor finding
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.6; sample solutions p.7, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022; Nalholm and Poulsen, Static Replication and Model Risk: Razor's Edge or Trader's Hedge? (2005), abstract and introduction, sha256:c1da900f1fcec3d001c9ee5b5fb7e8c6b3c5bacf5d43bfc52450c365f8cef9b2 — https://www.economics.ku.dk/research/workingpapers/centerpapers/fru-wp/archive/2005_02.pdf

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-chk-f1fie-d
- run_id: 2026-12-25T21:02Z/1aae
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: The clause now says that rebalancing more often follows the exposure more closely but adds trading costs. That agrees with section 3.1 of the paper, where discrete trading is a source of hedge error.

## [F-003] The hedge in this question already covers changes in volatility
- entry_type: finding
- author: agent:validate-chk-f1fie-d
- run_id: 2026-12-25T21:02Z/1aae
- date: 2026-12-25
- severity: minor
- status: open
- locus: part c, second point of the note
- claim: Rebalancing leaves risks the hedge doesn't cover, such as jumps and changes in volatility.
- evidence: Part c is about a dynamic hedge for delta, rho and vega. Vega is the exposure to changes in volatility, so this hedge covers them, at least for small changes. The example fits a hedge of delta alone. Jumps are a right example.
- source_rank: 1
- proposed_action: Write 'such as jumps', or 'such as jumps and, if only delta is hedged, changes in volatility'.
- applied: false
- fingerprint: 22b3f328f292

## [C-003] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-d
- run_id: 2026-12-25T21:02Z/1aae
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: second point of the note read against the paper, the question and the participant's answer; one example has an open minor finding
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.6; sample solutions p.7, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022; Nalholm and Poulsen, Static Replication and Model Risk: Razor's Edge or Trader's Hedge? (2005), abstract and sections 1, 3.1 and 4, sha256:c1da900f1fcec3d001c9ee5b5fb7e8c6b3c5bacf5d43bfc52450c365f8cef9b2 — https://www.economics.ku.dk/research/workingpapers/centerpapers/fru-wp/archive/2005_02.pdf

## [F-003/R] Correction checked
- entry_type: resolution
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:03Z/f218
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Changes in volatility is gone from the list. Jumps stay, and hedging delta, rho and vega does not cover them.

## [C-004] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-f1fie-c
- run_id: 2026-12-25T21:03Z/f218
- date: 2026-12-25
- status_set: verified
- confidence: high
- checks_run: the changed sentence read against part c, which hedges delta, rho and vega
- sources_checked: CIA, Exam F1FIE, Spring 2025: exam paper p.6; sample solutions p.7, sha256:dde2407670398a7e80efb8021b603402c811a95526756b8de17d89c1386d4c75 — https://www.cia-ica.ca/app/themes/wicket/custom/dl_file.php?p=850021&fid=850022; Nalholm and Poulsen, Static Replication and Model Risk: Razor's Edge or Trader's Hedge? (2005), abstract and sections 1, 3.1 and 4, sha256:c1da900f1fcec3d001c9ee5b5fb7e8c6b3c5bacf5d43bfc52450c365f8cef9b2 — https://www.economics.ku.dk/research/workingpapers/centerpapers/fru-wp/archive/2005_02.pdf
