---
id: bi-layout-pitch-deck
name: 一屏一主题 · 汇报演讲模式（HTML Slide Deck）
enName: Full-Screen Presentation Deck (1 Topic per Slide)
type: bi-pattern
category: 看板与报告骨架
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/bi-layout-pitch-deck.md
---

# 一屏一主题 · 汇报演讲模式（HTML Slide Deck）（Full-Screen Presentation Deck (1 Topic per Slide)）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

投屏给老板、评审委员会或全员做现场汇报演讲的 HTML 网页：每屏只讲 1 个核心主题（100vh / 16:9 吸附），大字号、少文字、强视觉焦点，替代传统 PPT 且能直接跑真实交互图表！

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. 每页严格占满 1 屏（100vh，居中垂直对齐），杜绝单页塞入多张表导致观众看不清；标题 ≥ 28~36px，正文 ≥ 16~20px。
2. 4 种标准演讲页型组合：① 封面页 → ② 超大数字结论页 → ③ 单主图+底部金句聚焦页 → ④ 行动决议与排期页。
3. 支持两种切换模式：PPT 左右翻页（键盘 ←/→ + 底部页码条 + 全屏按钮）或 滚轮整屏吸附（CSS scroll-snap-type: y mandatory）。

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
if (id === 'bi-layout-pitch-deck') {
    const slides = [
      {
        tag: 'SLIDE 01 · 封面页',
        body: `<div style="text-align:center;padding:18px 10px;">
          <span class="pill">2026 Q4 经营汇报演讲</span>
          <div style="font-size:20px;font-weight:800;margin:10px 0 6px;letter-spacing:-0.02em;">聚焦大客户留存，实现净营收 +24.6% 突破</div>
          <div style="font-size:12px;color:var(--c-muted);">汇报人：商业分析团队 · 2026 年 12 月 · 一屏一主题演示模式</div>
        </div>`,
      },
      {
        tag: 'SLIDE 02 · 大字核心结论页',
        body: `<div style="display:grid;grid-template-columns:1fr 1.3fr;gap:14px;align-items:center;padding:6px 4px;">
          <div style="text-align:center;padding:14px;border-radius:10px;background:color-mix(in srgb,var(--c-primary) 10%,var(--c-surface));">
            <div style="font-size:11px;color:var(--c-muted);">Q4 净营收同比增速</div>
            <div class="num" style="font-size:34px;font-weight:800;color:var(--c-primary);margin:4px 0;">+24.6%</div>
            <div style="font-size:11px;font-weight:600;color:${pos};">超额完成季度目标 12%</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;font-weight:600;">
            <div>① 华东大区贡献 60% 核心增量</div>
            <div>② 企业版年框续费率提升至 94%</div>
            <div>③ 获客成本同比下降 11.8%</div>
          </div>
        </div>`,
      },
      {
        tag: 'SLIDE 03 · 单图聚焦页',
        body: `<div style="display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:13.5px;font-weight:700;">华东单区连续 4 季领跑，已成为绝对增长引擎</div>
          <div style="display:flex;align-items:flex-end;gap:12px;height:66px;padding:6px 16px;background:var(--c-canvas);border-radius:8px;">
            ${[['Q1',42],['Q2',58],['Q3',74],['Q4 ★',100]].map(([q,h],i)=>`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
              <div style="width:100%;height:${h}%;border-radius:4px 4px 0 0;background:${i===3?'var(--c-primary)':'var(--c-border)'};"></div>
              <span style="font-size:10px;font-weight:700;color:${i===3?'var(--c-primary)':'var(--c-muted)'};">${q}</span>
            </div>`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--c-primary);font-weight:600;">💡 演讲金句：单页只放 1 张核心图，让全场目光锁在同一结论上。</div>
        </div>`,
      },
      {
        tag: 'SLIDE 04 · 行动与决议页',
        body: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 0;">
          ${[['01 立即执行','复制华东大客打法至华南','负责：销售部'],['02 重点止损','优化注册→首看板漏斗','负责：产品部'],['03 预算申请','追加 Q1 生态渠道 120w','待本次决议']].map(([k,t,o])=>`
            <div style="padding:10px;border-radius:8px;background:var(--c-canvas);border:1px solid var(--c-border);">
              <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">${k}</div>
              <div style="font-size:12px;font-weight:700;margin:5px 0;">${t}</div>
              <div style="font-size:11px;color:var(--c-muted);">${o}</div>
            </div>
          `).join('')}
        </div>`,
      },
    ];
    const cur = slides[ui.deckSlide];
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div style="display:flex;gap:4px;">
          <button class="btn btn-xs ${ui.deckNav==='keys'?'primary':''}" onclick="ui.deckNav='keys';renderGrid()">PPT 左右翻页模式</button>
          <button class="btn btn-xs ${ui.deckNav==='snap'?'primary':''}" onclick="ui.deckNav='snap';renderGrid()">滚轮整屏吸附 (scroll-snap)</button>
        </div>
        <span style="font-size:11px;font-family:var(--font-mono);color:var(--c-muted);">${cur.tag}</span>
      </div>

      <!-- 16:9 Slide Stage -->
      <div style="border:1.5px solid var(--c-border);border-radius:10px;background:var(--c-surface);padding:14px 16px;min-height:132px;display:flex;flex-direction:column;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.05);">
        ${cur.body}
      </div>

      <!-- Bottom Presenter Control Bar -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <button class="btn btn-xs" onclick="ui.deckSlide=(ui.deckSlide+3)%4;renderGrid()">◀ 上一屏</button>
        <div style="flex:1;display:flex;align-items:center;gap:6px;">
          <div style="flex:1;height:4px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;">
            <div style="width:${((ui.deckSlide+1)/4)*100}%;height:100%;background:var(--c-primary);transition:width .2s;"></div>
          </div>
          <span class="num" style="font-size:11.5px;font-weight:700;color:var(--c-muted);">${ui.deckSlide+1} / 4</span>
        </div>
        <button class="btn btn-xs primary" onclick="ui.deckSlide=(ui.deckSlide+1)%4;renderGrid()">下一屏 ▶</button>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
