---
id: section-tabs-anchor
name: 章节标签页 & 左侧目录锚点导航
enName: Chapter Tabs & Sticky TOC Anchor Rail
type: component
category: 页面章节分隔 · 导航
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/section-tabs-anchor.md
---

# 章节标签页 & 左侧目录锚点导航（Chapter Tabs & Sticky TOC Anchor Rail）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

信息量极大的详情页（如客户 360° 档案、系统设置中心、长文档）：用顶部 Tabs 隔离不同视图，或用左侧固定章节目录一键定位滚动。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 支持两种模式切换：① 顶部下划线章节 Tabs（带数据角标，切换互不干扰）；② 左侧固定章节大纲（当前阅读章节左侧高亮主色竖线，点击直达对应章节）。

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
if (id === 'section-tabs-anchor') {
    const isAnchor = ui.secNavMode === 'anchor';
    const tabs = [['overview','概览摘要',''],['finance','财务明细','12'],['logs','审批记录','4'],['settings','高级设置','']];
    const anchors = [['c1','01 经营摘要','展示本季度核心 KPI 指标与环比变化结论。'],['c2','02 渠道拆解','按华东/华南/华北区域对比各渠道投入产出比。'],['c3','03 风险与待办','列出超预算告警项及需要管理层审批的待办清单。']];
    const activeA = anchors.find(a => a[0] === ui.secActiveAnchor) || anchors[0];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs ${isAnchor?'primary':''}" onclick="ui.secNavMode='anchor';renderGrid()">左侧目录锚点导航</button>
        <button class="btn btn-xs ${!isAnchor?'primary':''}" onclick="ui.secNavMode='tabs';renderGrid()">顶部下划线章节 Tabs</button>
      </div>
      ${isAnchor ? `
        <div style="display:grid;grid-template-columns:150px 1fr;gap:14px;border-top:1px solid var(--c-border);padding-top:12px;">
          <div style="display:flex;flex-direction:column;gap:3px;border-left:2px solid var(--c-border);">
            ${anchors.map(([k,l])=>`<div onclick="ui.secActiveAnchor='${k}';renderGrid()" style="padding:6px 10px;font-size:12px;cursor:pointer;margin-left:-2px;border-left:2px solid ${ui.secActiveAnchor===k?'var(--c-primary)':'transparent'};color:${ui.secActiveAnchor===k?'var(--c-primary)':'var(--c-muted)'};font-weight:${ui.secActiveAnchor===k?700:500};">${l}</div>`).join('')}
          </div>
          <div style="padding:10px 12px;background:var(--c-canvas);border-radius:var(--r-btn);border:1px solid var(--c-border);">
            <strong style="font-size:13.5px;">${activeA[1]}</strong>
            <p style="margin:6px 0 0;font-size:12.5px;color:var(--c-muted);line-height:1.55;">${activeA[2]}</p>
          </div>
        </div>
      ` : `
        <div>
          <div style="display:flex;gap:16px;border-bottom:1px solid var(--c-border);">
            ${tabs.map(([k,l,cnt])=>`
              <div onclick="ui.secActiveTab='${k}';renderGrid()" style="padding:8px 2px;font-size:13px;cursor:pointer;margin-bottom:-1px;border-bottom:2px solid ${ui.secActiveTab===k?'var(--c-primary)':'transparent'};color:${ui.secActiveTab===k?'var(--c-primary)':'var(--c-muted)'};font-weight:${ui.secActiveTab===k?700:500};display:inline-flex;align-items:center;gap:5px;">
                <span>${l}</span>${cnt?`<span style="font-size:10.5px;padding:1px 6px;border-radius:99px;background:var(--c-surface-2);color:var(--c-muted);">${cnt}</span>`:''}
              </div>
            `).join('')}
          </div>
          <div style="padding:12px 2px 2px;font-size:12.5px;color:var(--c-muted);">当前激活章节视图：<strong>${tabs.find(t=>t[0]===ui.secActiveTab)[1]}</strong>（不同业务板块彻底隔离，避免单页无限拉长）</div>
        </div>
      `}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
