# MiniMax-M1 — Project Page

A course project page for **MiniMax-M1: Scaling Test-Time Compute Efficiently with Lightning Attention** (arXiv:2506.13585, 2025-06-16).

- Paper: https://arxiv.org/abs/2506.13585
- Official code: https://github.com/MiniMax-AI/MiniMax-M1
- Project page: https://luminescence-L.github.io/minimax-m1-project-page/

## 小组分工

| 成员 | 负责板块 | 主要文件 |
|---|---|---|
| 组长 | Hero、Motivation、页面骨架、构建与部署 | `src/template.html`, `scripts/build.py`, `src/styles/base.css` |
| A | 方法：混合注意力 | `src/sections/method-attention.html`, `src/assets/method/` |
| B | CISPO 算法与交互 | `src/sections/cispo.html`, `src/js/cispo-demo.js` |
| C | 实验结果与注意力开销小实验 | `src/sections/experiments.html`, `scripts/experiments/attention_cost.py` |
| D | 预算切换交互、局限与讨论 | `src/sections/interactive.html`, `src/sections/limitations.html` |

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
