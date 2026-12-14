---
id: table-inline-click-edit
name: 单元格点击即编辑表格（类 Excel）
enName: Inline Click-to-Edit Spreadsheet Grid
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-inline-click-edit.md
---

# 单元格点击即编辑表格（类 Excel）（Inline Click-to-Edit Spreadsheet Grid）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

高频批量修改价格、库存、排期或负责人（像 Excel / Airtable 一样点哪格改哪格，无需逐条点开弹窗）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 点击任意可编辑单元格立即切换为输入框/下拉，回车或失焦确认。
2. 被修改过的单元格右上角显示主色小三角（脏数据标记 Dirty Indicator），顶部状态条实时统计“已修改 N 处”并提供一键保存/撤销。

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
if (id === 'table-inline-click-edit') {
    const dirtyCnt = Object.keys(ui.inlineDirty).length;
    const cell = (idx, field, isNum) => {
      const key = idx + ':' + field;
      const isEd = ui.inlineEditing === key;
      const isDirty = ui.inlineDirty[key];
      const val = ui.inlineData[idx][field];
      if (isEd) {
        return `<td class="${isNum?'num':''}" style="padding:4px 6px;"><input class="d-input ${isNum?'num':''}" autofocus type="${isNum?'number':'text'}" value="${val}" onblur="saveInlineCell(${idx},'${field}',this.value,${isNum})" onkeydown="if(event.key==='Enter') this.blur()" /></td>`;
      }
      return `<td class="${isNum?'num':''}" style="cursor:text;position:relative;" title="点击直接编辑" onclick="ui.inlineEditing='${key}';renderGrid()">
        ${isDirty ? '<span style="position:absolute;top:0;right:0;width:0;height:0;border-top:8px solid var(--c-primary);border-left:8px solid transparent;"></span>' : ''}
        ${isNum && field==='price' ? '¥' + Number(val).toLocaleString() : val}
      </td>`;
    };
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:7px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;justify-content:space-between;align-items:center;font-size:12px;">
        <span style="color:var(--c-muted);">点击任意商品名、单价或库存格即可原地修改 ${dirtyCnt ? `· <strong style="color:var(--c-primary);">已改动 ${dirtyCnt} 处</strong>` : ''}</span>
        ${dirtyCnt ? `<div style="display:flex;gap:5px;"><button class="btn btn-xs" onclick="ui.inlineDirty={};renderGrid()">清除标记</button><button class="btn btn-xs primary" onclick="ui.inlineDirty={};showToast('已批量保存修改');renderGrid()">保存全部</button></div>` : ''}
      </div>
      <table class="d-table">
        <thead><tr><th>SKU</th><th>商品名称（可点击编辑）</th><th class="num">单价（可点击）</th><th class="num">库存（可点击）</th></tr></thead>
        <tbody>
          ${ui.inlineData.map((r, i) => `<tr>
            <td style="font-family:var(--font-mono);color:var(--c-muted);">${r.id}</td>
            ${cell(i,'name',false)}${cell(i,'price',true)}${cell(i,'stock',true)}
          </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
