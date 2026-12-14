---
id: table-unit-currency-switcher
name: 币种 / 单位量级 / 数值形态切换表格
enName: Currency, Unit Scale & Display Mode Table
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-unit-currency-switcher.md
---

# 币种 / 单位量级 / 数值形态切换表格（Currency, Unit Scale & Display Mode Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

跨国业务、财务营收与经营看板必备：同一张表支持随时切换币种（CNY/USD/EUR）、量级（元/千/万/百万）以及展示形态（绝对值/占比%/环比Δ%），无需做多张重复报表。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 控制组置于表格右上角工具栏：币种选择 + 量级单位分段 + 数值形态分段（绝对值 / 列占比 % / 环比 Δ%）。
2. 切换量级后自动更新表头括号内单位（如“营收(万元)”）并统一小数位；单元格内不重复写单位。
3. 切换非本币时，表尾/表头副标题强制显示换算汇率与基准日（如 1 USD = 7.25 CNY），确保审计与汇报口径无争议。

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
if (id === 'table-unit-currency-switcher') {
    const currMap = {
      CNY: { sym: '¥', rate: 1, note: '本币 CNY（无需汇率换算）' },
      USD: { sym: '$', rate: 1 / 7.25, note: '汇率基准：1 USD = 7.25 CNY · 2026-12-12' },
      EUR: { sym: '€', rate: 1 / 7.82, note: '汇率基准：1 EUR = 7.82 CNY · 2026-12-12' },
    };
    const unitMap = {
      yuan: { label: '元', div: 1, dec: 0 },
      k:    { label: '千元', div: 1000, dec: 1 },
      wan:  { label: '万元', div: 10000, dec: 2 },
      m:    { label: '百万', div: 1000000, dec: 2 },
    };
    const raw = [
      { name: '华东大区', q3: 4120000, q4: 5180000 },
      { name: '华南大区', q3: 3250000, q4: 3640000 },
      { name: '华北大区', q3: 2890000, q4: 2740000 },
    ];
    const cm = currMap[ui.tblCurr];
    const um = unitMap[ui.tblUnit];
    const totQ3 = raw.reduce((s, r) => s + r.q3, 0);
    const totQ4 = raw.reduce((s, r) => s + r.q4, 0);
    const fmtAmt = (v) => cm.sym + ((v * cm.rate) / um.div).toLocaleString('en-US', { minimumFractionDigits: um.dec, maximumFractionDigits: um.dec });
    const unitTag = ui.tblMode === 'abs' ? `(${ui.tblCurr} · ${um.label})` : (ui.tblMode === 'share' ? '(列占比 %)' : '(环比变化)');

    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;">
        <div style="display:flex;gap:4px;align-items:center;">
          ${['CNY','USD','EUR'].map(c=>`<button class="btn btn-xs ${ui.tblCurr===c?'primary':''}" onclick="ui.tblCurr='${c}';renderGrid()">${currMap[c].sym} ${c}</button>`).join('')}
        </div>
        <div style="display:flex;gap:4px;align-items:center;">
          ${[['yuan','元'],['k','千'],['wan','万'],['m','百万']].map(([k,l])=>`<button class="btn btn-xs ${ui.tblUnit===k?'picked':''}" onclick="ui.tblUnit='${k}';renderGrid()">${l}</button>`).join('')}
        </div>
        <div style="display:flex;gap:4px;align-items:center;">
          ${[['abs','绝对值'],['share','占比%'],['mom','环比Δ%']].map(([k,l])=>`<button class="btn btn-xs ${ui.tblMode===k?'primary':''}" onclick="ui.tblMode='${k}';renderGrid()">${l}</button>`).join('')}
        </div>
      </div>
      <table class="d-table">
        <thead><tr><th>大区</th><th class="num">Q3 营收 ${unitTag}</th><th class="num">Q4 营收 ${unitTag}</th></tr></thead>
        <tbody>
          ${raw.map(r => {
            const mom = ((r.q4 - r.q3) / r.q3 * 100);
            const c1 = ui.tblMode === 'abs' ? fmtAmt(r.q3) : (ui.tblMode === 'share' ? (r.q3 / totQ3 * 100).toFixed(1) + '%' : '基期 100%');
            const c2 = ui.tblMode === 'abs' ? fmtAmt(r.q4) : (ui.tblMode === 'share' ? (r.q4 / totQ4 * 100).toFixed(1) + '%' : (mom >= 0 ? '+' : '') + mom.toFixed(1) + '%');
            return `<tr>
              <td style="font-weight:600;">${r.name}</td>
              <td class="num" style="color:var(--c-muted);">${c1}</td>
              <td class="num" style="font-weight:700;color:${ui.tblMode==='mom'?(mom>=0?'var(--c-success)':'var(--c-danger)'):'var(--c-ink)'};">${c2}</td>
            </tr>`;
          }).join('')}
          <tr style="font-weight:700;background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));">
            <td>合计</td>
            <td class="num">${ui.tblMode==='abs'?fmtAmt(totQ3):(ui.tblMode==='share'?'100.0%':'—')}</td>
            <td class="num" style="color:var(--c-primary);">${ui.tblMode==='abs'?fmtAmt(totQ4):(ui.tblMode==='share'?'100.0%':'+'+((totQ4-totQ3)/totQ3*100).toFixed(1)+'%')}</td>
          </tr>
        </tbody>
      </table>
      <div style="padding:6px 12px;font-size:11px;color:var(--c-muted);background:var(--c-canvas);display:flex;justify-content:space-between;">
        <span>${cm.note}</span><span>单位统一标注于表头 · tabular-nums</span>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
