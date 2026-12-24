---
id: "f3ret-an-039"
exam: "Exam F3RET"
topic: "Data Issues"
learning_objective: "ERM concept, framework, and process"
difficulty: hard
type: multi-part
bloom: analyze
wiki_link:
  - Concepts/Data+Issues
points: 7
verification:
  status: verified
  confidence: high
  last_checked: 2026-12-24
  last_checked_by: agent:validate-chk-f3ret2
  content_hash: sha256:30e5f01ec7f5ead533ebe743a6fa2097570a577e928f07054600b0ad332b2528
  sources:
    - "OSFI, Preparation of Actuarial Reports for Defined Benefit Pension Plans, section 2.5 Membership Data, pp. 10-12, sha256:666119c19415cf15724f6cbd8a8ad85ffac2f582a5025f786ba5e8751e6192cc — https://www.osfi-bsif.gc.ca/en/print/pdf/node/1432"
    - "CAPSA, Guideline No. 10, Guideline for Risk Management for Plan Administrators (9 September 2024), Appendix A, operational risk, sha256:21c72e83309f509d67aaea541378d7db5147d75f6354050615ad5a97f4a94b7a — https://www.capsa-acor.org/Documents/View/2101"
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-f3ret/f3ret-an-039.md
---

An actuary has received the member file for a pension plan's valuation. The last file had 1,250 active members. The employer reports 90 new members, 45 who left, 38 who retired and 4 who died since then.

## Part a (1.5 points)

Calculate the number of active members the new file should have.

### Answer

1253

### Explanation

$$1{,}250 + 90 - 45 - 38 - 4 = \mathbf{1{,}253}$$

## Part b (3 points)

The file has 1,262 active members. The actuary also finds the following:

(i) Nine members appear in both the active file and the pensioner file.

(ii) One full-time member has a salary of \$8,400, and was paid \$98,000 a year in the last file.

(iii) Twenty-five members have the same birth date, 1 January 1900.

For each, state the likely cause and how to treat it before the valuation.

### Explanation

- **(i)** They have probably retired and were never removed from the active file. They explain the whole difference of 9 in the count. The employer should confirm their retirement dates, and the actuary should then remove them from the active file. Otherwise the plan would count two pensions for each.
- **(ii)** The figure is probably a monthly salary. Twelve times \$8,400 is \$100,800, which is 2.9% above last year. The actuary should confirm this with the employer before correcting it, and look for other salaries entered by month.
- **(iii)** The date is a default that the system fills in when the birth date is missing. The actuary should ask for the dates. If they don't arrive in time, an average age for similar members can stand in, and the report should say so.

## Part c (2.5 points)

The plan's risk manager wants to use the same file to estimate how many members will retire early after a change to the plan. Explain why data that is good enough for the valuation may not be good enough for this.

### Explanation

Points to make:

- A valuation file is a picture on one date. The study needs the history of who could have retired and who did.
- An average age is acceptable for a small part of a total. It would hide the age pattern that the study is looking for.
- Data from before the change may say little about behaviour after it.

**Sample answer.** The valuation needs a sound total, and small errors in a few records don't change it much. The retirement study looks for a pattern by age and service, so an estimated birth date does more harm. The file also shows only today's members. The study needs several years of records on everyone who could have retired, including those who left, with the dates and the terms that applied to them. The past data also reflects the old terms, so the study should be tested against other plans that made a similar change, and followed with actual results.

Source: Actuarial Notes, *Data Issues*.
