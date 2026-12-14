---
id: layout-page-header
name: 报告与看板页眉规范（4 种高度：极简 / 双层 / 封面高页眉 / 滚动自动收缩）
enName: Page Header Standards (Slim / Two-Row / Hero / Shrinking)
type: component
category: 页面宽度与导航
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/layout-page-header.md
---

# 报告与看板页眉规范（4 种高度：极简 / 双层 / 封面高页眉 / 滚动自动收缩）（Page Header Standards (Slim / Two-Row / Hero / Shrinking)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

决定页面顶部页眉是做矮省空间（BI 看板/宽表）还是做高定基调（正式 HTML 报告/PDF），或者用“首屏高页眉 + 滚下自动缩成 48px 吸顶条”两全其美！

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 极简紧凑页眉（slim · 48~56px）：仅放站点名/报告简称 + 1~2 个主按钮，把最大纵向空间留给数据。
2. ② 标准双层页头（two-row · 88~112px）：上行放面包屑/标题/主操作，下行放元数据条（周期/T+1时间/汇报人）或一级 Tab。
3. ③ 封面叙事高页眉（hero · 180~260px）：期数眉标 + 大号结论标题 + 2~3 行背景导语 + 完整元信息带，适合正式分析报告（不吸顶）。
4. ④ 滚动自动收缩页眉（shrink）：顶部展示高页眉，向下滚动自动平滑收缩成 48px 极简吸顶条（吸顶条严格 ≤ 64px 防遮挡）。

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
if (id === 'layout-page-header') {
    const m = ui.hdrMode;
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${[['slim','① 极简紧凑 (52px)'],['two-row','② 标准双层 (96px)'],['hero','③ 封面高页眉 (200px)'],['shrink','④ 滚动自动收缩（可滚体验）']].map(([k,l])=>`<button class="btn btn-xs ${m===k?'primary':''}" onclick="ui.hdrMode='${k}';renderGrid()">${l}</button>`).join('')}
      </div>
      ${m === 'slim' ? `
        <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="height:48px;padding:0 14px;background:var(--c-surface);border-bottom:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:8px;"><span style="width:22px;height:22px;border-radius:6px;background:var(--c-primary);color:var(--c-on-primary);display:grid;place-items:center;font-size:10px;font-weight:800;">BI</span><strong style="font-size:13.5px;">营收监控看板</strong></div>
            <div style="display:flex;gap:6px;"><button class="btn btn-xs">刷新</button><button class="btn btn-xs primary">导出</button></div>
          </div>
          <div style="padding:26px 14px;background:var(--c-canvas);text-align:center;font-size:12px;color:var(--c-muted);">最大屏高留给下方图表与宽表（吸顶也绝不遮挡）</div>
        </div>
      ` : m === 'two-row' ? `
        <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="padding:10px 14px;background:var(--c-surface);border-bottom:1px solid var(--c-border);display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div><div style="font-size:10.5px;color:var(--c-muted);">经营分析 / 季度复盘</div><strong style="font-size:15px;">2026 Q4 经营分析总览</strong> <span class="d-pill">已发布</span></div>
              <div style="display:flex;gap:6px;"><button class="btn btn-xs">分享</button><button class="btn btn-xs primary">导出 PDF</button></div>
            </div>
            <div style="display:flex;gap:14px;font-size:11.5px;color:var(--c-muted);padding-top:6px;border-top:1px solid var(--c-border);">
              <span>周期：2026.10–12</span><span>数据更新：T+1 01:00</span><span>汇报：商业分析部</span>
            </div>
          </div>
          <div style="padding:18px 14px;background:var(--c-canvas);text-align:center;font-size:12px;color:var(--c-muted);">正文数据区</div>
        </div>
      ` : m === 'hero' ? `
        <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="padding:16px 18px;background:linear-gradient(135deg,color-mix(in srgb,var(--c-primary) 13%,var(--c-surface)),var(--c-surface));border-bottom:1px solid var(--c-border);">
            <div style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--c-primary);">EXECUTIVE REPORT · 2026 Q4 · 内部资料</div>
            <div style="font-size:18px;font-weight:800;margin:5px 0 6px;">华东大区增长 24%，驱动 Q4 净营收超额 12% 达成</div>
            <p style="margin:0 0 10px;font-size:12px;color:var(--c-muted);line-height:1.55;">本报告汇总 2026 年第四季度各区域签约额、续费留存与获客效率，重点拆解华东标杆打法及 SMB 渠道转化瓶颈，并提出下季度 3 项落地动作。</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11px;color:var(--c-muted);"><span>撰写：商业分析团队</span><span>统计口径：含税签约额</span><span>更新：2026-12-13</span></div>
          </div>
        </div>
      ` : `
        <div onscroll="onShrinkHdr(this)" style="height:164px;overflow-y:auto;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);position:relative;">
          <div class="sh-mini" style="position:sticky;top:0;z-index:4;height:40px;padding:0 12px;background:var(--c-surface);border-bottom:1px solid var(--c-border);display:none;align-items:center;justify-content:space-between;box-shadow:0 3px 10px rgba(0,0,0,0.08);">
            <strong style="font-size:12.5px;">Q4 经营复盘报告（已自动收缩为 40px 吸顶条）</strong>
            <button class="btn btn-xs primary">导出 PDF</button>
          </div>
          <div style="padding:14px 16px;background:linear-gradient(135deg,color-mix(in srgb,var(--c-primary) 12%,var(--c-surface)),var(--c-surface));border-bottom:1px solid var(--c-border);">
            <div style="font-size:10.5px;font-weight:700;color:var(--c-primary);">↓ 在此框内向下滚动体验“高页眉 → 极简吸顶条”收缩 ↓</div>
            <div style="font-size:16px;font-weight:800;margin:4px 0;">2026 Q4 经营深度复盘报告</div>
            <div style="font-size:11.5px;color:var(--c-muted);">开篇完整展示背景导语与统计口径，向下滚动正文后顶部自动切换为极简 48px 吸顶条，既气派又不遮挡内容。</div>
          </div>
          <div style="padding:14px 16px;font-size:12px;color:var(--c-muted);line-height:2.2;">第一章 · 核心结论摘要<br>第二章 · 华东大区增长拆解<br>第三章 · 渠道转化漏斗与异常排查<br>第四章 · 2027 Q1 行动建议与预算申请</div>
        </div>
      `}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
