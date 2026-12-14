---
id: select-multi-tags
name: 多选标签下拉框
enName: Multi-Select Tag Combobox
type: component
category: 下拉框与富输入
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/select-multi-tags.md
---

# 多选标签下拉框（Multi-Select Tag Combobox）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

从较多候选项中选择多项（如技能标签、协作人员、关联业务线），同时保持输入框紧凑整洁。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 已选项目以带关闭按钮（×）的胶囊 Tag 展示在输入框内部，超出时自动换行或折叠为 "+N"。
2. 下拉列表中每项带复选状态勾选，点击直接增删，不会误关面板，右侧可一键清空全部。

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
if (id === 'select-multi-tags') {
    const opts = ['前端开发','UI 设计','产品经理','后端架构','数据分析','测试 QA'];
    return `<div class="demo-box">
      <label class="d-label">协作岗位标签（多选）</label>
      <div class="d-input" style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;min-height:36px;cursor:pointer;" onclick="ui.multiOpen=!ui.multiOpen;renderGrid()">
        ${ui.multiVals.map(v => `<span class="d-pill">${v} <span style="cursor:pointer;" onclick="event.stopPropagation();ui.multiVals=ui.multiVals.filter(x=>x!=='${v}');renderGrid()">×</span></span>`).join('') || '<span style="color:var(--c-muted);">点击选择多个标签...</span>'}
        <span style="margin-left:auto;color:var(--c-muted);">${ui.multiOpen?'▴':'▾'}</span>
      </div>
      ${ui.multiOpen ? `<div style="margin-top:6px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-surface);padding:6px;display:grid;grid-template-columns:1fr 1fr;gap:4px;">
        ${opts.map(o => {
          const on = ui.multiVals.includes(o);
          return `<div class="casc-item ${on?'active':''}" onclick="toggleMulti('${o}')"><span>${o}</span><span>${on?'✓':''}</span></div>`;
        }).join('')}
      </div>` : '<div class="d-help">点 Tag 上的 × 可快速删除，点击框体展开多选面板</div>'}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
