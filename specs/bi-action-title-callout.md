---
id: bi-action-title-callout
name: 结论前置标题 & 图表旁洞察批注
enName: Action Title & Insight Callout Box
type: bi-pattern
category: 结论与洞察排版
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-action-title-callout.md
---

# 结论前置标题 & 图表旁洞察批注（Action Title & Insight Callout Box）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

彻底告别“这是一张销售额柱状图”式的流水账报告，把每一张图表变成有观点、有依据、有建议的商业论据。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 主标题直接写核心判断（Action Title），副标题用小号灰字注明指标口径、单位与时间范围。
2. 图表右侧配 1/3 宽度的洞察批注卡，按「现象 Finding → 归因 Why → 建议 Action」三点提炼，并高亮关键数字。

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
if (id === 'bi-action-title-callout') {
    const isAct = ui.titleMode === 'action';
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs ${isAct?'primary':''}" onclick="ui.titleMode='action';renderGrid()">✅ 结论前置标题（推荐）</button>
        <button class="btn btn-xs ${!isAct?'primary':''}" onclick="ui.titleMode='plain';renderGrid()">❌ 传统流水账标题对比</button>
      </div>
      <div>
        <div style="font-size:14.5px;font-weight:700;color:${isAct?'var(--c-ink)':'var(--c-muted)'};">
          ${isAct ? '华东区增长 24%，拉动整体 Q4 营收超额 12% 达成' : '2026 年 Q4 各大区销售额统计图表'}
        </div>
        <div style="font-size:11.5px;color:var(--c-muted);margin-top:2px;">口径：含税签约合同额 · 单位：万元 · 周期：2026.10–12</div>
      </div>
      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:10px;">
        <div style="padding:14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:flex-end;gap:8px;height:96px;">
          ${[92,58,52,34].map((h,i)=>`<div style="flex:1;height:${h}%;border-radius:4px 4px 0 0;background:${i===0?'var(--c-primary)':'var(--c-border)'};"></div>`).join('')}
        </div>
        <div style="padding:10px 12px;border-radius:var(--r-btn);background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));border-left:3px solid var(--c-primary);font-size:11.5px;line-height:1.55;">
          <div><strong>现象：</strong>华东单区占比升至 46%</div>
          <div><strong>归因：</strong>金融大客续约率 +9%</div>
          <div><strong>建议：</strong>将华东方案复制到华南</div>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
