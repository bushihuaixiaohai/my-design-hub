---
id: bi-layout-f-exec
name: F 型高管经营总览骨架
enName: F-Pattern Executive BI Dashboard
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-f-exec.md
---

# F 型高管经营总览骨架（F-Pattern Executive BI Dashboard）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

周报/月报经营看板最经典的通用黄金架构，契合人眼自上而下、从左到右的 F 型扫视习惯。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 第 1 层（顶栏）：全局时间/维度筛选条 + 数据更新时间 + 导出按钮。
2. 第 2 层（KPI 带）：等宽 4~5 张核心指标卡，1 秒看全盘健康度。
3. 第 3 层（主分析区，12 栅格按 8:4 切分）：左 2/3 放核心趋势大图，右 1/3 放结构占比或 Top 排名。
4. 第 4 层（明细落地）：底栏放可筛选、可排序的异常/明细数据表。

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
if (id === 'bi-layout-f-exec') {
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:8px;font-size:11px;">
      <div style="padding:7px 10px;border-radius:6px;background:var(--c-surface-2);display:flex;justify-content:space-between;font-weight:600;">
        <span>① 顶栏：全局时间/大区筛选 + 同比开关</span><span style="color:var(--c-muted);">T+1 更新 · 导出</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
        ${['KPI 1 总营收','KPI 2 毛利率','KPI 3 活跃数','KPI 4 转化率'].map(k=>`<div style="padding:10px 8px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-canvas);text-align:center;font-weight:600;">${k}</div>`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:6px;">
        <div style="padding:20px 10px;border-radius:6px;border:1px dashed var(--c-primary);background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));text-align:center;font-weight:700;color:var(--c-primary);">③ 左 2/3：核心主趋势大图（折线/瀑布）</div>
        <div style="padding:20px 10px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-canvas);text-align:center;font-weight:600;">右 1/3：占比/Top排行</div>
      </div>
      <div style="padding:9px 10px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-surface-2);text-align:center;font-weight:600;">④ 底部：异常明细与可导出数据表</div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
