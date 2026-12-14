---
id: bi-layout-memo-report
name: 麦肯锡式单栏长报告布局（适合导出 PDF）
enName: Executive Data Memo / Report Layout
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-memo-report.md
---

# 麦肯锡式单栏长报告布局（适合导出 PDF）（Executive Data Memo / Report Layout）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

写月度复盘、专题洞察、经营分析汇报文档（发给老板阅读或导出 PDF/长图），比多栏 BI 大屏更利于讲清逻辑故事。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 居中 960px~1080px 单栏舒适阅读宽度，章节间用编号头或色带清晰分隔。
2. 顶部固定放 Executive Summary 执行摘要；每个章节严格采用「结论前置标题 + 2:1 左图右洞察批注 + 关键支撑数据」节奏。
3. 文末附「数据口径与统计说明」附录区，兼顾严谨性与打印分页友好。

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
if (id === 'bi-layout-memo-report') {
    return `<div class="demo-box" style="background:var(--c-canvas);padding:12px;">
      <div style="max-width:440px;margin:0 auto;background:var(--c-surface);border:1px solid var(--c-border);border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:11.5px;">
        <div style="border-bottom:2px solid var(--c-primary);padding-bottom:6px;display:flex;justify-content:space-between;">
          <strong>2026 Q4 经营分析复盘报告</strong><span style="color:var(--c-muted);">960px 单栏阅读流</span>
        </div>
        <div style="padding:7px 9px;border-radius:6px;background:color-mix(in srgb,var(--c-primary) 9%,var(--c-surface));color:var(--c-primary);font-weight:600;">Executive Summary：核心结论 / 归因 / 3条建议</div>
        <div style="display:grid;grid-template-columns:1.6fr 1fr;gap:6px;">
          <div style="padding:14px 8px;border:1px solid var(--c-border);border-radius:6px;text-align:center;color:var(--c-muted);">章节 01 结论图（2/3）</div>
          <div style="padding:14px 8px;background:var(--c-surface-2);border-radius:6px;text-align:center;font-weight:600;">右侧洞察批注（1/3）</div>
        </div>
        <div style="font-size:10.5px;color:var(--c-muted);text-align:right;">附录：统计口径说明与数据更新时间 · 适配打印 PDF</div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
