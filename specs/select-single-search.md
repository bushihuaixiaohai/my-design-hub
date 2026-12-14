---
id: select-single-search
name: 可搜索单选下拉框
enName: Searchable Single Select
type: component
category: 下拉框与富输入
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/select-single-search.md
---

# 可搜索单选下拉框（Searchable Single Select）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

选项数量大于 6 个的单选场景（如选择国家、客户、负责人、模型名称），避免用单选框占满页面。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 触发框右侧带旋转下拉箭头与悬停清空（×）按钮。
2. 展开面板顶部内置搜索框实时过滤，支持选项分组标题，已选项高亮并带右侧对勾（✓）。
3. 无匹配结果时显示友好空状态提示。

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
if (id === 'select-single-search') {
    const opts = ['Linear（深色工程风）','Stripe（金融科技风）','Claude（暖白编辑风）','Apple（极简留白风）','Vercel（黑白开发风）'];
    const filtered = opts.filter(o => o.toLowerCase().includes(ui.singleQ.toLowerCase()));
    return `<div class="demo-box">
      <label class="d-label">选择默认视觉主题</label>
      <div class="d-input" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="ui.singleOpen=!ui.singleOpen;renderGrid()">
        <span>${ui.singleVal}</span><span style="color:var(--c-muted);">${ui.singleOpen?'▴':'▾'}</span>
      </div>
      ${ui.singleOpen ? `<div style="margin-top:6px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-surface);padding:6px;">
        <input class="d-input" style="margin-bottom:6px;" placeholder="输入关键词过滤..." value="${ui.singleQ}" oninput="ui.singleQ=this.value;renderGrid()" />
        ${filtered.map(o => `<div class="casc-item ${ui.singleVal===o?'active':''}" onclick="ui.singleVal='${o}';ui.singleOpen=false;renderGrid()"><span>${o}</span>${ui.singleVal===o?'<span>✓</span>':''}</div>`).join('') || '<div style="padding:8px;font-size:12px;color:var(--c-muted);text-align:center;">无匹配项</div>'}
      </div>` : '<div class="d-help">点击上方下拉框展开带搜索过滤的选项列表</div>'}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
