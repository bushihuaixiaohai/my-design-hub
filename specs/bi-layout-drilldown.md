---
id: bi-layout-drilldown
name: 总—分—细三层联动钻取布局
enName: Overview → Breakdown → Detail Drilldown
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-drilldown.md
---

# 总—分—细三层联动钻取布局（Overview → Breakdown → Detail Drilldown）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

适合业务分析师定位问题：先看宏观大盘（总），点击某个异常大区/渠道自动过滤中层拆解图（分），最底层立刻联动出对应原始订单明细（细）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 三层之间用明确的当前选中态标签（如“当前聚焦：华东大区 ×”）提示联动过滤上下文。
2. 支持随时清除聚焦回到全局视图，避免用户在钻取后迷失在局部数据里。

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
if (id === 'bi-layout-drilldown') {
    const details = {
      '华东': [['杭州直客组','¥86w','+28%'],['上海政企组','¥56w','+19%']],
      '华南': [['深圳渠道组','¥54w','+12%'],['广州电商组','¥32w','-4%']],
      '华北': [['北京金融组','¥61w','+9%'],['天津制造组','¥24w','+6%']],
    };
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="color:var(--c-muted);">点击中层大区卡片，底层明细表立即联动聚焦：</span>
        <span class="pill">当前钻取：${ui.drillRegion}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
        ${[['华东','¥142w'],['华南','¥86w'],['华北','¥85w']].map(([r,v])=>`
          <div onclick="ui.drillRegion='${r}';renderGrid()" style="padding:8px 10px;border-radius:6px;cursor:pointer;border:1.5px solid ${ui.drillRegion===r?'var(--c-primary)':'var(--c-border)'};background:${ui.drillRegion===r?'color-mix(in srgb,var(--c-primary) 10%,var(--c-surface))':'var(--c-canvas)'};">
            <div style="font-size:11px;color:var(--c-muted);">${r}大区（点我钻取）</div><strong class="num">${v}</strong>
          </div>
        `).join('')}
      </div>
      <div style="border:1px solid var(--c-border);border-radius:6px;overflow:hidden;">
        ${details[ui.drillRegion].map(d=>`<div style="padding:6px 10px;border-bottom:1px solid var(--c-border);display:flex;justify-content:space-between;"><span>${ui.drillRegion} · ${d[0]}</span><span class="num"><strong>${d[1]}</strong> <span style="color:${d[2].startsWith('+')?pos:neg};">${d[2]}</span></span></div>`).join('')}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
