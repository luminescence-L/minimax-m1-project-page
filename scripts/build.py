# -*- coding: utf-8 -*-
"""Assemble src/template.html + sections into site/index.html and copy assets."""
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
SITE = ROOT / "site"

INCLUDE = re.compile(r"<!--\s*include:([^\s]+)\s*-->")


def render_template() -> str:
    html = (SRC / "template.html").read_text(encoding="utf-8")

    def repl(m):
        rel = m.group(1)
        path = ROOT / rel
        if not path.exists():
            raise FileNotFoundError(f"include not found: {rel}")
        return path.read_text(encoding="utf-8")

    return INCLUDE.sub(repl, html)


def main() -> None:
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True)
    (SITE / "index.html").write_text(render_template(), encoding="utf-8")
    for sub in ("styles", "js", "data", "assets", "images"):
        src = SRC / sub
        if src.exists():
            shutil.copytree(src, SITE / sub)
    print("built", SITE / "index.html")


if __name__ == "__main__":
    main()
