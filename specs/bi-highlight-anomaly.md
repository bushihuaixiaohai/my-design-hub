---
id: bi-highlight-anomaly
name: 报告 4 级 Highlight 强调 & 4 级数字异常提醒
enName: 4-Level Report Highlighting & Numeric Anomaly Alerts
type: bi-pattern
category: 结论、排版与异常
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-highlight-anomaly.md
---

# 报告 4 级 Highlight 强调 & 4 级数字异常提醒（4-Level Report Highlighting & Numeric Anomaly Alerts）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

让报告里的重点结论和异常数据一眼跳出来，又绝不变成“满屏红字花花绿绿”：按轻重缓急严格区分 4 级文本强调与 4 级异常预警。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 报告内 4 级强调：L1 加粗深墨词 → L2 淡黄/淡主色荧光笔标记（每屏 ≤ 3 处）→ L3 彩色粗下划线 → L4 3px 左竖线结论框。
2. 数字异常 4 级提醒：① 轻度关注（淡黄底 + 右上角小黄点）、② 中度预警（语义胶囊 + 方向箭头）、③ 严重超标（红框 + ⚠ 图标 + 明确写出阈值对照，兼顾黑白打印与色弱）、④ 实时 P0 告警（脉冲红点）。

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
if (id === 'bi-highlight-anomaly') {
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <!-- 4-level report text highlighting -->
      <div style="font-size:12.5px;line-height:1.8;color:var(--c-muted);">
        <div style="font-size:11px;font-weight:700;color:var(--c-ink);margin-bottom:4px;">报告内 4 级强调：</div>
        本季 <strong style="color:var(--c-ink);">L1 加粗关键词</strong> 保持稳健，其中
        <mark style="background:color-mix(in srgb,var(--c-warning) 24%,transparent);color:var(--c-ink);padding:1px 5px;border-radius:4px;font-weight:700;">L2 荧光笔高亮核心结论（每屏≤3处）</mark>，
        同时 <span style="color:var(--c-ink);font-weight:600;border-bottom:2.5px solid var(--c-primary);padding-bottom:1px;">L3 彩色粗下划线观点句</span> 建议重点推进。
        <div style="margin-top:6px;padding:6px 10px;border-left:3px solid var(--c-primary);background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));color:var(--c-ink);border-radius:0 6px 6px 0;font-size:12px;">
          <strong>L4 左竖线结论框：</strong>整段核心洞察独立成块，一眼聚焦。
        </div>
      </div>

      <!-- 4-level numeric anomaly alerts -->
      <div>
        <div style="font-size:11px;font-weight:700;color:var(--c-ink);margin-bottom:6px;">数字异常 4 级视觉提醒：</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;font-size:11.5px;">
          <div style="padding:7px 9px;border-radius:6px;position:relative;background:color-mix(in srgb,var(--c-warning) 11%,var(--c-surface));border:1px solid color-mix(in srgb,var(--c-warning) 30%,transparent);">
            <span style="position:absolute;top:5px;right:6px;width:6px;height:6px;border-radius:50%;background:var(--c-warning);"></span>
            <div style="color:var(--c-muted);">① 轻度关注（淡黄底+角点）</div>
            <strong class="num">84.2%（逼近 85% 线）</strong>
          </div>
          <div style="padding:7px 9px;border-radius:6px;background:var(--c-canvas);border:1px solid var(--c-border);display:flex;justify-content:space-between;align-items:center;">
            <span style="color:var(--c-muted);">② 中度预警</span>
            <span class="num" style="padding:2px 7px;border-radius:99px;font-weight:700;background:color-mix(in srgb,${neg} 14%,var(--c-surface));color:${neg};">↓ -8.4% 预警</span>
          </div>
          <div style="padding:7px 9px;border-radius:6px;background:color-mix(in srgb,var(--c-danger) 10%,var(--c-surface));border:1px solid var(--c-danger);color:var(--c-danger);font-weight:700;">
            <div>③ 严重超标（图标+阈值）</div>
            <span class="num">⚠ 3.85%（超红线 &gt;2.0%）</span>
          </div>
          <div style="padding:7px 9px;border-radius:6px;background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--c-danger);">
              <span style="width:8px;height:8px;border-radius:50%;background:var(--c-danger);animation:p0Pulse 1.6s infinite;"></span>④ 实时 P0
            </span>
            <strong class="num" style="color:var(--c-danger);">延迟 820ms</strong>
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
