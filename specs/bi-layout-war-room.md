---
id: bi-layout-war-room
name: 三栏实时监控大屏 / 战情室布局（Command Center）
enName: 3-Column Real-Time War Room / TV Dashboard
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-war-room.md
---

# 三栏实时监控大屏 / 战情室布局（Command Center）（3-Column Real-Time War Room / TV Dashboard）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

双11/大促指挥室、运维监控墙、客服实时大屏或公司展厅电视：100vw × 100vh 全屏无滚动、深色高对比，远距离 3 米外也能一眼看清实时跳动数字。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 经典三栏比例（左 26% 排名与结构 + 中 48% 巨型实时翻牌大数字与主趋势/地图 + 右 26% 实时事件流与告警状态）。
2. 推荐使用深色科技主题（如 linear.app / voltagent / palantir）降低大屏眩光，顶部带实时刷新时钟与运行状态灯。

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
if (id === 'bi-layout-war-room') {
    return `<div style="background:#0b1020;color:#e5edf7;border-radius:var(--r-card);padding:12px;border:1px solid #1e2a45;font-size:11px;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid #1e2a45;">
        <strong style="letter-spacing:0.06em;color:#60a5fa;">◉ 实时经营指挥中心 · WAR ROOM</strong>
        <span class="num" style="color:#34d399;">● LIVE · 02:45:18</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:8px;">
        <div style="background:#11192e;border:1px solid #1e2a45;border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:5px;">
          <div style="color:#94a3b8;font-weight:600;">左栏 · 区域实时排行</div>
          <div class="num" style="display:flex;justify-content:space-between;"><span>1. 华东</span><strong style="color:#60a5fa;">¥482w</strong></div>
          <div class="num" style="display:flex;justify-content:space-between;"><span>2. 华南</span><strong>¥340w</strong></div>
          <div class="num" style="display:flex;justify-content:space-between;"><span>3. 华北</span><strong>¥265w</strong></div>
        </div>
        <div style="background:#11192e;border:1px solid #2563eb;border-radius:6px;padding:10px;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:4px;">
          <div style="color:#94a3b8;">中栏 · 今日实时 GMV</div>
          <div class="num" style="font-size:24px;font-weight:800;color:#ffffff;letter-spacing:0.02em;">¥12,845,920</div>
          <div style="color:#34d399;font-weight:600;">目标达成率 108.4% ↑</div>
        </div>
        <div style="background:#11192e;border:1px solid #1e2a45;border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:5px;">
          <div style="color:#94a3b8;font-weight:600;">右栏 · 实时告警流</div>
          <div style="color:#34d399;">● 支付成功率 99.9%</div>
          <div style="color:#fbbf24;">▲ 华南库存余 12%</div>
          <div style="color:#60a5fa;">● 新增企业大单 +1</div>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
