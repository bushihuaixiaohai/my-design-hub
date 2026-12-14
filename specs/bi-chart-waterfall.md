---
id: bi-chart-waterfall
name: 瀑布图（增减归因分析）
enName: Waterfall Chart
type: bi-pattern
category: 图表选型图鉴
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-chart-waterfall.md
---

# 瀑布图（增减归因分析）（Waterfall Chart）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

向管理层解释“从上期到本期，哪些正向因素拉高了、哪些负向因素拖低了”（如利润归因、预算偏差、MRR 净增拆解）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 首尾两柱（期初值 / 期末值）从 0 基线起画并使用中性深色或主色；中间增减柱悬空衔接，并用浅虚线水平串联。
2. 正向增量与负向减量严格遵循全局涨跌语义色，每根柱子顶部直接标注带 +/- 符号的具体数值。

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
if (id === 'bi-chart-waterfall') {
    // 6 bars: Start 100, +42, +18, -14, -6, End 140 (scale: 160 -> 110px height)
    const bars = [
      { label: '上月基数', y: 46, h: 68, val: '100', color: 'var(--c-muted)' },
      { label: '新签增长', y: 17, h: 29, val: '+42', color: pos },
      { label: '老客增购', y: 5, h: 12, val: '+18', color: pos },
      { label: '到期流失', y: 5, h: 10, val: '-14', color: neg },
      { label: '折扣让利', y: 15, h: 4, val: '-6', color: neg },
      { label: '本月净额', y: 19, h: 95, val: '140', color: 'var(--c-primary)' },
    ];
    return `<div class="demo-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-size:12.5px;">Q4 营收净增归因拆解（单位：万元）</strong>
        <button class="btn btn-xs" onclick="ui.polarity=ui.polarity==='green-up'?'red-up':'green-up';renderGrid()">切换：${ui.polarity==='green-up'?'绿涨红跌':'红涨绿跌'}</button>
      </div>
      <svg viewBox="0 0 420 144" width="100%" height="148" style="display:block;">
        <line x1="12" y1="114" x2="408" y2="114" stroke="var(--c-border)" stroke-width="1"/>
        ${bars.map((b, i) => {
          const x = 22 + i * 64;
          const next = bars[i + 1];
          const connY = i === 0 ? 46 : (i === 1 ? 17 : (i === 2 ? 5 : (i === 3 ? 15 : (i === 4 ? 19 : null))));
          return `
            ${next && connY !== null ? `<line x1="${x+42}" y1="${connY}" x2="${x+64}" y2="${connY}" stroke="var(--c-border)" stroke-dasharray="3 2" stroke-width="1"/>` : ''}
            <rect x="${x}" y="${b.y}" width="42" height="${Math.max(b.h,4)}" rx="4" fill="${b.color}" fill-opacity="${i===0?0.35:0.9}"/>
            <text x="${x+21}" y="${Math.max(b.y-4,11)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${b.color}" font-family="JetBrains Mono,monospace">${b.val}</text>
            <text x="${x+21}" y="131" text-anchor="middle" font-size="10.5" fill="var(--c-muted)">${b.label}</text>
          `;
        }).join('')}
      </svg>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
