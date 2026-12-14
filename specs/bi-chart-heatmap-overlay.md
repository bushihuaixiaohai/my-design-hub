---
id: bi-chart-heatmap-overlay
name: 多指标按需叠加型热力矩阵（高级）
enName: Multi-Metric Overlay Matrix Heatmap
type: bi-pattern
category: 图表选型图鉴
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-chart-heatmap-overlay.md
---

# 多指标按需叠加型热力矩阵（高级）（Multi-Metric Overlay Matrix Heatmap）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

当不同业务角色在同一个“大区 × 产线”矩阵里想参考的指标不同（如毛利率、销售额、同比、客单价、转化率），但全堆出来会炸版时，用“单主色 + 按需叠加副指标”优雅解决！

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 「着色主指标」永远单选（1 个主指标决定背景热力深浅），杜绝多色打架。
2. 顶部提供「叠加参考指标」多选胶囊：默认仅展示 1 个主指标（或 1 主 + 1 副），用户按需勾选叠加，格内严格限制最多同时显示 3 个指标（主大字 + 副小号等宽字）。
3. 点击或悬停任意单元格，展开完整全指标详情条（展示全部 5~6 个指标），兼顾简洁与完备。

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
if (id === 'bi-chart-heatmap-overlay') {
    const metricsMeta = {
      margin: { label: '毛利率', fmt: v => v + '%', norm: v => Math.min(95, Math.max(12, Math.round((v - 20) * 1.6))) },
      rev:    { label: '销售额', fmt: v => '¥' + v + 'w', norm: v => Math.min(95, Math.max(12, Math.round(v / 2.2))) },
      yoy:    { label: '同比',   fmt: v => (v >= 0 ? '+' : '') + v + '%', norm: v => Math.min(95, Math.max(12, Math.round((v + 15) * 1.9))) },
      aov:    { label: '客单价', fmt: v => '¥' + v, norm: v => Math.min(95, Math.max(12, Math.round(v / 120))) },
      conv:   { label: '转化率', fmt: v => v + '%', norm: v => Math.min(95, Math.max(12, Math.round(v * 9))) },
    };
    const cols = ['SaaS 订阅', '企业私有化', 'API 算力'];
    const rows = [
      { name: '华东', cells: [
        { margin: 74, rev: 186, yoy: 26, aov: 9800, conv: 8.4 },
        { margin: 52, rev: 124, yoy: 14, aov: 6200, conv: 5.1 },
        { margin: 63, rev: 92,  yoy: 34, aov: 4100, conv: 7.2 },
      ]},
      { name: '华南', cells: [
        { margin: 68, rev: 142, yoy: 18, aov: 8400, conv: 6.9 },
        { margin: 41, rev: 88,  yoy: -6, aov: 5300, conv: 3.8 },
        { margin: 59, rev: 76,  yoy: 22, aov: 3600, conv: 6.5 },
      ]},
      { name: '华北', cells: [
        { margin: 61, rev: 118, yoy: 11, aov: 7900, conv: 5.8 },
        { margin: 48, rev: 105, yoy: 8,  aov: 7100, conv: 4.9 },
        { margin: 35, rev: 44,  yoy: -9, aov: 2900, conv: 3.1 },
      ]},
    ];
    const pm = metricsMeta[ui.hmPrimary];
    const [sr, sc] = ui.hmSelectedCell.split('-').map(Number);
    const activeCell = rows[sr]?.cells[sc] || rows[0].cells[0];
    const activeLabel = rows[sr]?.name + ' × ' + cols[sc];

    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;">
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="color:var(--c-muted);font-weight:600;">着色主指标：</span>
          ${['margin','rev','yoy'].map(k=>`<button class="btn btn-xs ${ui.hmPrimary===k?'primary':''}" onclick="setHmPrimary('${k}')">${metricsMeta[k].label}</button>`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="color:var(--c-muted);font-weight:600;">叠加参考(≤2)：</span>
          ${Object.keys(metricsMeta).filter(k=>k!==ui.hmPrimary).map(k=>{
            const on = ui.hmOverlays.includes(k);
            return `<button class="btn btn-xs ${on?'picked':''}" onclick="toggleHmOverlay('${k}')">${on?'✓ ':'+ '}${metricsMeta[k].label}</button>`;
          }).join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:46px repeat(3,1fr);gap:5px;text-align:center;">
        <div></div>${cols.map(c=>`<div style="font-size:11.5px;font-weight:600;color:var(--c-muted);padding-bottom:2px;">${c}</div>`).join('')}
        ${rows.map((r, ri) => `
          <div style="display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--c-muted);">${r.name}</div>
          ${r.cells.map((c, ci) => {
            const pct = pm.norm(c[ui.hmPrimary]);
            const darkTxt = pct <= 56;
            const fg = darkTxt ? 'var(--c-ink)' : 'var(--c-on-primary)';
            const subFg = darkTxt ? 'var(--c-muted)' : 'rgba(255,255,255,0.85)';
            const sel = ui.hmSelectedCell === (ri + '-' + ci);
            return `<div onclick="ui.hmSelectedCell='${ri}-${ci}';renderGrid()" style="padding:8px 6px;border-radius:7px;cursor:pointer;background:color-mix(in srgb,var(--c-primary) ${pct}%,var(--c-surface-2));color:${fg};outline:${sel?'2px solid var(--c-ink)':'none'};outline-offset:1px;">
              <div class="num" style="font-size:14px;font-weight:700;">${pm.fmt(c[ui.hmPrimary])}</div>
              ${ui.hmOverlays.map(ok => `<div class="num" style="font-size:10.5px;color:${subFg};margin-top:2px;">${metricsMeta[ok].label} ${metricsMeta[ok].fmt(c[ok])}</div>`).join('')}
            </div>`;
          }).join('')}
        `).join('')}
      </div>

      <div style="padding:8px 10px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:11.5px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <strong>全指标详情（${activeLabel}）：</strong>
        <div class="num" style="display:flex;flex-wrap:wrap;gap:10px;color:var(--c-muted);">
          ${Object.entries(metricsMeta).map(([k,m])=>`<span>${m.label} <strong style="color:var(--c-ink);">${m.fmt(activeCell[k])}</strong></span>`).join('')}
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
