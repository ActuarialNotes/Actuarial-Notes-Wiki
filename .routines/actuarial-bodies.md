---
title: Refresh the list of actuarial bodies
when: yearly 07-05
runs: here
order: 5
---

1. `python3 scripts/actuarial_bodies.py links`, and repair what fails from the body's own site.
2. Re-read the bodies nearest to being added (`screen`), and each `not_confirmed` note.
3. `build`, then `check`.

**Done when** `check` passes and the report says whether any body's answer to the four tests changed.
