---
id: overlay-modal-drawer
name: 弹窗与抽屉规范（居中弹窗 / 右侧抽屉 / 二次确认 / 全屏）
enName: Modal Dialog, Side Drawer, Confirm & Fullscreen Overlay
type: component
category: 弹窗与浮层交互
specUrl: https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/specs/overlay-modal-drawer.md
---

# 弹窗与抽屉规范（居中弹窗 / 右侧抽屉 / 二次确认 / 全屏）（Modal Dialog, Side Drawer, Confirm & Fullscreen Overlay）

> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。

## 1. 适用场景（When to Use）

区分 4 种阻断式浮层的正确用法：短表单用居中弹窗；不挡主表看详情/改复杂表单用右侧抽屉；删除/发布等危险操作用二次确认框；放大看宽表/大图表用全屏弹窗。

## 2. 强制视觉与交互规范（Non-Negotiable Contract）

1. ① 居中弹窗（Modal · 480~640px）：带半透明暗色遮罩，右上角 × 关闭，底部右对齐「次按钮取消 + 主按钮确认」。
2. ② 右侧滑出抽屉（Drawer · 480~720px，BI 最推荐）：紧贴右侧全高滑出，保留左侧表格上下文，适合查明细、改配置、看指标口径。
3. ③ 二次确认框（Confirm · 400px）：带语义警示图标，主按钮写具体动词（如“确认删除 3 条”）而非模糊的“确定”。
4. ④ 全屏分析弹窗（Fullscreen · 94vw×92vh）：专用于图表放大钻取或超宽明细表专注编辑。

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
if (id === 'overlay-modal-drawer') {
    const t = ui.ovType;
    return `<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        ${[['drawer','右侧滑出抽屉（BI推荐）'],['modal','居中标准弹窗'],['confirm','高危二次确认框'],['fullscreen','全屏分析弹窗']].map(([k,l])=>`<button class="btn btn-xs ${t===k?'primary':''}" onclick="ui.ovType='${k}';renderGrid()">${l}</button>`).join('')}
      </div>
      <!-- Simulated App Canvas + Dim Backdrop + Selected Overlay -->
      <div style="position:relative;height:186px;border-radius:var(--r-btn);border:1px solid var(--c-border);background:var(--c-canvas);overflow:hidden;">
        <!-- Fake background table lines -->
        <div style="padding:12px;opacity:0.35;display:flex;flex-direction:column;gap:8px;">
          <div style="height:12px;width:45%;background:var(--c-border);border-radius:4px;"></div>
          <div style="height:24px;background:var(--c-surface);border:1px solid var(--c-border);border-radius:4px;"></div>
          <div style="height:24px;background:var(--c-surface);border:1px solid var(--c-border);border-radius:4px;"></div>
          <div style="height:24px;background:var(--c-surface);border:1px solid var(--c-border);border-radius:4px;"></div>
        </div>
        <!-- Dim Backdrop -->
        <div style="position:absolute;inset:0;background:rgba(15,23,42,0.38);display:flex;align-items:${t==='drawer'?'stretch':'center'};justify-content:${t==='drawer'?'flex-end':'center'};padding:${t==='drawer'?'0':(t==='fullscreen'?'8px':'14px')};">
          ${t === 'drawer' ? `
            <div style="width:54%;background:var(--c-surface);border-left:1px solid var(--c-border);display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-shadow:-8px 0 24px rgba(0,0,0,0.18);">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;padding-bottom:8px;border-bottom:1px solid var(--c-border);"><span>订单详情抽屉（560px）</span><span style="opacity:.6;">✕</span></div>
                <div style="font-size:11.5px;color:var(--c-muted);margin-top:8px;line-height:1.5;">保留左侧主表上下文不被完全遮住，最适合查看详情、编辑多字段表单或查看指标口径。</div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:6px;padding-top:8px;border-top:1px solid var(--c-border);">
                <button class="btn btn-xs">取消</button><button class="btn btn-xs primary">保存修改</button>
              </div>
            </div>
          ` : t === 'modal' ? `
            <div style="width:68%;background:var(--c-surface);border-radius:var(--r-card);padding:12px 14px;box-shadow:0 16px 40px rgba(0,0,0,0.24);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;"><span>新建报表订阅（Center Modal · 520px）</span><span style="opacity:.6;">✕</span></div>
              <div style="font-size:11.5px;color:var(--c-muted);">聚焦处理 2~5 个字段的短任务，Esc 或点遮罩可关闭。</div>
              <div style="height:26px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-canvas);"></div>
              <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:4px;">
                <button class="btn btn-xs">取消</button><button class="btn btn-xs primary">立即创建</button>
              </div>
            </div>
          ` : t === 'confirm' ? `
            <div style="width:60%;background:var(--c-surface);border-radius:var(--r-card);padding:14px;box-shadow:0 16px 40px rgba(0,0,0,0.26);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;align-items:center;gap:7px;font-size:13px;font-weight:700;color:var(--c-danger);"><span>⚠</span><span>确认删除已选的 3 条预算单？</span></div>
              <div style="font-size:11.5px;color:var(--c-muted);line-height:1.45;">删除后关联子明细将一并移除且不可撤销。</div>
              <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:4px;">
                <button class="btn btn-xs">暂不删除</button>
                <button class="btn btn-xs" style="background:var(--c-danger);color:#fff;border-color:var(--c-danger);">确认删除 3 条</button>
              </div>
            </div>
          ` : `
            <div style="width:100%;height:100%;background:var(--c-surface);border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;padding-bottom:8px;border-bottom:1px solid var(--c-border);">
                <span>全屏沉浸分析模式（Fullscreen · 94vw × 92vh）</span><button class="btn btn-xs">退出全屏 ✕</button>
              </div>
              <div style="flex:1;margin:8px 0;border:1px dashed var(--c-primary);border-radius:6px;display:grid;place-items:center;font-size:12px;color:var(--c-primary);background:color-mix(in srgb,var(--c-primary) 6%,var(--c-surface));">超大可视化画布 / 20列超宽财务明细专注编辑区</div>
            </div>
          `}
        </div>
      </div>
    </div>`;
  }
```

## 5. Agent 执行红线（Guardrails）

1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。
2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。
3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。
