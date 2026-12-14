---
id: tree-view
name: 树状结构（可勾选 / 折叠）
enName: Checkable Tree View
type: component
category: 树状与层级结构
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/tree-view.md
---

# 树状结构（可勾选 / 折叠）（Checkable Tree View）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

展示有明确上下级隶属关系的数据，如组织部门架构、菜单权限分配、文件夹目录。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 每个父节点左侧带展开/折叠箭头（▸/▾），子节点按层级缩进 20px 并配竖向引导线。
2. 支持三态复选框（未选 / 半选 indeterminate "-" / 全选），勾选父节点自动级联全选子节点。
3. 节点右侧可显示子节点数量统计徽章，顶部建议配关键词过滤输入框。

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
if (id === 'tree-view') {
    const techKids = ['fe','be','qa'];
    const opsKids = ['hr','fin'];
    const allKids = [...techKids, ...opsKids];
    const st = (arr) => {
      const n = arr.filter(k => ui.treeChecked[k]).length;
      return n === 0 ? '' : (n === arr.length ? 'on' : 'indet');
    };
    const box = (state) => `<span class="chk-box ${state}">${state==='on'?'✓':(state==='indet'?'−':'')}</span>`;
    return `<div class="demo-box">
      <div class="tree-node">
        <div class="tree-row" onclick="toggleTreeGroup(['fe','be','qa','hr','fin'])">
          <span class="tree-arrow" onclick="event.stopPropagation();ui.treeOpen.org=!ui.treeOpen.org;renderGrid()">${ui.treeOpen.org?'▾':'▸'}</span>
          ${box(st(allKids))} <strong>总公司组织架构</strong> <span class="d-pill" style="margin-left:auto;">${allKids.filter(k=>ui.treeChecked[k]).length}/5</span>
        </div>
        ${ui.treeOpen.org ? `<div class="tree-children">
          <div class="tree-row" onclick="toggleTreeGroup(['fe','be','qa'])">
            <span class="tree-arrow" onclick="event.stopPropagation();ui.treeOpen.tech=!ui.treeOpen.tech;renderGrid()">${ui.treeOpen.tech?'▾':'▸'}</span>
            ${box(st(techKids))} <span>研发中心</span> <span style="margin-left:auto;font-size:11px;color:var(--c-muted);">3 个小组</span>
          </div>
          ${ui.treeOpen.tech ? `<div class="tree-children">
            ${[['fe','前端架构组'],['be','后端平台组'],['qa','质量保障组']].map(([k,n])=>`
              <div class="tree-row" onclick="ui.treeChecked['${k}']=!ui.treeChecked['${k}'];renderGrid()">
                <span class="tree-arrow"></span>${box(ui.treeChecked[k]?'on':'')}<span>${n}</span>
              </div>`).join('')}
          </div>` : ''}
          <div class="tree-row" onclick="toggleTreeGroup(['hr','fin'])">
            <span class="tree-arrow" onclick="event.stopPropagation();ui.treeOpen.ops=!ui.treeOpen.ops;renderGrid()">${ui.treeOpen.ops?'▾':'▸'}</span>
            ${box(st(opsKids))} <span>职能运营部</span> <span style="margin-left:auto;font-size:11px;color:var(--c-muted);">2 个小组</span>
          </div>
          ${ui.treeOpen.ops ? `<div class="tree-children">
            ${[['hr','人力资源组'],['fin','财务核算组']].map(([k,n])=>`
              <div class="tree-row" onclick="ui.treeChecked['${k}']=!ui.treeChecked['${k}'];renderGrid()">
                <span class="tree-arrow"></span>${box(ui.treeChecked[k]?'on':'')}<span>${n}</span>
              </div>`).join('')}
          </div>` : ''}
        </div>` : ''}
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
