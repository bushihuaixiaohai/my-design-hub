---
id: bi-layout-compare-split
name: 左右双栏并排对比复盘布局（A/B 或跨期对照）
enName: Side-by-Side Comparison Report (Period / A-B)
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-compare-split.md
---

# 左右双栏并排对比复盘布局（A/B 或跨期对照）（Side-by-Side Comparison Report (Period / A-B)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

专门用于“上期 vs 本期”、“华东 vs 华南”、“实验组 A vs 对照组 B”、“预算 vs 实际”的深度对照复盘报告。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 页面左右严格 50/50 对称排布，同行指标高度强制对齐，方便人眼横向直接比对。
2. 中间嵌入醒目的「差值/胜出徽章（Delta Column）」，一眼标出哪一侧领先、领先多少百分比。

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
if (id === 'bi-layout-compare-split') {
    const metrics = [
      ['签约总额', '¥1,120 万', '+25.0%', '¥1,400 万', true],
      ['新客转化率', '4.1%', '+0.7pt', '4.8%', true],
      ['获客成本 CAC', '¥2,400', '-12.5%', '¥2,100', true],
      ['中小客续费率', '86.0%', '-4.2pt', '81.8%', false],
    ];
    return `<div class="demo-box" style="padding:0;overflow:hidden;font-size:12px;">
      <div style="display:grid;grid-template-columns:1fr 84px 1fr;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);font-weight:700;text-align:center;padding:8px 10px;">
        <span>对照组 · 2026 Q3</span><span style="color:var(--c-primary);">差值 Δ</span><span>本期 · 2026 Q4</span>
      </div>
      ${metrics.map(([name, left, delta, right, good]) => `
        <div style="display:grid;grid-template-columns:1fr 84px 1fr;align-items:center;padding:8px 10px;border-bottom:1px solid var(--c-border);">
          <div style="display:flex;justify-content:space-between;padding-right:10px;"><span style="color:var(--c-muted);">${name}</span><strong class="num">${left}</strong></div>
          <div style="text-align:center;"><span class="num" style="padding:2px 7px;border-radius:99px;font-size:11px;font-weight:700;background:color-mix(in srgb,${good?pos:neg} 14%,var(--c-surface));color:${good?pos:neg};">${delta}</span></div>
          <div style="display:flex;justify-content:space-between;padding-left:10px;"><strong class="num" style="color:var(--c-ink);">${right}</strong><span style="color:var(--c-muted);">${name}</span></div>
        </div>
      `).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
