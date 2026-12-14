---
id: form-validation-states
name: 表单字段与校验反馈规范
enName: Form Control Anatomy & Validation
type: component
category: 校验与字段规范
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/form-validation-states.md
---

# 表单字段与校验反馈规范（Form Control Anatomy & Validation）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

所有表单通用的专业底座规范（源自 GitHub Primer / IBM Carbon），确保用户填表不困惑、报错能立刻改对。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 永远保留独立 Label 标签，不要用会消失的 placeholder 替代标签；必填项用红色 * 明确标记。
2. 正常提示（Helper Caption）与校验错误（Error Message）统一紧贴输入框正下方，错误态用红色边框+图标+具体修正建议。
3. 明确区分「禁用态 Disabled（不可提交、灰显）」与「只读态 Read-only（可复制、清晰可读）」。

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
// form-validation-states
  return `<div class="demo-box" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
    <div>
      <label class="d-label">工作邮箱（报错示例）<span class="d-req">*</span></label>
      <input class="d-input" value="not-an-email" style="border-color:var(--c-danger);" />
      <div class="d-err">✕ 请输入有效邮箱格式，如 name@company.com</div>
    </div>
    <div>
      <label class="d-label">项目域名（校验通过）<span class="d-req">*</span></label>
      <input class="d-input" value="my-design-hub" style="border-color:var(--c-success);" />
      <div class="d-help" style="color:var(--c-success);">✓ 该标识可用，支持小写字母与连字符</div>
    </div>
    <div>
      <label class="d-label">系统编号（只读 Read-only）</label>
      <input class="d-input" value="SYS-2026-001" readonly style="background:var(--c-surface-2);" />
      <div class="d-help">可选中复制，但不可修改</div>
    </div>
    <div>
      <label class="d-label">审批结果（禁用 Disabled）</label>
      <input class="d-input" value="待上级审批" disabled style="opacity:0.55;cursor:not-allowed;" />
      <div class="d-help">当前阶段不可交互</div>
    </div>
  </div>`;
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
