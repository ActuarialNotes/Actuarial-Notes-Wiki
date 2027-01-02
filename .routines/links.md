---
title: Check outside links
when: quarterly 03-05
runs: session
order: 5
---

1. Every address in `quiz/src/data/` and in the `Available from` and Sources lines under `Resources/`.
   Ask politely: one request at a time to a host, and a browser's user agent.
2. A refusal (403, 429) isn't a broken link. Open those by hand before calling them dead.
3. For a dead one, find the document's new address on the publisher's own site. Never guess an address.
4. An edit to a resource page makes its fact check stale: `python3 scripts/verify_check.py --sync`, and
   list those pages for the next fact check.

**Done when** a pull request is open with the fixes, and what couldn't be found is listed.
