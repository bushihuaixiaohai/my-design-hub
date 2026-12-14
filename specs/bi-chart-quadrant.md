---
id: bi-chart-quadrant
name: 四象限气泡图（战略矩阵分析）
enName: Quadrant Bubble / Scatter Chart
type: bi-pattern
category: 图表选型图鉴
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-chart-quadrant.md
---

# 四象限气泡图（战略矩阵分析）（Quadrant Bubble / Scatter Chart）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

同时衡量 3 个维度（X 轴效率/增速、Y 轴毛利/留存、气泡面积代表规模），做波士顿矩阵、渠道投放优先级或客户分层汇报。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 用中位数或均值虚线十字切分 4 个象限，四角淡色标注业务象限名（如“明星扩张 / 潜力孵化 / 现金牛 / 止损优化”）。
2. 气泡半透明填充 + 清晰边框避免遮挡，重点气泡直接引出名称标签。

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
if (id === 'bi-chart-quadrant') {
    const pts = [
      { x: 280, y: 38, r: 16, name: '企业直客', hi: true },
      { x: 245, y: 62, r: 11, name: '生态伙伴', hi: true },
      { x: 96, y: 42, r: 10, name: '内容社媒', hi: false },
      { x: 270, y: 116, r: 13, name: '搜索广告', hi: false },
      { x: 105, y: 122, r: 8, name: '线下展会', hi: false },
    ];
    return `<div class="demo-box">
      <svg viewBox="0 0 380 156" width="100%" height="156" style="display:block;">
        <rect x="10" y="8" width="360" height="140" rx="6" fill="var(--c-canvas)" stroke="var(--c-border)"/>
        <line x1="190" y1="8" x2="190" y2="148" stroke="var(--c-border)" stroke-dasharray="4 3"/>
        <line x1="10" y1="78" x2="370" y2="78" stroke="var(--c-border)" stroke-dasharray="4 3"/>
        <text x="20" y="23" font-size="10" fill="var(--c-muted)" font-weight="600">潜力孵化（高利低速）</text>
        <text x="360" y="23" text-anchor="end" font-size="10" fill="var(--c-primary)" font-weight="700">★ 明星渠道（高利高速）</text>
        <text x="20" y="140" font-size="10" fill="var(--c-danger)" font-weight="600">待优化（低利低速）</text>
        <text x="360" y="140" text-anchor="end" font-size="10" fill="var(--c-muted)" font-weight="600">现金牛（薄利多销）</text>
        ${pts.map(p => `
          <circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="${p.hi?'var(--c-primary)':'var(--c-muted)'}" fill-opacity="${p.hi?0.28:0.18}" stroke="${p.hi?'var(--c-primary)':'var(--c-muted)'}" stroke-width="1.8"/>
          <text x="${p.x}" y="${p.y+p.r+11}" text-anchor="middle" font-size="10" font-weight="${p.hi?700:500}" fill="${p.hi?'var(--c-ink)':'var(--c-muted)'}">${p.name}</text>
        `).join('')}
      </svg>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
