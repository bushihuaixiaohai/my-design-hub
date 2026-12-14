---
id: checkbox-group
name: 多选框组（含全选 / 半选）
enName: Checkbox Group & Indeterminate
type: component
category: 开关、多选与单选
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/checkbox-group.md
---

# 多选框组（含全选 / 半选）（Checkbox Group & Indeterminate）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

从一组独立选项中勾选 0 个、1 个或多个（如通知渠道选择、导出字段勾选、筛选条件多选）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 顶部可设「全选」主复选框，部分选中时主框自动显示半选短横线（−），全选时显示对勾（✓）。
2. 整个选项标签文字区域均可点击勾选（不要只让用户点 16px 小方框），支持横排或竖排带说明。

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
if (id === 'checkbox-group') {
    const keys = [['email','邮件通知'],['sms','短信提醒'],['webhook','Webhook 回调'],['dingtalk','钉钉/飞书群']];
    const cnt = keys.filter(([k]) => ui.checks[k]).length;
    const allState = cnt === 0 ? '' : (cnt === keys.length ? 'on' : 'indet');
    return `<div class="demo-box">
      <div style="display:flex;align-items:center;gap:8px;padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--c-border);cursor:pointer;" onclick="toggleAllChecks()">
        <span class="chk-box ${allState}">${allState==='on'?'✓':(allState==='indet'?'−':'')}</span>
        <strong style="font-size:13px;">全选通知渠道</strong>
        <span class="d-pill" style="margin-left:auto;">已选 ${cnt}/4</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        ${keys.map(([k, lbl]) => `
          <div style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:6px 8px;border-radius:6px;background:var(--c-canvas);" onclick="ui.checks['${k}']=!ui.checks['${k}'];renderGrid()">
            <span class="chk-box ${ui.checks[k]?'on':''}">${ui.checks[k]?'✓':''}</span>
            <span style="font-size:12.5px;">${lbl}</span>
          </div>
        `).join('')}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
