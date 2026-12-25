# MiniMax-M1 Project Page 小组分工方案

## 一、项目与参考

- 论文：**MiniMax-M1: Scaling Test-Time Compute Efficiently with Lightning Attention**，arXiv:2506.13585（2025-06-16，MiniMax），官方代码：https://github.com/MiniMax-AI/MiniMax-M1
- 项目页面：https://luminescence-l.github.io/minimax-m1-project-page/
- 仓库：https://github.com/luminescence-L/minimax-m1-project-page
- 组员不需要提前读论文：把本任务卡和论文链接交给 AI，让 AI 自行检索论文和参考资料，再按任务卡实现自己的板块。

### 必须参考的往期优秀实现

以下页面是老师给的大作业优秀示例，**每个板块都要对照相应的做法来设计**（是参考结构和交互方式，不是照搬其文字或图片）：

| 优秀页面 | 链接 | 主要可借鉴的做法 |
|---|---|---|
| **LoopViM** | https://rover-xingyu.github.io/LoopViM | 首屏有 logo/主视觉和演示视频；一句 TL;DR；Paper/Code/Model 按钮；Interactive 交互切换；Pareto 图；注意力热力图等可视化；BibTeX |
| **CAT4D** | https://cat-4d.github.io/ | 作者+TL;DR 的首屏；**How it works** 动画示意；**Interactive Viewer** 点击查看；**Comparisons** 多任务/场景切换对比；致谢和 BibTeX |
| **mother** | https://horwitz.ai/mother | 作为视觉风格和叙事节奏参考 |
| **AVSR-Diff** | https://kaist-viclab.github.io/AVSR-Diff | 作为结果展示和视频/演示区参考 |
| **Dreamix** | https://dreamix-video-editing.github.io/ | 作为视频效果对比参考 |

**优秀页面的共同标准**（本项目的验收基准）：

1. 首屏不是纯文字：有主视觉/动画或 demo；
2. 方法部分有 **How it works** 式的动图/动画，而不只是段落；
3. 至少两个可交互组件（切换、滑块、播放等）；
4. 结果部分有对比切换（benchmark/baseline），不只是把表格搬上来；
5. 有自己画的示意图、公式解释、失败案例/局限，不直接搬运论文原图（作业明确扣分项：完全搬运原论文内容）；
6. 有规范收尾：BibTeX、致谢/链接、返回顶部。

## 二、现有页面骨架与协作方式

仓库结构（已建好）：

```
minimax-m1-project-page/
├─ src/template.html          组长维护：导航、section include 占位、脚本加载
├─ src/sections/              每人只改自己的 section 片段
│  ├─ hero.html / motivation.html        组长
│  ├─ method-attention.html              组员 A
│  ├─ cispo.html                         组员 B
│  ├─ experiments.html                   组员 C
│  ├─ interactive.html / limitations.html 组员 D
├─ src/styles/                每人只改自己的 css
├─ src/js/                    每人只改自己的 js
├─ src/data/                  每人只改自己的 json
├─ docs/                      构建产物（GitHub Pages 从 docs/ 发布）+ docs/tasks.md
├─ scripts/build.py           组长运行：把 sections 拼成 docs/index.html
└─ README.md
```

协作方式：**每人提交自己的新分支，组长最后统一合并**。

1. 每人从 main 拉一个自己的分支：
   `git checkout main && git pull && git checkout -b feat/A-method`
   （组长 `feat/scaffold`，A `feat/A-method`，B `feat/B-cispo`，C `feat/C-experiments`，D `feat/D-interactive`）
