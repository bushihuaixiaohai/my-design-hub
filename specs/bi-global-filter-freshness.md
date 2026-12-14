---
id: bi-global-filter-freshness
name: BI 全局筛选栏 + 数据时效与口径说明
enName: Global Filter Bar & Data Freshness Header
type: bi-pattern
category: 口径、筛选与数值
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-global-filter-freshness.md
---

# BI 全局筛选栏 + 数据时效与口径说明（Global Filter Bar & Data Freshness Header）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

所有正式 BI 看板顶部必备的“可信度底座”：既能快速切换时间粒度与对比期，又让看表人明确数据是不是最新的、指标怎么算的。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 左侧：时间粒度切换（日/周/月/季）+ 维度筛选下拉 + 「对比上期（环比/同比）」开关。
2. 右侧：带状态点的更新时间（如“数据更新至 2026-12-13 01:00 · T+1”）、可点击展开公式的「? 口径说明」浮层以及「导出 PDF/Excel」按钮。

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
if (id === 'bi-global-filter-freshness') {
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <div style="display:inline-flex;background:var(--c-surface-2);padding:2px;border-radius:6px;gap:2px;">
            ${[['day','日'],['week','周'],['month','月'],['quarter','季']].map(([k,l])=>`<button class="btn btn-xs" style="border:none;background:${ui.biGrain===k?'var(--c-primary)':'transparent'};color:${ui.biGrain===k?'var(--c-on-primary)':'var(--c-muted)'};" onclick="ui.biGrain='${k}';renderGrid()">${l}</button>`).join('')}
          </div>
          <button class="btn btn-xs ${ui.biCompare?'picked':''}" onclick="ui.biCompare=!ui.biCompare;renderGrid()">${ui.biCompare?'✓ ':''}对比上期(环比)</button>
        </div>
        <div style="display:flex;align-items:center;gap:6px;font-size:11.5px;">
          <span style="color:var(--c-success);font-weight:600;">● T+1 更新 01:00</span>
          <button class="btn btn-xs" onclick="ui.biShowFormula=!ui.biShowFormula;renderGrid()">? 口径说明</button>
          <button class="btn btn-xs primary" onclick="showToast('触发导出 PDF / Excel')">导出</button>
        </div>
      </div>
      ${ui.biShowFormula ? `<div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:12px;color:var(--c-muted);line-height:1.55;">
        <strong>净营收 MRR 口径：</strong>统计周期内已激活订阅合同月均摊金额 − 退款与折扣让利（不含一次性实施费）；数据每日凌晨 01:00 由数仓 T+1 同步。
      </div>` : '<div style="font-size:11.5px;color:var(--c-muted);">点击右上角「? 口径说明」可展开查看指标计算公式，提升报告可信度。</div>'}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
