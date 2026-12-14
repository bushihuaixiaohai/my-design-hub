---
id: bi-ibcs-number-rules
name: IBCS 数值格式与单位统一规范
enName: IBCS Number & Unit Formatting Rules
type: bi-pattern
category: 口径、筛选与数值
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-ibcs-number-rules.md
---

# IBCS 数值格式与单位统一规范（IBCS Number & Unit Formatting Rules）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

写进 Agent 系统提示词的“细节防丑法则”：避免页面里数字不对齐、小数位忽长忽短、单位一会儿“元”一会儿“万”的低级专业硬伤。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 所有数字开启 font-variant-numeric: tabular-nums 且表格内统一右对齐，小数点纵向对齐。
2. 统一千分位分隔符；大额数据在表头/副标题统一声明“单位：万元”，格内不再重复写单位；百分比统一保留 1 位小数（如 +18.4%）。
3. 空值/缺失数据统一显示短横线 "—"，严禁显示 NaN、null 或把缺失数据误标为 0。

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
// bi-ibcs-number-rules
  return `<div class="demo-box" style="padding:0;overflow:hidden;">
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead><tr style="background:var(--c-surface-2);color:var(--c-muted);text-align:left;"><th style="padding:8px 10px;">规范维度</th><th style="padding:8px 10px;">❌ 常见不规范写法</th><th style="padding:8px 10px;">✅ IBCS 专业标准</th></tr></thead>
      <tbody>
        <tr style="border-top:1px solid var(--c-border);"><td style="padding:8px 10px;font-weight:600;">千分位与对齐</td><td style="padding:8px 10px;color:var(--c-danger);">1284500（左对齐）</td><td style="padding:8px 10px;color:var(--c-success);font-weight:700;" class="num">1,284,500（右对齐等宽）</td></tr>
        <tr style="border-top:1px solid var(--c-border);"><td style="padding:8px 10px;font-weight:600;">单位与小数位</td><td style="padding:8px 10px;color:var(--c-danger);">12万 / 85000元 / 18.432%</td><td style="padding:8px 10px;color:var(--c-success);font-weight:700;" class="num">表头标“万元” · 12.0 / 8.5 / +18.4%</td></tr>
        <tr style="border-top:1px solid var(--c-border);"><td style="padding:8px 10px;font-weight:600;">空值 / 缺失值</td><td style="padding:8px 10px;color:var(--c-danger);">0 / null / NaN</td><td style="padding:8px 10px;color:var(--c-success);font-weight:700;" class="num">—（明确区分缺失与零值）</td></tr>
      </tbody>
    </table>
  </div>`;
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
