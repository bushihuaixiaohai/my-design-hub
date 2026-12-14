---
id: section-accent-bar
name: 左色条 / 编号章节头 + 细分割线
enName: Accent Bar & Numbered Chapter Header
type: component
category: 页面章节分隔
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/section-accent-bar.md
---

# 左色条 / 编号章节头 + 细分割线（Accent Bar & Numbered Chapter Header）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

中后台详情页、经营报表、长表单最稳妥的章节分隔方式，结构严谨、扫描效率最高。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 支持两种头标风格一键切换：① 左侧 4px 品牌主色圆角竖条；② 等宽字体章节编号胶囊（01 / 02 / 03）。
2. 左侧放章节标题 + 一句灰字说明，右侧放该章节专属操作按钮（如“编辑本节 / 导出”），下方贯通 1px 细分割线。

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
if (id === 'section-accent-bar') {
    const isNum = ui.secHeaderStyle === 'num';
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs ${!isNum?'primary':''}" onclick="ui.secHeaderStyle='bar';renderGrid()">左侧主色竖条风</button>
        <button class="btn btn-xs ${isNum?'primary':''}" onclick="ui.secHeaderStyle='num';renderGrid()">等宽编号章节风 (01/02)</button>
      </div>
      ${[['01','基本信息与归属','用于标识单据来源部门与负责人','编辑本节'],['02','财务结算明细','汇总各渠道费用并校验税率','导出明细']].map(([n,t,s,btn])=>`
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:9px;border-bottom:1px solid var(--c-border);">
            <div style="display:flex;align-items:center;gap:10px;">
              ${isNum
                ? `<span style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;padding:3px 7px;border-radius:6px;background:var(--c-primary);color:var(--c-on-primary);">${n}</span>`
                : `<span style="width:4px;height:28px;border-radius:99px;background:var(--c-primary);flex-shrink:0;"></span>`}
              <div>
                <div style="font-size:14px;font-weight:700;">${t}</div>
                <div style="font-size:11.5px;color:var(--c-muted);">${s}</div>
              </div>
            </div>
            <button class="btn btn-xs">${btn}</button>
          </div>
          <div style="padding:10px 0 2px;font-size:12px;color:var(--c-muted);">（此处放置「${t}」对应的表单或表格内容区域...）</div>
        </div>
      `).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
