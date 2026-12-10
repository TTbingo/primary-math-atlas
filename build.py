# -*- coding: utf-8 -*-
"""小学数学知识图谱 — 单文件 SPA 构建脚本（仅 Python 标准库）。

源码结构（src/ 为唯一真相源）：
    src/shell.head.html       <head> 起始 + <style>
    src/styles.css            CSS
    src/shell.body.html       </style> ... <script>
    src/data/points.json      94 篇知识点（原始 JSON 文本）
    src/data/media-svgs.json  114 张 SVG（原始 JSON 文本）
    src/app.js                渲染与交互逻辑（含 30 教具）
    src/shell.foot.html       </script></body></html>

用法：
    python build.py            构建 dist/index.html
    python build.py --check    校验数据完整性，不产出
    python build.py --out FILE 指定输出路径（默认 dist/index.html）

数据文件必须以原始 JSON 文本保存（不能反序列化再 dumps）：
精修版使用 <\\/span> 等非标准转义，重新序列化会改变字节。
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
DEFAULT_OUT = ROOT / "dist" / "index.html"


def read(rel):
    return (SRC / rel).read_text(encoding="utf-8", newline="\n")


def load_parts():
    parts = {
        "head": read("shell.head.html"),
        "css": read("styles.css"),
        "body": read("shell.body.html"),
        "points": read("data/points.json"),
        "media": read("data/media-svgs.json"),
        "app": read("app.js"),
        "foot": read("shell.foot.html"),
    }
    return parts


def _backslash_hits(obj, path=""):
    """找出正文中会原样显示的 LaTeX 反斜杠（SPA 不加载 KaTeX）。"""
    hits = []
    if isinstance(obj, dict):
        for k, v in obj.items():
            hits.extend(_backslash_hits(v, f"{path}.{k}"))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            hits.extend(_backslash_hits(v, f"{path}[{i}]"))
    elif isinstance(obj, str):
        for m in re.finditer(r"\\(.)", obj, re.S):
            hits.append((path, m.group(0)))
    return hits


def validate(parts):
    errors = []
    try:
        pts = json.loads(parts["points"])
    except Exception as e:
        errors.append(f"points.json 非法: {e}")
        pts = []
    for path, tok in _backslash_hits(pts, "points")[:20]:
        errors.append(f"正文残留 LaTeX 转义 {tok!r} @ {path}（SPA 无 KaTeX，反斜杠会原样显示）")
    try:
        med = json.loads(parts["media"])
    except Exception as e:
        errors.append(f"media-svgs.json 非法: {e}")
        med = {}
    if len(pts) != 94:
        errors.append(f"知识点应为 94 篇，实际 {len(pts)}")
    if len(med) != 114:
        errors.append(f"SVG 应为 114 张，实际 {len(med)}")
    ids = [p.get("id") for p in pts]
    if len(ids) != len(set(ids)):
        errors.append("知识点 id 有重复")
    if not parts["head"].rstrip().endswith("<style>"):
        errors.append("shell.head.html 必须以 <style> 结尾")
    if not parts["body"].rstrip().endswith("<script>"):
        errors.append("shell.body.html 必须以 <script> 结尾")
    if not parts["foot"].startswith("</script>"):
        errors.append("shell.foot.html 必须以 </script> 开头")
    return errors, len(pts), len(med)


def assemble(parts):
    # 精确复现原始单文件：各切片已含尾部换行，直接顺序拼接
    return (
        parts["head"]
        + parts["css"]
        + parts["body"]
        + "const POINTS = " + parts["points"] + ";\n"
        + "const MEDIA_SVGS = " + parts["media"] + ";\n"
        + parts["app"]
        + parts["foot"]
    )


def main():
    args = sys.argv[1:]
    check_only = "--check" in args
    out = DEFAULT_OUT
    if "--out" in args:
        i = args.index("--out")
        if i + 1 >= len(args):
            print("--out 缺少路径")
            return 2
        out = pathlib.Path(args[i + 1])

    parts = load_parts()
    errors, npts, nmed = validate(parts)
    if errors:
        print("校验失败：")
        for e in errors:
            print("  -", e)
        return 1
    print(f"校验通过：{npts} 篇知识点 / {nmed} 张 SVG")

    if check_only:
        return 0

    html = assemble(parts)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8", newline="\n")
    print(f"已构建：{out}（{len(html)} 字符 / {len(html.encode('utf-8'))} 字节）")
    return 0


if __name__ == "__main__":
    sys.exit(main())
