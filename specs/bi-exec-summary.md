---
id: bi-exec-summary
name: 执行摘要三栏卡（Executive Summary）
enName: Executive Summary 3-Pillar Card
type: bi-pattern
category: 结论与洞察排版
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-exec-summary.md
---

# 执行摘要三栏卡（Executive Summary）（Executive Summary 3-Pillar Card）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

放在每份数据分析报告的最开头，确保没时间看完整篇的老板 15 秒内拿到全部关键信息。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 固定三段式结构：① 核心结论（发生了什么，带加粗核心数字）；② 关键归因（为什么发生）；③ 建议动作（接下来做什么、预期收益）。
2. 卡片顶部配主色强调边线或柔和底色，与正文形成清晰视觉锚点。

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
if (id === 'bi-exec-summary') {
    const cols = [
      ['01 核心结论', 'Q4 营收 ¥1,400 万，超目标 12%，华东区贡献 60% 增量。', 'var(--c-primary)'],
      ['02 关键归因', '大客户续费率提升至 94%，但 SMB 自助渠道转化下降 4.2%。', 'var(--c-warning)'],
      ['03 行动建议', '1 月底前优化注册到首看板引导，预计挽回 ¥180 万/季 ARR。', 'var(--c-success)'],
    ];
    return `<div class="demo-box" style="border-top:3px solid var(--c-primary);">
      <div style="font-size:11px;font-family:var(--font-mono);font-weight:700;color:var(--c-primary);margin-bottom:8px;">EXECUTIVE SUMMARY · 15秒速览</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
        ${cols.map(([t,b,c])=>`<div style="padding:10px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);">
          <div style="font-size:11.5px;font-weight:700;color:${c};margin-bottom:5px;">${t}</div>
          <div style="font-size:12px;line-height:1.5;color:var(--c-ink);">${b}</div>
        </div>`).join('')}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
