---
id: table-multi-header
name: 多级复合表头报表（4 种设计风格）
enName: Multi-Level Grouped Header Table (4 Styles)
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-multi-header.md
---

# 多级复合表头报表（4 种设计风格）（Multi-Level Grouped Header Table (4 Styles)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

对比多个时间周期或指标大类（如 Q3 实际 vs Q4 预测），现提供 4 种专业表头风格实时切换：经典财务网格、现代彩色下划线、浅色块间隙分组、IBCS/麦肯锡无竖线风。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 经典财务网格风：双层浅灰底 + 完整横纵细框线，严谨对账首选。
2. 现代彩色下划线风：取消竖线，一级大类标题下方用不同主题色 2.5px 彩条区隔，现代 SaaS 最推荐。
3. 浅色块间隙分组风：每个一级大类独立淡色背景块 + 列组间留白间隙，分类极其直观。
4. IBCS / 麦肯锡咨询风：纯白底 + 顶部粗线 + 无任何竖线，导出高管 PDF 报告最显专业。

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
if (id === 'table-multi-header') {
    const rows = [
      ['SaaS 订阅线', '¥120w', '¥138w', '+15.0%', '¥150w', '+8.7%'],
      ['企业私有化', '¥80w', '¥74w', '-7.5%', '¥95w', '+28.4%'],
      ['API 按量计费', '¥45w', '¥59w', '+31.1%', '¥68w', '+15.3%'],
    ];
    const st = ui.mhStyle;
    const isClassic = st === 'classic';
    const isAccent = st === 'accent';
    const isTinted = st === 'tinted';
    const isIbcs = st === 'ibcs';

    const g1Th = isClassic
      ? 'text-align:center;border-right:1px solid var(--c-border);background:var(--c-surface-2);'
      : isAccent
      ? 'text-align:center;background:var(--c-surface);border-bottom:2.5px solid var(--c-primary);color:var(--c-primary);'
      : isTinted
      ? 'text-align:center;background:color-mix(in srgb,var(--c-primary) 13%,var(--c-surface));color:var(--c-primary);border-bottom:none;'
      : 'text-align:center;background:var(--c-surface);border-top:2px solid var(--c-ink);border-bottom:1px solid var(--c-border);color:var(--c-ink);letter-spacing:0.05em;text-transform:uppercase;';

    const g2Th = isClassic
      ? 'text-align:center;background:var(--c-surface-2);'
      : isAccent
      ? 'text-align:center;background:var(--c-surface);border-bottom:2.5px solid var(--c-success);color:var(--c-success);'
      : isTinted
      ? 'text-align:center;background:color-mix(in srgb,var(--c-success) 13%,var(--c-surface));color:var(--c-success);border-bottom:none;'
      : 'text-align:center;background:var(--c-surface);border-top:2px solid var(--c-ink);border-bottom:1px solid var(--c-border);color:var(--c-ink);letter-spacing:0.05em;text-transform:uppercase;';

    const leftTh = isIbcs
      ? 'vertical-align:middle;background:var(--c-surface);border-top:2px solid var(--c-ink);border-bottom:1.5px solid var(--c-ink);'
      : isClassic
      ? 'border-right:1px solid var(--c-border);vertical-align:middle;background:var(--c-surface-2);'
      : 'vertical-align:middle;background:var(--c-surface);';

    const subBg1 = isTinted ? 'background:color-mix(in srgb,var(--c-primary) 5%,var(--c-surface));' : (isIbcs || isAccent ? 'background:var(--c-surface);' : '');
    const subBg2 = isTinted ? 'background:color-mix(in srgb,var(--c-success) 5%,var(--c-surface));' : (isIbcs || isAccent ? 'background:var(--c-surface);' : '');
    const subBorderB = isIbcs ? 'border-bottom:1.5px solid var(--c-ink);' : '';
    const vSplit = isClassic ? 'border-right:1px solid var(--c-border);' : (isTinted ? 'border-right:6px solid var(--c-surface);' : '');

    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
        <span style="font-size:11.5px;color:var(--c-muted);font-weight:600;margin-right:4px;">切换表头风格：</span>
        ${[['accent','现代彩色下划线'],['classic','经典财务网格'],['tinted','浅色块分组'],['ibcs','IBCS/麦肯锡风']].map(([k,l])=>`<button class="btn btn-xs ${st===k?'primary':''}" onclick="ui.mhStyle='${k}';renderGrid()">${l}</button>`).join('')}
      </div>
      <table class="d-table">
        <thead>
          <tr>
            <th rowspan="2" style="${leftTh}">业务产线</th>
            <th colspan="3" style="${g1Th}${vSplit}">Q3 实际业绩表现</th>
            <th colspan="2" style="${g2Th}">Q4 经营预测</th>
          </tr>
          <tr>
            <th class="num" style="${subBg1}${subBorderB}">目标</th>
            <th class="num" style="${subBg1}${subBorderB}">实际</th>
            <th class="num" style="${subBg1}${subBorderB}${vSplit}">达成差</th>
            <th class="num" style="${subBg2}${subBorderB}">预测额</th>
            <th class="num" style="${subBg2}${subBorderB}">环比</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `<tr>
            <td style="font-weight:600;${isClassic?'border-right:1px solid var(--c-border);':''}">${r[0]}</td>
            <td class="num">${r[1]}</td>
            <td class="num" style="font-weight:600;">${r[2]}</td>
            <td class="num" style="${vSplit}color:${r[3].startsWith('+')?'var(--c-success)':'var(--c-danger)'};font-weight:600;">${r[3]}</td>
            <td class="num">${r[4]}</td>
            <td class="num" style="color:var(--c-success);font-weight:600;">${r[5]}</td>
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
