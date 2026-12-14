---
id: form-layout-variants
name: 表单排版布局模式
enName: Form Layout Patterns
type: component
category: 明细表与复杂表单
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/form-layout-variants.md
---

# 表单排版布局模式（Form Layout Patterns）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

决定整张表单的阅读节奏：简单登录/新建用单列垂直；中后台复杂编辑用双列分组网格；侧边快速编辑用抽屉表单。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 顶部标签（Top-aligned）：扫码最快、适配移动端与不同字长标签，最推荐。
2. 双列分组网格（2-Column Sectioned）：用清晰的分组标题+分割线将 10+ 字段归类，降低压迫感。
3. 操作栏（提交/取消）固定在表单底部或右侧对齐，主按钮与次按钮层级分明。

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
if (id === 'form-layout-variants') {
    const isTwo = ui.layoutMode === 'two-col';
    return `<div class="demo-box">
      <div style="display:flex;gap:6px;margin-bottom:12px;">
        <button class="btn btn-xs ${isTwo?'primary':''}" onclick="ui.layoutMode='two-col';renderGrid()">双列分组网格（后台推荐）</button>
        <button class="btn btn-xs ${!isTwo?'primary':''}" onclick="ui.layoutMode='one-col';renderGrid()">单列垂直流（表单向导）</button>
      </div>
      <div style="font-size:11.5px;font-weight:700;color:var(--c-muted);margin-bottom:8px;text-transform:uppercase;">基础信息区块</div>
      <div style="display:grid;grid-template-columns:${isTwo?'1fr 1fr':'1fr'};gap:10px;">
        <div><label class="d-label">项目名称<span class="d-req">*</span></label><input class="d-input" value="供应链协同系统 2.0" /></div>
        <div><label class="d-label">所属业务线</label><input class="d-input" value="核心中台" /></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--c-border);">
        <button class="btn btn-xs">取消</button>
        <button class="btn btn-xs primary">保存配置</button>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
