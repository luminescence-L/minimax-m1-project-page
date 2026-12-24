# 组员 C 提示词记录

## 任务
实验结果、训练成本与注意力开销小实验。

## 提示词
从论文 Table 2 与训练成本段落提取数据，写 `src/data/paper-results.json`（每行带 source 字段）；写 `scripts/experiments/attention_cost.py` 模拟 O(N) 与 O(N^2) 的计算量并输出 `src/data/attention-cost.json`；再写 `experiments.html`、`experiments.css`、`attention-cost.js` 引用数据绘图。模拟数据标注 `simulated: true`。
