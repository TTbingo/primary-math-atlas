#!/usr/bin/env python3
"""从 src/app.js 的 LAB_META 提取 30 套教具的标题与领域归属，用于核对展示页清单。"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
js = (ROOT / "src" / "app.js").read_text(encoding="utf-8")

block = js.split("const LAB_META = {", 1)[1].split("\n};", 1)[0]
pat = re.compile(r"(\w+):\s*\{[^}]*?dom:\s*'(d\d)'[^}]*?title:\s*'([^']+)'", re.S)
rows = pat.findall(block)

from collections import Counter
cnt = Counter(d for _, d, _ in rows)
print(f"total labs: {len(rows)}")
print("dom distribution:", dict(sorted(cnt.items())))
for k, d, title in rows:
    clean = re.sub(r"^\S+\s", "", title)  # 去掉开头 emoji
    print(f"  [{d}] {clean}")
