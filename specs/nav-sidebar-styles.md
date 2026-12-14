---
id: nav-sidebar-styles
name: 侧边栏目录导航样式（4 种经典风格）
enName: Sidebar Navigation & Report TOC Styles (4 Variants)
type: component
category: 页面宽度与导航
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/nav-sidebar-styles.md
---

# 侧边栏目录导航样式（4 种经典风格）（Sidebar Navigation & Report TOC Styles (4 Variants)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

HTML 长报告或多模块 BI 系统的左侧/右侧目录导航：选一种清晰的侧栏风格，让读者随时知道自己在哪一章、并能一键跳章或折叠腾出视野。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 极简左竖线大纲（rail）：报告/文档目录首选，支持一级+二级缩进，当前章节用左侧 2px 主色竖线标出。
2. ② 柔和胶囊高亮侧栏（pill）：Linear / Notion 现代风，选中项淡主色胶囊底 + 图标 + 条数角标。
3. ③ 可折叠收起图标侧栏（collapsible）：点顶部按钮可从 220px 宽侧栏一键收起为 52px 窄图标条，为宽表格腾出最大空间。
4. ④ 悬浮进度目录卡（floating）：独立圆角悬浮卡片，顶部带当前报告阅读进度条（如 42%），视觉轻盈。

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
if (id === 'nav-sidebar-styles') {
    const items = [
      { id: 'ch1', icon: '◈', title: '01 执行摘要', sub: false, cnt: '' },
      { id: 'ch2', icon: '▤', title: '02 经营趋势分析', sub: false, cnt: '4' },
      { id: 'ch2a', icon: '·', title: '华东大区拆解', sub: true, cnt: '' },
      { id: 'ch3', icon: '⊞', title: '03 异常明细账', sub: false, cnt: '12' },
      { id: 'ch4', icon: '◎', title: '04 行动建议', sub: false, cnt: '' },
    ];
    const st = ui.sideNavStyle;
    const isCol = st === 'collapsible' && ui.sideNavCollapsed;
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
        ${[['rail','极简左竖线大纲'],['pill','柔和胶囊侧栏'],['collapsible','可折叠收起图标条'],['floating','悬浮进度目录卡']].map(([k,l])=>`<button class="btn btn-xs ${st===k?'primary':''}" onclick="ui.sideNavStyle='${k}';renderGrid()">${l}</button>`).join('')}
      </div>

      <div style="display:grid;grid-template-columns:${isCol?'56px':'190px'} 1fr;gap:12px;transition:grid-template-columns .2s;align-items:start;">
        <!-- Sidebar Preview -->
        <div style="background:${st==='floating'?'var(--c-surface)':'var(--c-canvas)'};border:1px solid var(--c-border);border-radius:${st==='floating'?'12px':'var(--r-btn)'};padding:${st==='floating'?'10px':'8px'};box-shadow:${st==='floating'?'0 6px 18px rgba(0,0,0,0.08)':'none'};">
          ${st==='collapsible' ? `
            <div style="display:flex;justify-content:${isCol?'center':'space-between'};align-items:center;padding:2px 4px 8px;border-bottom:1px solid var(--c-border);margin-bottom:6px;font-size:11px;font-weight:700;">
              ${isCol?'':'<span>报告目录</span>'}
              <button class="btn btn-xs" style="padding:2px 6px;" onclick="ui.sideNavCollapsed=!ui.sideNavCollapsed;renderGrid()">${isCol?'»':'«'}</button>
            </div>
          ` : st==='floating' ? `
            <div style="margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--c-muted);margin-bottom:4px;"><span>阅读进度</span><strong style="color:var(--c-primary);">42%</strong></div>
              <div style="height:4px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:42%;height:100%;background:var(--c-primary);"></div></div>
            </div>
          ` : ''}

          <div style="display:flex;flex-direction:column;gap:2px;${st==='rail'?'border-left:2px solid var(--c-border);':''}">
            ${items.filter(it => !(isCol && it.sub)).map(it => {
              const act = ui.sideNavActive === it.id;
              if (st === 'rail') {
                return `<div onclick="ui.sideNavActive='${it.id}';renderGrid()" style="padding:5px 8px 5px ${it.sub?20:10}px;font-size:12px;cursor:pointer;margin-left:-2px;border-left:2px solid ${act?'var(--c-primary)':'transparent'};color:${act?'var(--c-primary)':'var(--c-muted)'};font-weight:${act?700:500};">${it.title}</div>`;
              }
              return `<div onclick="ui.sideNavActive='${it.id}';renderGrid()" style="padding:6px 8px;padding-left:${isCol?8:(it.sub?22:8)}px;border-radius:${st==='pill'?'99px':'6px'};font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:${isCol?'center':'space-between'};background:${act?'color-mix(in srgb,var(--c-primary) 13%,var(--c-surface))':'transparent'};color:${act?'var(--c-primary)':'var(--c-muted)'};font-weight:${act?700:500};" title="${it.title}">
                <span style="display:inline-flex;align-items:center;gap:6px;"><span>${it.icon}</span>${isCol?'':`<span>${it.title}</span>`}</span>
                ${!isCol && it.cnt ? `<span style="font-size:10px;padding:1px 6px;border-radius:99px;background:var(--c-surface);color:var(--c-muted);">${it.cnt}</span>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>

        <!-- Right Main Content Mock -->
        <div style="padding:14px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);min-height:142px;">
          <div style="font-size:11px;font-family:var(--font-mono);color:var(--c-primary);font-weight:700;">ACTIVE CHAPTER</div>
          <strong style="font-size:14px;display:block;margin:4px 0 6px;">${items.find(x=>x.id===ui.sideNavActive)?.title || ''}</strong>
          <div style="font-size:12px;color:var(--c-muted);line-height:1.55;">右侧主内容区保持滚动阅读，左侧目录采用 <code>position: sticky</code> 固定跟随；切换上方 4 种风格按钮可直观对比不同侧栏质感。</div>
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
