---
id: table-visual-cells
name: 数据可视化增强型表格
enName: Rich Visual Data Cells Table
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-visual-cells.md
---

# 数据可视化增强型表格（Rich Visual Data Cells Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

经营分析、渠道投放、健康度监控等需要一眼看出“谁好谁差、趋势是升是降”的高管/BI 表格。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 混合多种高信息密度单元格：主副标题双行 + 等宽编号、迷你折线趋势图（Sparkline）、热力底色单元格（按分数高低自动染绿/黄/红淡底）、成员头像堆叠与内嵌进度条。
2. 视觉元素克制对齐，确保图表服务于快速对比而不是制造花哨噪音。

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
if (id === 'table-visual-cells') {
    const rows = [
      { name: '搜索引擎投放', sub: 'SEM · 华东', path: 'M2 16 L18 14 L34 11 L50 8 L66 4', score: 94, level: 'success', team: ['A','L'], pct: 92 },
      { name: '内容社媒矩阵', sub: '小红书/B站', path: 'M2 10 L18 13 L34 9 L50 12 L66 10', score: 71, level: 'warning', team: ['S','C','M'], pct: 68 },
      { name: '线下展会线索', sub: 'Q4 峰会', path: 'M2 5 L18 8 L34 11 L50 14 L66 16', score: 43, level: 'danger', team: ['R'], pct: 41 },
    ];
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th>渠道名称</th><th>近7日趋势</th><th style="text-align:center;">热力评分</th><th>协作人</th><th style="width:110px;">达成率</th></tr></thead>
        <tbody>
          ${rows.map(r => `<tr>
            <td><div style="font-weight:600;">${r.name}</div><div style="font-size:11px;color:var(--c-muted);">${r.sub}</div></td>
            <td><svg width="68" height="20" viewBox="0 0 68 20" fill="none"><path d="${r.path}" stroke="var(--c-${r.level})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></td>
            <td style="text-align:center;"><span class="num" style="display:inline-block;padding:3px 9px;border-radius:6px;font-weight:700;background:color-mix(in srgb,var(--c-${r.level}) 16%,var(--c-surface));color:var(--c-${r.level});">${r.score} 分</span></td>
            <td><div style="display:flex;">${r.team.map((m,i)=>`<span style="width:22px;height:22px;border-radius:50%;background:var(--c-primary);color:var(--c-on-primary);border:2px solid var(--c-surface);font-size:10px;font-weight:700;display:grid;place-items:center;margin-left:${i?-6:0}px;">${m}</span>`).join('')}</div></td>
            <td><div style="display:flex;align-items:center;gap:6px;"><div style="flex:1;height:6px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:${r.pct}%;height:100%;background:var(--c-${r.level});"></div></div><span class="num" style="font-size:11px;">${r.pct}%</span></div></td>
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
