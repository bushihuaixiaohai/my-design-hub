---
id: table-frozen-columns
name: 冻结首列 / 尾列横向滚动宽表
enName: Frozen / Pinned Columns Wide Table
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-frozen-columns.md
---

# 冻结首列 / 尾列横向滚动宽表（Frozen / Pinned Columns Wide Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

字段超过 8~15 列的宽表（如 ERP 订单、CRM 客户池、薪资明细），横向滚动看右侧字段时，最左侧名称和最右侧操作列始终固定不动。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 使用 CSS sticky 冻结首列（左侧）与操作列（右侧），并在冻结边界添加柔和投影区分滚动层。
2. 中间业务列可自由横向滑动，确保任何位置都能明确知道当前是哪条记录并直接点击操作。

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
if (id === 'table-frozen-columns') {
    const rows = [
      ['ORD-401', '星辰科技', '华东', '企业版', '张伟', '已签约', '¥96,000', '2026-12-10'],
      ['ORD-402', '远景数科', '华南', '专业版', '李明', '审批中', '¥42,800', '2026-12-11'],
      ['ORD-403', '云帆智造', '华北', '定制版', '陈静', '待回款', '¥185,000', '2026-12-12'],
    ];
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:6px 12px;font-size:11.5px;color:var(--c-muted);background:var(--c-surface-2);border-bottom:1px solid var(--c-border);">← 左右拖动下方表格体验首列「订单号」与尾列「操作」吸边冻结 →</div>
      <div style="overflow-x:auto;">
        <table class="d-table" style="min-width:740px;">
          <thead>
            <tr>
              <th style="position:sticky;left:0;z-index:2;background:var(--c-surface-2);box-shadow:2px 0 6px rgba(0,0,0,0.06);">订单号（冻结）</th>
              <th>客户名称</th><th>大区</th><th>版本</th><th>负责人</th><th>状态</th><th class="num">合同额</th><th>签约日期</th>
              <th style="position:sticky;right:0;z-index:2;background:var(--c-surface-2);text-align:right;box-shadow:-2px 0 6px rgba(0,0,0,0.06);">操作（冻结）</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `<tr>
              <td style="position:sticky;left:0;background:var(--c-surface);font-family:var(--font-mono);font-weight:600;box-shadow:2px 0 6px rgba(0,0,0,0.05);">${r[0]}</td>
              <td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td><span class="d-pill">${r[5]}</span></td><td class="num">${r[6]}</td><td style="font-family:var(--font-mono);">${r[7]}</td>
              <td style="position:sticky;right:0;background:var(--c-surface);text-align:right;box-shadow:-2px 0 6px rgba(0,0,0,0.05);"><button class="btn btn-xs">查看</button></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
