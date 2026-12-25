---
id: "capstone-an-018"
exam: "Exam ACIA-CAPSTONE"
topic: "Unstructured Data"
learning_objective: "A5. Predictive analytics"
difficulty: easy
type: matching
bloom: understand
wiki_link:
  - Concepts/Unstructured+Data
  - Concepts/Structured+Data
answer: "1B 2C 3A 4C"
points: 2
verification:
  status: unverified
  confidence: null
  last_checked: null
  last_checked_by: null
  content_hash: sha256:b5446a257ed5a87d4d5edb5b9f7efc351dbd0e0d9d0928d57100e54190f58101
  sources: []
  open_findings: 0
  open_critical: 0
  log: .verify/questions/exam-acia-capstone/capstone-an-018.md
---

A disability insurer lists the data it could use to predict how long claimants will be off work. Match each source to its kind. An option may be used more than once or not at all.

## Items
1. Pharmacy transactions sent as XML messages, where each value has a tag naming it and the tags differ from one pharmacy to another
2. Doctors' reports, scanned and saved as image files
3. The payment ledger, with one row for each payment and columns for claim number, date and amount
4. Case managers' typed notes, kept in one column of the claim table

## Matches
- A) Structured
- B) Semi-structured
- C) Unstructured
- D) Not data until it has been collected in a survey

## Explanation

**Item 1: B.** The tags label each value, so a program can find it, but the messages don't share one fixed layout. They have to be parsed into columns before they form a table.

**Item 2: C.** A scan is an image of a page. Its words have to be read off the image, and the facts extracted from them, before a model can use either.

**Item 3: A.** Every record has the same fields, and each field holds one type of value.

**Item 4: C.** The claim table has fixed columns, but the notes are free text. Storing them in a column doesn't give their contents any structure.
