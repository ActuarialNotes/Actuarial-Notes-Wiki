---
title: Regenerate reports and sync the record
when: weekly Sun
runs: here
order: 5
---

1. `python3 scripts/verify_check.py --sync`, then
   `python3 scripts/generate_validation_status.py` and `python3 scripts/generate_coverage_report.py`.
2. `python3 scripts/validate_content.py`, `python3 scripts/syllabus_lint.py` and
   `python3 scripts/publication_readiness.py --hold`. Fix what they name, or report it.
3. `python3 scripts/sync_reports.py --dry-run` lists the reader reports that readers chose to publish.
   Show the maintainer the exact text before `--commit` puts any of it in the public repository.

**Done when** the three checks pass and the two reports are current.
