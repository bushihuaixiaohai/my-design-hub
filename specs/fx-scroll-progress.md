---
id: fx-scroll-progress
name: 滚动进度
enName: Scroll Progress Bar
type: effect
category: 滚动
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/fx-scroll-progress.md
---

# 滚动进度（Scroll Progress Bar）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

顶部细进度条实时显示当前长文档/报告的阅读百分比（框内滚体验）

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 实现要点：Fixed top bar width = (scrollTop / (scrollHeight - clientHeight)) * 100%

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
case 'fx-scroll-progress':
      return `<div class="mini-scroll" onscroll="onScrollProg(this)">
        <div style="position:sticky;top:0;height:4px;background:var(--surface-2);z-index:2;"><div class="sp-fill" style="height:100%;width:8%;background:linear-gradient(90deg,#6366f1,#22d3ee);"></div></div>
        <div style="padding:12px;font-size:11.5px;color:var(--muted);line-height:2.1;"><strong class="sp-pct" style="color:var(--ink);">阅读进度：0%</strong><br>向下滚动查看顶部细进度条变化<br>常见于长分析报告与技术文档<br>让读者清晰预估剩余阅读长度<br>继续滚动至 100% 底部...</div>
      </div>`;
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
