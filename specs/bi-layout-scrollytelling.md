---
id: bi-layout-scrollytelling
name: 固定图表 + 滚动解说叙事报告（Scrollytelling）
enName: Sticky Visual + Scrolling Narrative (Scrollytelling)
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-scrollytelling.md
---

# 固定图表 + 滚动解说叙事报告（Scrollytelling）（Sticky Visual + Scrolling Narrative (Scrollytelling)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

年度数据复盘、深度专题洞察、对外发布的互动式数据故事（参考《纽约时报》/ Apple 网页）：一侧核心图表固定吸顶，另一侧随着阅读步骤推进逐段高亮解读不同数据点。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 左右分栏（如左 55% position: sticky 固定图表舞台 + 右 45% 叙事卡片流）。
2. 阅读/点击右侧不同故事步骤（步骤 1 → 步骤 2 → 步骤 3）时，左侧主图自动切换高亮焦点与批注，读者绝不会“看文字忘了图长啥样”。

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
if (id === 'bi-layout-scrollytelling') {
    const steps = [
      { idx: 0, title: '阶段 1 · Q1 起步蓄力', desc: '新产品上线初期，靠自然口碑缓慢爬坡至 ¥420w。', hi: 0 },
      { idx: 1, title: '阶段 2 · Q3 拐点爆发', desc: '企业版发布叠加生态渠道发力，单季跃升 +52%。', hi: 2 },
      { idx: 2, title: '阶段 3 · Q4 站稳高点', desc: '老客续费率达 94%，营收突破 ¥1,400w 新高。', hi: 3 },
    ];
    const cur = steps[ui.storyStep];
    const heights = [34, 48, 76, 100];
    const labels = ['Q1','Q2','Q3','Q4'];
    return `<div class="demo-box" style="display:grid;grid-template-columns:1.1fr 1fr;gap:10px;align-items:stretch;">
      <div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;justify-content:space-between;">
        <div style="font-size:10.5px;font-family:var(--font-mono);color:var(--c-primary);font-weight:700;">PINNED CHART · 固定舞台</div>
        <div style="display:flex;align-items:flex-end;gap:10px;height:78px;padding-top:10px;">
          ${heights.map((h,i)=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
            <div style="width:100%;height:${h}%;border-radius:4px 4px 0 0;transition:all .2s;background:${i===cur.hi?'var(--c-primary)':'var(--c-border)'};"></div>
            <span style="font-size:10px;font-weight:${i===cur.hi?700:500};color:${i===cur.hi?'var(--c-primary)':'var(--c-muted)'};">${labels[i]}</span>
          </div>`).join('')}
        </div>
        <div style="font-size:11px;color:var(--c-muted);margin-top:6px;">当前高亮：<strong>${labels[cur.hi]}</strong>（点击右侧步骤切换）</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${steps.map(s=>`<div onclick="ui.storyStep=${s.idx};renderGrid()" style="padding:7px 9px;border-radius:6px;cursor:pointer;border:1px solid ${ui.storyStep===s.idx?'var(--c-primary)':'var(--c-border)'};background:${ui.storyStep===s.idx?'color-mix(in srgb,var(--c-primary) 10%,var(--c-surface))':'var(--c-surface)'};">
          <div style="font-size:11.5px;font-weight:700;color:${ui.storyStep===s.idx?'var(--c-primary)':'var(--c-ink)'};">${s.title}</div>
          <div style="font-size:11px;color:var(--c-muted);margin-top:2px;line-height:1.4;">${s.desc}</div>
        </div>`).join('')}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
