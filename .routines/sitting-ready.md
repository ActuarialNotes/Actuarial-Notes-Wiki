---
title: Get an exam ready for its sitting
when: sitting start -28
runs: here
order: 2
---

Four weeks before exams are sat. `due` names the exams and the dates.

1. Its syllabus is the edition for this sitting (`python3 scripts/syllabus_watch.py --exam <wiki id>`, such as `fm-2`).
2. Its dates, format, length and fee in the study guide's info panel match the publisher's page.
3. Its open findings are closed, and its `stale` pages are first in line for the next fact check
   (`python3 scripts/verify_targets.py <its page or bank>`).
4. Use it as a reader would: start a quiz and a Practice Exam, open the formula sheet and a past paper.
5. Reader reports on its pages are answered, or first in today's report.

**Done when** each exam passes all five, or the report says what is left.
