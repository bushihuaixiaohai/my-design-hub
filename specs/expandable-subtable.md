---
id: expandable-subtable
name: 展开式主从子表
enName: Expandable Row Master-Detail
type: component
category: 表格 · 明细表与表单
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/expandable-subtable.md
---

# 展开式主从子表（Expandable Row Master-Detail）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

主列表展示汇总订单/批次，点击某行展开查看其内部包含的多个商品/子任务明细，无需跳转新页面。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 主表行首设展开触发按钮（▸/▾），展开后在当前行正下方插入浅色背景的嵌套子表区域。
2. 嵌套子表使用柔和内边距和细边框与主表视觉区分，避免视觉混乱。
3. 允许单行展开或同时展开多行进行对比。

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
if (id === 'expandable-subtable') {
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th style="width:32px;"></th><th>主订单号</th><th>客户名称</th><th class="num">订单总额</th></tr></thead>
        <tbody>
          <tr>
            <td style="cursor:pointer;text-align:center;" onclick="ui.expOpen.ord1=!ui.expOpen.ord1;renderGrid()">${ui.expOpen.ord1?'▾':'▸'}</td>
            <td><strong>ORD-9021</strong></td><td>星辰科技有限公司</td><td class="num">¥18,400</td>
          </tr>
          ${ui.expOpen.ord1 ? `
            <tr><td colspan="4" style="background:var(--c-canvas);padding:10px 14px 10px 36px;">
              <div style="font-size:11.5px;font-weight:600;color:var(--c-muted);margin-bottom:6px;">关联明细子表（2 项）</div>
              <table class="d-table" style="background:var(--c-surface);border:1px solid var(--c-border);">
                <tr><td>企业版年费订阅 × 10 席位</td><td>已交付</td><td class="num">¥12,000</td></tr>
                <tr><td>专属实施培训服务 × 2 天</td><td>排期中</td><td class="num">¥6,400</td></tr>
              </table>
            </td></tr>
          ` : ''}
          <tr>
            <td style="cursor:pointer;text-align:center;" onclick="ui.expOpen.ord2=!ui.expOpen.ord2;renderGrid()">${ui.expOpen.ord2?'▾':'▸'}</td>
            <td><strong>ORD-9022</strong></td><td>远景数科集团</td><td class="num">¥9,600</td>
          </tr>
          ${ui.expOpen.ord2 ? `
            <tr><td colspan="4" style="background:var(--c-canvas);padding:10px 14px 10px 36px;">
              <div style="font-size:11.5px;color:var(--c-muted);">关联明细子表：标准版 API 额度包 × 1 · ¥9,600</div>
            </td></tr>
          ` : ''}
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
