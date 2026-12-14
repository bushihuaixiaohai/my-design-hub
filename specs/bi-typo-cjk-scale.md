---
id: bi-typo-cjk-scale
name: 中英数混排与 6 档报告字号阶梯规范
enName: CJK + Latin Typography & 6-Step Report Type Scale
type: bi-pattern
category: 结论、排版与异常
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-typo-cjk-scale.md
---

# 中英数混排与 6 档报告字号阶梯规范（CJK + Latin Typography & 6-Step Report Type Scale）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

彻底解决 AI 写中文分析报告时常见的“英文发虚、行距太挤、中英文黏在一起、字号忽大忽小、单位抢了数字风头”等专业排版问题。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 字体栈永远“西文在前、中文在后”（Inter / PingFang SC / Microsoft YaHei），中文正文行高锁定 1.65~1.8，禁止大段中文斜体，中英/数字间留半角空格。
2. 全篇严格锁定 6 档字号：H1 封面 32px / H2 大章 21px / H3 图表结论 16px / 正文 14~15px / 表格 13px / 口径注释 12px（底线 ≥ 11px）。
3. 数字开启 tabular-nums 右对齐；前缀符号（¥/$）与后缀单位（万/M）降小 1~2 档且淡化，突出核心数值。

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
if (id === 'bi-typo-cjk-scale') {
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <span style="font-size:11.5px;color:var(--c-muted);font-weight:600;">中英数混排对比：</span>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-xs ${ui.typoGood?'primary':''}" onclick="ui.typoGood=true;renderGrid()">✅ 专业中英数规范</button>
          <button class="btn btn-xs ${!ui.typoGood?'primary':''}" onclick="ui.typoGood=false;renderGrid()">❌ 常见不规范排版</button>
        </div>
      </div>
      ${ui.typoGood ? `
        <div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;"><span style="font-size:20px;font-weight:800;line-height:1.2;">H2 大章标题 21px</span><span class="num" style="font-size:11px;color:var(--c-muted);">700 · LH 1.3</span></div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;"><span style="font-size:15px;font-weight:700;">H3 图表结论标题 16px</span><span class="num" style="font-size:11px;color:var(--c-muted);">600 · LH 1.4</span></div>
          <div style="font-size:13.5px;line-height:1.72;color:var(--c-ink);">正文 14px（行高 1.7）：2026 Q4 华东区净营收达 <strong class="num"><span style="font-size:11px;opacity:.6;">¥</span> 1,284.5 <span style="font-size:11px;opacity:.6;">万</span></strong>，同比增长 <strong class="num" style="color:${pos};">+24.6%</strong>。</div>
          <div style="font-size:11.5px;color:var(--c-muted);">Meta 注释 12px：西文优先字体栈 · 中英数字留空隙 · 单位降权 · tabular-nums</div>
        </div>
      ` : `
        <div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px dashed var(--c-danger);font-size:13px;line-height:1.25;color:var(--c-muted);">
          <div style="font-style:italic;margin-bottom:4px;">❌反例：2026Q4华东区净营收达¥1284.5万，同比增长24.6%，行距太挤、中英文黏连、中文斜体锯齿、前后单位与主数字同大抢眼、注释小到9px看不清。</div>
        </div>
      `}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
