---
id: table-column-customizer
name: 自定义列显隐 & 角色视图方案表格
enName: Column Chooser & Role-Based Saved Views
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-column-customizer.md
---

# 自定义列显隐 & 角色视图方案表格（Column Chooser & Role-Based Saved Views）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

一张表包含 15~30 个字段，但老板只想看 4 个核心列、财务要看成本税率、运营要看转化指标：通过“角色预设视图 + 齿轮列配置”让每个人只看自己关心的列。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 左上角提供快捷「角色视图胶囊」（如老板精简 / 财务全量 / 运营视图），一键切换整套列组合。
2. 右上角提供「⚙ 列配置」浮层：可自由勾选显示/隐藏单列、恢复默认列配置，并实时显示“当前展示 X / N 列”。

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
if (id === 'table-column-customizer') {
    const allCols = [
      ['region', '大区', false],
      ['rev', '营收(万)', true],
      ['margin', '毛利率', true],
      ['yoy', '同比', true],
      ['cost', '成本(万)', true],
      ['owner', '负责人', false],
    ];
    const data = [
      { region: '华东大区', rev: '¥518', margin: '68.4%', yoy: '+25.7%', cost: '¥164', owner: '张伟' },
      { region: '华南大区', rev: '¥364', margin: '61.2%', yoy: '+12.0%', cost: '¥141', owner: '陈静' },
      { region: '华北大区', rev: '¥274', margin: '54.8%', yoy: '-5.2%',  cost: '¥124', owner: '李明' },
    ];
    const activeCols = allCols.filter(([k]) => ui.colVisible[k]);
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          ${[['exec','老板精简视图'],['fin','财务全字段'],['ops','大区运营视图']].map(([k,l])=>`<button class="btn btn-xs ${ui.colView===k?'primary':''}" onclick="applyColView('${k}')">${l}</button>`).join('')}
        </div>
        <button class="btn btn-xs ${ui.colCfgOpen?'picked':''}" onclick="ui.colCfgOpen=!ui.colCfgOpen;renderGrid()">⚙ 列配置 (${activeCols.length}/6)</button>
      </div>
      ${ui.colCfgOpen ? `
        <div style="padding:8px 12px;background:var(--c-canvas);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;">
          <span style="color:var(--c-muted);font-weight:600;">勾选展示列：</span>
          ${allCols.map(([k,l])=>`<span onclick="if('${k}'!=='region'){ui.colVisible['${k}']=!ui.colVisible['${k}'];ui.colView='custom';renderGrid();}" style="display:inline-flex;align-items:center;gap:4px;cursor:${k==='region'?'not-allowed':'pointer'};opacity:${k==='region'?0.6:1};"><span class="chk-box ${ui.colVisible[k]?'on':''}">${ui.colVisible[k]?'✓':''}</span>${l}</span>`).join('')}
        </div>
      ` : ''}
      <table class="d-table">
        <thead><tr>${activeCols.map(([,l,isN])=>`<th class="${isN?'num':''}">${l}</th>`).join('')}</tr></thead>
        <tbody>
          ${data.map(r=>`<tr>${activeCols.map(([k,,isN])=>`<td class="${isN?'num':''}" style="font-weight:${k==='region'||k==='rev'?600:400};">${r[k]}</td>`).join('')}</tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
