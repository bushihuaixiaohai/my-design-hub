---
id: fx-3d-tilt
name: 3D 倾斜
enName: 3D Perspective Tilt
type: effect
category: 鼠标交互
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/fx-3d-tilt.md
---

# 3D 倾斜（3D Perspective Tilt）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

随鼠标在卡片上的位置实时计算 X/Y 轴透视倾斜与反光（移入体验）

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 实现要点：perspective(600px) rotateX() rotateY() + dynamic glare overlay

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
case 'fx-3d-tilt':
      return `<div onmousemove="tiltMove(this,event)" onmouseleave="tiltLeave(this)" style="width:100%;height:100%;display:grid;place-items:center;perspective:600px;">
        <div class="tilt-card" style="width:190px;height:108px;border-radius:14px;background:linear-gradient(135deg,#4f46e5,#ec4899);color:#fff;padding:14px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .12s ease-out;box-shadow:0 12px 26px rgba(0,0,0,0.35);">
          <span style="font-size:10px;opacity:.85;">3D PERSPECTIVE</span><strong style="font-size:14px;">移动光标倾斜</strong>
        </div>
      </div>`;
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
