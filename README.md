# My Design Hub

面向**公用线上 AI Agent** 与多项目复用的个人设计规范仓库：收录 **134 套品牌 `DESIGN.md` 设计规范**与 **426 条 UI/UX 设计资源**，并提供带 **KPI 指标卡、层级控制按钮、筛选器、数据表格** 的在线实景选型画廊。

## 在线直链（开启 GitHub Pages 后生效）

* **在线可视化画廊（134 品牌风格）**：https://bushihuaixiaohai.github.io/my-design-hub/
* **在线表单与结构组件图鉴（45 类交互组件：含 16 种表格、5 种 KPI、页眉/页面宽度与导航、弹窗与浮层）**：https://bushihuaixiaohai.github.io/my-design-hub/components.html
* **在线 BI 看板与数据分析汇报规范（36 类：8 套免费可商用中英数字体搭配 + 图表、叠加热力图、9 种报告/演讲骨架、异常提醒与口径字典）**：https://bushihuaixiaohai.github.io/my-design-hub/bi-patterns.html
* **在线视觉风格与交互动效词典（72 项：视觉风格 / 光影纹理 / 动画 / 鼠标交互 / 滚动 / 字体排印 / 布局）**：https://bushihuaixiaohai.github.io/my-design-hub/effects.html
* **机器可读风格总索引（JSON）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/index.json`
* **机器可读组件规范索引（JSON）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/components.json`
* **机器可读 BI 与汇报规范索引（JSON）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/bi-patterns.json`
* **机器可读视觉与动效词典索引（JSON）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/effects.json`
* **单套规范直链模板**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/<slug>/DESIGN.md`
* **UI/UX 设计资源目录**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/resources/awesome-design.md`

---

## 如何在公用线上 Agent 中调用

### 方式 1：指定某套风格（通过固定 Style ID + 内嵌核心令牌，推荐）

每套风格都有唯一的固定 **Style ID**（如 `linear.app`、`paypal`、`planetscale`、`stripe`、`claude`）。在可视化画廊点击 **「复制线上提示词」**，即可直接复制包含 Style ID、风格定位、核心令牌与 Raw URL 的完整调用词；也可以点击卡片上的 `ID: xxx` 单独复制固定 ID。

### 方式 2：一次绑定到线上 Agent 系统提示词（以后直接报 ID 切换）

如果线上 Agent 支持系统提示词 / Custom Instructions，填入以下配置一次即可：

```text
我有一个个人设计规范仓库（My Design Hub）：
- 总目录索引：https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/index.json
- 单套规范直链规则：https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/{style_id}/DESIGN.md

当我在对话中指定某个固定 Style ID（例如 paypal、planetscale、linear.app、stripe、claude）时，请自动将 {style_id} 替换并读取对应 URL 的 DESIGN.md，严格按照该风格的配色体系、字体排版、圆角与组件规范来设计或编写界面。
```

常用风格直链示例：
* **Linear（深色工程风）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/linear.app/DESIGN.md`
* **Stripe（浅色金融科技风）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/stripe/DESIGN.md`
* **Claude（暖白人文编辑风）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/claude/DESIGN.md`
* **Vercel（极简黑白开发风）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/vercel/DESIGN.md`
* **Apple（极简留白消费科技风）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/apple/DESIGN.md`
* **Notion（暖白极简效率风）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/notion/DESIGN.md`
* **Spotify（沉浸深色绿强调）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/spotify/DESIGN.md`

### 方式 2：让线上 Agent 自主从总目录推荐风格

```text
请先读取我的设计规范总索引：
https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/index.json

根据我的业务场景（如：深色数据监控后台 / 浅色金融 SaaS），从索引中推荐 3 套最合适的风格并列出各自的 rawUrl，等我确认后再读取对应 DESIGN.md 执行开发。
```

### 方式 3：用于不支持联网的线上 Agent

在画廊中点开任意风格 → **「一键调用 & CSS」** → 点击 **「一键复制完整 DESIGN.md 原文」** 或 **「一键复制 CSS Variables」**，直接粘贴到对话框即可。

---

## 添加你自己的自定义设计规范

1. 在 `styles/<你的风格英文名>/DESIGN.md` 新建规范文件（参考任意已有 `DESIGN.md` 的 YAML frontmatter 格式）。
2. 运行重建命令，自动更新 `index.json` 和 `index.html`：
   ```bash
   node scripts/build.mjs
   ```
3. 提交并推送到 GitHub：
   ```bash
   git add .
   git commit -m "Add custom design style"
   git push
   ```

---

## 致谢与来源

* 品牌 `DESIGN.md` 规范基础库来自 [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)（MIT License）。
* UI/UX 设计资源目录来自 [gztchan/awesome-design](https://github.com/gztchan/awesome-design)。
