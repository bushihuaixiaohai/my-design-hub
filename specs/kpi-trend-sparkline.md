---
id: kpi-trend-sparkline
name: 趋势折线 / 面积图 KPI 指标卡
enName: Trend Sparkline KPI Card
type: component
category: KPI 指标卡
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/kpi-trend-sparkline.md
---

# 趋势折线 / 面积图 KPI 指标卡（Trend Sparkline KPI Card）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

展示随时间波动的核心业务指标（如日活 DAU、月营收 MRR、订单量），既看当前大数字，又一眼看出近期走势是上升还是下滑。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 顶部：指标名称 + 环比/同比涨跌胶囊（绿升红降或按业务约定，带箭头 ↑/↓）。
2. 中部：超大加粗核心数值（开启 tabular-nums 等宽对齐）+ 副标题说明对比基准（如“较上月 +¥19,800”）。
3. 底部：内嵌轻量 SVG 迷你折线/渐变面积图（Sparkline），不画坐标轴噪音，突出趋势斜率。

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
if (id === 'kpi-trend-sparkline') {
    return `<div class="demo-box" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--c-canvas);border:none;padding:0;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--c-muted);">
          <span>月经常性收入 MRR</span>
          <span style="padding:2px 7px;border-radius:99px;font-size:11px;font-weight:700;background:color-mix(in srgb,var(--c-success) 15%,var(--c-surface));color:var(--c-success);">↑ +18.4%</span>
        </div>
        <div class="num" style="text-align:left;font-size:26px;font-weight:700;letter-spacing:-0.03em;">¥128,450</div>
        <div style="font-size:11.5px;color:var(--c-muted);">较上月同期 +¥19,920</div>
        <svg viewBox="0 0 160 36" width="100%" height="34" fill="none">
          <defs><linearGradient id="spGrad1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--c-primary)" stop-opacity="0.28"/><stop offset="100%" stop-color="var(--c-primary)" stop-opacity="0"/></linearGradient></defs>
          <path d="M2 30 L26 24 L52 27 L80 16 L108 18 L134 9 L158 4 L158 36 L2 36 Z" fill="url(#spGrad1)"/>
          <path d="M2 30 L26 24 L52 27 L80 16 L108 18 L134 9 L158 4" stroke="var(--c-primary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="158" cy="4" r="3" fill="var(--c-primary)"/>
        </svg>
      </div>
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--c-muted);">
          <span>客户流失率 Churn</span>
          <span style="padding:2px 7px;border-radius:99px;font-size:11px;font-weight:700;background:color-mix(in srgb,var(--c-danger) 15%,var(--c-surface));color:var(--c-danger);">↑ +0.6%</span>
        </div>
        <div class="num" style="text-align:left;font-size:26px;font-weight:700;letter-spacing:-0.03em;">2.4%</div>
        <div style="font-size:11.5px;color:var(--c-muted);">需重点回访 SMB 续约客户</div>
        <svg viewBox="0 0 160 36" width="100%" height="34" fill="none">
          <path d="M2 28 L30 26 L60 22 L90 25 L120 14 L158 9" stroke="var(--c-danger)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="158" cy="9" r="3" fill="var(--c-danger)"/>
        </svg>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
