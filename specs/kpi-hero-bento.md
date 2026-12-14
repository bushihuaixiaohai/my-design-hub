---
id: kpi-hero-bento
name: 主次非对称 Bento 指标看板
enName: Hero + Sub-KPI Bento Grid
type: component
category: KPI 指标卡
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/kpi-hero-bento.md
---

# 主次非对称 Bento 指标看板（Hero + Sub-KPI Bento Grid）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

页面顶部有 1 个绝对核心的“北极星指标”（如总 GMV）和 4 个辅助观测指标，避免 5 张等大卡片平铺导致没有视觉焦点。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 左侧大卡占 1.3 倍宽且跨 2 行高度，放核心北极星指标 + 迷你柱状分布图 + 核心结论标签。
2. 右侧 2×2 紧凑网格放 4 个辅助次级指标，形成清晰的主次阅读节奏（Bento Box 便当盒美学）。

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
if (id === 'kpi-hero-bento') {
    return `<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:10px;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <span class="d-pill">★ 北极星核心指标</span>
          <div style="font-size:12.5px;color:var(--c-muted);margin-top:8px;">平台月度交易总额 GMV</div>
          <div class="num" style="text-align:left;font-size:30px;font-weight:700;margin-top:2px;">¥12.48M</div>
        </div>
        <div style="display:flex;align-items:flex-end;gap:4px;height:36px;">
          ${[42,56,48,66,74,69,88,100].map((h,i)=>`<span style="flex:1;height:${h}%;border-radius:3px;background:${i===7?'var(--c-primary)':'color-mix(in srgb,var(--c-primary) 28%,var(--c-surface-2))'};"></span>`).join('')}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${[['付费企业','1,284','+6.4%'],['客单价','¥9,720','+2.1%'],['转化率','4.82%','+0.5%'],['复购率','68.5%','+3.2%']].map(k=>`
          <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-btn);padding:10px 11px;">
            <div style="font-size:11px;color:var(--c-muted);">${k[0]}</div>
            <div class="num" style="text-align:left;font-size:16px;font-weight:700;margin:3px 0;">${k[1]}</div>
            <div style="font-size:11px;color:var(--c-success);font-weight:600;">${k[2]}</div>
          </div>
        `).join('')}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
