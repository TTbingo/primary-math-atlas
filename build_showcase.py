#!/usr/bin/env python3
"""由 design-demos/dir-2.html（用户选定方向二）定稿生成 showcase/index.html。
单文件自包含：产品截图 base64 内嵌；补齐滚动导航、可访问性、减少动画、打印规则。
"""
import base64
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "design-demos" / "dir-2.html"
SHOT = ROOT / "design-demos" / "assets" / "spa-home.png"
OUT = ROOT / "showcase" / "index.html"

html = SRC.read_text(encoding="utf-8")

# 0) 教具清单从源码 LAB_META 真实生成（30 套，按领域归组），避免手工清单与源码脱节
js = (ROOT / "src" / "app.js").read_text(encoding="utf-8")
meta_block = js.split("const LAB_META = {", 1)[1].split("\n};", 1)[0]
lab_rows = re.findall(r"\w+:\s*\{[^}]*?dom:\s*'(d\d)'[^}]*?title:\s*'([^']+)'", meta_block, re.S)
assert len(lab_rows) == 30, f"期望 30 套教具，实际 {len(lab_rows)}"
color = {"d1": "--d1", "d2": "--d2", "d3": "--d3", "d4": "--d4"}
lab_html = '<div class="labs">\n' + "\n".join(
    f'      <div class="lab"><i style="background:var({color[d]})"></i>{re.sub(r"^\S+\s", "", title)}</div>'
    for d, title in lab_rows
) + "\n    </div>"
html, n = re.subn(r'    <div class="labs">[\s\S]*?\n    </div>', lab_html, html, count=1)
assert n == 1, "未能定位 labs 清单区块"

# 1) 产品截图 base64 内嵌，零外部依赖
b64 = base64.b64encode(SHOT.read_bytes()).decode("ascii")
html = html.replace(
    '<img src="assets/spa-home.png" alt="应用真实界面">',
    f'<img src="data:image/png;base64,{b64}" alt="小学数学知识图谱应用真实界面：螺旋知识图谱与知识点详情">',
)

# 2) 打磨增强：滚动定位、焦点可见、打印、减少动画、图注换行
polish_css = """
/* ---- 定稿打磨（方向二）---- */
html{scroll-behavior:smooth;scroll-padding-top:24px}
aside nav a:focus-visible,.btn:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
aside .foot{color:#7A8CA3}
.shot .cap{overflow-wrap:anywhere}
.get h2{white-space:nowrap}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
@media print{
  body{background:#fff;color:#111}
  aside{display:none}
  .layout{display:block}
  main{padding:0;max-width:none}
  .btn{display:none}
  h1,h2,.dom .t strong,.get h2{color:#111!important}
  .v,.dom .t em{color:#222!important}
  .card,.shot,.dom,.lab,.get{break-inside:avoid;border-color:#bbb;background:#fff}
  .get{background:#fff}
  p,.lead,.sub,.d,.k,.cap,.logo-sub{color:#333!important}
}
"""
html = html.replace("</style>", polish_css + "</style>", 1)

# 3) 语义与外链安全
html = html.replace("<nav>", '<nav aria-label="展示页导航">', 1)
html = html.replace('target="_blank">', 'target="_blank" rel="noopener noreferrer">')

# 4) 侧栏高亮随滚动更新（状态反馈，Nielsen 启发式）
nav_js = """
<script>
(function(){
  var links=[].slice.call(document.querySelectorAll('aside nav a'));
  var targets=links.map(function(a){return document.querySelector(a.getAttribute('href'));}).filter(Boolean);
  if(!('IntersectionObserver' in window))return;
  var obs=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        var id='#'+e.target.id;
        links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')===id);});
      }
    });
  },{rootMargin:'-15% 0px -70% 0px'});
  targets.forEach(function(t){obs.observe(t);});
})();
</script>
"""
html = html.replace("</body>", nav_js + "</body>", 1)

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(html, encoding="utf-8")
print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")
