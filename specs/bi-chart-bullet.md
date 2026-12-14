---
id: bi-chart-bullet
name: 子弹图（目标达成对比）
enName: Bullet Chart
type: bi-pattern
category: 图表选型图鉴
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-chart-bullet.md
---

# 子弹图（目标达成对比）（Bullet Chart）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

替代笨重的仪表盘（Gauge），在一行紧凑空间内同时展示“实际完成值 + 目标红线 + 差/良/优区间”，最适合 KPI 考核与大区目标对比。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 底层用 3 档由深到浅的中性灰带表示“不及格 / 良好 / 优秀”区间。
2. 中间细实心主色条表示实际完成值，垂直短粗标线表示目标基准线，右侧直接标出完成百分比。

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
if (id === 'bi-chart-bullet') {
    const rows = [
      { name: '华东大区', actual: 88, target: 80, label: '¥880w / 目标 800w (110%)' },
      { name: '华南大区', actual: 72, target: 80, label: '¥720w / 目标 800w (90%)' },
      { name: '华北大区', actual: 54, target: 75, label: '¥540w / 目标 750w (72%)' },
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--c-muted);">
        <span>灰带背景：差 (0-50) / 良 (50-80) / 优 (80-100)</span>
        <span><strong>｜</strong> 黑色竖线 = 目标线</span>
      </div>
      ${rows.map(r => `<div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
          <strong>${r.name}</strong><span class="num" style="color:var(--c-muted);">${r.label}</span>
        </div>
        <div style="position:relative;height:20px;border-radius:4px;overflow:hidden;display:flex;">
          <div style="width:50%;background:color-mix(in srgb,var(--c-ink) 12%,var(--c-surface));"></div>
          <div style="width:30%;background:color-mix(in srgb,var(--c-ink) 7%,var(--c-surface));"></div>
          <div style="width:20%;background:color-mix(in srgb,var(--c-ink) 3%,var(--c-surface));"></div>
          <div style="position:absolute;left:0;top:5px;height:10px;width:${r.actual}%;background:${r.actual>=r.target?'var(--c-primary)':'var(--c-warning)'};border-radius:0 3px 3px 0;"></div>
          <div style="position:absolute;left:${r.target}%;top:1px;bottom:1px;width:3px;background:var(--c-ink);border-radius:2px;"></div>
        </div>
      </div>`).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
