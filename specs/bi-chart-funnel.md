---
id: bi-chart-funnel
name: 转化漏斗图（带相邻转化率）
enName: Conversion Funnel Chart
type: bi-pattern
category: 图表选型图鉴
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-chart-funnel.md
---

# 转化漏斗图（带相邻转化率）（Conversion Funnel Chart）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

分析用户增长、销售商机、电商下单等有明确先后阶段的流程流失点，一眼定位“掉得最狠的那一步”。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 每层清晰标注「阶段名称 + 绝对人数/单量 + 相对首步总转化率」。
2. 相邻两层之间用箭头标注「环节转化率（Step Conversion）」，流失最严重环节可用预警色高亮提示。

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
if (id === 'bi-chart-funnel') {
    const stages = [
      { name: '1. 落地页访问 UV', val: '42,000', w: 100, step: null },
      { name: '2. 注册体验账号', val: '9,240', w: 72, step: '转化 22.0%' },
      { name: '3. 创建首个看板', val: '4,158', w: 48, step: '转化 45.0%' },
      { name: '4. 升级付费团队', val: '748', w: 28, step: '⚠ 瓶颈 18.0%' },
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:6px;">
      ${stages.map((s, i) => `
        ${s.step ? `<div style="text-align:center;font-size:11px;font-weight:700;color:${i===3?'var(--c-warning)':'var(--c-muted)'};">↓ ${s.step}</div>` : ''}
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:130px;font-size:12px;font-weight:600;">${s.name}</div>
          <div style="flex:1;display:flex;justify-content:center;">
            <div style="width:${s.w}%;padding:6px 10px;border-radius:6px;text-align:center;font-size:12px;font-weight:700;background:color-mix(in srgb,var(--c-primary) ${100-i*20}%,var(--c-surface));color:${i<2?'var(--c-on-primary)':'var(--c-ink)'};" class="num">${s.val}</div>
          </div>
        </div>
      `).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
