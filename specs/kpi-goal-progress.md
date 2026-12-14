---
id: kpi-goal-progress
name: 目标进度条 / 环形仪表 KPI 卡
enName: Goal Progress & Ring Gauge KPI
type: component
category: KPI 指标卡
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/kpi-goal-progress.md
---

# 目标进度条 / 环形仪表 KPI 卡（Goal Progress & Ring Gauge KPI）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

有明确目标配额或上限容量的指标（如季度业绩达成率、预算消耗进度、存储空间使用率、SLA 达标率）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 横向进度款：大数字 + “当前值 / 目标值”对照 + 圆角进度条（接近上限自动变预警色）+ 达成百分比。
2. 环形仪表款：右侧配 SVG 环形进度圈（Ring Gauge）居中显示百分比，视觉聚焦度极强。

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
if (id === 'kpi-goal-progress') {
    const pct = 82;
    const dash = 157;
    const off = Math.round(dash * (1 - pct / 100));
    return `<div class="demo-box" style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;background:var(--c-canvas);border:none;padding:0;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--c-muted);"><span>Q4 销售额目标进度</span><strong style="color:var(--c-primary);">82%</strong></div>
        <div>
          <span class="num" style="font-size:24px;font-weight:700;">¥820k</span>
          <span style="font-size:12px;color:var(--c-muted);margin-left:6px;">/ 目标 ¥1,000k</span>
        </div>
        <div>
          <div style="height:8px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;">
            <div style="width:82%;height:100%;background:var(--c-primary);border-radius:99px;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--c-muted);margin-top:5px;"><span>距目标还差 ¥180k</span><span>剩余 18 天</span></div>
        </div>
      </div>
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:12px;color:var(--c-muted);margin-bottom:6px;">年度预算消耗率</div>
          <div class="num" style="text-align:left;font-size:22px;font-weight:700;">¥4.1M</div>
          <div style="font-size:11.5px;color:var(--c-warning);font-weight:600;margin-top:4px;">● 接近 85% 预警线</div>
        </div>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="25" fill="none" stroke="var(--c-surface-2)" stroke-width="6"/>
          <circle cx="32" cy="32" r="25" fill="none" stroke="var(--c-warning)" stroke-width="6" stroke-dasharray="${dash}" stroke-dashoffset="${off}" stroke-linecap="round" transform="rotate(-90 32 32)"/>
          <text x="32" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="var(--c-ink)">82%</text>
        </svg>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
