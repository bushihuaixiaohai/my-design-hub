---
id: tree-table
name: 树形展开表格
enName: Tree Data Table
type: component
category: 表格 · 树状与层级
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/tree-table.md
---

# 树形展开表格（Tree Data Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

既要展示树状层级，又要对每一层对比金额、进度、负责人等多列数据（如 WBS 项目计划、预算科目拆分、BOM 物料清单）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 第一列为树形主列：父行带展开/折叠按钮，子行相对父行缩进并显示层级连接符。
2. 父行展示子项的聚合汇总值（如总预算、平均完成率），数值列统一右对齐并使用等宽数字（tabular-nums）。
3. 支持全部展开 / 全部折叠快捷控制按钮。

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
if (id === 'tree-table') {
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th>预算科目 / 子项（树形主列）</th><th>负责人</th><th class="num">预算金额</th><th class="num">执行率</th></tr></thead>
        <tbody>
          <tr style="font-weight:600;background:color-mix(in srgb,var(--c-primary) 4%,var(--c-surface));">
            <td style="cursor:pointer;" onclick="ui.treeTblOpen.p1=!ui.treeTblOpen.p1;renderGrid()">${ui.treeTblOpen.p1?'▾':'▸'} Q4 云基础设施总预算</td>
            <td>张伟</td><td class="num">¥360,000</td><td class="num">76%</td>
          </tr>
          ${ui.treeTblOpen.p1 ? `
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ 计算集群与 GPU 节点</td><td>李明</td><td class="num">¥240,000</td><td class="num">82%</td></tr>
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ CDN 与带宽费用</td><td>王芳</td><td class="num">¥120,000</td><td class="num">64%</td></tr>
          ` : ''}
          <tr style="font-weight:600;">
            <td style="cursor:pointer;" onclick="ui.treeTblOpen.p2=!ui.treeTblOpen.p2;renderGrid()">${ui.treeTblOpen.p2?'▾':'▸'} Q4 市场投放预算</td>
            <td>陈静</td><td class="num">¥180,000</td><td class="num">51%</td>
          </tr>
          ${ui.treeTblOpen.p2 ? `
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ 线上广告投放</td><td>陈静</td><td class="num">¥110,000</td><td class="num">58%</td></tr>
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ 线下行业峰会</td><td>赵磊</td><td class="num">¥70,000</td><td class="num">40%</td></tr>
          ` : ''}
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
