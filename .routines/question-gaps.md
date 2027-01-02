---
title: Write questions for concepts with none
when: weekly Wed
runs: session
order: 4
---

1. `python3 scripts/generate_coverage_report.py`, then read `Concepts Without Review Questions.md`.
   Take one exam, the nearest to `ready` (`python3 scripts/publication_readiness.py --body all`), and at
   most five of its concepts.
2. First look for a question that tests the concept already and only lacks the tag.
3. Otherwise write them with the `question-writer` skill. Another agent, one that didn't write them,
   solves each one from the stem alone before it is kept.
4. `python3 scripts/validate_content.py`, and regenerate the coverage report.

**Done when** a pull request is open with the questions for the maintainer to read. Nothing written by
Claude alone is published without that.
