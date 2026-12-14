---
id: table-density-zebra
name: 密度切换 & 斑马纹 / 边框表格
enName: Density & Zebra Striping Table
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-density-zebra.md
---

# 密度切换 & 斑马纹 / 边框表格（Density & Zebra Striping Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

不同角色对信息密度偏好不同（财务/运维喜欢紧凑多看行，管理层喜欢宽松易读），给用户自己切密度 + 斑马纹辅助横向对齐。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 提供三档行高密度：紧凑 Compact（32px）、标准 Default（44px）、宽松 Comfortable（56px）。
2. 支持一键开启/关闭隔行斑马纹（Zebra Striping）与纵向网格线（Bordered），宽表横向扫视不串行。
3. 悬停行柔和背景高亮，数字列统一右对齐且开启 tabular-nums。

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
if (id === 'table-density-zebra') {
    const pad = ui.tblDensity === 'compact' ? '4px 10px' : (ui.tblDensity === 'comfortable' ? '13px 12px' : '8px 10px');
    const rows = [
      ['INV-8821', '云主机续费账单', '已结清', '¥12,400'],
      ['INV-8822', 'AI 推理算力包', '待支付', '¥28,900'],
      ['INV-8823', '安全合规审计费', '已结清', '¥6,500'],
      ['INV-8824', '跨区专线带宽费', '已结清', '¥4,280'],
    ];
    const bdr = ui.tblBordered ? 'border-right:1px solid var(--c-border);' : '';
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <div style="display:inline-flex;gap:4px;">
          ${[['compact','紧凑'],['default','标准'],['comfortable','宽松']].map(([k,l])=>`<button class="btn btn-xs ${ui.tblDensity===k?'primary':''}" onclick="ui.tblDensity='${k}';renderGrid()">${l}</button>`).join('')}
        </div>
        <div style="display:inline-flex;gap:6px;">
          <button class="btn btn-xs ${ui.tblZebra?'picked':''}" onclick="ui.tblZebra=!ui.tblZebra;renderGrid()">${ui.tblZebra?'✓ ':''}斑马纹</button>
          <button class="btn btn-xs ${ui.tblBordered?'picked':''}" onclick="ui.tblBordered=!ui.tblBordered;renderGrid()">${ui.tblBordered?'✓ ':''}纵向边框</button>
        </div>
      </div>
      <table class="d-table">
        <thead><tr><th style="${bdr}">账单号</th><th style="${bdr}">项目名称</th><th style="${bdr}">状态</th><th class="num">金额</th></tr></thead>
        <tbody>
          ${rows.map((r, i) => `<tr style="background:${ui.tblZebra && i%2===1 ? 'var(--c-surface-2)' : 'transparent'};">
            <td style="padding:${pad};font-family:var(--font-mono);${bdr}">${r[0]}</td>
            <td style="padding:${pad};${bdr}">${r[1]}</td>
            <td style="padding:${pad};${bdr}"><span class="d-pill">${r[2]}</span></td>
            <td class="num" style="padding:${pad};font-weight:600;">${r[3]}</td>
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
