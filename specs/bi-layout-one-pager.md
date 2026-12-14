---
id: bi-layout-one-pager
name: 一页纸高管速览（One-Pager · 适合截图/打印单页 A4）
enName: Executive One-Pager (Zero-Scroll Single Sheet)
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-one-pager.md
---

# 一页纸高管速览（One-Pager · 适合截图/打印单页 A4）（Executive One-Pager (Zero-Scroll Single Sheet)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

高管周会、投委会或发飞书/钉钉群的“一图看懂”简报：所有核心信息严控在一屏（或单张 A4 纸）内呈现，无需滚动，截图转发极方便。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 固定紧凑网格（16:9 或 A4 纵向比例），严控 4 大块：顶部 1 行标题与结论 → 4 个核心数字 → 左右 2 张主图 → 底部 3 条待办/风险。
2. 每块严格限字数，杜绝内部滚动条，自带打印样式（@media print）确保一键导出单页 PDF 不分页断行。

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
if (id === 'bi-layout-one-pager') {
    return `<div class="demo-box" style="background:var(--c-canvas);padding:10px;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:7px;font-size:11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--c-primary);padding-bottom:5px;">
          <strong>一页纸经营简报 · 2026 W50</strong>
          <span class="pill">单屏无滚动 · 适合截图/打印 A4</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
          ${[['GMV','¥140w','+18%'],['毛利','64%','+2pt'],['活跃','4.8k','+6%'],['告警','2项','需处理']].map(x=>`
            <div style="padding:6px;border:1px solid var(--c-border);border-radius:5px;background:var(--c-canvas);">
              <div style="font-size:10px;color:var(--c-muted);">${x[0]}</div>
              <div class="num" style="font-weight:700;font-size:13px;">${x[1]} <span style="font-size:10px;color:var(--c-primary);">${x[2]}</span></div>
            </div>
          `).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <div style="padding:14px 8px;border:1px solid var(--c-border);border-radius:5px;text-align:center;color:var(--c-muted);">核心趋势图 A（左）</div>
          <div style="padding:14px 8px;border:1px solid var(--c-border);border-radius:5px;text-align:center;color:var(--c-muted);">结构对比图 B（右）</div>
        </div>
        <div style="padding:6px 8px;border-radius:5px;background:var(--c-surface-2);display:flex;justify-content:space-between;font-size:10.5px;">
          <span><strong>本周 3 条核心动作：</strong>① 推进华东大客签约 ② 修复支付超时 ③ 复盘 SMB 转化</span>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
