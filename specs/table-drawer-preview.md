---
id: table-drawer-preview
name: 左表右详情分栏联动（Split View）
enName: Master Table + Side Detail Drawer
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-drawer-preview.md
---

# 左表右详情分栏联动（Split View）（Master Table + Side Detail Drawer）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

逐条审核工单、简历、合同或客户档案时，点左侧列表任意一行，右侧立即展示完整详情与快捷操作，不用反复前进后退切页。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 左侧保持精简核心列（名称/状态/金额），当前选中行用主色左竖条 + 高亮背景标出。
2. 右侧固定详情面板展示完整属性键值对、处理进度与主操作按钮，点击另一行无缝切换。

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
if (id === 'table-drawer-preview') {
    const items = [
      { id: 'TK-301', title: '支付回调超时告警', owner: 'Alex', status: '处理中', sla: '剩余 18m', detail: '华东节点 Webhook 响应超过 3000ms，已触发自动重试队列，需核查网关限流阈值。' },
      { id: 'TK-302', title: '大客户权限角色扩容', owner: 'Sarah', status: '待审核', sla: '剩余 2h', detail: '星辰科技申请将企业管理员席位由 20 扩容至 50，商务合同已归档。' },
      { id: 'TK-303', title: '月度发票自动开具失败', owner: 'Mike', status: '已完成', sla: '已闭环', detail: '税号格式校验修复完成，已重推开票并发送 PDF 至客户财务邮箱。' },
    ];
    const cur = items.find(x => x.id === ui.splitActive) || items[0];
    return `<div class="demo-box" style="padding:0;overflow:hidden;display:grid;grid-template-columns:1.15fr 1fr;">
      <div style="border-right:1px solid var(--c-border);">
        <table class="d-table">
          <thead><tr><th>工单列表（点击行切换）</th><th>状态</th></tr></thead>
          <tbody>
            ${items.map(it => {
              const act = it.id === cur.id;
              return `<tr style="cursor:pointer;background:${act?'color-mix(in srgb,var(--c-primary) 10%,var(--c-surface))':'transparent'};box-shadow:${act?'inset 3px 0 0 var(--c-primary)':'none'};" onclick="ui.splitActive='${it.id}';renderGrid()">
                <td><div style="font-weight:600;font-size:12.5px;">${it.title}</div><div style="font-size:11px;font-family:var(--font-mono);color:var(--c-muted);">${it.id} · ${it.owner}</div></td>
                <td><span class="d-pill">${it.status}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div style="padding:12px 14px;background:var(--c-canvas);display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--c-primary);font-weight:700;">${cur.id}</span>
          <span class="d-pill">${cur.sla}</span>
        </div>
        <strong style="font-size:13.5px;">${cur.title}</strong>
        <p style="margin:0;font-size:12px;color:var(--c-muted);line-height:1.55;">${cur.detail}</p>
        <div style="margin-top:auto;padding-top:8px;display:flex;gap:6px;">
          <button class="btn btn-xs primary" onclick="showToast('已处理 '+ui.splitActive)">立即处理</button>
          <button class="btn btn-xs">转派</button>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
