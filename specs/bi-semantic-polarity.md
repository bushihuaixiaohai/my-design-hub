---
id: bi-semantic-polarity
name: 涨跌色系全局锁定规范
enName: Semantic Polarity Lock (Green-Up vs Red-Up)
type: bi-pattern
category: 数据配色与语义
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-semantic-polarity.md
---

# 涨跌色系全局锁定规范（Semantic Polarity Lock (Green-Up vs Red-Up)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

防止 AI 在同一份 BI 报告里上面用绿涨红跌、下面又变成红涨绿跌！提前锁定业务习惯并在全部 KPI、表格和瀑布图中全局一致。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 国际/互联网 SaaS 常规：绿涨红跌（正向增长绿 #16a34a，负向下降红 #dc2626）。
2. 中国金融/营收汇报习惯：红涨绿跌（正向增长红 #dc2626，负向下降绿 #16a34a）。
3. 对成本/流失率/延迟等“越低越好”的逆向指标，颜色必须表达“好坏”而非单纯正负（如下降 12% 标正向色）。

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
if (id === 'bi-semantic-polarity') {
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs ${ui.polarity==='green-up'?'primary':''}" onclick="ui.polarity='green-up';renderGrid()">绿涨红跌（国际 / SaaS 常规）</button>
        <button class="btn btn-xs ${ui.polarity==='red-up'?'primary':''}" onclick="ui.polarity='red-up';renderGrid()">红涨绿跌（中国金融 / 股市习惯）</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:12px;">
        <div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
          <div style="color:var(--c-muted);">营收增长（正向）</div>
          <div class="num" style="font-size:16px;font-weight:700;color:${pos};margin-top:4px;">↑ +24.6%</div>
        </div>
        <div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
          <div style="color:var(--c-muted);">毛利下滑（负向）</div>
          <div class="num" style="font-size:16px;font-weight:700;color:${neg};margin-top:4px;">↓ -5.2%</div>
        </div>
        <div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
          <div style="color:var(--c-muted);">获客成本（逆向利好）</div>
          <div class="num" style="font-size:16px;font-weight:700;color:${pos};margin-top:4px;">↓ -11.8% 利好</div>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
