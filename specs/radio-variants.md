---
id: radio-variants
name: 单选框 & 卡片式单选
enName: Radio / Segmented / Radio Card
type: component
category: 开关、多选与单选
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/radio-variants.md
---

# 单选框 & 卡片式单选（Radio / Segmented / Radio Card）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

多选一互斥场景：选项少且短用分段按钮；需要解释每个选项差异（如套餐、计费方式、发布策略）强烈推荐「卡片式单选」。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 基础单选（Radio）：经典圆环+实心圆点，适合 2~5 个短选项。
2. 卡片式单选（Radio Card）：每项是独立卡片（含标题、说明、价格/标签），选中时主色描边 + 淡色高亮背景 + 右上角选中标识。
3. 分段控制器（Segmented）：紧凑横向互斥切换，适合视图或模式切换。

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
if (id === 'radio-variants') {
    const plans = [
      ['free', '标准版', '适合个人快速试水', '免费'],
      ['pro', '专业版', '多团队协作与完整权限', '¥199/月'],
      ['ent', '企业版', '私有部署与 SLA 保障', '联系报价'],
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div class="radio-cards">
        ${plans.map(([k, n, d, p]) => `
          <div class="radio-card ${ui.radioCard===k?'active':''}" onclick="ui.radioCard='${k}';renderGrid()">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="font-size:13px;">${n}</strong>
              <span style="font-size:12px;color:var(--c-primary);font-weight:700;">${ui.radioCard===k?'●':'○'}</span>
            </div>
            <div style="font-size:11.5px;color:var(--c-muted);margin-bottom:6px;">${d}</div>
            <div style="font-size:12px;font-weight:700;font-family:var(--font-mono);">${p}</div>
          </div>
        `).join('')}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-size:12px;color:var(--c-muted);">分段互斥单选：</span>
        <div style="display:inline-flex;background:var(--c-canvas);border:1px solid var(--c-border);border-radius:var(--r-btn);padding:2px;gap:2px;">
          ${[['day','按日'],['week','按周'],['month','按月']].map(([k,l])=>`
            <button style="border:none;padding:4px 12px;font-size:12px;font-weight:600;border-radius:6px;cursor:pointer;background:${ui.radioSeg===k?'var(--c-primary)':'transparent'};color:${ui.radioSeg===k?'var(--c-on-primary)':'var(--c-muted)'};" onclick="ui.radioSeg='${k}';renderGrid()">${l}</button>
          `).join('')}
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
