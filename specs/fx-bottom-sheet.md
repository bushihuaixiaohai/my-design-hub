---
id: fx-bottom-sheet
name: 底部面板
enName: Bottom Sheet
type: effect
category: 布局
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/fx-bottom-sheet.md
---

# 底部面板（Bottom Sheet）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

从视口底部向上滑出的圆角操作/详情面板，顶部带拖拽把手（点击体验）

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 实现要点：Slide-up panel with top drag handle & backdrop dim (mobile/tablet friendly)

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
case 'fx-bottom-sheet':
      return `<div style="width:100%;height:100%;position:relative;border-radius:10px;background:var(--surface);border:1px solid var(--border);overflow:hidden;display:grid;place-items:center;">
        <button class="btn primary" style="flex:0;" onclick="this.nextElementSibling.style.transform='translateY(0)'">弹出底部面板</button>
        <div style="position:absolute;left:0;right:0;bottom:0;height:108px;background:var(--surface-2);border-top:1px solid var(--primary);border-radius:14px 14px 0 0;padding:8px 14px;transform:translateY(0);transition:transform .28s ease;box-shadow:0 -8px 24px rgba(0,0,0,0.35);">
          <div style="width:36px;height:4px;border-radius:99px;background:var(--muted);margin:0 auto 8px;opacity:.5;"></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>Bottom Sheet 底部面板</span><span style="cursor:pointer;" onclick="this.parentElement.parentElement.style.transform='translateY(105%)'">✕</span></div>
          <div style="font-size:11px;color:var(--muted);margin-top:6px;">移动端与平板最顺手的筛选/详情弹出方式</div>
        </div>
      </div>`;
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
