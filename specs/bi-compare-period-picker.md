---
id: bi-compare-period-picker
name: BI 对比基准选择器（环比 / 同比 / 对比预算）
enName: Period-over-Period & Budget Comparison Bar
type: bi-pattern
category: 口径、筛选与状态
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-compare-period-picker.md
---

# BI 对比基准选择器（环比 / 同比 / 对比预算）（Period-over-Period & Budget Comparison Bar）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

任何经营看板和复盘报告都离不开“和谁比”：让用户一键切换对比基准（无对比 / 环比上期 PoP / 同比去年 YoY / 对比预算 Target），KPI 与表格自动联动显示基准列与差异 Δ。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 顶栏并排展示「主周期（如 2026 Q4）」+「对比基准切换器（无对比 / 环比 PoP / 同比 YoY / 对比预算）」。
2. 选中对比基准后，卡片和表格动态展开基准值与差值徽章（如“实际 ¥1,400w vs 预算 ¥1,250w · +12.0%”），关闭对比时恢复极简视图。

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
if (id === 'bi-compare-period-picker') {
    const benches = {
      none:   { label: '无对比', baseTitle: '', baseVal: '', delta: '', good: true },
      pop:    { label: '环比上季 (PoP)', baseTitle: '2026 Q3', baseVal: '¥1,180 万', delta: '+18.6%', good: true },
      yoy:    { label: '同比去年 (YoY)', baseTitle: '2025 Q4', baseVal: '¥1,060 万', delta: '+32.1%', good: true },
      budget: { label: '对比预算 (Target)', baseTitle: 'Q4 预算目标', baseVal: '¥1,250 万', delta: '+12.0% 超额', good: true },
    };
    const b = benches[ui.cmpBench];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
        <span class="pill">主周期：2026 Q4</span>
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          ${Object.entries(benches).map(([k,v])=>`<button class="btn btn-xs ${ui.cmpBench===k?'primary':''}" onclick="ui.cmpBench='${k}';renderGrid()">${v.label}</button>`).join('')}
        </div>
      </div>
      <div style="padding:12px 14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <div style="font-size:11.5px;color:var(--c-muted);">Q4 净签约总额</div>
          <div class="num" style="font-size:24px;font-weight:800;margin-top:2px;">¥1,400 万</div>
        </div>
        ${ui.cmpBench !== 'none' ? `
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--c-muted);">${b.baseTitle}</div>
              <div class="num" style="font-size:14px;font-weight:700;">${b.baseVal}</div>
            </div>
            <span class="num" style="padding:5px 10px;border-radius:99px;font-size:12.5px;font-weight:700;background:color-mix(in srgb,${pos} 14%,var(--c-surface));color:${pos};">${b.delta}</span>
          </div>
        ` : '<span style="font-size:12px;color:var(--c-muted);">当前为纯实绩模式（点击上方切换环比/同比/预算对比）</span>'}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
