---
id: master-detail-editable
name: 主从明细表（可编辑子表）
enName: Master-Detail Editable Table
type: component
category: 表格 · 明细表与表单
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/master-detail-editable.md
---

# 主从明细表（可编辑子表）（Master-Detail Editable Table）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

一张主单下挂多条动态明细行：采购申请单、费用报销单、销售订单、入库单等最核心的企业单据结构。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 上部为「主表信息区」（2~3 列网格：单号、申请人、日期、币种）；下部为「明细表区域」。
2. 明细行支持行内直接编辑（品名、数量、单价），修改数值实时自动计算该行“小计”与表底“合计总额”。
3. 每行末尾配删除图标按钮，表底提供虚线全宽「+ 添加一行明细」按钮。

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
if (id === 'master-detail-editable') {
    const total = ui.mdRows.reduce((s, r) => s + (Number(r.qty)||0)*(Number(r.price)||0), 0);
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-bottom:10px;border-bottom:1px solid var(--c-border);">
        <div><span class="d-label">采购单号（主表）</span><input class="d-input" value="PO-2026-0819" readonly /></div>
        <div><span class="d-label">申请部门</span><input class="d-input" value="研发平台部" /></div>
        <div><span class="d-label">币种</span><input class="d-input" value="CNY (¥)" readonly /></div>
      </div>
      <table class="d-table">
        <thead><tr><th>物料/服务名称</th><th style="width:74px;">数量</th><th style="width:94px;">单价 (¥)</th><th class="num" style="width:92px;">小计</th><th style="width:42px;"></th></tr></thead>
        <tbody>
          ${ui.mdRows.map((r, i) => `<tr>
            <td><input class="d-input" style="padding:4px 7px;" value="${r.item}" oninput="ui.mdRows[${i}].item=this.value" /></td>
            <td><input class="d-input num" type="number" min="1" style="padding:4px 6px;" value="${r.qty}" oninput="ui.mdRows[${i}].qty=Number(this.value)||0;renderGrid()" /></td>
            <td><input class="d-input num" type="number" min="0" style="padding:4px 6px;" value="${r.price}" oninput="ui.mdRows[${i}].price=Number(this.value)||0;renderGrid()" /></td>
            <td class="num" style="font-weight:600;">¥${((r.qty||0)*(r.price||0)).toLocaleString()}</td>
            <td><button class="btn btn-xs" style="color:var(--c-danger);border-color:transparent;" onclick="ui.mdRows.splice(${i},1);renderGrid()">✕</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <button class="btn btn-xs" style="border-style:dashed;" onclick="ui.mdRows.push({id:Date.now(),item:'新增服务项',qty:1,price:500});renderGrid()">+ 添加一行明细</button>
        <div style="font-size:13px;">合计总额：<strong class="num" style="color:var(--c-primary);font-size:15px;">¥${total.toLocaleString()}</strong></div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
