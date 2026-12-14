---
id: section-collapsible-accordion
name: 可折叠手风琴章节卡片
enName: Collapsible Accordion Chapter Cards
type: component
category: 页面章节分隔
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/section-collapsible-accordion.md
---

# 可折叠手风琴章节卡片（Collapsible Accordion Chapter Cards）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

超长配置页、审批单、商品发布页（50+ 字段）——默认只展开当前核心章节，其余次要章节折叠收起，并显示完成状态。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 每个章节为独立卡片容器，标题栏显示序号、章节名、状态胶囊（如“已完成 4/4”或“选填”）以及右侧展开/收起箭头（▾/▸）。
2. 点击整个标题栏即可平滑展开或折叠该章节内容，显著降低长页面认知负担。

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
if (id === 'section-collapsible-accordion') {
    const secs = [
      ['s1', '01', '基础项目信息', '已完成 4/4', 'success', '包含项目名称、所属部门、负责人与预算周期等必填基础字段。'],
      ['s2', '02', '审批流与权限配置', '进行中 1/3', 'warning', '配置多级审批人节点、抄送角色以及数据可见范围规则。'],
      ['s3', '03', 'Webhook 与第三方集成', '选填', 'primary', '配置外部回调地址、签名密钥与失败重试策略（默认折叠减少干扰）。'],
    ];
    return `<div style="display:flex;flex-direction:column;gap:8px;">
      ${secs.map(([k, num, title, badge, clr, bodyTxt]) => `
        <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;background:${ui.accOpen[k]?'var(--c-surface-2)':'var(--c-surface)'};" onclick="ui.accOpen['${k}']=!ui.accOpen['${k}'];renderGrid()">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--c-muted);">${num}</span>
              <strong style="font-size:13px;">${title}</strong>
              <span style="font-size:11px;padding:2px 7px;border-radius:99px;font-weight:600;background:color-mix(in srgb,var(--c-${clr}) 14%,var(--c-surface));color:var(--c-${clr});">${badge}</span>
            </div>
            <span style="font-size:11px;color:var(--c-muted);">${ui.accOpen[k]?'▾ 收起':'▸ 展开'}</span>
          </div>
          ${ui.accOpen[k] ? `<div style="padding:12px 14px;font-size:12.5px;color:var(--c-muted);border-top:1px solid var(--c-border);">${bodyTxt}</div>` : ''}
        </div>
      `).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
