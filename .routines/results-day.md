---
title: Show new pass rates
when: sitting results +1
runs: here
order: 2
---

The day after results are due. `due` names the exams. Only dates a publisher has printed are in the
calendar.

1. Are they out on the publisher's page? If not, record `blocked`, and it comes back in a week.
2. The app's pass rates are read live by `api/pass-rates.js`. Open the exam's study guide and check the new
   sitting is there and matches the publisher's figure.
3. If it isn't, fix the reader (`quiz/src/lib/passRateParser.test.ts` covers it). Never type a pass rate in.
4. Anyone who passed moves on: the next exam in the track has its dates and its page ready.

**Done when** the new figure is on the live page.
