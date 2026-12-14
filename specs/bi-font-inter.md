---
id: bi-font-inter
name: 现代极简 BI 字体：Inter + 思源黑体 + JetBrains Mono
enName: Inter + Noto Sans SC + JetBrains Mono (SIL OFL 免费商用)
type: bi-pattern
category: 字体搭配参考
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-font-inter.md
---

# 现代极简 BI 字体：Inter + 思源黑体 + JetBrains Mono（Inter + Noto Sans SC + JetBrains Mono (SIL OFL 免费商用)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

最稳妥的现代 BI 看板、SaaS 后台与通用数据报告默认首选（Linear / Vercel / Notion 同源），小字号清晰、等宽数字极其利落。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 西文与数字走 Inter，中文自动回退思源黑体（Noto Sans SC），编码与精确财务列走 JetBrains Mono。
2. 推荐中文正文 14px / 行高 1.7，标题 20~32px / 字距 -0.02em。

## 2.1 字体引入与 CSS 栈

- **授权**：SIL OFL 免费可商用
- **CDN**：`<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&family=Noto+Sans+SC:wght@400;600;700&display=swap" rel="stylesheet" />`
- **Display 标题**：`'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif`
- **Body 正文**：`'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif`
- **Number / Mono**：`'JetBrains Mono', 'Inter', monospace`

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
/* Font Pairing: bi-font-inter */
:root {
  --font-display: 'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif;
  --font-body: 'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif;
  --font-num: 'JetBrains Mono', 'Inter', monospace;
}
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
