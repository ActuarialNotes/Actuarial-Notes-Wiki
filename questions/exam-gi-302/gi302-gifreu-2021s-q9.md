---
id: "gi302-gifreu-2021s-q9"
exam: "Exam GI-302"
originally_exam: "Exam GIFREU"
topic: "Risk-Based Capital"
learning_objective: "U.S. GI Financial Reporting and Financial Health Measurement"
difficulty: hard
type: multi-part
year: 2021
session: Spring
wiki_link:
  - Concepts/Risk-Based+Capital
  - Concepts/Annual+Statement+Schedules
points: 6
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-23
  last_checked_by: agent:validate-v1
  content_hash: sha256:7ef35d9f5ef6807f6837a74cbdd3fc7907b229e2bf64a8527a52a343287293ed
  sources:
    - "Exam GI 302 curated past exam questions, p. 34, sha256:f06567c5e9267b7fbd4cf14bfa13ddf6b1b9aa0fc78f3d577e54368f15965f8a — https://www.soa.org/globalassets/assets/files/edu/2026/fall/questions/2026-9-gi-302-questions.pdf"
    - "Exam GI 302 curated past exam solutions, pp. 51-52, sha256:fda169f00d395be1646554f4e52bd040cc5d8bdf48c1987823d44281288d96fc — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-solutions.pdf"
    - "Exam GI 302 curated solutions workbook, tab S21Q09, sha256:0f4adc46cb7d1784810315e5fd574613f1c653f2a7d6daa1ac0e4642d6e50b1d — https://www.soa.org/globalassets/assets/files/edu/2025/fall/questions-solutions/2025-11-gi-302-excel-solutions.xlsx"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-gi-302/gi302-gifreu-2021s-q9.md
---

[The SOA's case study for this sitting](https://www.soa.org/globalassets/assets/files/edu/2021/spring/case-study/gifreu.pdf)

You are reviewing the calculation of the Net Written Premium (NWP) risk charge included in R-Dan's NAIC RBC requirement for 2018.

You are given the NAIC RBC Basic NWP charge (in \$000), by line of business, for inclusion in R-Dan's 2018 NAIC RBC calculation as follows:

| Homeowners / Farmowners (H/F) | Private Passenger Auto Liability/ Medical (PPA) | Commercial Auto Liability (CAL) | Auto Physical Damage (APD) | Special Property (SP) |
|---|---|---|---|---|
| 24,883 | 32,212 | 23 | 0 | 74 |

## Part a (3 points)

Demonstrate that the NAIC RBC Basic NWP charge for PPA was correctly calculated.

### Explanation

| | | PPA | |
|---|---|---|---|
| A | Industry average L&LAE Ratio | 79.50% | from NAIC |
| B | Company average L&LAE Ratio | 90.77% | from Sched P |
| C | Company adjustment factor | 1.142 | B/A |
| D | Industry adverse L&LAE Ratio | 97.50% | from NAIC |
| E | Company adj. adverse L&LAE ratio | 104.41% | 0.5×D×(1.0+C) |
| F | Company U/W expense ratio | 16.16% | from U&I Exhibit |
| G | Investment income factor | 0.93 | from NAIC |
| H | Current year NWP | 242,900 | from U&I Exhibit |
| I | Basic NWP RBC charge | 32,212 | Maximum of 0 and [H×(E×G + F–1.0)] |

### Examiner Report

This question tests a candidate's knowledge of the NAIC Annual Statement and the NAIC RBC calculation using information from the GI FREU Case Study. This question required the candidate to use Excel. Data from the GI FREU Case Study was preloaded in Excel for the candidate to use in their solution. The model solution for this question in this document does not represent the actual model solution. It is for explanatory purposes only. Refer to the Excel solution file for an example of a full credit solution in Excel.

## Part b (1.5 points)

Calculate R-Dan's NAIC RBC NWP risk charge before the addition of the excess growth charge.

### Explanation

| | | H/F | PPA | CAL | APD | SP | TOTAL | |
|---|---|---|---|---|---|---|---|---|
| J | Current year NWP | 184,100 | 242,900 | 1,000 | 178,200 | 1,500 | 607,700 | from U&I Exhibit |
| K | Basic NWP RBC charge | 24,883 | 32,212 | 23 | 0 | 74 | 57,192 | given |
| L | Premium concentration | 30.3% | 40.0% | 0.2% | 29.3% | 0.2% | | using J |
| M | Premium concentration factor | | | | | | 81.99% | 70% + 30% × Max of L |
| N | NWP RBC charge before excess growth | | | | | | 46,892 | K × M |

## Part c (1.5 points)

You are given the following 3-year written premium growth rates for R-Dan: [NEED TO CORRECT AS PER ERRATA]

| | H/F | PPA | CAL | APD | SP |
|---|---|---|---|---|---|
| Gross | 24.8% | 4.8% | 10.1% | 6.5% | 0.0% |
| Net | 23.8% | 4.2% | 10.0% | 6.1% | 0.0% |

Calculate R-Dan's NAIC RBC NWP risk charge, $R_{5}$.

### Explanation

Solution changed as per the fifth edition errata.

| | | 2018 | 2017 | 2016 | 2015 | TOTAL | |
|---|---|---|---|---|---|---|---|
| O | Total Gross WP | 618,100 | 544,300 | 493,500 | 463,800 | | 5-Year Historical |
| P | Gross WP growth rate | 13.6% | 10.3% | 6.4% | | 10.1% | 3-Year Average |
| Q | Capped excess growth rate | | | | | 0.1% | min(15%, max(0%, P–10%)) |
| S | Excess growth charge WP | | | | | 117 | 22.5% × J × Q |
| T | NWP Risk Charge | | | | | 47,009 | S + N |
