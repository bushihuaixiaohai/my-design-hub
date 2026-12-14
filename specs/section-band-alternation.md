---
id: section-band-alternation
name: 明暗色带交替区块（无边框分隔）
enName: Alternating Surface Band Sections
type: component
category: 页面章节分隔
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/section-band-alternation.md
---

# 明暗色带交替区块（无边框分隔）（Alternating Surface Band Sections）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

追求高级感与呼吸感的官网、产品介绍页、年度报告或现代 SaaS 工作台（Apple / Stripe / Linear 标志性手法）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 不用生硬的线条框住每个模块，而是通过「纯白/主画布底 → 浅灰/柔和次表面底 → 深色反色强调带」的整幅背景色交替自然区分章节。
2. 每个色带配合较大的上下内边距（Section Padding）与左上角小型眉标（Eyebrow），视觉极具节奏感。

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
if (id === 'section-band-alternation') {
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:14px 18px;background:var(--c-surface);">
        <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">SECTION 01 · CANVAS BAND</div>
        <div style="font-size:14px;font-weight:700;margin-top:3px;">浅色主画布章节（无生硬边框）</div>
        <div style="font-size:12px;color:var(--c-muted);margin-top:2px;">依靠背景明暗对比与上下留白自然分隔章节。</div>
      </div>
      <div style="padding:14px 18px;background:var(--c-surface-2);">
        <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">SECTION 02 · TINTED SURFACE BAND</div>
        <div style="font-size:14px;font-weight:700;margin-top:3px;">柔和浅灰交替色带</div>
        <div style="font-size:12px;color:var(--c-muted);margin-top:2px;">适合放数据总览、客户案例或参数对照表。</div>
      </div>
      <div style="padding:14px 18px;background:var(--c-ink);color:var(--c-canvas);">
        <div style="font-family:var(--font-mono);font-size:10.5px;opacity:0.75;font-weight:700;">SECTION 03 · INVERSE EMPHASIS BAND</div>
        <div style="font-size:14px;font-weight:700;margin-top:3px;">反色深色强调章节带</div>
        <div style="font-size:12px;opacity:0.78;margin-top:2px;">制造强视觉停顿，常用于核心数据亮点或行动召唤（CTA）。</div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
