# 组员 A 提示词与交互记录

## 记录 1：混合注意力板块、样式与周期动画
- **任务**：按分工方案实现 `src/sections/method-attention.html`、`src/styles/method.css`、`src/js/method-anim.js`。
- **提示词要点**：检索 arXiv:2506.13585 架构口径，自绘 7+1 堆叠与复杂度示意（不搬运原图），JS 用 IIFE 限定在本 section 内，无外部依赖。
- **输出摘要**：生成 3 步 How it works、7+1 周期高亮轨道与播放/暂停/重置脚本、无 JS 降级 SVG 及 O(N²) vs O(N) 示意卡片。
- **人工修改点**：将根锚点从 `#method-attention` 对齐为仓库导航使用的 `#method`；合并前复核论文原文层数比例与表号/节号并补齐截图。
