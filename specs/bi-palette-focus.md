---
id: bi-palette-focus
name: 焦点强调配色法（灰衬托 + 单色高亮）
enName: Focus Highlight + Grayscale Context
type: bi-pattern
category: 数据配色与语义
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-palette-focus.md
---

# 焦点强调配色法（灰衬托 + 单色高亮）（Focus Highlight + Grayscale Context）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

数据分析汇报最显专业和高级的配色心法：当图表有 4~8 条线/柱子时，别让每条线都五颜六色，而是把背景对比项全部置灰，只高亮你要讲的主角！

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 非重点对比系列统一使用浅中性灰（opacity 0.45~0.6），降低视觉干扰。
2. 唯一核心系列使用品牌主色 + 加粗线宽（2.5px~3px）+ 末端直接标注数值与名称，观众 1 秒锁定重点。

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
if (id === 'bi-palette-focus') {
    const series = [
      { id: 'east', name: '华东大区', val: '¥482w', path: 'M12 88 L88 76 L164 62 L240 42 L316 18' },
      { id: 'south', name: '华南大区', val: '¥340w', path: 'M12 72 L88 68 L164 70 L240 58 L316 48' },
      { id: 'north', name: '华北大区', val: '¥265w', path: 'M12 64 L88 74 L164 66 L240 72 L316 68' },
      { id: 'west', name: '西南大区', val: '¥190w', path: 'M12 96 L88 92 L164 88 L240 86 L316 84' },
    ];
    return `<div class="demo-box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <span style="font-size:12px;color:var(--c-muted);">点击切换要聚焦汇报的线条（其余自动变灰退居背景）：</span>
        <div style="display:flex;gap:4px;">
          ${series.map(s=>`<button class="btn btn-xs ${ui.focusSeries===s.id?'primary':''}" onclick="ui.focusSeries='${s.id}';renderGrid()">${s.name}</button>`).join('')}
        </div>
      </div>
      <svg viewBox="0 0 390 112" width="100%" height="114" style="display:block;">
        ${series.filter(s=>s.id!==ui.focusSeries).map(s=>`<path d="${s.path}" fill="none" stroke="var(--c-border)" stroke-width="1.8" stroke-linecap="round"/>`).join('')}
        ${series.filter(s=>s.id===ui.focusSeries).map(s=>{
          const endY = Number(s.path.split(' ').pop());
          return `<path d="${s.path}" fill="none" stroke="var(--c-primary)" stroke-width="3" stroke-linecap="round"/>
            <circle cx="316" cy="${endY}" r="4" fill="var(--c-primary)"/>
            <text x="324" y="${endY+4}" font-size="11" font-weight="700" fill="var(--c-primary)">${s.name} ${s.val}</text>`;
        }).join('')}
      </svg>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
