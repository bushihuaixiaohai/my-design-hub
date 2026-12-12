# My Design Hub

面向**公用线上 AI Agent** 与多项目复用的个人设计规范仓库：收录 **134 套品牌 `DESIGN.md` 设计规范**与 **426 条 UI/UX 设计资源**，并提供带 **KPI 指标卡、层级控制按钮、筛选器、数据表格** 的在线实景选型画廊。

## 在线直链（开启 GitHub Pages 后生效）

* **在线可视化画廊**：https://bushihuaixiaohai.github.io/my-design-hub/
* **机器可读总索引（JSON）**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/index.json`
* **单套规范直链模板**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/<slug>/DESIGN.md`
* **UI/UX 设计资源目录**：`https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/resources/awesome-design.md`

---

## 如何在公用线上 Agent 中调用

### 方式 1：指定某套风格（推荐，适用于支持读取 URL 的线上 Agent）

在可视化画廊选好风格后，点击 **「复制线上提示词」**，或直接使用以下模板：

```text
请先完整读取这份设计规范文档：
https://raw.githubusercontent.com/bushihuaixiaohai/my-design-hub/main/styles/linear.app/DESIGN.md

并严格按照其中的配色体系、字体层级、圆角、KPI 指标卡、筛选器、按钮层级与数据表格规范来设计/实现本次界面。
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
