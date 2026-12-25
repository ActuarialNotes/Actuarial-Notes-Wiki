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
