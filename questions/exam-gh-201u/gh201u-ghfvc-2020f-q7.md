---
id: "gh201u-ghfvc-2020f-q7"
exam: "Exam GH-201U"
originally_exam: "Exam GHFVC"
topic: "Rate Filing"
learning_objective: "Government Programs"
difficulty: medium
type: multi-part
year: 2020
session: Fall
wiki_link:
  - Concepts/Rate+Filing
  - Concepts/Data+Quality
  - Concepts/Medicare
points: 5
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:f70bef6ad3462d7948217a6c3ad80f068322e76a320d6fc7725392a3feb7b6b8
  sources:
    - "Exam GH 201-U curated past exam questions, p. 129, sha256:f8e94b763e54b83572dc9e11c67688d7c23965441606e61a7948b5c19726cae8 — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gh-201u-questions.pdf"
    - "Exam GH 201-U curated past exam solutions, pp. 184-185, sha256:203daae6937e9861a305fb30bd68ea6d52d8655cecdcd52c69d2417bdb7ebf00 — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gh-201u-solutions.pdf"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gh-201u/gh201u-ghfvc-2020f-q7.md
---

You are assisting the certifying actuary in data preparation in support of your company's Medicare Advantage bid submissions.

## Part a (3 points)

Explain potential areas of concern related to data quality that are internal to your company's claims adjudication process.

### Explanation

Does the data contain the required elements?

- Missing information – certain benefits may not have claims data at a member level detail, or didn't track encounter data associated with capitated services
- Aggregate data – some claims data may lack sufficient detail to allocate to specific service categories as outlined in the BPT
- Integration of benefits – related to dual eligibles, need to be able to segregate the two benefits and use only the subset used by Medicare-Medicare vs. non-Medicare covered benefits – some service categories include services that are covered under traditional Medicare vs. only supplemental benefits
- Incomplete data – claims lags impact completion, also impact of vendor changes or contract changes
- Eligibility – member claim records need to have a consistent eligibility record; 2021 bids now allow for ESRD enrollment so corresponding data needs to be included
- Utilization considerations – verify that the correct unit definitions are being used to measure a particular service.
- Paid amounts – ensure all the appropriate financial fields are being used
- BPT and PBP classification – ensure claims data correctly correspond to the appropriate BPT and PBP categories (e.g., crosswalk table)

Is claims experience consistent with benefit parameters and provider contracts?

- Capitated arrangements – need to validate that the vendor is receiving the correct PMPM amounts and they are covering services consistent with the PBP definition
- Member cost sharing – need to confirm that vendors and providers are charging cost sharing consistently with the PBP and CMS rules; need to ensure negotiated reimbursement rates are in compliance with CMS
- Benefit coverage – confirm and vendors are providing beneficiaries with the correct coverage for each of their plans and correctly adjudicated

Is claims experience reasonable compared to internal expectations?

Examples of actual-to-expected comparisons include:

- Financial results
- Adjudication or contracting issues
- Impact of care management
- Should monitor A/E throughout the year as well as at year end

### Examiner Report

Candidates did well identifying data quality issues related to data elements and completeness but often excluded issues related to benefit parameters and provider contracts. Common mistakes were mixing up internal vs external concerns and only including information from ASOP #23 Data Quality. Several candidates explained bid pricing considerations rather than concerns related to data quality.

Candidates were given credit for explaining elements in any category. Most answers focused on required data elements.

## Part b (2 points)

Explain potential areas of concern related to data quality that are external to your company's claims adjudication process.

### Explanation

Is the experience reasonable given external benchmarks?

- Need to compare claims experience to both the expected results and external benchmarks
- Elements include geographic area, covered benefits, risk scores and levels of utilization management

Is claims experience being prepared to comply with CMS requirements for bid pricing?

- Non-benefit expenses – need to be consistent with CMS guidance on what qualifies as medical claims expense vs. non-benefit expense
- Capitation encounters – encounter data needs to incorporated into the BPT; if accurate data is unavailable this needs to be disclosed as a deficiency and a develop corrective action plan
- Global payment allocation – related to capitation or risk-sharing arrangements. Need to allocate appropriately to the net cost of services on Worksheet 1

### Examiner Report

Candidates did well identifying concerns related to benchmarks and population risk.
