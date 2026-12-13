#!/usr/bin/env python3
"""
real_errors.py — the errors real readers hit, from GA4, for the bug-fix agent.

Every error the app captures is sent to GA4 as an `exception` event
(quiz/src/lib/errorMonitoring.ts, `gtagSink`). This lists them for the last
N days by page and browser, most frequent first, with each one's message when
GA4 can report it — that needs the event parameters `description` and `fatal`
registered as event-scoped custom dimensions (Admin → Custom definitions;
docs/analytics-and-monitoring.md). Until they are, the message column is
absent and the script says so.

GA4 is read the way scripts/usage_report reads it: through curl, so in a
Claude Code cloud session the proxy supplies the credentials; elsewhere set
GA_ACCESS_TOKEN. The property is the app's (BUG_SWEEP_GA_PROPERTY overrides).

Usage:
  python3 scripts/real_errors.py [--days 8] [--json]

Stdlib only. docs/bug-sweep.md.
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent / "usage_report"))
from api import ApiError, ga_report  # noqa: E402

PROPERTY = os.environ.get("BUG_SWEEP_GA_PROPERTY", "506926323")


def report(days: int, with_message: bool) -> list[list[str]]:
    dims = ["pagePath", "browser", "deviceCategory"]
    if with_message:
        dims = ["customEvent:description", "customEvent:fatal"] + dims
    return ga_report(PROPERTY, {
        "dateRanges": [{"startDate": f"{days}daysAgo", "endDate": "today"}],
        "dimensions": [{"name": d} for d in dims],
        "metrics": [{"name": "eventCount"}, {"name": "totalUsers"}],
        "dimensionFilter": {"filter": {"fieldName": "eventName", "stringFilter": {"value": "exception"}}},
        "orderBys": [{"metric": {"metricName": "eventCount"}, "desc": True}],
        "limit": 200,
    })


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--days", type=int, default=8)
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    with_message = True
    try:
        rows = report(args.days, True)
    except ApiError as e:
        if "customEvent:" not in str(e):
            print(f"GA4 could not be read: {e}", file=sys.stderr)
            return 2
        with_message = False
        rows = report(args.days, False)

    head = (["message", "fatal"] if with_message else []) + ["page", "browser", "device", "events", "users"]
    if args.json:
        print(json.dumps({"days": args.days, "messages": with_message, "rows": [dict(zip(head, r)) for r in rows]}, indent=2))
        return 0

    print(f"GA4 exception events, last {args.days} days: {sum(int(r[-2]) for r in rows)} events, {len(rows)} rows")
    if not with_message:
        print("No messages: register `description` and `fatal` as event-scoped custom dimensions in GA4 "
              "to see what each error was. Until then, reproduce from the page and browser.")
    print()
    print(" | ".join(head))
    for r in rows:
        print(" | ".join(r))
    return 0


if __name__ == "__main__":
    sys.exit(main())
