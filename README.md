# 小学数学知识图谱 · 经典应用题专项精修版

单文件互动图谱：按**四大模块**组织的 94 篇小学数学知识点、114 张原图、30 套互动教具，对应《义务教育数学课程标准（2022 年版）》。

- 应用（GitHub Pages）：<https://ttbingo.github.io/primary-math-atlas/>
- 项目展示页：<https://ttbingo.github.io/primary-math-atlas/showcase/>
- 应用（WorkBuddy，需分享码）：<https://primary-math-atlas.app.workbuddy.host/?sharecode=BYT4SQX5HE>
- 纯静态零依赖：断网双击 `dist/index.html` 即可完整浏览，无需服务器。

## 规模

| 维度 | 数量 |
|------|------|
| 知识点 | 94 篇（全量正文） |
| 原图 SVG | 114 张 |
| 互动教具 | 30 套 |
| 模块 | 4（数与代数 37 / 图形与几何 25 / 统计与概率 20 / 数学思考 12） |

主题划分参照《小升初数学知识点汇编（四大模块）》，正文结合课标 2022、人教版教材与《小学学霸笔记·数学》撰写。经典应用题专项为本次精修重点（新增火车过桥、流水行船、时钟追及、牛吃草等）。

## 三种看法

- **图谱视图**：节点按模块着色，可点选查看先修链与详情。
- **列表视图**：按模块/主题分块，适合逐条精读。
- **教具视图**：30 套互动教具按模块归组，边操作边理解。

## 快速开始

```bash
python build.py          # 由 src/ 构建 dist/index.html
python build.py --check  # 校验 94 篇 / 114 图完整性与 id 唯一性
```

`dist/index.html` 是 2.66 MB 单文件成品，直接双击用浏览器打开即可。

## 目录结构（src/ 为唯一真相源）

```
src/
  shell.head.html       <head> 起始 + <style>
  styles.css            CSS（Design Tokens / 8pt 网格 / WCAG AA）
  shell.body.html       </style> ... <script>
  data/
    points.json         94 篇知识点（原始 JSON 文本）
    media-svgs.json     114 张 SVG（原始 JSON 文本）
  app.js                渲染与交互逻辑（含 30 教具）
  shell.foot.html       </script></body></html>
build.py                单文件构建脚本（仅 Python 标准库）
build_legacy.py         旧多页面构建脚本（归档追溯）
content/ templates/ assets/ tools/   旧多页面体系（保留追溯，不再参与构建）
dist/index.html         构建产物（不入库，走 gh-pages 分支）
```

数据文件必须以**原始 JSON 文本**保存：精修版含 `<\/span>` 等非标准转义，反序列化再序列化会改变字节。

公式在数据中已预渲染成 `<span class="math-inline">` 等 HTML，页面不加载 KaTeX；正文**不得残留 LaTeX 反斜杠**（如 `25\%` 会原样显示）。`python build.py --check` 已加入硬拦截。

## 备份与发布

- `main` 分支：源码（`src/` 为唯一真相源，`dist/` 已忽略）
- `gh-pages` 分支：`dist/` 成品 + `showcase/` 展示页，GitHub Pages 从该分支根路径发布

更新 GitHub Pages 应用首页：

```bash
python build.py
git worktree add --detach /tmp/jma-primary-ghpages origin/gh-pages
cp dist/index.html /tmp/jma-primary-ghpages/index.html
cd /tmp/jma-primary-ghpages && git commit -am "site: 更新应用" && git push origin HEAD:gh-pages
```

更新 WorkBuddy 主站：发布目录固定为 `dist/`，appId `wbapp_kHGLrsiTw1074ukrOuud1h`，重新发布后链接不变（`domainPrefix=primary-math-atlas`，`entryHtml=index.html`）。裸链接返回 403，须带 `?sharecode=BYT4SQX5HE`。
