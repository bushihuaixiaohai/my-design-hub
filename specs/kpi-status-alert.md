---
id: kpi-status-alert
name: 阈值状态告警型 KPI 卡
enName: Threshold Alert & Live Status KPI
type: component
category: KPI 指标卡
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/kpi-status-alert.md
---

# 阈值状态告警型 KPI 卡（Threshold Alert & Live Status KPI）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

运维监控、风控大盘、供应链履约等需要立刻发现“哪项超标/亮红灯”的实时值守场景。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 卡片左侧配 4px 语义色竖条（正常绿 / 预警黄 / 严重红），顶部带状态指示圆点与状态文案。
2. 底部明确写出判断基准（如“安全阈值 < 100ms”）并提供快捷下钻链接（“排查异常 →”）。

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
if (id === 'kpi-status-alert') {
    const cards = [
      { title: 'API 可用性 SLA', val: '99.98%', rule: '安全线 ≥ 99.9%', status: '运行正常', color: 'success', act: '查看监控 →' },
      { title: '队列积压任务', val: '1,420', rule: '预警线 > 1,000', status: '轻度预警', color: 'warning', act: '扩容消费 →' },
      { title: '支付失败率', val: '3.85%', rule: '红线 > 2.0%', status: '严重告警', color: 'danger', act: '立即排查 →' },
    ];
    return `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
      ${cards.map(c=>`
        <div style="background:var(--c-surface);border:1px solid var(--c-border);border-left:4px solid var(--c-${c.color});border-radius:var(--r-btn);padding:12px;display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:var(--c-${c.color});">
            <span style="width:7px;height:7px;border-radius:50%;background:var(--c-${c.color});"></span>${c.status}
          </div>
          <div style="font-size:12px;color:var(--c-muted);">${c.title}</div>
          <div class="num" style="text-align:left;font-size:21px;font-weight:700;">${c.val}</div>
          <div style="font-size:11px;color:var(--c-muted);padding-top:6px;border-top:1px solid var(--c-border);display:flex;justify-content:space-between;">
            <span>${c.rule}</span>
            <span style="color:var(--c-primary);font-weight:600;cursor:pointer;" onclick="showToast('进入 ${c.title}')">${c.act}</span>
          </div>
        </div>
      `).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
