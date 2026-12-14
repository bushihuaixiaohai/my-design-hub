---
id: bi-data-states
name: BI 数据异常态规范（骨架屏 / 空态 / 延迟 / 脱敏）
enName: BI Data States: Skeleton, Empty, Delay & Masked
type: bi-pattern
category: 口径、筛选与状态
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-data-states.md
---

# BI 数据异常态规范（骨架屏 / 空态 / 延迟 / 脱敏）（BI Data States: Skeleton, Empty, Delay & Masked）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

防止线上 Agent 只画“有数据时的完美画面”：提前把加载中、筛选无结果、数仓任务延迟、无权限脱敏 4 种真实生产状态规范清楚。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 加载骨架屏（Skeleton）：与真实图表/表格等高占位，避免加载完页面剧烈跳动。
2. ② 筛无结果空态（Empty）：明确区分“真的没有数据”与“筛选条件太窄”，附一键「重置筛选」按钮。
3. ③ 数据延迟警告（Stale Data）：顶部醒目黄色状态条告知延迟原因与预计恢复时间，防止误用旧数决策。
4. ④ 权限脱敏态（Masked）：无权查看的敏感列（如毛利/薪资）统一显示 "****" 并提供「申请查看权限」入口。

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
if (id === 'bi-data-states') {
    const st = ui.dataState;
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${[['skeleton','① 加载骨架屏'],['empty','② 筛无结果空态'],['stale','③ 数据延迟警告'],['masked','④ 无权限脱敏']].map(([k,l])=>`<button class="btn btn-xs ${st===k?'primary':''}" onclick="ui.dataState='${k}';renderGrid()">${l}</button>`).join('')}
      </div>
      ${st === 'skeleton' ? `
        <div style="padding:12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:8px;">
          <div style="height:14px;width:36%;background:var(--c-border);border-radius:4px;"></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            <div style="height:54px;background:var(--c-surface-2);border-radius:6px;"></div>
            <div style="height:54px;background:var(--c-surface-2);border-radius:6px;"></div>
            <div style="height:54px;background:var(--c-surface-2);border-radius:6px;"></div>
          </div>
          <div style="font-size:11px;color:var(--c-muted);">等高占位骨架屏，避免图表加载前后页面剧烈跳动</div>
        </div>
      ` : st === 'empty' ? `
        <div style="padding:20px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px dashed var(--c-border);text-align:center;">
          <div style="font-size:13px;font-weight:700;margin-bottom:4px;">当前筛选条件下暂无匹配数据</div>
          <div style="font-size:11.5px;color:var(--c-muted);margin-bottom:10px;">已选条件：华北大区 + 仅看逾期单（0 条记录）</div>
          <button class="btn btn-xs primary" onclick="showToast('已一键重置全部筛选条件')">一键重置筛选</button>
        </div>
      ` : st === 'stale' ? `
        <div style="padding:12px 14px;border-radius:var(--r-btn);background:color-mix(in srgb,var(--c-warning) 14%,var(--c-surface));border:1px solid color-mix(in srgb,var(--c-warning) 40%,transparent);font-size:12px;line-height:1.5;">
          <strong style="color:var(--c-warning);">⚠ 数据时效预警（Stale Data）：</strong>底层数仓表 <code>dws_orders</code> 仍在重跑中，当前展示为昨日 01:00 快照（延迟 3 小时），请勿用于今日实时结算。
        </div>
      ` : `
        <div style="padding:12px 14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
          <div>
            <div style="color:var(--c-muted);">华东大区净毛利额（受限字段）</div>
            <div class="num" style="font-size:18px;font-weight:700;letter-spacing:0.15em;margin-top:3px;">¥ ****</div>
          </div>
          <button class="btn btn-xs primary" onclick="showToast('已发起财务数据权限申请')">🔒 申请查看权限</button>
        </div>
      `}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
