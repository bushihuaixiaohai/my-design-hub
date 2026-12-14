---
id: kpi-comparison-multi
name: 多维对比 / 主副拆分 KPI 卡
enName: Multi-Dimension & Breakdown KPI
type: component
category: KPI 指标卡
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/kpi-comparison-multi.md
---

# 多维对比 / 主副拆分 KPI 卡（Multi-Dimension & Breakdown KPI）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

一个核心汇总数字下面需要同时看清构成拆解（如总营收拆分为“新签 / 续费 / 增购”，或“今日 / 昨日 / 近7日均值”横向对比）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 上半区展示主指标大数值与整体环比；中间用细分割线隔开。
2. 下半区用 3 等分网格展示构成子项（含各子项数值与占比），用竖向细线分隔，一张卡片替代三张零散小卡。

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
if (id === 'kpi-comparison-multi') {
    return `<div class="demo-box" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:12px;border-bottom:1px solid var(--c-border);">
        <div>
          <div style="font-size:12px;color:var(--c-muted);">本月签约总合同额（含构成拆解）</div>
          <div class="num" style="text-align:left;font-size:28px;font-weight:700;margin-top:3px;">¥642,800</div>
        </div>
        <span class="d-pill">较上月 +14.2%</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0;padding-top:12px;">
        ${[['新签客户','¥368,000','占比 57%'],['老客续费','¥194,800','占比 30%'],['增购扩容','¥80,000','占比 13%']].map((x, i) => `
          <div style="padding:${i===0?'0 10px 0 0':(i===2?'0 0 0 12px':'0 12px')};${i>0?'border-left:1px solid var(--c-border);':''}">
            <div style="font-size:11.5px;color:var(--c-muted);">${x[0]}</div>
            <div class="num" style="text-align:left;font-size:15px;font-weight:700;margin:3px 0;">${x[1]}</div>
            <div style="font-size:11px;color:var(--c-primary);font-weight:600;">${x[2]}</div>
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
