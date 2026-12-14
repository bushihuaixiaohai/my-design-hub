---
id: layout-page-width
name: HTML 报告页面宽度与留白规范（4 种容器尺度）
enName: Page Container Width & Margin Standards (4 Scales)
type: component
category: 页面宽度与导航
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/layout-page-width.md
---

# HTML 报告页面宽度与留白规范（4 种容器尺度）（Page Container Width & Margin Standards (4 Scales)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

做 HTML 数据报告或 BI 看板前先定好页面宽度：是要 100% 铺满屏幕、左右微留白、标准居中，还是像咨询报告一样居中大留白？直接一键选定发给 Agent。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 全屏铺满（full · width: 100%, padding: 0 16px）：适合大屏监控、超宽 15+ 列 ERP/BI 明细表。
2. ② 宽屏微留白（wide · max-width: 1480px, padding: 0 24px）：现代 BI 经营看板与工作台黄金尺寸，大屏利用率高又不贴边。
3. ③ 标准居中（standard · max-width: 1180px, margin: 0 auto）：常规多卡片分析页与 SaaS 详情页。
4. ④ 居中大留白阅读流（reading · max-width: 880px, margin: 0 auto）：最适合麦肯锡式数据分析长报告、文字+图表复盘与导出 PDF，左右留出大幅高级感空白。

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
if (id === 'layout-page-width') {
    const modes = {
      full:     { label: '全屏铺满 100%', css: 'width: 100%; padding: 0 16px;', barW: '97%', desc: '几乎无左右空白 · 适合监控大屏与 15+ 列超宽明细表' },
      wide:     { label: '宽屏微留白',    css: 'max-width: 1480px; padding: 0 24px;', barW: '86%', desc: '左右略留呼吸边距 · BI 经营看板与工作台首选' },
      standard: { label: '标准居中',      css: 'max-width: 1180px; margin: 0 auto;', barW: '70%', desc: '左右均衡留白 · 通用 SaaS 分析页与卡片列表' },
      reading:  { label: '居中大留白报告', css: 'max-width: 880px; margin: 0 auto;', barW: '52%', desc: '左右留出大幅高级感空白 · 咨询级数据分析长报告 / PDF' },
    };
    const m = modes[ui.pageWidthMode];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${Object.entries(modes).map(([k,v])=>`<button class="btn btn-xs ${ui.pageWidthMode===k?'primary':''}" onclick="ui.pageWidthMode='${k}';renderGrid()">${v.label}</button>`).join('')}
      </div>
      <!-- Simulated browser viewport showing exact side margins -->
      <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);background:repeating-linear-gradient(45deg,var(--c-canvas),var(--c-canvas) 6px,var(--c-surface-2) 6px,var(--c-surface-2) 12px);padding:10px 6px;">
        <div style="width:${m.barW};margin:0 auto;background:var(--c-surface);border:1.5px solid var(--c-primary);border-radius:6px;padding:12px;transition:width .22s ease;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;">
            <strong style="color:var(--c-primary);">内容主容器（${m.label}）</strong>
            <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);">${m.css}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <div style="height:26px;border-radius:4px;background:var(--c-surface-2);"></div>
            <div style="height:26px;border-radius:4px;background:var(--c-surface-2);"></div>
            <div style="height:26px;border-radius:4px;background:var(--c-surface-2);"></div>
          </div>
          <div style="height:36px;border-radius:4px;background:color-mix(in srgb,var(--c-primary) 10%,var(--c-surface));display:grid;place-items:center;font-size:11px;color:var(--c-muted);">${m.desc}</div>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
