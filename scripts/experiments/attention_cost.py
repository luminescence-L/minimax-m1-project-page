# -*- coding: utf-8 -*-
"""Illustrative cost simulation: softmax N^2 vs lightning N.

This is a classroom illustration, not a benchmark of the actual kernel.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
lens = [1024, 4096, 16384, 65536, 262144, 1048576]
softmax = [n * n for n in lens]
lightning = [n * 8 for n in lens]
data = {
    "simulated": True,
    "note": "示意模型：softmax ∝ N^2，lightning ∝ N（按演示比例缩放），非论文实测 FLOPs",
    "lengths": lens,
    "softmax": softmax,
    "lightning": lightning,
}
out = ROOT / "src" / "data" / "attention-cost.json"
out.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
print("wrote", out)
