---
id: table-batch-toolbar
name: 勾选触发批量操作栏表格
enName: Selection & Contextual Bulk-Action Bar
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-batch-toolbar.md
---

# 勾选触发批量操作栏表格（Selection & Contextual Bulk-Action Bar）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

需要批量审批、批量导出、批量打标签或批量删除的列表（类似 Gmail / Linear / Stripe 后台）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 未勾选时显示常规搜索/筛选栏；勾选 1 行及以上时，顶部平滑切换为高亮的「批量操作条」（显示“已选 N 项”及批量动作按钮）。
2. 被勾选行自动染淡色主色背景，表头复选框支持全选/半选联动，右侧提供一键取消选择。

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
if (id === 'table-batch-toolbar') {
    const rows = [
      ['T-01', '华东区 Q4 市场费用报销', '李明', '¥14,200'],
      ['T-02', '研发测试服务器采购单', '张伟', '¥32,000'],
      ['T-03', '外部设计顾问结算单', '陈静', '¥8,500'],
    ];
    const cnt = ui.batchSelected.size;
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      ${cnt > 0 ? `
        <div style="padding:8px 12px;background:var(--c-primary);color:var(--c-on-primary);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;">
          <strong>已选中 ${cnt} 条单据</strong>
          <div style="display:flex;gap:6px;align-items:center;">
            <button class="btn btn-xs" style="background:rgba(255,255,255,0.18);color:inherit;border-color:transparent;" onclick="showToast('已批量审批通过 '+ui.batchSelected.size+' 条')">批量审批</button>
            <button class="btn btn-xs" style="background:rgba(255,255,255,0.18);color:inherit;border-color:transparent;" onclick="showToast('已导出选中数据')">导出</button>
            <button class="btn btn-xs" style="background:transparent;color:inherit;border-color:rgba(255,255,255,0.35);" onclick="ui.batchSelected.clear();renderGrid()">取消</button>
          </div>
        </div>
      ` : `
        <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);font-size:12px;color:var(--c-muted);">
          勾选下方任意行，顶部栏将立即切换为高亮批量操作条
        </div>
      `}
      <table class="d-table">
        <thead><tr><th style="width:32px;"></th><th>待审批单据</th><th>提交人</th><th class="num">金额</th></tr></thead>
        <tbody>
          ${rows.map(r => {
            const on = ui.batchSelected.has(r[0]);
            return `<tr style="cursor:pointer;background:${on?'color-mix(in srgb,var(--c-primary) 9%,var(--c-surface))':'transparent'};" onclick="toggleBatchRow('${r[0]}')">
              <td><span class="chk-box ${on?'on':''}">${on?'✓':''}</span></td>
              <td style="font-weight:${on?600:400};">${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
