---
id: bi-palette-system
name: 分类 / 顺序 / 发散 3 套标准数据色板
enName: Categorical / Sequential / Diverging Palettes
type: bi-pattern
category: 数据配色与语义
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-palette-system.md
---

# 分类 / 顺序 / 发散 3 套标准数据色板（Categorical / Sequential / Diverging Palettes）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

解决普通品牌 UI 只有 1~2 个色导致 AI 画多系列 BI 图表乱配色的问题。直接把对应的 Hex 色板数组交给 Agent 写入 ECharts / AntV / Chart.js。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 分类色板（Categorical 6色）：区分独立业务线/渠道，色相区分清晰且明度均衡，避免刺眼荧光色。
2. 顺序色板（Sequential 5阶）：单色从极浅到极深，专用于热力图、地图密度。
3. 发散色板（Diverging 5阶）：负值端 → 中性浅灰 → 正值端，专用于利润正负、同比偏差。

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
if (id === 'bi-palette-system') {
    const sets = [
      { title: '分类色板（Categorical · 多业务线对比）', hex: ['#2563eb','#0ea5e9','#10b981','#f59e0b','#8b5cf6','#ec4899'] },
      { title: '顺序色板（Sequential · 热力图/浓度）', hex: ['#eff6ff','#bfdbfe','#60a5fa','#2563eb','#1e3a8a'] },
      { title: '发散色板（Diverging · 正负利润/偏差）', hex: ['#dc2626','#fca5a5','#e5e7eb','#86efac','#16a34a'] },
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      ${sets.map(st => `<div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;font-size:12px;">
          <strong>${st.title}</strong>
          <button class="btn btn-xs" onclick="copyText('${JSON.stringify(st.hex)}','已复制色板数组')">复制数组</button>
        </div>
        <div style="display:flex;gap:4px;height:24px;">
          ${st.hex.map(h=>`<div style="flex:1;background:${h};border-radius:4px;cursor:pointer;" title="${h}（点击复制）" onclick="copyText('${h}','已复制 ${h}')"></div>`).join('')}
        </div>
      </div>`).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
