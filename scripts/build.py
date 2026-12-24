# -*- coding: utf-8 -*-
"""Assemble src/template.html + sections into docs/index.html (GitHub Pages /docs)."""
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
SITE = ROOT / "docs"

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
    SITE.mkdir(exist_ok=True)
    for sub in ("styles", "js", "data", "assets", "images"):
        dst = SITE / sub
        if dst.exists():
            shutil.rmtree(dst)
        src = SRC / sub
        if src.exists():
            shutil.copytree(src, dst)
    (SITE / "index.html").write_text(render_template(), encoding="utf-8")
    print("built", SITE / "index.html")


if __name__ == "__main__":
    main()
