---
title: Check for new syllabi
when: weekly Mon
runs: here
order: 2
---

1. `python3 scripts/syllabus_watch.py --json <scratch>/syllabi.json --keep <scratch>/syllabi`.
   It takes about a minute and covers the SOA, the CAS and the CIA.
2. For each exam that reads `newer` or `reposted`, compare the new document with the page
   (`docs/syllabus-pipeline.md`, *Is each page still on the current syllabus?*).
   - Nothing changed but a date: add its sha256 to `.syllabus/seen.json` with what was compared.
   - Something changed: follow *Re-running for a new sitting* there, then add the edition to
     `quiz/src/data/syllabusVintages.ts` with the readings added and dropped.
3. `unreachable` twice running, or `not-linked`: open the body's page and find out why.
4. APC, FAC and COP publish no document. Read their web pages by eye.

**Done when** the script exits 0, or each exam it still names is in the report with the reason.
Say which readings or objectives changed: readers' study plans follow them.
