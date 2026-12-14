---
id: table-view-switcher
name: 表格 / 卡片 / 看板三视图切换
enName: Table / Card Grid / Kanban View Switcher
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-view-switcher.md
---

# 表格 / 卡片 / 看板三视图切换（Table / Card Grid / Kanban View Switcher）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

同一份业务数据既要支持精准对数（表格）、又要方便视觉浏览（卡片）或按流程推进状态（看板），类似 Notion / Linear / 飞书多维表格。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 右上角提供分段切换器：☰ 表格视图 / ⊞ 卡片网格 / ▥ 状态看板。
2. 三种视图共享同一套数据源与筛选状态，表格适合批量扫视，卡片适合富信息/移动端，看板适合按状态列分组推进。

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
if (id === 'table-view-switcher') {
    const items = [
      { id: 'FE-12', name: '设计令牌自动同步', status: '进行中', owner: 'AL', score: '85%' },
      { id: 'FE-15', name: '表格虚拟滚动优化', status: '待开始', owner: 'SC', score: '20%' },
      { id: 'FE-18', name: '审批流表单校验器', status: '已完成', owner: 'MK', score: '100%' },
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;color:var(--c-muted);">同一份数据实时切换 3 种视图：</span>
        <div style="display:inline-flex;gap:4px;">
          ${[['table','☰ 表格'],['card','⊞ 卡片'],['kanban','▥ 看板']].map(([k,l])=>`<button class="btn btn-xs ${ui.multiView===k?'primary':''}" onclick="ui.multiView='${k}';renderGrid()">${l}</button>`).join('')}
        </div>
      </div>
      ${ui.multiView === 'table' ? `
        <table class="d-table">
          <thead><tr><th>编号</th><th>任务名</th><th>状态</th><th class="num">进度</th></tr></thead>
          <tbody>${items.map(x=>`<tr><td style="font-family:var(--font-mono);">${x.id}</td><td style="font-weight:600;">${x.name}</td><td><span class="d-pill">${x.status}</span></td><td class="num">${x.score}</td></tr>`).join('')}</tbody>
        </table>
      ` : ui.multiView === 'card' ? `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${items.map(x=>`<div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-family:var(--font-mono);color:var(--c-muted);"><span>${x.id}</span><span>${x.score}</span></div>
            <strong style="font-size:12.5px;">${x.name}</strong>
            <div><span class="d-pill">${x.status}</span></div>
          </div>`).join('')}
        </div>
      ` : `
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          ${['待开始','进行中','已完成'].map(col=>`<div style="padding:8px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
            <div style="font-size:11.5px;font-weight:700;color:var(--c-muted);margin-bottom:6px;">${col}</div>
            ${items.filter(x=>x.status===col).map(x=>`<div style="padding:8px;border:1px solid var(--c-border);border-radius:6px;background:var(--c-surface);font-size:12px;font-weight:600;">${x.name}<div style="font-size:11px;color:var(--c-muted);margin-top:3px;">${x.id} · ${x.score}</div></div>`).join('')}
          </div>`).join('')}
        </div>
      `}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
