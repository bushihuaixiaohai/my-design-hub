---
id: overlay-popover-toast
name: 轻浮层与反馈规范（气泡卡 / 悬停提示 / Toast / 顶部横幅）
enName: Non-Blocking Overlays: Popover, Tooltip, Toast & Banner
type: component
category: 弹窗与浮层交互
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/overlay-popover-toast.md
---

# 轻浮层与反馈规范（气泡卡 / 悬停提示 / Toast / 顶部横幅）（Non-Blocking Overlays: Popover, Tooltip, Toast & Banner）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

不需要打断用户当前操作的轻提示与快捷交互：查看指标公式用 Popover、解释图标用 Tooltip、操作成功回执用 Toast、系统/数据延迟公告用顶部 Banner。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 气泡交互卡（Popover）：点击触发，带小三角指向源元素，可承载公式说明、快捷筛选或微型表单，点外部即关。
2. ② 悬停文字提示（Tooltip）：仅放 1~2 行纯文本解释，深色高对比小胶囊，绝不在里面放按钮。
3. ③ 轻量反馈 Toast：右上角/顶部弹出并在 2~3 秒自动消失（成功绿 ✓ / 报错红 ✕），不阻断操作。
4. ④ 顶部全局横幅（Alert Banner）：常驻页面顶部通栏（如数据延迟/维护通知），支持右侧快捷动作或关闭按钮。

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
if (id === 'overlay-popover-toast') {
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <!-- Top Alert Banner -->
      <div style="padding:7px 10px;border-radius:6px;background:color-mix(in srgb,var(--c-warning) 14%,var(--c-surface));border:1px solid color-mix(in srgb,var(--c-warning) 35%,transparent);font-size:11.5px;display:flex;justify-content:space-between;align-items:center;color:var(--c-ink);">
        <span><strong>▲ 顶部通栏横幅（Banner）：</strong>今日 T+1 数仓任务延迟约 20 分钟，预计 09:30 完成更新。</span>
        <span style="font-weight:700;color:var(--c-warning);cursor:pointer;" onclick="showToast('已刷新数据状态')">重试</span>
      </div>

      <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:12px;align-items:start;">
        <!-- Popover Demo -->
        <div>
          <div style="display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;margin-bottom:6px;">
            <span>净毛利率 64.2%</span>
            <button class="btn btn-xs ${ui.popOpen?'picked':''}" onclick="ui.popOpen=!ui.popOpen;renderGrid()">? 口径气泡</button>
          </div>
          ${ui.popOpen ? `<div style="padding:9px 11px;border-radius:8px;background:var(--c-surface);border:1px solid var(--c-border);box-shadow:0 8px 22px rgba(0,0,0,0.1);font-size:11.5px;color:var(--c-muted);line-height:1.5;">
            <strong style="color:var(--c-ink);display:block;margin-bottom:3px;">Popover 气泡交互卡</strong>
            公式 = (净营收 − 直接云成本) ÷ 净营收；点击外部即收起，不锁死页面。
          </div>` : '<div style="font-size:11.5px;color:var(--c-muted);">点击上方「? 口径气泡」弹出非阻断卡片</div>'}
        </div>

        <!-- Tooltip + Toast Triggers -->
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:inline-flex;align-items:center;gap:6px;">
            <span style="padding:4px 8px;border-radius:6px;background:var(--c-ink);color:var(--c-canvas);font-size:11px;">Tooltip：深色极简纯文本提示</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-xs primary" onclick="showToast('✓ 保存成功（2 秒后自动消失的 Toast）')">触发成功 Toast</button>
            <button class="btn btn-xs" style="color:var(--c-danger);" onclick="showToast('✕ 导出超时，请缩小时间区间重试')">触发报错 Toast</button>
          </div>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
