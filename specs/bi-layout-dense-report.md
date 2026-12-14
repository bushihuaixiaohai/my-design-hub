---
id: bi-layout-dense-report
name: 高密度内部深度报告（按需分大/中/小章节尺度）
enName: Information-Dense Internal Report (Scaled Chapters)
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-dense-report.md
---

# 高密度内部深度报告（按需分大/中/小章节尺度）（Information-Dense Internal Report (Scaled Chapters)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

信息量极大的内部周报、经营复盘、业务诊断资料：不能浪费太多大面积留白，需要按内容轻重把章节清晰分成「L1 大章 / L2 子节 / L3 细节块」，并在一屏内紧排多组数据表与洞察。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 三级章节视觉阶梯清晰拉开：L1 大章（全宽强调底条 + 18~20px 粗体 + 章节编号）、L2 子节（左 3px 竖线 + 14~15px 半粗 + 紧排 2~3 列数据卡片/小表）、L3 注释块（12px 浅灰眉标 + 口径说明）。
2. 支持按阅读场景调节章节紧凑度：高密紧凑（10px 间距，一屏塞 3 倍信息）、标准深度（16px 间距）、大章强区隔（大章间 28px 留白 + 强分隔）。
3. 配套左侧粘性小目录大纲，让密级文档在几十页内容中依然一眼能定位到目标子节。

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
if (id === 'bi-layout-dense-report') {
    const gap = ui.denseScale === 'compact' ? '6px' : (ui.denseScale === 'major' ? '14px' : '10px');
    const l1Pad = ui.denseScale === 'major' ? '10px 12px' : (ui.denseScale === 'compact' ? '5px 9px' : '7px 10px');
    const l1Size = ui.denseScale === 'major' ? '14px' : (ui.denseScale === 'compact' ? '12px' : '13px');
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <span style="font-size:11.5px;color:var(--c-muted);font-weight:600;">按需切换章节尺度：</span>
        <div style="display:flex;gap:4px;">
          ${[['compact','高密紧凑'],['standard','标准深度'],['major','大章强区隔']].map(([k,l])=>`<button class="btn btn-xs ${ui.denseScale===k?'primary':''}" onclick="ui.denseScale='${k}';renderGrid()">${l}</button>`).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:${gap};background:var(--c-canvas);padding:10px;border-radius:var(--r-btn);border:1px solid var(--c-border);">
        <!-- L1 Chapter Header -->
        <div style="padding:${l1Pad};border-radius:6px;background:color-mix(in srgb,var(--c-primary) 12%,var(--c-surface));border-left:4px solid var(--c-primary);display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:${l1Size};color:var(--c-ink);">L1 第一大章 · Q4 区域经营深度诊断</strong>
          <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">CHAPTER 01</span>
        </div>

        <!-- L2 Subsections in tight 2-col grid -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:${gap};">
          <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:6px;padding:8px 10px;">
            <div style="font-size:12px;font-weight:700;padding-left:6px;border-left:2.5px solid var(--c-primary);margin-bottom:6px;">L2 1.1 营收与毛利拆解</div>
            <div class="num" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:11px;">
              <div style="padding:4px 6px;background:var(--c-canvas);border-radius:4px;">签约 <strong>¥1,400w</strong></div>
              <div style="padding:4px 6px;background:var(--c-canvas);border-radius:4px;">毛利 <strong style="color:${pos};">64.2%</strong></div>
            </div>
            <div style="font-size:10.5px;color:var(--c-muted);margin-top:5px;">L3 口径：含税确认收入，不含退费</div>
          </div>
          <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:6px;padding:8px 10px;">
            <div style="font-size:12px;font-weight:700;padding-left:6px;border-left:2.5px solid var(--c-warning);margin-bottom:6px;">L2 1.2 异常流失风险项</div>
            <div style="font-size:11px;color:var(--c-muted);line-height:1.45;">华北中小客续费率 <strong class="num" style="color:${neg};">-6.4%</strong>，集中于到期前 15 天未跟进客户。</div>
            <div style="font-size:10.5px;color:var(--c-muted);margin-top:5px;">L3 负责人：客户成功部 · 截至 12/12</div>
          </div>
        </div>

        <!-- Next L1 compact chapter indicator -->
        <div style="padding:${l1Pad};border-radius:6px;background:var(--c-surface);border:1px solid var(--c-border);border-left:4px solid var(--c-muted);display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:${l1Size};">L1 第二大章 · 渠道 ROI 与投放复盘</strong>
          <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);">CHAPTER 02</span>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
