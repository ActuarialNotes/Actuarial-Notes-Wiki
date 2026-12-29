"""Check that choreography left every finished picture as it was.

    python3 scripts/figures/mass_still.py --write BASE          # before: save the stills
    python3 scripts/figures/mass_still.py BASE [module ...]     # after: compare

A still is a figure drawn with its motion off: the markup alone. Setting out a
figure's steps (`phase`, `together`, `motion`, `emph`, `beat`) must not change
it, so a builder's still after the work is byte for byte its still before.
Prints each figure that changed and exits non-zero if one did.
"""
from __future__ import annotations

import importlib
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))

from mass_kit import MASS  # noqa: E402
from mass_render import slug  # noqa: E402


def main() -> int:
    args = sys.argv[1:]
    write = args[:1] == ["--write"]
    if write:
        args = args[1:]
    base = Path(args[0])
    mods = args[1:] or sorted(
        p.stem for p in HERE.glob("mass_*.py")
        if p.stem not in ("mass_kit", "mass_render", "mass_still"))
    for m in mods:
        importlib.import_module(m)
    if write:
        base.mkdir(parents=True, exist_ok=True)
    changed = 0
    for spec in MASS:
        fig = spec.build()
        fig.animate = False
        fig.alt = spec.alt
        path = base / f"{slug(spec.concept)}.svg"
        if write:
            path.write_text(fig.svg(), encoding="utf-8")
        elif not path.exists() or path.read_text(encoding="utf-8") != fig.svg():
            print(f"{spec.concept}: the finished picture changed"); changed += 1
    print(f"{len(MASS)} figure(s) {'saved' if write else 'compared'}, {changed} changed")
    return 1 if changed else 0


if __name__ == "__main__":
    raise SystemExit(main())
