# 任务清单（初稿）

## 目标
为 MiniMax-M1（arXiv:2506.13585）搭建内容完整、可展示的 Project Page，避免直接搬运论文原文。

## 文件归属
- 组长：`src/template.html`、`src/sections/hero.html`、`src/sections/motivation.html`、`src/styles/base.css`、`src/styles/hero.css`、`src/styles/motivation.css`、`scripts/build.py`、`README.md`、`docs/`
- 组员 A：`src/sections/method-attention.html`、`src/styles/method.css`、`src/assets/method/`
- 组员 B：`src/sections/cispo.html`、`src/styles/cispo.css`、`src/js/cispo-demo.js`、`src/data/cispo-demo.json`
- 组员 C：`src/sections/experiments.html`、`src/styles/experiments.css`、`src/js/attention-cost.js`、`src/data/paper-results.json`、`src/data/attention-cost.json`、`scripts/experiments/attention_cost.py`、`src/assets/charts/`
- 组员 D：`src/sections/interactive.html`、`src/sections/limitations.html`、`src/styles/interactive.css`、`src/js/budget-demo.js`、`src/assets/interactive/`

## 统一规范
- section 文件只写 `<section>` 片段，不含 `<html>`、`<head>`、`<body>`。
- 颜色、间距、圆角使用 `docs/design-tokens.md` 与 `base.css` 中的变量。
- 论文数字必须带出处（Table/Section）；模拟数据标记 `simulated: true`。
- JS 用 IIFE 包裹，只操作自己 section 内的 DOM。
- 每次 AI 交互记录到 `docs/prompts/<成员>.md`。

## 时间节点
- 12/25 前：骨架、构建脚本、base.css 完成
- 12/28 前：每人提交第一版 PR
- 1/5 前：内容与交互完成，脚本可运行
- 1/10 前：合并冻结，GitHub Pages 部署成功
- 1/13 前：报告 PDF、提示词记录、源代码 zip 打包
- 1/14 24:00 前：提交到 1956715837@qq.com
