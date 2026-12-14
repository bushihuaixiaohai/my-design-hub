---
id: toggle-switch
name: 开关按钮
enName: Toggle Switch
type: component
category: 开关、多选与单选
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/toggle-switch.md
---

# 开关按钮（Toggle Switch）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

控制某个功能的开启/关闭，且**点击后立即生效**（如开启消息通知、启用自动备份、深色模式）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 胶囊轨道 + 圆形滑块，开启态使用品牌主色，关闭态使用中性灰，滑块平滑位移动画。
2. 配套清晰的功能名称与一句辅助说明文字；注意：需要点“保存”才生效的表单项更适合用复选框而非开关。
3. 需提供开启、关闭、禁用三种视觉态。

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
if (id === 'toggle-switch') {
    const rows = [
      ['notify', '异常告警实时推送', '触发 P0 指标阈值时立即发送通知', false],
      ['autoSave', '表单草稿自动保存', '每 30 秒自动缓存未提交的填写内容', false],
      ['audit', '强制操作审计日志（禁用示例）', '企业安全策略锁定开启，不可关闭', true],
    ];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      ${rows.map(([k, title, sub, dis]) => `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-size:13px;font-weight:600;">${title}</div>
            <div style="font-size:11.5px;color:var(--c-muted);">${sub}</div>
          </div>
          <button class="sw-track ${ui.switches[k]?'on':''}" ${dis?'disabled':''} onclick="ui.switches['${k}']=!ui.switches['${k}'];renderGrid()"><span class="sw-knob"></span></button>
        </div>
      `).join('')}
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