2. 把下面的任务卡交给 AI（可附一句：“请检索 arXiv:2506.13585 并参考 LoopViM/CAT4D 对应板块，按本任务卡实现我负责的文件；先读仓库里的 src/template.html 和 src/styles/base.css”）。
3. AI 自行查论文、参考优秀页面，生成该成员的文件；组员检查页面（能打开、交互正常、没有搬运原图），只提交自己名下的文件到自己的分支，push 后在 GitHub 开 Pull Request（PR）。
4. 组长在 PR 里检查，运行 `python scripts/build.py`，检查通过后合并到 main；GitHub Pages 自动更新。
5. 如果组员不会用本地 Git：也可以在 GitHub 网页上新建同名分支，查看文件后点“Edit file → Create a new branch”，把 AI 输出的完整文件粘贴进去，再开 PR；或者把 AI 输出发给组长，由组长代为提交到对应分支。

分支/PR 约定：

- 不要直接往 main 提交；只改自己任务卡列出的文件，不要改别人的文件；
- `src/template.html`、`scripts/build.py`、`docs/index.html`、`README.md` 由组长维护；需要新增脚本或样式文件时先告诉组长加进 template；
- PR 标题用 `[A] method-attention`、`[B] cispo`、`[C] experiments`、`[D] interactive` 这种格式，PR 描述写清改了什么、验收结果和截图；
- 合并前由组长统一解决冲突，合并后负责再构建一次。

### 交给 AI 前必须遵守的四条

1. 开始前先读仓库里的 `src/template.html` 和 `src/styles/base.css`；拿不到这两个文件就先向组长要，不要自行假设 class 或变量。
2. 无法访问 arXiv:2506.13585 或看不到 Table 2 数据时，停下来向组长要论文/数据表，**禁止编造数字和公式**。
3. 一次只输出一个完整文件，避免回答被截断；不要输出“其余不变”或省略号。
4. 输出前自查：section id 正确且不重复、不引用外部库、375px 宽度不横向溢出、交互按钮真实可点、所有论文数字都写出处（Table/Section）。

写作/技术约定：

- section 文件只写 `<section id="...">...</section>` 片段，不含 `<html>`/`<head>`/`<body>`；
- 只用 `src/styles/base.css` 中已有变量与 class 风格，不重定义全局样式；
- JS 用 IIFE 包裹并限定在本 section 根元素内，不引入外部库；
- 页面文案中文为主、学术克制，所有论文数字写成“Table 2 / Section X”出处，模拟数据标“示意”；
- 不直接搬运论文原图或大段原文。

## 三、五人任务分配（工作量基本持平）

### 组长：Hero + Motivation + 页面视觉升级

**参考**：LoopViM 的首屏主视觉/演示视频和 CAT4D 的 TL;DR + How it works 动图感。

**要做的事**：

1. 重做 `src/sections/hero.html`：标题、副标题、一句中文 TL;DR；Paper (arXiv) / GitHub 按钮；四个数字（456B / 45.9B / 1M / $534.7K）。
2. 首屏加主视觉：内嵌 SVG 动画——“思考 token 流 → 7 个 Lightning 块 + 1 个 Softmax 块 → 输出”，CSS 动画 + Play/暂停按钮（参考 LoopViM 首屏的视频感，但不要求真实视频）。
3. 重做 `src/sections/motivation.html`：解释 long-CoT 的 FLOPs 问题（softmax O(N²)）；对比“传统全注意力 vs M1 混合注意力”，做成可切换卡片（参考 CAT4D 的固定/可变对比切换）；给出 64K <50% FLOPs、100K 约 25%、“1M 上下文是 R1 的 8 倍”等数据。
4. 在首屏或页尾加可折叠的 BibTeX 引用块（样式参考 LoopViM/CAT4D）。
5. 维护 `src/template.html`、`scripts/build.py`、`docs/`、部署 Pages，审核并合并成员的 PR（分支）后重新构建，最终 QA 和打包。

**文件**：`src/sections/hero.html`、`src/sections/motivation.html`、`src/styles/hero.css`、`src/styles/motivation.css`

**验收**：首屏有视觉/动画且 375px 不横向滚动；导航锚点正常；两个切换/动画组件可操作；数字和出处正确。

### 组员 A：方法拆解 · 混合注意力

**参考**：CAT4D 的 **How it works 动画** + LoopViM 的交互切换。

