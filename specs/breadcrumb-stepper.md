---
id: breadcrumb-stepper
name: 层级面包屑 & 分步进度条
enName: Breadcrumb & Stepper
type: component
category: 树状与层级结构
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/breadcrumb-stepper.md
---

# 层级面包屑 & 分步进度条（Breadcrumb & Stepper）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

面包屑用于标识当前页面在系统层级中的位置；分步进度条用于把超长表单拆成 3~5 个清晰步骤（如入驻申请、创建审批流）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 面包屑层级间用 "/" 或 "›" 分隔，历史层级可点击返回，当前末级加粗不可点。
2. 步骤条区分三种状态：已完成（带 ✓ 图标）、进行中（主色高亮圆标）、未开始（浅灰编号）。
3. 支持横向步骤条，底部配“上一步 / 下一步 / 提交”明确动作区。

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
if (id === 'breadcrumb-stepper') {
    const steps = ['填写基本信息', '配置审批流程', '预览并发布'];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:14px;">
      <div style="font-size:12px;color:var(--c-muted);display:flex;align-items:center;gap:6px;">
        <span style="cursor:pointer;text-decoration:underline;">首页</span> › <span style="cursor:pointer;text-decoration:underline;">采购管理</span> › <strong style="color:var(--c-ink);">新建采购申请</strong>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        ${steps.map((s, idx) => {
          const done = idx < ui.stepIdx, cur = idx === ui.stepIdx;
          return `<div onclick="ui.stepIdx=${idx};renderGrid()" style="flex:1;display:flex;align-items:center;gap:7px;cursor:pointer;">
            <span style="width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;flex-shrink:0;background:${done||cur?'var(--c-primary)':'var(--c-surface-2)'};color:${done||cur?'var(--c-on-primary)':'var(--c-muted)'};">${done?'✓':idx+1}</span>
            <span style="font-size:12.5px;font-weight:${cur?700:500};color:${cur?'var(--c-ink)':'var(--c-muted)'};">${s}</span>
            ${idx<2?'<span style="flex:1;height:1px;background:var(--c-border);"></span>':''}
          </div>`;
        }).join('')}
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button class="btn btn-xs" onclick="ui.stepIdx=Math.max(0,ui.stepIdx-1);renderGrid()">上一步</button>
        <button class="btn btn-xs primary" onclick="ui.stepIdx=Math.min(2,ui.stepIdx+1);renderGrid()">${ui.stepIdx===2?'完成提交':'下一步'}</button>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
