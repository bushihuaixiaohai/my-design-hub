---
id: table-grouped-summary
name: 分组折叠 & 小计/总计汇总表
enName: Grouped & Aggregated Summary Table
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-grouped-summary.md
---

# 分组折叠 & 小计/总计汇总表（Grouped & Aggregated Summary Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

按大区、部门、状态或客户维度分组查看明细，并需要在每组顶部看到该组小计、表底看到全局总计（常见于销售报表、财务台账）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 每个分组拥有独立折叠标题行（含分组名、条数徽章、该组聚合小计金额），点击可展开/收起组内明细。
2. 表格最底部固定高亮「总计行（Grand Total）」，使用加粗双细线顶边框与其他行区分。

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
if (id === 'table-grouped-summary') {
    const groups = [
      { key: 'east', title: '华东大区', sub: '¥142,000', rows: [['杭州渠道部', '18 单', '¥86,000'], ['上海直客组', '11 单', '¥56,000']] },
      { key: 'south', title: '华南大区', sub: '¥86,500', rows: [['深圳政企组', '9 单', '¥54,500'], ['广州电商组', '7 单', '¥32,000']] },
    ];
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th>区域 / 销售团队</th><th class="num">成交单数</th><th class="num">回款金额</th></tr></thead>
        <tbody>
          ${groups.map(g => `
            <tr style="background:var(--c-surface-2);font-weight:700;cursor:pointer;" onclick="ui.grpOpen['${g.key}']=!ui.grpOpen['${g.key}'];renderGrid()">
              <td>${ui.grpOpen[g.key]?'▾':'▸'} ${g.title} <span class="d-pill" style="margin-left:6px;">${g.rows.length} 组</span></td>
              <td class="num" style="color:var(--c-muted);">小计</td>
              <td class="num" style="color:var(--c-primary);">${g.sub}</td>
            </tr>
            ${ui.grpOpen[g.key] ? g.rows.map(r => `<tr><td style="padding-left:26px;">${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td></tr>`).join('') : ''}
          `).join('')}
          <tr style="background:color-mix(in srgb,var(--c-primary) 10%,var(--c-surface));font-weight:700;border-top:2px solid var(--c-primary);">
            <td>全局总计（Grand Total）</td><td class="num">45 单</td><td class="num" style="color:var(--c-primary);">¥228,500</td>
          </tr>
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