**要做的事**：

1. 写 `src/sections/method-attention.html`：讲清 456B/45.9B/32 experts 的混合 MoE 架构；每 7 个 Lightning Attention transnormer 块后接 1 个 softmax attention 块；Lightning Attention 是线性注意力变体的 I/O-aware 实现；1M 上下文和 64K/100K FLOPs 结论（Section 1 / Abstract）。
2. 做“每 8 层一个周期”的**可播放动画**：`src/js/method-anim.js` 依次高亮 7 个 Lightning 块 + 1 个 Softmax 块，有播放/暂停/重置按钮和逐步说明；无 JS 时仍显示静态堆叠图。
3. 自己画两张示意图（内嵌 SVG 或纯 CSS，不用论文原图）：① 7+1 混合堆叠；② softmax O(N²) vs Lightning O(N) 的复杂度对比（标“示意”）。
4. 用 3 步 “How it works” 列表概括流程：输入 token → 7 个 Lightning 块提特征 → 每 8 层 Softmax 块做全局交互。
5. 可加“长序列为什么省”的小对比卡片（softmax 的矩阵/KV cache 开销 vs Lightning 的线性状态）。

**文件**：`src/sections/method-attention.html`、`src/styles/method.css`、`src/js/method-anim.js`

**验收**：动画按顺序高亮且有暂停/重置；两张示意图可见；窄屏不溢出；无外部依赖；不搬运原图。

### 组员 B：CISPO 算法 + 交互演示

**参考**：LoopViM 的 Interactive 交互区 + CAT4D 的 Comparisons 切换面板。

**要做的事**：

1. 写 `src/sections/cispo.html`：先讲 PPO/GRPO 的 token-level clipping 会把高重要性比值的反思类 token（如 However/Wait）裁掉，导致 off-policy 更新缺少这些 token 的梯度；用两栏“问题→方案”示意。
2. 给出 CISPO 核心公式（可读 HTML 排版，上标/下标）：J_CISPO(θ)=E[1/Σ|o_i| Σ_i Σ_t sg(r̂_i,t)·Â_i,t·log π_θ(o_i,t|q,o_i,<t)]，r̂=clip(r, 1−ε_low, 1+ε_high)；r=π_θ/π_θold。注明：论文不设权重下界、只调 ε_high；保留所有 token 梯度；无 KL penalty；sg=stop-gradient，IS=importance sampling。
3. 给出论文对照结论：Qwen2.5-32B-base 受控实验（AIME 2024）中 CISPO 同一步数下优于 GRPO/DAPO，达到与 DAPO 相当性能只用 50% 步数（Figure 2 / Section 3.1）。可用小的 CSS/SVG 对比条，标“据 Figure 2 定性示意”。
4. 做交互 `src/js/cispo-demo.js` + `src/data/cispo-demo.json`：3–4 个示例 token（Wait / However / 普通 / 低概率），拖动 ε_high 滑块实时显示 GRPO 与 CISPO 的梯度贡献对比（表格/柱状图）；加 GRPO/CISPO 切换按钮显示两种裁剪规则说明。所有演示数据标 `simulated: true`。

**文件**：`src/sections/cispo.html`、`src/styles/cispo.css`、`src/js/cispo-demo.js`、`src/data/cispo-demo.json`

**验收**：公式排版清晰；滑块和切换按钮可用；对照结论只引用原文数据；JS 只操作 `#cispo-root` 内 DOM。

### 组员 C：实验结果与对比可视化

**参考**：CAT4D 的 **Comparisons 切换** 和 LoopViM 的 **Pareto / 注意力热力图**等结果可视化；不要求真实训练或跑实验。

**要做的事**：

