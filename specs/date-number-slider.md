---
id: date-number-slider
name: 日期区间、步进器与滑块
enName: Date Range / Stepper / Slider
type: component
category: 下拉框与富输入
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/date-number-slider.md
---

# 日期区间、步进器与滑块（Date Range / Stepper / Slider）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

精确录入数值、起止时间段或比例阈值（如报表时间范围、采购数量、折扣百分比、并发上限）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 日期区间：内置快捷预设胶囊（近 7 天 / 近 30 天 / 本季度）+ 起止日期双框。
2. 数字步进器（Stepper）：左右 − / + 按钮 + 居中可手输等宽数字，到达极值自动禁用按钮。
3. 范围滑块（Slider）：轨道填充主色并实时同步显示精确数值徽章。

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
if (id === 'date-number-slider') {
    const map = { '7d': ['2026-12-06','2026-12-13'], '30d': ['2026-11-13','2026-12-13'], 'q': ['2026-10-01','2026-12-13'] };
    const [d1, d2] = map[ui.datePreset];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span class="d-label" style="margin:0;">统计日期区间</span>
          <div style="display:flex;gap:4px;">
            ${[['7d','近7天'],['30d','近30天'],['q','本季度']].map(([k,l])=>`<button class="btn btn-xs ${ui.datePreset===k?'primary':''}" onclick="ui.datePreset='${k}';renderGrid()">${l}</button>`).join('')}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;">
          <input class="d-input num" style="text-align:center;" value="${d1}" readonly />
          <span style="color:var(--c-muted);">→</span>
          <input class="d-input num" style="text-align:center;" value="${d2}" readonly />
        </div>
      </div>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;">
        <div>
          <span class="d-label">步进器（数量）</span>
          <div style="display:inline-flex;align-items:center;border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
            <button class="btn btn-xs" style="border:none;border-radius:0;" onclick="ui.stepperVal=Math.max(1,ui.stepperVal-1);renderGrid()">−</button>
            <span class="num" style="padding:0 12px;font-weight:700;">${ui.stepperVal}</span>
            <button class="btn btn-xs" style="border:none;border-radius:0;" onclick="ui.stepperVal++;renderGrid()">+</button>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;"><span class="d-label">告警阈值滑块</span><span class="d-pill">${ui.sliderVal}%</span></div>
          <input type="range" min="0" max="100" value="${ui.sliderVal}" style="width:100%;accent-color:var(--c-primary);" oninput="ui.sliderVal=this.value;renderGrid()" />
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
