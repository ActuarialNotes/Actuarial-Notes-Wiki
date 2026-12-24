---
target: Concepts/Pension Fund Investment.md
created: 2026-12-23
---

## [F-001] Some cost methods do depend on the assets
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: major
- status: open
- locus: Interaction with the valuation, last paragraph
- claim: The cost method does not depend on the assets.
- evidence: ASOP No. 4, sections 2.1 and 2.17, says that under certain actuarial cost methods the accrued liability and the normal cost depend on the actuarial value of assets.
- source_rank: 2
- applied: true
- fingerprint: 6a6c8a29cd10

## [F-001/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-001
- status: resolved
- note: The paragraph now follows ASOP No. 4.

## [F-002] Asset mix called the quickest way to change risk
- entry_type: finding
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- severity: minor
- status: open
- locus: Managing sponsor risk
- claim: The asset mix is the quickest way for a sponsor to change its risk.
- evidence: No source says so, and the page on plan sponsor risk says a transfer to an insurer acts at once.
- source_rank: 4
- applied: true
- fingerprint: c862b11294bd

## [F-002/R] Correction applied
- entry_type: resolution
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- resolves: F-002
- status: resolved
- note: The sentence now says the asset mix changes the risk without changing the benefits.

## [C-001] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: every statement compared with the sources; worked figures recomputed in code; links and headings
- sources_checked: Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 41-46, 57-66 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458); CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 3-13 — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f); FASB Statement No. 87 (codified in ASC 715-30), para. 30 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d); Pension Risk Transfer (SOA, June 2021), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); Actuarial Standards Board, ASOP No. 4 (December 2021, Doc. No. 205), sections 2.1, 2.2 and 2.17 — https://www.actuarialstandardsboard.org/asops/asop-no-4-measuring-pension-obligations-and-determining-pension-plan-costs-or-contributions/ (sha256 de84ff776cafdcd9751f2830f02ed8d9dbad7b398951f79b1ec2cdd9446d299a); OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, going concern discount rate and section 2.8.1 (smoothing of assets) — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/preparation-actuarial-reports-defined-benefit-pension-plans (sha256 ab37298ddb2886b8b77cbb6f71e08c0975f45e92f1cc71b7b79407725c6b9b76)

## [C-002] Validation pass — verified
- entry_type: comment
- author: agent:validate-v1
- run_id: 2026-12-23T22:12Z/b56e
- date: 2026-12-23
- status_set: verified
- confidence: high
- checks_run: page re-read sentence by sentence against the sources; statements with no source cut or reworded; worked figures recomputed; links and headings
- sources_checked: Bailey & Richards, A Primer for Investment Trustees, 2nd ed. (CFA Institute Research Foundation, 2017), pp. 41-46, 57-66 — https://rpc.cfainstitute.org/-/media/documents/book/rf-publication/2017/rf-v2017-n3-1.pdf (sha256 25d9832b4f97159fa477583805deed4028fd85dd4103cff71b1e97877fab7458); CAPSA Guideline No. 7, Pension Plan Funding Policy, pp. 3-13 — https://www.capsa-acor.org/Documents/View/1846 (sha256 5927bba0abd82213c1d18b9f00e6e62f7b87c7f22dd3e08a15b6ce15462ea33f); FASB Statement No. 87 (codified in ASC 715-30), para. 30 — https://storage.fasb.org/fas87.pdf (sha256 35bde2a2b7adcf57dce79808360293746155e03c0a748bacfe360a901b56dc1d); Pension Risk Transfer (SOA, June 2021), pp. 5-15 — https://www.soa.org/globalassets/assets/files/resources/research-report/2021/2021-pension-risk-transfer.pdf (sha256 e414e083234a5d4af6211be0641dd8743d8300fe612c6f655ddfb0517e00d80f); Actuarial Standards Board, ASOP No. 4 (December 2021, Doc. No. 205), sections 2.1, 2.2 and 2.17 — https://www.actuarialstandardsboard.org/asops/asop-no-4-measuring-pension-obligations-and-determining-pension-plan-costs-or-contributions/ (sha256 de84ff776cafdcd9751f2830f02ed8d9dbad7b398951f79b1ec2cdd9446d299a); OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, going concern discount rate and section 2.8.1 (smoothing of assets) — https://www.osfi-bsif.gc.ca/en/supervision/pensions/administering-pension-plans/guidance-topic/preparation-actuarial-reports-defined-benefit-pension-plans (sha256 ab37298ddb2886b8b77cbb6f71e08c0975f45e92f1cc71b7b79407725c6b9b76); Pension Benefits Act, R.S.O. 1990, c. P.8 (consolidation from November 30, 2026), s. 22 — https://www.ontario.ca/laws/docs/90p08_e.doc (sha256 62ea1c41c5ce6c8a10ef94c938ce4b51ee6fd8860aa9c786c2444efba88a4751)
