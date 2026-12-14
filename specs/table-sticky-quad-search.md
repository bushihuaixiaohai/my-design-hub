---
id: table-sticky-quad-search
name: 四向冻结表（锁表头 / 锁首列 / 锁末列小计 / 锁合计 + 左上角搜索）
enName: 4-Edge Sticky Grid + Right Subtotal Lock + Corner Search
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-sticky-quad-search.md
---

# 四向冻结表（锁表头 / 锁首列 / 锁末列小计 / 锁合计 + 左上角搜索）（4-Edge Sticky Grid + Right Subtotal Lock + Corner Search）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

超多行、超多列的复杂财务/预算/进销存明细表：上下滚动锁表头和底部合计行，左右滚动同时锁住最左侧名称列和最右侧「小计/净毛利」列，并在表格左上角单元格内直接搜索！

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 四边四角层级防穿帮规范（CSS sticky z-index 阶梯）：左上角搜索格 & 右上角小计头 z-index:5、左下角“合计”格 & 右下角总计格 z-index:6、底部合计行 z-index:4、冻结表头 z-index:3、冻结首列 & 冻结末列小计 z-index:2。
2. 支持 4 个独立开关按需组合（锁表头 / 锁首列 / 锁末列小计 / 锁底部合计行），满足不同屏幕宽度需求。
3. 左上角表头单元格直接内置紧凑搜索框，实时过滤行并自动重算锁定底部合计行。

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
if (id === 'table-sticky-quad-search') {
    const allRows = [
      { id: '华东-杭州', q1: 128, q2: 145, q3: 162, q4: 188, cost: 240, profit: 383 },
      { id: '华东-上海', q1: 164, q2: 172, q3: 181, q4: 210, cost: 295, profit: 432 },
      { id: '华东-南京', q1: 76,  q2: 84,  q3: 92,  q4: 108, cost: 152, profit: 208 },
      { id: '华南-深圳', q1: 142, q2: 150, q3: 166, q4: 194, cost: 268, profit: 384 },
      { id: '华南-广州', q1: 98,  q2: 104, q3: 112, q4: 126, cost: 185, profit: 255 },
      { id: '华北-北京', q1: 156, q2: 160, q3: 174, q4: 198, cost: 284, profit: 404 },
      { id: '华北-天津', q1: 62,  q2: 68,  q3: 71,  q4: 82,  cost: 124, profit: 159 },
      { id: '西南-成都', q1: 88,  q2: 96,  q3: 108, q4: 124, cost: 176, profit: 240 },
    ];
    const q = ui.quadSearch.trim().toLowerCase();
    const rows = q ? allRows.filter(r => r.id.toLowerCase().includes(q)) : allRows;
    const sum = (k) => rows.reduce((s, r) => s + r[k], 0);

    const thSticky = ui.quadLockHeader ? 'position:sticky;top:0;z-index:3;' : '';
    const colSticky = ui.quadLockCol ? 'position:sticky;left:0;z-index:2;box-shadow:2px 0 6px rgba(0,0,0,0.06);' : '';
    const rightSticky = ui.quadLockRight ? 'position:sticky;right:0;z-index:2;box-shadow:-2px 0 6px rgba(0,0,0,0.06);' : '';
    const tlCorner = (ui.quadLockHeader || ui.quadLockCol)
      ? `position:sticky;${ui.quadLockHeader?'top:0;':''}${ui.quadLockCol?'left:0;':''}z-index:5;box-shadow:2px 0 6px rgba(0,0,0,0.08);`
      : '';
    const trCorner = (ui.quadLockHeader || ui.quadLockRight)
      ? `position:sticky;${ui.quadLockHeader?'top:0;':''}${ui.quadLockRight?'right:0;':''}z-index:5;box-shadow:-2px 0 6px rgba(0,0,0,0.08);`
      : '';
    const footSticky = ui.quadLockTotal ? 'position:sticky;bottom:0;z-index:4;box-shadow:0 -2px 6px rgba(0,0,0,0.07);' : '';
    const blCorner = (ui.quadLockTotal || ui.quadLockCol)
      ? `position:sticky;${ui.quadLockTotal?'bottom:0;':''}${ui.quadLockCol?'left:0;':''}z-index:6;box-shadow:2px -2px 6px rgba(0,0,0,0.09);`
      : '';
    const brCorner = (ui.quadLockTotal || ui.quadLockRight)
      ? `position:sticky;${ui.quadLockTotal?'bottom:0;':''}${ui.quadLockRight?'right:0;':''}z-index:6;box-shadow:-2px -2px 6px rgba(0,0,0,0.09);`
      : '';

    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:7px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;">
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="btn btn-xs ${ui.quadLockHeader?'picked':''}" onclick="ui.quadLockHeader=!ui.quadLockHeader;renderGrid()">${ui.quadLockHeader?'✓ ':''}锁表头</button>
          <button class="btn btn-xs ${ui.quadLockCol?'picked':''}" onclick="ui.quadLockCol=!ui.quadLockCol;renderGrid()">${ui.quadLockCol?'✓ ':''}锁首列</button>
          <button class="btn btn-xs ${ui.quadLockRight?'picked':''}" onclick="ui.quadLockRight=!ui.quadLockRight;renderGrid()">${ui.quadLockRight?'✓ ':''}锁末列小计</button>
          <button class="btn btn-xs ${ui.quadLockTotal?'picked':''}" onclick="ui.quadLockTotal=!ui.quadLockTotal;renderGrid()">${ui.quadLockTotal?'✓ ':''}锁底部合计</button>
        </div>
        <span style="color:var(--c-muted);">上下左右拖动 · 左上角试搜“华东”</span>
      </div>

      <div style="max-height:218px;overflow:auto;position:relative;">
        <table class="d-table" style="min-width:740px;border-collapse:separate;border-spacing:0;">
          <thead>
            <tr>
              <th style="width:148px;min-width:148px;padding:5px 8px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);${tlCorner}">
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="quadSearchInput" class="d-input" style="padding:4px 22px 4px 7px;font-size:11.5px;background:var(--c-surface);" placeholder="🔍 搜大区/城市..." value="${ui.quadSearch}" oninput="setQuadSearch(this.value)" />
                  ${ui.quadSearch ? `<span onclick="setQuadSearch('')" style="position:absolute;right:6px;cursor:pointer;font-size:11px;color:var(--c-muted);">✕</span>` : ''}
                </div>
              </th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);${thSticky}">Q1 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);${thSticky}">Q2 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);${thSticky}">Q3 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);${thSticky}">Q4 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);${thSticky}">总成本(万)</th>
              <th class="num" style="width:104px;min-width:104px;background:color-mix(in srgb,var(--c-primary) 9%,var(--c-surface-2));color:var(--c-primary);border-bottom:1px solid var(--c-border);${trCorner}">小计/毛利</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length === 0 ? `
              <tr><td colspan="7" style="text-align:center;padding:24px;color:var(--c-muted);">无匹配行，点击左上角 ✕ 清空搜索</td></tr>
            ` : rows.map(r => `<tr>
              <td style="font-weight:600;background:var(--c-surface);${colSticky}">${r.id}</td>
              <td class="num">¥${r.q1}</td>
              <td class="num">¥${r.q2}</td>
              <td class="num">¥${r.q3}</td>
              <td class="num" style="font-weight:600;">¥${r.q4}</td>
              <td class="num" style="color:var(--c-muted);">¥${r.cost}</td>
              <td class="num" style="background:var(--c-surface);color:var(--c-success);font-weight:700;${rightSticky}">¥${r.profit}</td>
            </tr>`).join('')}
          </tbody>
          <tfoot>
            <tr style="font-weight:700;">
              <td style="background:color-mix(in srgb,var(--c-primary) 11%,var(--c-surface));border-top:2px solid var(--c-primary);color:var(--c-primary);${blCorner}">合计（${rows.length} 行）</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);${footSticky}">¥${sum('q1')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);${footSticky}">¥${sum('q2')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);${footSticky}">¥${sum('q3')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);${footSticky}">¥${sum('q4')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);${footSticky}">¥${sum('cost')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 14%,var(--c-surface));border-top:2px solid var(--c-primary);color:var(--c-primary);${brCorner}">¥${sum('profit')}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
