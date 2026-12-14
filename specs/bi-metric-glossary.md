---
id: bi-metric-glossary
name: 报告附录：指标口径字典 & 数据血缘卡
enName: Metric Glossary & Data Lineage Appendix
type: bi-pattern
category: 口径、筛选与状态
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-metric-glossary.md
---

# 报告附录：指标口径字典 & 数据血缘卡（Metric Glossary & Data Lineage Appendix）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

内部深度报告或经营评审会最容易被质疑“这个数怎么算的、含不含退费、哪张表出的”。在报告文末或抽屉附一份标准化口径字典，一劳永逸消除口水仗。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 每条指标规范包含 4 个固定要素：① 指标名称与英文缩写、② 精确计算公式（等宽代码样式）、③ 包含/排除边界说明、④ 数仓来源表与更新频率（如 dws_rev_daily · T+1）。
2. 支持在长报告末尾折叠展示或在顶部「口径字典」抽屉里按关键词搜索。

## 3. 主题令牌接口（Theme Token Contract）

实现时请统一使用以下语义 CSS 变量（若用户同时指定了品牌 `DESIGN.md`，请将对应品牌色值与圆角映射到这些变量）：

```css
:root {
  --c-canvas: #f7f7f5;      /* 页面画布背景 */
  --c-surface: #ffffff;     /* 卡片/控件表面 */
  --c-surface-2: #f1f2f4;   /* 次级表头/斑马纹/凹槽 */
  --c-ink: #141518;         /* 主文字 */
  --c-muted: #5d6470;       /* 次要说明文字 */
  --c-border: #e2e5ea;      /* 细分割线/边框 */
  --c-primary: #2563eb;     /* 品牌主强调色 */
  --c-on-primary: #ffffff;  /* 主按钮文字色 */
  --c-success: #16a34a;     /* 成功/正向语义色 */
  --c-warning: #d97706;     /* 预警语义色 */
  --c-danger: #dc2626;      /* 告警/危险语义色 */
  --r-card: 12px;           /* 卡片圆角 */
  --r-btn: 8px;             /* 按钮与输入框圆角 */
}
```

## 4. 标准参考实现蓝图（Exact Reference Blueprint）

以下为画廊中验证通过的真实交互结构与样式蓝图。请保持其 **DOM 层级、布局比例、控件排布、数字对齐（`tabular-nums`）与交互反馈** 一致，仅替换业务字段与真实数据：

```javascript
if (id === 'bi-metric-glossary') {
    const items = [
      { name: '净毛利率 (Net Margin)', formula: '(确认净营收 − 直接云/实施成本) ÷ 确认净营收', scope: '包含：订阅+API；排除：一次性硬件代采与研发摊销', src: 'dws_fin_margin_d · T+1' },
      { name: '净金额留存率 (NDR)', formula: '(期初ARR + 增购 − 降配 − 流失) ÷ 期初ARR', scope: '仅统计满 12 个月的企业版签约客户群组', src: 'dws_crm_ndr_m · 月更' },
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:8px;">
      ${items.map(it=>`<div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;">
          <strong>${it.name}</strong>
          <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);background:var(--c-surface);padding:2px 6px;border-radius:4px;border:1px solid var(--c-border);">${it.src}</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--c-primary);margin-bottom:4px;">公式：${it.formula}</div>
        <div style="font-size:11.5px;color:var(--c-muted);">边界：${it.scope}</div>
      </div>`).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
