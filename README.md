# MiniMax-M1 — Project Page

A course project page for **MiniMax-M1: Scaling Test-Time Compute Efficiently with Lightning Attention** (arXiv:2506.13585, 2025-06-16).

- Paper: https://arxiv.org/abs/2506.13585
- Official code: https://github.com/MiniMax-AI/MiniMax-M1
- Project page: https://luminescence-L.github.io/minimax-m1-project-page/

## 小组分工

完整分工、参考的优秀 Project Page 和验收标准见 [`docs/tasks.md`](docs/tasks.md)；把这份文档（或对应成员的任务卡）交给 AI，即可按它实现自己的文件。

| 成员 | 负责板块 | 主要文件 |
|---|---|---|
| 组长 | Hero、Motivation、主视觉/切换动画、页面骨架、构建、合并 PR 与部署 | `src/sections/hero.html`, `motivation.html`, `src/template.html`, `scripts/build.py`, `src/styles/base.css` |
| A | 方法：混合注意力（7+1 堆叠播放动画、两张自绘示意图） | `src/sections/method-attention.html`, `src/js/method-anim.js`, `src/styles/method.css` |
| B | CISPO 算法 + 交互演示（公式卡片、GRPO/CISPO 切换、滑块） | `src/sections/cispo.html`, `src/js/cispo-demo.js`, `src/data/cispo-demo.json` |
| C | 实验结果对比（benchmark 切换柱状图、数据表、成本卡片） | `src/sections/experiments.html`, `src/js/bench-chart.js`, `src/data/paper-results.json` |
| D | 40K/80K 预算切换、RL 流程动画、局限与讨论 | `src/sections/interactive.html`, `src/sections/limitations.html`, `src/js/budget-demo.js` |

## 协作流程（分支 + PR）

1. 每人从 main 拉自己的分支：`feat/A-method`、`feat/B-cispo`、`feat/C-experiments`、`feat/D-interactive`、`feat/scaffold`（组长）。
2. 只提交自己任务卡列出的文件；`src/template.html`、`scripts/build.py`、`docs/index.html`、`README.md` 由组长维护。
3. 在 GitHub 上开 PR（标题如 `[A] method-attention`），写清改动和验收结果；组长检查、运行 `python scripts/build.py` 后合并到 main，GitHub Pages 自动更新。
4. 不会用本地 Git 的成员可以在 GitHub 网页上新建分支、编辑文件后提交 PR，或把 AI 输出发给组长代为提交。

### 交给 AI 前必须遵守

- 先读仓库里的 `src/template.html` 和 `src/styles/base.css`；拿不到就先向组长要；
- 无法访问 arXiv:2506.13585 或看不到 Table 2 数据时，停下来索要资料，禁止编造数字和公式；
- 一次输出一个完整文件，避免截断；
- 输出前自查：section id 正确、无外链库、375px 不横向溢出、数字有出处。

## 目录

```
src/          页面片段、样式、脚本、数据、资源
scripts/      构建脚本与小实验
docs/         构建产物（index.html、styles/、js/、data/）以及分工、提示词记录等文档；GitHub Pages 从这里部署
```

## 构建

```
python scripts/build.py
```

构建完成后直接打开 `docs/index.html`，或本地起一个静态服务器：

```
python -m http.server 8000 -d docs
```

然后在浏览器访问 http://localhost:8000 。

## 数据来源

页面中的论文数字均来自 arXiv:2506.13585v1；模拟数据在页面与 JSON 中标注 `simulated: true`。
