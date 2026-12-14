---
id: cascader
name: 多级联动层级选择
enName: Cascader / Multi-Column Hierarchy
type: component
category: 树状与层级结构
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/cascader.md
---

# 多级联动层级选择（Cascader / Multi-Column Hierarchy）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

从固定多级分类中逐层向下精确选定一项，如省/市/区地址、商品一级/二级/三级类目、部门/小组。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 横向分列逐级展开（第1列 → 第2列 → 第3列），选中父项高亮并立即切换右侧子列内容。
2. 选中末级后在输入框回显完整层级路径（如 华东 / 浙江省 / 杭州市），支持一键清空。
3. 相比整棵树展开，更节省纵向空间，适合表单内的紧凑层级选择。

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
if (id === 'cascader') {
    const data = {
      '华东': { '浙江省': ['杭州市','宁波市','温州市'], '江苏省': ['南京市','苏州市','无锡市'] },
      '华南': { '广东省': ['深圳市','广州市','珠海市'], '福建省': ['厦门市','福州市'] },
      '华北': { '北京市': ['海淀区','朝阳区','东城区'], '天津市': ['和平区','滨海新区'] },
    };
    const l2Map = data[ui.casc.l1];
    const l3Arr = l2Map[ui.casc.l2] || [];
    return `<div class="demo-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-size:12px;color:var(--c-muted);">已选路径：</span>
        <span class="d-pill" style="flex:1;justify-content:space-between;">${ui.casc.l1} / ${ui.casc.l2} / ${ui.casc.l3} <span style="opacity:.6;">▾</span></span>
      </div>
      <div class="casc-cols">
        <div class="casc-col">${Object.keys(data).map(k=>`<div class="casc-item ${ui.casc.l1===k?'active':''}" onclick="pickCasc1('${k}')"><span>${k}</span><span>›</span></div>`).join('')}</div>
        <div class="casc-col">${Object.keys(l2Map).map(k=>`<div class="casc-item ${ui.casc.l2===k?'active':''}" onclick="pickCasc2('${k}')"><span>${k}</span><span>›</span></div>`).join('')}</div>
        <div class="casc-col">${l3Arr.map(k=>`<div class="casc-item ${ui.casc.l3===k?'active':''}" onclick="ui.casc.l3='${k}';renderGrid()"><span>${k}</span>${ui.casc.l3===k?'<span>✓</span>':''}</div>`).join('')}</div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
