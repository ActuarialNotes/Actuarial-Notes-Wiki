---
target: comprehension-questions/exam-fm/fm-cq-201.md
created: 2027-01-02
---

## [F-001] The stem does not say the coupon rate is fixed
- entry_type: finding
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- severity: minor
- status: open
- locus: stem
- claim: "After a bond is issued, yield rates in the market rise. What happens to each coupon still to be paid?"
- evidence: The SEC bulletin on interest rate risk (PDF p.1) says that many bonds, not all, pay a fixed rate throughout their term. On a floating-rate bond the coupons would rise with market rates, which is option A. The answer given holds for a fixed-rate bond, the usual case on Exam FM.
- source_rank: 3
- proposed_action: Change the stem to: "After a fixed-rate bond is issued, yield rates in the market rise. What happens to each coupon still to be paid?"
- applied: true
- fingerprint: ac29db954930

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- resolves: F-001
- status: resolved
- note: Corrected on 2 January 2027. The question was then answered again without the key, and the answer matches.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2027-01-02T03:08Z/adea
- date: 2027-01-02
- status_set: verified
- confidence: high
- checks_run: answered without seeing the key: D, matches; effect of a rise in market rates compared; every line of the explanation checked; answered again after the correction without seeing the key: D, matches
- sources_checked: Business and Financial Mathematics (eCampusOntario), 7.1 Bond Terminology, Coupon Rate and Purchase Price entries, sha256:1884d4f6f12f71438703a746a786426ff10f191028fe6118d293a7da3376de9a — https://ecampusontario.pressbooks.pub/businessfinancialmath/chapter/7-1-bond-terminology/; U.S. SEC Investor Bulletin, Interest Rate Risk, Example 2, PDF p.3: the market rate rises and the coupon rate stays at 3%, sha256:d5b79cb39509094b353f59f92ad08c634a6336cbf75e7687dde1b1c038038d7b — https://www.sec.gov/files/ib_interestraterisk.pdf
- note: The cited sources support the correct answer. One issue with the wording was found and corrected in this check.
