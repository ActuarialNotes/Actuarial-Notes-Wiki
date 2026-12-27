---
target: Concepts/Duty to Report.md
created: 2026-12-25
---

## [F-001] The matter must also require rectification
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: minor
- status: open
- locus: Definition; "The trigger"; last bullet but one of the trigger list
- claim: any matter that has material adverse effects on the financial condition of the insurer; [the four examples] all qualify
- evidence: Insurance Companies Act s. 369(1) covers matters that, in the actuary's opinion, have material adverse effects on the company's financial condition and require rectification. Both parts, and the actuary's opinion, decide it.
- source_rank: 1
- proposed_action: In the definition and under "The trigger", say "a matter that, in the actuary's opinion, has material adverse effects on the financial condition of the company and requires rectification". Replace "all qualify" with "can all qualify".
- applied: false
- fingerprint: 9efcfcb4711a

## [F-002] The rule for a replacement actuary is in the Act
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: minor
- status: open
- locus: "Resignation and the successor actuary", second paragraph
- claim: Under the Standards of Practice, an actuary asked to accept an appointment must communicate with the predecessor before accepting
- evidence: Section 364 requires the new actuary to request and receive the s. 363 statement before accepting. It allows acceptance if there is no reply within 15 days. An appointment that breaks the rule is void. A search of the CIA Standards of Practice found no such duty.
- source_rank: 1
- proposed_action: Replace with "A new actuary may not accept the appointment before requesting and receiving that statement, unless no reply comes within 15 days (s. 364). An appointment that breaks this rule is void."
- applied: false
- fingerprint: bac737f5a97b

## [F-003] Claims with no source
- entry_type: finding
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- severity: minor
- status: open
- locus: Example, fourth bullet; "Documentation"; the trap card
- claim: the Standards of Practice do not permit deferring it to the auditor; what the actuary documents; that the actuary must complete the escalation after resigning
- evidence: The page cites nothing for these claims. A search of the CIA Standards of Practice did not find the first.
- source_rank: 5
- proposed_action: Cite the Standards for each, or cut it. The Act puts the opinion on the actuary (s. 369(1)), which is enough for the example.
- applied: false
- fingerprint: 2681da7ef63b

## [C-001] Validation pass — in_review
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: in_review
- checks_run: The report to the officers, the copy to the directors at once, the step to OSFI, the notices and the statement of reasons match the Act, and so does the new figure. Three open findings cover the rest. The laws-lois.justice.gc.ca pages linked were read in the Department of Justice XML, since the site refused the checker.
- sources_checked: Insurance Companies Act (Canada), Department of Justice XML, ss. 357, 360(2), 363, 364, 369 and 370(2), sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml

## [F-001/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-001
- status: resolved
- note: Applied, or the claim was cut.

## [F-002/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-002
- status: resolved
- note: Applied, or the claim was cut.

## [F-003/R] Fix rechecked
- entry_type: resolution
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- resolves: F-003
- status: resolved
- note: Applied, or the claim was cut.

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-chk-6u-us
- date: 2026-12-25
- status_set: verified
- confidence: medium
- checks_run: Reread whole after the fixes, and every statement about the duty, the notices, the replacement actuary and the protection matches the Insurance Companies Act (ss. 357, 360, 363, 364, 369 and 370), read in the Department of Justice XML. The example applies s. 369 to invented figures. The laws-lois links returned 403 to the checker.
- sources_checked: Insurance Companies Act (Canada), Department of Justice XML, ss. 357, 360(2), 363, 364, 369 and 370(2), sha256:cbada01408adbdfa3a30b676e395f64f87ac7d5c9bd68ab7209b1eded9e077f1 — https://raw.githubusercontent.com/justicecanada/laws-lois-xml/main/eng/acts/I-11.8.xml