1. 写 `src/sections/experiments.html`：做一个 benchmark 选择器（AIME 2024 / LiveCodeBench / SWE-bench Verified / OpenAI-MRCR 128K），点击后下方柱状图（canvas 或 SVG，`src/js/bench-chart.js` 用原生 JS 绘制）对比 DeepSeek-R1、DeepSeek-R1-0528、Qwen3-235B-A22B、M1-40K、M1-80K（参考 CAT4D 的对比切换体验）。
2. 数据来自 `src/data/paper-results.json`（由 AI 检索论文 Table 2 整理并核对，每个 benchmark 带 `source` 字段），页面标注“Table 2 (pp. 12–13)”。
3. 加训练成本卡片：512 H800、3 周、约 $534,700；加 MRCR 1M（40K 58.6 / 80K 56.2）与 TAU-bench 的 2–3 个点，说明长上下文亮点与差距。
4. 图表要有数值标签、图例、hover/tooltip（可选）和移动端适配；不做真实训练/评测，模拟数据必须标“示意”。

**文件**：`src/sections/experiments.html`、`src/styles/experiments.css`、`src/js/bench-chart.js`、`src/data/paper-results.json`

**验收**：点击 benchmark 切换图表和表格；375px 宽可读；所有数字有来源；无外部库。

### 组员 D：交互演示、局限与讨论

**参考**：CAT4D 的 **Interactive Viewer / Comparisons** 交互面板和 **How it works** 动画。

**要做的事**：

1. 写 `src/sections/interactive.html`：40K / 80K 思考预算切换（按钮组，`data-budget="40k"/"80k"`），切换后展示说明和指标：AIME 2024 83.3→86.0、LiveCodeBench 62.3→65.0、SWE-bench 55.6→56.0、MRCR 128K 76.1→73.4；说明 40K 是 80K 训练的中间阶段（Abstract），80K 不保证所有指标更高（MRCR 128K 下降）。
2. 加纯 CSS 的 RL 流程动画（prompt → rollout → reward → policy update，`@keyframes` 依次高亮/脉冲），标“示意”；可选加 40K/80K 相对长度对比条。
3. 写 `src/sections/limitations.html`：至少 4 条带出处的局限——① 训练成本高（512 H800 / 3 周 / $534.7K）；② 长上下文并非越长越好（MRCR 1M 58.6/56.2 低于 128K 的 76.1/73.4）；③ 更大预算不全面领先（MRCR 128K、TAU retail 等）；④ 评测口径不完全一致（SWE-bench 用 Agentless scaffold、TAU-bench 用 GPT-4.1 作 user model、MultiChallenge 用 GPT-4o judge，Table 2 脚注/Section 5）。
4. 用 `.card-grid.two` 卡片或“局限卡片”呈现，风格与现有页面一致；不搬运论文原图。

**文件**：`src/sections/interactive.html`、`src/sections/limitations.html`、`src/styles/interactive.css`、`src/js/budget-demo.js`

**验收**：两个 section id 正确；预算按钮切换更新指标；CSS 动画循环且不影响阅读；四条局限均有出处。

## 四、时间节点

| 时间 | 事项 | 责任人 |
|---|---|---|
| 12/26 前 | 每人看完任务卡，确认参考的优秀页面和要做的组件 | 全体 |
| 12/28 前 | 每人交第一版 AI 生成结果（文件或 PR） | 全体 |
| 1/5 前 | 内容、交互、图表完成，组长合并上线 | 全体 |
| 1/10 前 | 页面冻结、截图、QA | 组长 |
| 1/13 前 | 报告 PDF + 提示词记录 + 源代码 zip 打包 | 组长 + D |
| 1/14 24:00 前 | 发送到 1956715837@qq.com | 组长 |

## 五、提交要求提醒

- 作业提交：`第X组-组长姓名-组长学号.zip`，内含 `第X组-组长姓名-组长学号-报告.pdf` 与 `第X组-组长姓名-组长学号-源代码.zip`。
- 报告包含：Project Page 链接 + 组员分工与贡献度 + 选题说明 + 论文理解 + 网页设计与实现（含截图）+ 大模型使用情况 + 提示词及关键交互记录。
- 不与原论文完全重复（不直接搬运文字和原图）；大模型生成的内容需人工检查核对。
