---
id: table-micro-progress
name: 表格内小型进度条（6 种微缩形态）
enName: In-Cell Micro Progress Bars (6 Variants)
type: component
category: 表格展示方式
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/table-micro-progress.md
---

# 表格内小型进度条（6 种微缩形态）（In-Cell Micro Progress Bars (6 Variants)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

在紧凑表格行内直观看完成率、占比构成、时间进度对比或正负偏差（无需跳出表格，高度控制在 6px~22px 内不撑高行距）。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 包含 6 种实战形态：① 基础实心进度条、② 阈值自动变色条（低红/中黄/高绿）、③ 带目标/时间基准线进度条、④ 多段堆叠构成条、⑤ 双向正负偏差条（中间 0 轴左右生长）、⑥ Excel 单元格背景填充数据条。
2. 配套右侧等宽数字（tabular-nums）右对齐，确保数值与图形双重可读。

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
if (id === 'table-micro-progress') {
    return `<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th style="width:142px;">小型进度条形态</th><th>单元格内实景展示</th><th class="num" style="width:74px;">数值</th></tr></thead>
        <tbody>
          <tr>
            <td><strong>① 基础实心条</strong></td>
            <td><div style="height:7px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:84%;height:100%;background:var(--c-primary);border-radius:99px;"></div></div></td>
            <td class="num" style="font-weight:600;">84.0%</td>
          </tr>
          <tr>
            <td><strong>② 阈值变色条</strong></td>
            <td><div style="height:7px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:38%;height:100%;background:var(--c-danger);border-radius:99px;"></div></div></td>
            <td class="num" style="color:var(--c-danger);font-weight:700;">38.0%</td>
          </tr>
          <tr>
            <td><strong>③ 带目标基准线</strong><div style="font-size:10.5px;color:var(--c-muted);">竖线 = 80% 时间进度</div></td>
            <td>
              <div style="position:relative;height:14px;display:flex;align-items:center;">
                <div style="width:100%;height:7px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:72%;height:100%;background:var(--c-warning);border-radius:99px;"></div></div>
                <div style="position:absolute;left:80%;top:0;bottom:0;width:2px;background:var(--c-ink);border-radius:1px;" title="目标线 80%"></div>
              </div>
            </td>
            <td class="num" style="color:var(--c-warning);font-weight:700;">72/80%</td>
          </tr>
          <tr>
            <td><strong>④ 多段堆叠构成</strong><div style="font-size:10.5px;color:var(--c-muted);">完52 / 进33 / 逾15</div></td>
            <td>
              <div style="display:flex;height:8px;border-radius:99px;overflow:hidden;gap:1px;">
                <div style="width:52%;background:var(--c-success);"></div>
                <div style="width:33%;background:var(--c-primary);"></div>
                <div style="width:15%;background:var(--c-danger);"></div>
              </div>
            </td>
            <td class="num">100%</td>
          </tr>
          <tr>
            <td><strong>⑤ 双向正负偏差</strong><div style="font-size:10.5px;color:var(--c-muted);">中间 0 轴左右生长</div></td>
            <td>
              <div style="display:grid;grid-template-columns:1fr 1px 1fr;align-items:center;gap:0;height:14px;">
                <div style="display:flex;justify-content:flex-end;"><div style="width:48%;height:7px;background:var(--c-danger);border-radius:3px 0 0 3px;"></div></div>
                <div style="height:14px;background:var(--c-muted);"></div>
                <div style="display:flex;justify-content:flex-start;"><div style="width:66%;height:7px;background:var(--c-success);border-radius:0 3px 3px 0;"></div></div>
              </div>
            </td>
            <td class="num" style="font-size:11px;"><span style="color:var(--c-danger);">-18%</span>/<span style="color:var(--c-success);">+24%</span></td>
          </tr>
          <tr>
            <td><strong>⑥ Excel 格底条</strong><div style="font-size:10.5px;color:var(--c-muted);">背景色直接按比例铺开</div></td>
            <td colspan="2" style="padding:4px 10px;">
              <div style="position:relative;padding:5px 10px;border-radius:5px;background:var(--c-canvas);overflow:hidden;display:flex;justify-content:space-between;font-size:12px;">
                <div style="position:absolute;left:0;top:0;bottom:0;width:78%;background:color-mix(in srgb,var(--c-primary) 18%,transparent);"></div>
                <span style="position:relative;font-weight:600;">华东大区回款额</span>
                <strong class="num" style="position:relative;color:var(--c-primary);">¥186.4 万 (78%)</strong>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
