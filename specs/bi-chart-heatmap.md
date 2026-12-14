---
id: bi-chart-heatmap
name: 矩阵热力图（双维度密度分布）
enName: Matrix Heatmap
type: bi-pattern
category: 图表选型图鉴
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-chart-heatmap.md
---

# 矩阵热力图（双维度密度分布）（Matrix Heatmap）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

同时看两个分类维度的交叉强弱（如“星期一~周日 × 24小时”订单高峰、“大区 × 产品线”毛利率分布）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 使用单色顺序色阶（浅 → 深），色阶越深数值越高；深色格子内文字自动切白色保证可读性。
2. 顶部或底部配简洁色阶图例（低 → 高），悬停或格内直接显示精确值。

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
if (id === 'bi-chart-heatmap') {
    const cols = ['09:00','12:00','15:00','18:00','21:00'];
    const grid = [
      ['周一', [28, 52, 84, 65, 31]],
      ['周三', [34, 61, 95, 78, 42]],
      ['周五', [40, 74, 88, 60, 22]],
      ['周日', [12, 24, 38, 45, 68]],
    ];
    return `<div class="demo-box">
      <div style="display:grid;grid-template-columns:46px repeat(5,1fr);gap:4px;font-size:11.5px;text-align:center;">
        <div></div>${cols.map(c=>`<div style="color:var(--c-muted);font-family:var(--font-mono);padding-bottom:3px;">${c}</div>`).join('')}
        ${grid.map(([day, vals]) => `
          <div style="display:grid;place-items:center;font-weight:600;color:var(--c-muted);">${day}</div>
          ${vals.map(v => `<div class="num" style="padding:8px 4px;border-radius:5px;font-weight:700;background:color-mix(in srgb,var(--c-primary) ${v}%,var(--c-surface-2));color:${v>58?'var(--c-on-primary)':'var(--c-ink)'};">${v}</div>`).join('')}
        `).join('')}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
