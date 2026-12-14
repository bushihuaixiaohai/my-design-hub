---
id: nav-inpage-tabs
name: 页面内 Tab 导航样式（5 种经典风格）
enName: In-Page Tab Navigation Styles (5 Variants)
type: component
category: 页面宽度与导航
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/nav-inpage-tabs.md
---

# 页面内 Tab 导航样式（5 种经典风格）（In-Page Tab Navigation Styles (5 Variants)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

在同一页面内切换不同业务视角（如「经营概览 / 区域拆解 / 异常明细 / 口径说明」），不同层级用不同 Tab 形态，避免主次混淆。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 底部下划线 Tab（underline）：最清爽通用，适合页面顶层一级板块切换（可带数量角标）。
2. ② 胶囊填充 Tab（pill）：圆润轻快，适合页面中层维度/子主题切换。
3. ③ 分段控制槽 Tab（segmented）：浅灰凹槽 + 浮起高亮滑块，适合 2~4 个互斥视图（如按日/按周/按月或图表/表格切换）。
4. ④ 卡片连接页签（card）：当前页签与下方内容卡片边框融为一体，适合多明细表或表单分块。
5. ⑤ 左侧竖排 Tab（vertical）：适合 5~10 个较长中文标题的专题报告或系统配置。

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
if (id === 'nav-inpage-tabs') {
    const tabs = [
      ['t1', '经营总览', ''],
      ['t2', '大区拆解', '6'],
      ['t3', '异常明细', '14'],
      ['t4', '口径说明', ''],
    ];
    const st = ui.tabStyle;
    const activeLbl = tabs.find(x => x[0] === ui.tabActive)?.[1] || '';

    let navHtml = '';
    if (st === 'underline') {
      navHtml = `<div style="display:flex;gap:18px;border-bottom:1px solid var(--c-border);">
        ${tabs.map(([k,l,c])=>`<div onclick="ui.tabActive='${k}';renderGrid()" style="padding:8px 2px;font-size:13px;cursor:pointer;margin-bottom:-1px;border-bottom:2px solid ${ui.tabActive===k?'var(--c-primary)':'transparent'};color:${ui.tabActive===k?'var(--c-primary)':'var(--c-muted)'};font-weight:${ui.tabActive===k?700:500};display:inline-flex;align-items:center;gap:5px;">${l}${c?`<span style="font-size:10.5px;padding:1px 6px;border-radius:99px;background:var(--c-surface-2);">${c}</span>`:''}</div>`).join('')}
      </div>`;
    } else if (st === 'pill') {
      navHtml = `<div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${tabs.map(([k,l,c])=>`<button onclick="ui.tabActive='${k}';renderGrid()" style="border:1px solid ${ui.tabActive===k?'var(--c-primary)':'var(--c-border)'};background:${ui.tabActive===k?'var(--c-primary)':'var(--c-canvas)'};color:${ui.tabActive===k?'var(--c-on-primary)':'var(--c-muted)'};padding:6px 13px;border-radius:999px;font-size:12.5px;font-weight:600;cursor:pointer;">${l}${c?' ('+c+')':''}</button>`).join('')}
      </div>`;
    } else if (st === 'segmented') {
      navHtml = `<div style="display:inline-flex;background:var(--c-surface-2);padding:3px;border-radius:var(--r-btn);border:1px solid var(--c-border);gap:2px;">
        ${tabs.map(([k,l])=>`<button onclick="ui.tabActive='${k}';renderGrid()" style="border:none;padding:6px 14px;border-radius:6px;font-size:12.5px;font-weight:600;cursor:pointer;background:${ui.tabActive===k?'var(--c-surface)':'transparent'};color:${ui.tabActive===k?'var(--c-ink)':'var(--c-muted)'};box-shadow:${ui.tabActive===k?'0 1px 3px rgba(0,0,0,0.1)':'none'};">${l}</button>`).join('')}
      </div>`;
    } else if (st === 'card') {
      navHtml = `<div style="display:flex;gap:4px;border-bottom:1px solid var(--c-border);">
        ${tabs.map(([k,l,c])=>`<div onclick="ui.tabActive='${k}';renderGrid()" style="padding:7px 14px;font-size:12.5px;font-weight:${ui.tabActive===k?700:500};cursor:pointer;border:1px solid ${ui.tabActive===k?'var(--c-border)':'transparent'};border-bottom:${ui.tabActive===k?'1px solid var(--c-canvas)':'none'};border-radius:7px 7px 0 0;margin-bottom:-1px;background:${ui.tabActive===k?'var(--c-canvas)':'transparent'};color:${ui.tabActive===k?'var(--c-primary)':'var(--c-muted)'};">${l}${c?' · '+c:''}</div>`).join('')}
      </div>`;
    }

    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${[['underline','① 下划线'],['pill','② 胶囊填充'],['segmented','③ 分段控制槽'],['card','④ 卡片连接'],['vertical','⑤ 左侧竖排']].map(([k,l])=>`<button class="btn btn-xs ${st===k?'primary':''}" onclick="ui.tabStyle='${k}';renderGrid()">${l}</button>`).join('')}
      </div>

      ${st === 'vertical' ? `
        <div style="display:grid;grid-template-columns:136px 1fr;gap:12px;">
          <div style="display:flex;flex-direction:column;gap:3px;border-right:1px solid var(--c-border);padding-right:8px;">
            ${tabs.map(([k,l,c])=>`<div onclick="ui.tabActive='${k}';renderGrid()" style="padding:7px 10px;border-radius:6px;font-size:12.5px;cursor:pointer;display:flex;justify-content:space-between;background:${ui.tabActive===k?'color-mix(in srgb,var(--c-primary) 12%,var(--c-surface))':'transparent'};color:${ui.tabActive===k?'var(--c-primary)':'var(--c-muted)'};font-weight:${ui.tabActive===k?700:500};"><span>${l}</span><span>${c}</span></div>`).join('')}
          </div>
          <div style="padding:12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:12.5px;color:var(--c-muted);">
            当前页签：<strong style="color:var(--c-ink);">${activeLbl}</strong>（竖排 Tab 适合 6~10 个较长标题的专题分析或系统设置）
          </div>
        </div>
      ` : `
        <div>
          ${navHtml}
          <div style="padding:12px 14px;background:var(--c-canvas);border:${st==='card'?'1px solid var(--c-border);border-top:none;border-radius:0 0 8px 8px;':'1px solid var(--c-border);border-radius:var(--r-btn);margin-top:10px;'}font-size:12.5px;color:var(--c-muted);">
            当前页签内容区：<strong style="color:var(--c-ink);">${activeLbl}</strong>
          </div>
        </div>
      `}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
