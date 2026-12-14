import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

const REPO_OWNER = 'bushihuaixiaohai';
const REPO_NAME = 'my-design-hub';
const BRANCH = 'main';
const RAW_BASE = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}`;

const INDEX_JSON_PATH = path.join(REPO_ROOT, 'index.json');
const OUT_BI_JSON = path.join(REPO_ROOT, 'bi-patterns.json');
const OUT_BI_HTML = path.join(REPO_ROOT, 'bi-patterns.html');

const CATEGORIES = [
  { id: 'all', label: '全部 BI 规范 (36)' },
  { id: 'fonts', label: '字体搭配参考 (8)' },
  { id: 'charts', label: '图表选型图鉴 (7)' },
  { id: 'palettes', label: '数据配色与语义 (3)' },
  { id: 'layouts', label: '看板与报告骨架 (9)' },
  { id: 'storytelling', label: '结论、排版与异常 (4)' },
  { id: 'governance', label: '口径、筛选与状态 (5)' },
];

const BI_REFS = [
  { name: 'FT Visual Vocabulary', repo: 'Financial-Times/chart-doctor', url: 'https://github.com/Financial-Times/chart-doctor', focus: '金融时报权威图表选型矩阵：按数据关系（变化/对比/构成/分布/排名）精准选图' },
  { name: 'IBCS Standards', repo: 'IBCS-Association', url: 'https://www.ibcs.com/', focus: '国际商业沟通标准：统一报表口径、单位标注、正负色彩语义与标题结构' },
  { name: 'AntV Visualization Spec', repo: 'antvis/G2', url: 'https://github.com/antvis/G2', focus: '蚂蚁 AntV 企业级数据可视化设计语言、色板系统与统计图表交互规范' },
  { name: 'Apache ECharts', repo: 'apache/echarts', url: 'https://github.com/apache/echarts', focus: '最常用的前端 BI 图表库，可直接套用本页导出的分类/顺序/发散色板数组' },
];

const PATTERNS = [
  // --- 1. Charts (6) ---
  {
    id: 'bi-chart-waterfall',
    name: '瀑布图（增减归因分析）',
    enName: 'Waterfall Chart',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '向管理层解释“从上期到本期，哪些正向因素拉高了、哪些负向因素拖低了”（如利润归因、预算偏差、MRR 净增拆解）。',
    specs: [
      '首尾两柱（期初值 / 期末值）从 0 基线起画并使用中性深色或主色；中间增减柱悬空衔接，并用浅虚线水平串联。',
      '正向增量与负向减量严格遵循全局涨跌语义色，每根柱子顶部直接标注带 +/- 符号的具体数值。',
    ],
    promptSnippet: '【BI 图表：瀑布图（ID: bi-chart-waterfall / Waterfall Chart）】用于期初到期末的增减归因拆解：首尾总计柱落地着色，中间增减柱悬空并用虚线衔接，直接标注带 +/- 号数值。',
  },
  {
    id: 'bi-chart-bullet',
    name: '子弹图（目标达成对比）',
    enName: 'Bullet Chart',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '替代笨重的仪表盘（Gauge），在一行紧凑空间内同时展示“实际完成值 + 目标红线 + 差/良/优区间”，最适合 KPI 考核与大区目标对比。',
    specs: [
      '底层用 3 档由深到浅的中性灰带表示“不及格 / 良好 / 优秀”区间。',
      '中间细实心主色条表示实际完成值，垂直短粗标线表示目标基准线，右侧直接标出完成百分比。',
    ],
    promptSnippet: '【BI 图表：子弹图（ID: bi-chart-bullet / Bullet Chart）】用紧凑水平条替代圆盘仪表：底层三档灰带表示区间，中间实心主色条表示实际值，垂直目标线标示基准，右侧标注达成率。',
  },
  {
    id: 'bi-chart-hbar-rank',
    name: '水平条形排名图（长标签 Top N）',
    enName: 'Horizontal Ranked Bar Chart',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '展示渠道、商品、客户、区域的 Top 5 / Top 10 排名。当分类名称是较长中文时，水平条形图远比竖柱状图清晰（无需斜着排文字）。',
    specs: [
      '严格按数值从大到小降序排列；Top 1 或重点关注项用品牌主色高亮，其余项用柔和灰或浅主色。',
      '数值直接标注在每个条形右侧末端，省去底部 X 轴网格线噪音（Direct Labeling）。',
    ],
    promptSnippet: '【BI 图表：水平排名条形图（ID: bi-chart-hbar-rank）】按数值降序排列，左侧横向展示完整中文分类名，重点项用主色高亮、其余用中性浅灰，数值直接标注在条形末端并隐藏多余网格线。',
  },
  {
    id: 'bi-chart-funnel',
    name: '转化漏斗图（带相邻转化率）',
    enName: 'Conversion Funnel Chart',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '分析用户增长、销售商机、电商下单等有明确先后阶段的流程流失点，一眼定位“掉得最狠的那一步”。',
    specs: [
      '每层清晰标注「阶段名称 + 绝对人数/单量 + 相对首步总转化率」。',
      '相邻两层之间用箭头标注「环节转化率（Step Conversion）」，流失最严重环节可用预警色高亮提示。',
    ],
    promptSnippet: '【BI 图表：转化漏斗图（ID: bi-chart-funnel）】逐层展示各环节绝对量与整体转化率，并在相邻阶段之间明确标出单步转化率，突出流失最严重的瓶颈环节。',
  },
  {
    id: 'bi-chart-heatmap',
    name: '矩阵热力图（双维度密度分布）',
    enName: 'Matrix Heatmap',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '同时看两个分类维度的交叉强弱（如“星期一~周日 × 24小时”订单高峰、“大区 × 产品线”毛利率分布）。',
    specs: [
      '使用单色顺序色阶（浅 → 深），色阶越深数值越高；深色格子内文字自动切白色保证可读性。',
      '顶部或底部配简洁色阶图例（低 → 高），悬停或格内直接显示精确值。',
    ],
    promptSnippet: '【BI 图表：矩阵热力图（ID: bi-chart-heatmap）】采用单色由浅入深顺序色阶呈现双维度交叉分布，格内直接标注数值且按背景明度自动反白文字，配套低-高色阶图例。',
  },
  {
    id: 'bi-chart-heatmap-overlay',
    name: '多指标按需叠加型热力矩阵（高级）',
    enName: 'Multi-Metric Overlay Matrix Heatmap',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '当不同业务角色在同一个“大区 × 产线”矩阵里想参考的指标不同（如毛利率、销售额、同比、客单价、转化率），但全堆出来会炸版时，用“单主色 + 按需叠加副指标”优雅解决！',
    specs: [
      '「着色主指标」永远单选（1 个主指标决定背景热力深浅），杜绝多色打架。',
      '顶部提供「叠加参考指标」多选胶囊：默认仅展示 1 个主指标（或 1 主 + 1 副），用户按需勾选叠加，格内严格限制最多同时显示 3 个指标（主大字 + 副小号等宽字）。',
      '点击或悬停任意单元格，展开完整全指标详情条（展示全部 5~6 个指标），兼顾简洁与完备。',
    ],
    promptSnippet: '【BI 图表：多指标按需叠加型热力矩阵（ID: bi-chart-heatmap-overlay）】顶部提供“着色主指标（单选，唯一控制背景色阶）”+“按需叠加参考指标（多选胶囊，默认1~2个，格内上限3个）”，格内采用主指标大字+副指标小号紧凑排布，点击任意格展开全部 6 项指标详情。',
  },
  {
    id: 'bi-chart-quadrant',
    name: '四象限气泡图（战略矩阵分析）',
    enName: 'Quadrant Bubble / Scatter Chart',
    category: 'charts',
    categoryZh: '图表选型图鉴',
    whenToUse: '同时衡量 3 个维度（X 轴效率/增速、Y 轴毛利/留存、气泡面积代表规模），做波士顿矩阵、渠道投放优先级或客户分层汇报。',
    specs: [
      '用中位数或均值虚线十字切分 4 个象限，四角淡色标注业务象限名（如“明星扩张 / 潜力孵化 / 现金牛 / 止损优化”）。',
      '气泡半透明填充 + 清晰边框避免遮挡，重点气泡直接引出名称标签。',
    ],
    promptSnippet: '【BI 图表：四象限气泡分析图（ID: bi-chart-quadrant）】以均值/目标虚线十字划分四个战略象限并在四角标注象限名称，X/Y 轴对应两项核心指标，气泡大小映射业务规模并直接标注关键对象名。',
  },

  // --- 2. Data Viz Palettes & Semantics (3) ---
  {
    id: 'bi-palette-focus',
    name: '焦点强调配色法（灰衬托 + 单色高亮）',
    enName: 'Focus Highlight + Grayscale Context',
    category: 'palettes',
    categoryZh: '数据配色与语义',
    whenToUse: '数据分析汇报最显专业和高级的配色心法：当图表有 4~8 条线/柱子时，别让每条线都五颜六色，而是把背景对比项全部置灰，只高亮你要讲的主角！',
    specs: [
      '非重点对比系列统一使用浅中性灰（opacity 0.45~0.6），降低视觉干扰。',
      '唯一核心系列使用品牌主色 + 加粗线宽（2.5px~3px）+ 末端直接标注数值与名称，观众 1 秒锁定重点。',
    ],
    promptSnippet: '【数据配色规范：焦点强调法（ID: bi-palette-focus）】多系列图表禁止五颜六色：将所有背景对比系列统一设为浅中性灰，仅将当前汇报的核心系列用品牌主色加粗高亮，并在末端直接标注名称与最新值。',
  },
  {
    id: 'bi-palette-system',
    name: '分类 / 顺序 / 发散 3 套标准数据色板',
    enName: 'Categorical / Sequential / Diverging Palettes',
    category: 'palettes',
    categoryZh: '数据配色与语义',
    whenToUse: '解决普通品牌 UI 只有 1~2 个色导致 AI 画多系列 BI 图表乱配色的问题。直接把对应的 Hex 色板数组交给 Agent 写入 ECharts / AntV / Chart.js。',
    specs: [
      '分类色板（Categorical 6色）：区分独立业务线/渠道，色相区分清晰且明度均衡，避免刺眼荧光色。',
      '顺序色板（Sequential 5阶）：单色从极浅到极深，专用于热力图、地图密度。',
      '发散色板（Diverging 5阶）：负值端 → 中性浅灰 → 正值端，专用于利润正负、同比偏差。',
    ],
    promptSnippet: '【数据配色规范：三类标准 BI 色板（ID: bi-palette-system）】分类图表使用 ["#2563eb","#0ea5e9","#10b981","#f59e0b","#8b5cf6","#ec4899"]；热力/密度使用单色顺序色阶；正负偏差使用红-灰-绿（或蓝-灰-橙）发散色阶。',
  },
  {
    id: 'bi-semantic-polarity',
    name: '涨跌色系全局锁定规范',
    enName: 'Semantic Polarity Lock (Green-Up vs Red-Up)',
    category: 'palettes',
    categoryZh: '数据配色与语义',
    whenToUse: '防止 AI 在同一份 BI 报告里上面用绿涨红跌、下面又变成红涨绿跌！提前锁定业务习惯并在全部 KPI、表格和瀑布图中全局一致。',
    specs: [
      '国际/互联网 SaaS 常规：绿涨红跌（正向增长绿 #16a34a，负向下降红 #dc2626）。',
      '中国金融/营收汇报习惯：红涨绿跌（正向增长红 #dc2626，负向下降绿 #16a34a）。',
      '对成本/流失率/延迟等“越低越好”的逆向指标，颜色必须表达“好坏”而非单纯正负（如下降 12% 标正向色）。',
    ],
    promptSnippet: '【数据语义规范：涨跌色系全局锁定（ID: bi-semantic-polarity）】全局统一涨跌语义（明确绿涨红跌或红涨绿跌），且对成本/流失率/延迟等逆向指标按“业务利好/利空”着色并配套 ↑/↓ 箭头防止歧义。',
  },

  // --- 3. BI Dashboard & Report Layouts (3) ---
  {
    id: 'bi-layout-f-exec',
    name: 'F 型高管经营总览骨架',
    enName: 'F-Pattern Executive BI Dashboard',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '周报/月报经营看板最经典的通用黄金架构，契合人眼自上而下、从左到右的 F 型扫视习惯。',
    specs: [
      '第 1 层（顶栏）：全局时间/维度筛选条 + 数据更新时间 + 导出按钮。',
      '第 2 层（KPI 带）：等宽 4~5 张核心指标卡，1 秒看全盘健康度。',
      '第 3 层（主分析区，12 栅格按 8:4 切分）：左 2/3 放核心趋势大图，右 1/3 放结构占比或 Top 排名。',
      '第 4 层（明细落地）：底栏放可筛选、可排序的异常/明细数据表。',
    ],
    promptSnippet: '【BI 布局骨架：F 型高管经营总览（ID: bi-layout-f-exec）】自上而下四层结构：① 顶栏全局筛选与数据时间 → ② 4列等宽核心 KPI 指标卡 → ③ 8:4 比例主趋势大图+右侧构成/排行图 → ④ 底部明细钻取表格。',
  },
  {
    id: 'bi-layout-drilldown',
    name: '总—分—细三层联动钻取布局',
    enName: 'Overview → Breakdown → Detail Drilldown',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '适合业务分析师定位问题：先看宏观大盘（总），点击某个异常大区/渠道自动过滤中层拆解图（分），最底层立刻联动出对应原始订单明细（细）。',
    specs: [
      '三层之间用明确的当前选中态标签（如“当前聚焦：华东大区 ×”）提示联动过滤上下文。',
      '支持随时清除聚焦回到全局视图，避免用户在钻取后迷失在局部数据里。',
    ],
    promptSnippet: '【BI 布局骨架：总-分-细三层钻取分析（ID: bi-layout-drilldown）】按“全局总览 → 维度拆解（可点击筛选）→ 关联明细表”三层纵向联动排布，顶部清晰提示当前钻取聚焦维度并支持一键重置。',
  },
  {
    id: 'bi-layout-memo-report',
    name: '麦肯锡式单栏长报告布局（适合导出 PDF）',
    enName: 'Executive Data Memo / Report Layout',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '写月度复盘、专题洞察、经营分析汇报文档（发给老板阅读或导出 PDF/长图），比多栏 BI 大屏更利于讲清逻辑故事。',
    specs: [
      '居中 960px~1080px 单栏舒适阅读宽度，章节间用编号头或色带清晰分隔。',
      '顶部固定放 Executive Summary 执行摘要；每个章节严格采用「结论前置标题 + 2:1 左图右洞察批注 + 关键支撑数据」节奏。',
      '文末附「数据口径与统计说明」附录区，兼顾严谨性与打印分页友好。',
    ],
    promptSnippet: '【汇报布局骨架：麦肯锡式单栏数据分析报告（ID: bi-layout-memo-report）】居中 960px~1080px 单栏阅读流：封面标题+统计周期 → 顶部三栏执行摘要 → 逐章“结论前置标题 + 左图右洞察(2:1)” → 文末口径说明，适配导出 PDF。',
  },
  {
    id: 'bi-layout-dense-report',
    name: '高密度内部深度报告（按需分大/中/小章节尺度）',
    enName: 'Information-Dense Internal Report (Scaled Chapters)',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '信息量极大的内部周报、经营复盘、业务诊断资料：不能浪费太多大面积留白，需要按内容轻重把章节清晰分成「L1 大章 / L2 子节 / L3 细节块」，并在一屏内紧排多组数据表与洞察。',
    specs: [
      '三级章节视觉阶梯清晰拉开：L1 大章（全宽强调底条 + 18~20px 粗体 + 章节编号）、L2 子节（左 3px 竖线 + 14~15px 半粗 + 紧排 2~3 列数据卡片/小表）、L3 注释块（12px 浅灰眉标 + 口径说明）。',
      '支持按阅读场景调节章节紧凑度：高密紧凑（10px 间距，一屏塞 3 倍信息）、标准深度（16px 间距）、大章强区隔（大章间 28px 留白 + 强分隔）。',
      '配套左侧粘性小目录大纲，让密级文档在几十页内容中依然一眼能定位到目标子节。',
    ],
    promptSnippet: '【汇报布局骨架：高密度内部深度报告（ID: bi-layout-dense-report）】采用 L1大章（强调底条+大号编号）→ L2子节（左细竖线+紧排2~3列指标与紧凑表）→ L3细节口径的三级明确章节尺度，消除冗余空白，提高单屏信息密度并配左侧目录定位。',
  },
  {
    id: 'bi-layout-pitch-deck',
    name: '一屏一主题 · 汇报演讲模式（HTML Slide Deck）',
    enName: 'Full-Screen Presentation Deck (1 Topic per Slide)',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '投屏给老板、评审委员会或全员做现场汇报演讲的 HTML 网页：每屏只讲 1 个核心主题（100vh / 16:9 吸附），大字号、少文字、强视觉焦点，替代传统 PPT 且能直接跑真实交互图表！',
    specs: [
      '每页严格占满 1 屏（100vh，居中垂直对齐），杜绝单页塞入多张表导致观众看不清；标题 ≥ 28~36px，正文 ≥ 16~20px。',
      '4 种标准演讲页型组合：① 封面页 → ② 超大数字结论页 → ③ 单主图+底部金句聚焦页 → ④ 行动决议与排期页。',
      '支持两种切换模式：PPT 左右翻页（键盘 ←/→ + 底部页码条 + 全屏按钮）或 滚轮整屏吸附（CSS scroll-snap-type: y mandatory）。',
    ],
    promptSnippet: '【汇报布局骨架：一屏一主题演讲模式（ID: bi-layout-pitch-deck / HTML Slide Deck）】采用 100vh 满屏分页结构，每屏只聚焦 1 个主题（封面 / 超大核心数字 / 单图聚焦+底部金句 / 行动决议），大字号适配投屏，内置底部页码进度条并支持键盘 ←/→ 翻页或滚轮 scroll-snap 整屏吸附。',
  },
  {
    id: 'bi-layout-one-pager',
    name: '一页纸高管速览（One-Pager · 适合截图/打印单页 A4）',
    enName: 'Executive One-Pager (Zero-Scroll Single Sheet)',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '高管周会、投委会或发飞书/钉钉群的“一图看懂”简报：所有核心信息严控在一屏（或单张 A4 纸）内呈现，无需滚动，截图转发极方便。',
    specs: [
      '固定紧凑网格（16:9 或 A4 纵向比例），严控 4 大块：顶部 1 行标题与结论 → 4 个核心数字 → 左右 2 张主图 → 底部 3 条待办/风险。',
      '每块严格限字数，杜绝内部滚动条，自带打印样式（@media print）确保一键导出单页 PDF 不分页断行。',
    ],
    promptSnippet: '【汇报布局骨架：一页纸高管速览（ID: bi-layout-one-pager）】严格限制在单屏/单张 A4 纸内无滚动呈现：顶部结论标题 → 4 项核心 KPI → 左右 2 张精选核心图 → 底部风险与行动条，适配整屏截图与 @media print 单页打印。',
  },
  {
    id: 'bi-layout-scrollytelling',
    name: '固定图表 + 滚动解说叙事报告（Scrollytelling）',
    enName: 'Sticky Visual + Scrolling Narrative (Scrollytelling)',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '年度数据复盘、深度专题洞察、对外发布的互动式数据故事（参考《纽约时报》/ Apple 网页）：一侧核心图表固定吸顶，另一侧随着阅读步骤推进逐段高亮解读不同数据点。',
    specs: [
      '左右分栏（如左 55% position: sticky 固定图表舞台 + 右 45% 叙事卡片流）。',
      '阅读/点击右侧不同故事步骤（步骤 1 → 步骤 2 → 步骤 3）时，左侧主图自动切换高亮焦点与批注，读者绝不会“看文字忘了图长啥样”。',
    ],
    promptSnippet: '【汇报布局骨架：固定图表+步进解说叙事报告（ID: bi-layout-scrollytelling）】采用左右分栏：左侧核心图表区域 position: sticky 固定不动，右侧分步叙事卡片随滚动/点击逐段切换左侧图表的高亮焦点与注释。',
  },
  {
    id: 'bi-layout-compare-split',
    name: '左右双栏并排对比复盘布局（A/B 或跨期对照）',
    enName: 'Side-by-Side Comparison Report (Period / A-B)',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '专门用于“上期 vs 本期”、“华东 vs 华南”、“实验组 A vs 对照组 B”、“预算 vs 实际”的深度对照复盘报告。',
    specs: [
      '页面左右严格 50/50 对称排布，同行指标高度强制对齐，方便人眼横向直接比对。',
      '中间嵌入醒目的「差值/胜出徽章（Delta Column）」，一眼标出哪一侧领先、领先多少百分比。',
    ],
    promptSnippet: '【汇报布局骨架：左右双栏对比复盘布局（ID: bi-layout-compare-split）】左右 50/50 镜像对称展示对比双方（如上期 vs 本期 / A组 vs B组），同行指标严格等高对齐，中间夹带醒目的差值（Delta）与胜出标记。',
  },
  {
    id: 'bi-layout-war-room',
    name: '三栏实时监控大屏 / 战情室布局（Command Center）',
    enName: '3-Column Real-Time War Room / TV Dashboard',
    category: 'layouts',
    categoryZh: '看板与报告骨架',
    whenToUse: '双11/大促指挥室、运维监控墙、客服实时大屏或公司展厅电视：100vw × 100vh 全屏无滚动、深色高对比，远距离 3 米外也能一眼看清实时跳动数字。',
    specs: [
      '经典三栏比例（左 26% 排名与结构 + 中 48% 巨型实时翻牌大数字与主趋势/地图 + 右 26% 实时事件流与告警状态）。',
      '推荐使用深色科技主题（如 linear.app / voltagent / palantir）降低大屏眩光，顶部带实时刷新时钟与运行状态灯。',
    ],
    promptSnippet: '【BI 布局骨架：全屏三栏实时战情大屏（ID: bi-layout-war-room）】100vw×100vh 满屏零滚动深色三栏架构（左26%排行与占比 + 中48%超大实时核心数与主视觉 + 右26%实时动态与告警流），顶部配实时时间戳与在线状态灯。',
  },

  // --- 4. Data Storytelling & Report Modules (2) ---
  {
    id: 'bi-exec-summary',
    name: '执行摘要三栏卡（Executive Summary）',
    enName: 'Executive Summary 3-Pillar Card',
    category: 'storytelling',
    categoryZh: '结论与洞察排版',
    whenToUse: '放在每份数据分析报告的最开头，确保没时间看完整篇的老板 15 秒内拿到全部关键信息。',
    specs: [
      '固定三段式结构：① 核心结论（发生了什么，带加粗核心数字）；② 关键归因（为什么发生）；③ 建议动作（接下来做什么、预期收益）。',
      '卡片顶部配主色强调边线或柔和底色，与正文形成清晰视觉锚点。',
    ],
    promptSnippet: '【汇报模块：执行摘要三栏卡（ID: bi-exec-summary）】置于报告最顶部，三列结构化呈现「① 核心结论（加粗数字）｜ ② 关键归因 ｜ ③ 下一步行动建议」，让管理层 15 秒掌握全篇主旨。',
  },
  {
    id: 'bi-action-title-callout',
    name: '结论前置标题 & 图表旁洞察批注',
    enName: 'Action Title & Insight Callout Box',
    category: 'storytelling',
    categoryZh: '结论与洞察排版',
    whenToUse: '彻底告别“这是一张销售额柱状图”式的流水账报告，把每一张图表变成有观点、有依据、有建议的商业论据。',
    specs: [
      '主标题直接写核心判断（Action Title），副标题用小号灰字注明指标口径、单位与时间范围。',
      '图表右侧配 1/3 宽度的洞察批注卡，按「现象 Finding → 归因 Why → 建议 Action」三点提炼，并高亮关键数字。',
    ],
    promptSnippet: '【汇报模块：结论前置标题与洞察批注（ID: bi-action-title-callout）】图表主标题必须写明结论（非仅写指标名），副标题标注数据口径与单位；图表右侧配 2:1 宽度的洞察批注卡，结构化列出“现象 / 归因 / 建议”。',
  },
  {
    id: 'bi-typo-cjk-scale',
    name: '中英数混排与 6 档报告字号阶梯规范',
    enName: 'CJK + Latin Typography & 6-Step Report Type Scale',
    category: 'storytelling',
    categoryZh: '结论、排版与异常',
    whenToUse: '彻底解决 AI 写中文分析报告时常见的“英文发虚、行距太挤、中英文黏在一起、字号忽大忽小、单位抢了数字风头”等专业排版问题。',
    specs: [
      '字体栈永远“西文在前、中文在后”（Inter / PingFang SC / Microsoft YaHei），中文正文行高锁定 1.65~1.8，禁止大段中文斜体，中英/数字间留半角空格。',
      '全篇严格锁定 6 档字号：H1 封面 32px / H2 大章 21px / H3 图表结论 16px / 正文 14~15px / 表格 13px / 口径注释 12px（底线 ≥ 11px）。',
      '数字开启 tabular-nums 右对齐；前缀符号（¥/$）与后缀单位（万/M）降小 1~2 档且淡化，突出核心数值。',
    ],
    promptSnippet: '【排版规范：中英数混排与 6 档字号阶梯（ID: bi-typo-cjk-scale）】西文字体优先于中文字体，中文正文行高 1.7、禁用斜体、中英数字间留空格；全篇严控 6 档字号（32/21/16/14/13/12px）；数值启用 tabular-nums 且淡化缩小前后单位符号。',
  },
  {
    id: 'bi-highlight-anomaly',
    name: '报告 4 级 Highlight 强调 & 4 级数字异常提醒',
    enName: '4-Level Report Highlighting & Numeric Anomaly Alerts',
    category: 'storytelling',
    categoryZh: '结论、排版与异常',
    whenToUse: '让报告里的重点结论和异常数据一眼跳出来，又绝不变成“满屏红字花花绿绿”：按轻重缓急严格区分 4 级文本强调与 4 级异常预警。',
    specs: [
      '报告内 4 级强调：L1 加粗深墨词 → L2 淡黄/淡主色荧光笔标记（每屏 ≤ 3 处）→ L3 彩色粗下划线 → L4 3px 左竖线结论框。',
      '数字异常 4 级提醒：① 轻度关注（淡黄底 + 右上角小黄点）、② 中度预警（语义胶囊 + 方向箭头）、③ 严重超标（红框 + ⚠ 图标 + 明确写出阈值对照，兼顾黑白打印与色弱）、④ 实时 P0 告警（脉冲红点）。',
    ],
    promptSnippet: '【强调与告警规范（ID: bi-highlight-anomaly）】正文强调分 4 级（加粗深墨 / 荧光笔底块限每屏≤3处 / 彩色粗下划线 / 左竖线结论框）；数字异常分 4 级（淡黄关注格 / 语义箭头胶囊 / 红框+⚠图标+阈值对照 / 脉冲红点 P0），绝不单靠变红表达异常。',
  },

  // --- 5. BI Governance, Filter & Number Rules (2) ---
  {
    id: 'bi-global-filter-freshness',
    name: 'BI 全局筛选栏 + 数据时效与口径说明',
    enName: 'Global Filter Bar & Data Freshness Header',
    category: 'governance',
    categoryZh: '口径、筛选与数值',
    whenToUse: '所有正式 BI 看板顶部必备的“可信度底座”：既能快速切换时间粒度与对比期，又让看表人明确数据是不是最新的、指标怎么算的。',
    specs: [
      '左侧：时间粒度切换（日/周/月/季）+ 维度筛选下拉 + 「对比上期（环比/同比）」开关。',
      '右侧：带状态点的更新时间（如“数据更新至 2026-12-13 01:00 · T+1”）、可点击展开公式的「? 口径说明」浮层以及「导出 PDF/Excel」按钮。',
    ],
    promptSnippet: '【BI 顶栏规范：全局筛选与数据可信度栏（ID: bi-global-filter-freshness）】左侧提供日/周/月/季粒度切换、维度筛选与同比/环比对比开关；右侧固定展示数据更新时间（T+1/实时）、可点击查看计算公式的“口径说明”浮层及导出按钮。',
  },
  {
    id: 'bi-ibcs-number-rules',
    name: 'IBCS 数值格式与单位统一规范',
    enName: 'IBCS Number & Unit Formatting Rules',
    category: 'governance',
    categoryZh: '口径、筛选与数值',
    whenToUse: '写进 Agent 系统提示词的“细节防丑法则”：避免页面里数字不对齐、小数位忽长忽短、单位一会儿“元”一会儿“万”的低级专业硬伤。',
    specs: [
      '所有数字开启 font-variant-numeric: tabular-nums 且表格内统一右对齐，小数点纵向对齐。',
      '统一千分位分隔符；大额数据在表头/副标题统一声明“单位：万元”，格内不再重复写单位；百分比统一保留 1 位小数（如 +18.4%）。',
      '空值/缺失数据统一显示短横线 "—"，严禁显示 NaN、null 或把缺失数据误标为 0。',
    ],
    promptSnippet: '【BI 数值规范：IBCS 数字与单位统一标准（ID: bi-ibcs-number-rules）】所有数值启用 tabular-nums 等宽且右对齐；统一千分位与 1 位小数百分比；大额单位统一写在表头（如“单位：万元”）；缺失值统一用 "—" 表示而非 0 或 null。',
  },
  {
    id: 'bi-compare-period-picker',
    name: 'BI 对比基准选择器（环比 / 同比 / 对比预算）',
    enName: 'Period-over-Period & Budget Comparison Bar',
    category: 'governance',
    categoryZh: '口径、筛选与状态',
    whenToUse: '任何经营看板和复盘报告都离不开“和谁比”：让用户一键切换对比基准（无对比 / 环比上期 PoP / 同比去年 YoY / 对比预算 Target），KPI 与表格自动联动显示基准列与差异 Δ。',
    specs: [
      '顶栏并排展示「主周期（如 2026 Q4）」+「对比基准切换器（无对比 / 环比 PoP / 同比 YoY / 对比预算）」。',
      '选中对比基准后，卡片和表格动态展开基准值与差值徽章（如“实际 ¥1,400w vs 预算 ¥1,250w · +12.0%”），关闭对比时恢复极简视图。',
    ],
    promptSnippet: '【BI 顶栏规范：对比基准选择器（ID: bi-compare-period-picker）】在主时间周期旁提供对比基准切换（无对比 / 环比 PoP / 同比 YoY / 对比预算 Target），开启后 KPI 与表格自动联动展示基准列与达成差 Δ。',
  },
  {
    id: 'bi-metric-glossary',
    name: '报告附录：指标口径字典 & 数据血缘卡',
    enName: 'Metric Glossary & Data Lineage Appendix',
    category: 'governance',
    categoryZh: '口径、筛选与状态',
    whenToUse: '内部深度报告或经营评审会最容易被质疑“这个数怎么算的、含不含退费、哪张表出的”。在报告文末或抽屉附一份标准化口径字典，一劳永逸消除口水仗。',
    specs: [
      '每条指标规范包含 4 个固定要素：① 指标名称与英文缩写、② 精确计算公式（等宽代码样式）、③ 包含/排除边界说明、④ 数仓来源表与更新频率（如 dws_rev_daily · T+1）。',
      '支持在长报告末尾折叠展示或在顶部「口径字典」抽屉里按关键词搜索。',
    ],
    promptSnippet: '【报告规范：指标口径字典与数据血缘（ID: bi-metric-glossary）】在报告末尾或侧边抽屉提供结构化口径字典，逐项列明“指标名 / 精确公式 / 包含与排除边界 / 数据源表与 T+1 更新频率”。',
  },
  {
    id: 'bi-data-states',
    name: 'BI 数据异常态规范（骨架屏 / 空态 / 延迟 / 脱敏）',
    enName: 'BI Data States: Skeleton, Empty, Delay & Masked',
    category: 'governance',
    categoryZh: '口径、筛选与状态',
    whenToUse: '防止线上 Agent 只画“有数据时的完美画面”：提前把加载中、筛选无结果、数仓任务延迟、无权限脱敏 4 种真实生产状态规范清楚。',
    specs: [
      '① 加载骨架屏（Skeleton）：与真实图表/表格等高占位，避免加载完页面剧烈跳动。',
      '② 筛无结果空态（Empty）：明确区分“真的没有数据”与“筛选条件太窄”，附一键「重置筛选」按钮。',
      '③ 数据延迟警告（Stale Data）：顶部醒目黄色状态条告知延迟原因与预计恢复时间，防止误用旧数决策。',
      '④ 权限脱敏态（Masked）：无权查看的敏感列（如毛利/薪资）统一显示 "****" 并提供「申请查看权限」入口。',
    ],
    promptSnippet: '【BI 状态规范：完整数据异常态设计（ID: bi-data-states）】完整覆盖 4 种非理想状态：等高加载骨架屏(Skeleton)、带“重置筛选”按钮的友好空态(Empty)、T+1 延迟警告横幅(Stale Warning)以及无权限敏感字段脱敏(**** + 申请权限入口)。',
  },
  // --- 8 Commercial-Free Bilingual Font Pairings (CJK + Latin + Numbers) ---
  {
    id: 'bi-font-inter',
    name: '现代极简 BI 字体：Inter + 思源黑体 + JetBrains Mono',
    enName: 'Inter + Noto Sans SC + JetBrains Mono (SIL OFL 免费商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '最稳妥的现代 BI 看板、SaaS 后台与通用数据报告默认首选（Linear / Vercel / Notion 同源），小字号清晰、等宽数字极其利落。',
    fontSpec: {
      display: "'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif",
      body: "'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif",
      num: "'JetBrains Mono', 'Inter', monospace",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=JetBrains+Mono:wght@500;700&family=Noto+Sans+SC:wght@400;600;700&display=swap',
    },
    specs: [
      '西文与数字走 Inter，中文自动回退思源黑体（Noto Sans SC），编码与精确财务列走 JetBrains Mono。',
      '推荐中文正文 14px / 行高 1.7，标题 20~32px / 字距 -0.02em。',
    ],
    promptSnippet: "【字体搭配：现代极简 BI 组合（ID: bi-font-inter）】引入 Google Fonts Inter + Noto Sans SC + JetBrains Mono；标题/正文 font-family: 'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif；编号与精确数字用 'JetBrains Mono', monospace 并开启 tabular-nums。",
  },
  {
    id: 'bi-font-ibm-plex',
    name: '企业财务高密报表字体：IBM Plex Sans + 思源黑体 + IBM Plex Mono',
    enName: 'IBM Plex Sans + Noto Sans SC + IBM Plex Mono (SIL OFL 免费商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '财务台账、高密度内部深度报告、ERP 与咨询级数据大表：IBM Carbon 官方字体，数字 0/O 与 1/l 辨识度极强，冷静克制。',
    fontSpec: {
      display: "'IBM Plex Sans', 'Noto Sans SC', 'PingFang SC', sans-serif",
      body: "'IBM Plex Sans', 'Noto Sans SC', 'PingFang SC', sans-serif",
      num: "'IBM Plex Mono', monospace",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500;700&family=IBM+Plex+Sans:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap',
    },
    specs: [
      '工业级中立人文无衬线，特别耐看且适合长时间阅读密集数字表格。',
      '搭配 IBM Plex Mono 处理财务对账单、公式与指标编码，整体质感非常统一。',
    ],
    promptSnippet: "【字体搭配：IBM 企业财务报表组合（ID: bi-font-ibm-plex）】引入 Google Fonts IBM Plex Sans + IBM Plex Mono + Noto Sans SC；正文用 'IBM Plex Sans', 'Noto Sans SC', sans-serif，数字与编码列用 'IBM Plex Mono', monospace。",
  },
  {
    id: 'bi-font-serif-editorial',
    name: '高管咨询 / 复盘衬线风：Newsreader + 思源宋体 + 思源黑体',
    enName: 'Newsreader + Noto Serif SC (Title) + Inter + Noto Sans SC (Body)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '发给管理层的季度/年度复盘长报告、专题洞察、导出 PDF 的麦肯锡/经济学人质感报告：标题用优雅宋体立住权威，正文与表格用无衬线保持清晰。',
    fontSpec: {
      display: "'Newsreader', 'Noto Serif SC', Georgia, serif",
      body: "'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif",
      num: "'Inter', 'JetBrains Mono', sans-serif",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Newsreader:wght@600;700&family=Noto+Sans+SC:wght@400;600&family=Noto+Serif+SC:wght@600;700&display=swap',
    },
    specs: [
      '仅 H1/H2 章节标题与封面引言使用衬线体（Newsreader + 思源宋体），切忌把 12px 小表格字也设为宋体。',
      '正文、表格与 KPI 仍保持 Inter + 思源黑体，兼顾高级杂志感与数据可读性。',
    ],
    promptSnippet: "【字体搭配：高管咨询衬线组合（ID: bi-font-serif-editorial）】封面与章节大标题使用衬线体 'Newsreader', 'Noto Serif SC', serif；正文、图表与表格使用无衬线 'Inter', 'Noto Sans SC', sans-serif。",
  },
  {
    id: 'bi-font-din-condensed',
    name: 'BI 监控大屏 / 大数字冲击风：Barlow Condensed（开源 DIN）+ 思源黑体',
    enName: 'Barlow Condensed (KPI) + Inter + Noto Sans SC (SIL OFL 免费商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '大促指挥大屏、KPI 指标卡、演讲 Deck 超大数字页：类似经典 DIN 工业窄体，数字修长挺拔，同样宽度能塞下更大更震撼的亿级 GMV！',
    fontSpec: {
      display: "'Barlow Condensed', 'Noto Sans SC', sans-serif",
      body: "'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif",
      num: "'Barlow Condensed', sans-serif",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:wght@400;600&family=Noto+Sans+SC:wght@400;600;700&display=swap',
    },
    specs: [
      'KPI 核心大数字（36~56px）专配 Barlow Condensed（weight 700/800），视觉张力与大屏工业感最强。',
      '表格与说明文字回落 Inter + 思源黑体，保证中文清晰易读。',
    ],
    promptSnippet: "【字体搭配：BI 大屏高冲击窄体数字（ID: bi-font-din-condensed）】KPI 核心大数字与英文主标题使用 'Barlow Condensed', sans-serif（weight 700, 紧凑字距）；中文与正文表格使用 'Inter', 'Noto Sans SC', sans-serif。",
  },
  {
    id: 'bi-font-space-tech',
    name: '前沿 AI / 科技几何风：Space Grotesk + Plus Jakarta + 思源黑体',
    enName: 'Space Grotesk + Plus Jakarta Sans + Noto Sans SC (SIL OFL 免费商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: 'AI 产品数据报告、创新业务发布会、演讲 Deck 网页：英文字母与数字带有独特几何切削感，一眼看出前沿科技气质。',
    fontSpec: {
      display: "'Space Grotesk', 'Noto Sans SC', sans-serif",
      body: "'Plus Jakarta Sans', 'Noto Sans SC', sans-serif",
      num: "'Space Grotesk', 'JetBrains Mono', monospace",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700&family=Space+Grotesk:wght@600;700&display=swap',
    },
    specs: [
      '标题与 KPI 数字用 Space Grotesk，自带现代几何锐度；正文用更柔和的 Plus Jakarta Sans + 思源黑体平衡阅读体验。',
    ],
    promptSnippet: "【字体搭配：前沿 AI 几何科技组合（ID: bi-font-space-tech）】标题与大数字用 'Space Grotesk', 'Noto Sans SC', sans-serif；正文用 'Plus Jakarta Sans', 'Noto Sans SC', sans-serif。",
  },
  {
    id: 'bi-font-jakarta-friendly',
    name: '亲和现代商业风：Plus Jakarta Sans + 思源黑体 + DM Mono',
    enName: 'Plus Jakarta Sans + Noto Sans SC + DM Mono (SIL OFL 免费商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '跨部门周报、市场增长分析、HR/运营日常看板：比 Inter 更柔和圆润，不冰冷、亲和力强。',
    fontSpec: {
      display: "'Plus Jakarta Sans', 'Noto Sans SC', sans-serif",
      body: "'Plus Jakarta Sans', 'Noto Sans SC', sans-serif",
      num: "'DM Mono', monospace",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Noto+Sans+SC:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap',
    },
    specs: [
      '几何微圆角骨架，在浅色卡片和温暖配色（如 Claude / Notion / Airbnb 皮肤）下尤为出彩。',
    ],
    promptSnippet: "【字体搭配：亲和现代商业组合（ID: bi-font-jakarta-friendly）】标题与正文使用 'Plus Jakarta Sans', 'Noto Sans SC', sans-serif；辅助数字与标签使用 'DM Mono', monospace。",
  },
  {
    id: 'bi-font-xiaowei-editorial',
    name: '温润人文书卷风：站酷小薇体 + 思源黑体',
    enName: 'ZCOOL XiaoWei (Title) + Noto Sans SC (Body) (免费可商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '品牌年度回顾、客户成功故事、文化总结或温和极简风格 HTML 报告：中文标题自带精致小衬线笔锋，告别千篇一律的纯黑体。',
    fontSpec: {
      display: "'ZCOOL XiaoWei', 'Noto Serif SC', serif",
      body: "'Inter', 'Noto Sans SC', 'PingFang SC', sans-serif",
      num: "'DM Mono', 'Inter', monospace",
      license: '免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=Inter:wght@400;600&family=Noto+Sans+SC:wght@400;600&family=ZCOOL+XiaoWei&display=swap',
    },
    specs: [
      '站酷小薇体仅用于 22px 以上的中文大标题与金句引言，笔画细腻优雅；数据表格与正文依然保持思源黑体。',
    ],
    promptSnippet: "【字体搭配：温润人文中文标题组合（ID: bi-font-xiaowei-editorial）】中文封面与大章标题（≥22px）使用 'ZCOOL XiaoWei', 'Noto Serif SC', serif；正文与数据表格使用 'Inter', 'Noto Sans SC', sans-serif。",
  },
  {
    id: 'bi-font-mono-engineer',
    name: '极客技术 / 运维审计风：JetBrains Mono + 思源黑体',
    enName: 'JetBrains Mono + Noto Sans SC (SIL OFL 免费商用)',
    category: 'fonts',
    categoryZh: '字体搭配参考',
    whenToUse: '研发效能看板、SLA 稳定性报告、系统架构复盘与审计账单（PlanetScale / 终端风格），极致冷静理性、字符严格对齐。',
    fontSpec: {
      display: "'JetBrains Mono', 'Noto Sans SC', monospace",
      body: "'JetBrains Mono', 'Noto Sans SC', monospace",
      num: "'JetBrains Mono', monospace",
      license: 'SIL OFL 免费可商用',
      cdn: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700&display=swap',
    },
    specs: [
      '英文、数字、版本号与时间戳全部等宽对齐，配合细线框与低饱和度深/浅灰画布极具工程专业感。',
    ],
    promptSnippet: "【字体搭配：极客工程等宽组合（ID: bi-font-mono-engineer）】全局英文与数字使用 'JetBrains Mono', monospace，中文配 'Noto Sans SC', sans-serif，呈现冷静精准的工程与审计气质。",
  },
];

// Load 134 brand skins from index.json
const indexJson = JSON.parse(fs.readFileSync(INDEX_JSON_PATH, 'utf-8'));
const SKIN_PRESETS = [
  {
    id: '__neutral__',
    name: '默认清爽 BI 汇报风（推荐）',
    theme: 'light',
    colors: {
      canvas: '#f6f7f9',
      surface: '#ffffff',
      ink: '#111827',
      primary: '#2563eb',
      success: '#16a34a',
      warning: '#d97706',
      danger: '#dc2626',
    },
    cardRadius: '12px',
    btnRadius: '8px',
    rawUrl: '',
  },
  ...indexJson.styles.map(s => ({
    id: s.id,
    name: `${s.name} (${s.id}) · ${s.theme === 'dark' ? '深色' : '浅色'}`,
    brandName: s.name,
    theme: s.theme,
    colors: s.colors,
    cardRadius: s.cardRadius || '10px',
    btnRadius: s.btnRadius || '8px',
    rawUrl: s.rawUrl,
  })),
];

const biJson = {
  repo: `${REPO_OWNER}/${REPO_NAME}`,
  branch: BRANCH,
  rawUrl: `${RAW_BASE}/bi-patterns.json`,
  galleryUrl: `https://${REPO_OWNER}.github.io/${REPO_NAME}/bi-patterns.html`,
  total: PATTERNS.length,
  generatedAt: new Date().toISOString(),
  palettes: {
    categorical: ['#2563eb', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'],
    sequentialBlue: ['#eff6ff', '#bfdbfe', '#60a5fa', '#2563eb', '#1e3a8a'],
    divergingRedGreen: ['#dc2626', '#fca5a5', '#e5e7eb', '#86efac', '#16a34a'],
  },
  references: BI_REFS,
  patterns: PATTERNS,
};
fs.writeFileSync(OUT_BI_JSON, JSON.stringify(biJson, null, 2), 'utf-8');

const safeJson = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>BI 看板与数据分析汇报规范 — My Design Hub</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=DM+Mono:wght@400;500&family=IBM+Plex+Mono:wght@500;700&family=IBM+Plex+Sans:wght@400;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Newsreader:wght@600;700&family=Noto+Sans+SC:wght@400;600;700&family=Noto+Serif+SC:wght@600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Space+Grotesk:wght@600;700&family=ZCOOL+XiaoWei&display=swap" rel="stylesheet" />
<style>
  :root {
    --c-canvas: #f6f7f9;
    --c-surface: #ffffff;
    --c-surface-2: #eff1f5;
    --c-ink: #111827;
    --c-muted: #5b6472;
    --c-border: #e2e6ed;
    --c-primary: #2563eb;
    --c-on-primary: #ffffff;
    --c-success: #16a34a;
    --c-warning: #d97706;
    --c-danger: #dc2626;
    --r-card: 12px;
    --r-btn: 8px;
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: var(--c-canvas); color: var(--c-ink);
    font-family: var(--font-sans); -webkit-font-smoothing: antialiased; min-height: 100vh;
  }
  button, input, select { font-family: inherit; }

  .topbar {
    position: sticky; top: 0; z-index: 40;
    background: color-mix(in srgb, var(--c-canvas) 88%, transparent);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--c-border);
  }
  .topbar-inner {
    max-width: 1460px; margin: 0 auto; padding: 12px 24px;
    display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  }
  .brand-title { display: flex; align-items: center; gap: 11px; text-decoration: none; color: inherit; }
  .brand-mark {
    width: 34px; height: 34px; border-radius: 9px;
    background: linear-gradient(135deg, #4f46e5, #0891b2); color: #ffffff;
    display: grid; place-items: center; font-weight: 800; font-size: 13px; flex-shrink: 0;
  }
  .brand-title h1 { margin: 0; font-size: 15.5px; font-weight: 700; letter-spacing: -0.02em; }
  .brand-title p { margin: 2px 0 0; font-size: 11.5px; color: var(--c-muted); }

  .nav-pills {
    display: inline-flex; background: var(--c-surface-2);
    border: 1px solid var(--c-border); border-radius: 10px; padding: 3px; gap: 3px; flex-wrap: wrap;
  }
  .nav-pill {
    text-decoration: none; color: var(--c-muted); font-size: 12.5px; font-weight: 600;
    padding: 6px 11px; border-radius: 7px; transition: all .15s;
    display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
  }
  .nav-pill:hover { color: var(--c-ink); }
  .nav-pill.active {
    background: var(--c-surface); color: var(--c-ink);
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }
  .nav-count {
    font-size: 10.5px; padding: 1px 6px; border-radius: 999px;
    background: var(--c-surface-2); color: var(--c-muted); font-weight: 600;
  }
  .skin-wrap { display: flex; align-items: center; gap: 8px; }
  .skin-label { font-size: 12px; color: var(--c-muted); font-weight: 600; }
  .skin-select {
    height: 36px; padding: 0 10px; border-radius: var(--r-btn);
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-ink);
    font-size: 12.5px; max-width: 240px; cursor: pointer;
  }

  .container { max-width: 1440px; margin: 0 auto; padding: 20px 24px 104px; }
  .intro-banner {
    background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); padding: 16px 20px; margin-bottom: 18px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  }
  .intro-banner h2 { margin: 0 0 4px; font-size: 15px; }
  .intro-banner p { margin: 0; font-size: 13px; color: var(--c-muted); line-height: 1.5; }

  .controls-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 16px; }
  .search-input {
    height: 38px; padding: 0 14px; border-radius: var(--r-btn);
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-ink);
    font-size: 13px; flex: 1 1 250px; max-width: 360px; outline: none;
  }
  .cat-bar { display: flex; flex-wrap: wrap; gap: 6px; flex: 1; }
  .cat-chip {
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-muted);
    padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 500; cursor: pointer;
  }
  .cat-chip.active { background: var(--c-primary); color: var(--c-on-primary); border-color: var(--c-primary); }

  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(560px, 1fr)); gap: 20px; }
  @media (max-width: 640px) { .grid { grid-template-columns: 1fr; } }

  .card {
    background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); overflow: hidden; display: flex; flex-direction: column;
  }
  .card.picked { outline: 2px solid var(--c-primary); outline-offset: 1px; }
  .card-head { padding: 15px 18px; border-bottom: 1px solid var(--c-border); }
  .title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .card-title { margin: 0; font-size: 15.5px; font-weight: 700; }
  .id-badge {
    font-family: var(--font-mono); font-size: 11px; font-weight: 600;
    padding: 2px 7px; border-radius: 5px; background: var(--c-surface-2);
    color: var(--c-muted); border: 1px solid var(--c-border); cursor: pointer;
  }
  .id-badge:hover { color: var(--c-ink); border-color: var(--c-primary); }
  .card-en { font-size: 12px; color: var(--c-muted); margin-top: 2px; }
  .card-when { margin: 6px 0 0; font-size: 12.5px; color: var(--c-muted); line-height: 1.5; }

  .demo-stage { padding: 18px; background: var(--c-canvas); border-bottom: 1px solid var(--c-border); min-height: 200px; }
  .demo-box { background: var(--c-surface); border: 1px solid var(--c-border); border-radius: var(--r-card); padding: 14px 16px; }

  .card-foot { padding: 14px 18px; display: flex; flex-direction: column; gap: 12px; flex: 1; }
  .spec-list { margin: 0; padding-left: 18px; font-size: 12.5px; color: var(--c-muted); line-height: 1.6; }
  .spec-list li { margin-bottom: 3px; }
  .card-actions {
    margin-top: auto; padding-top: 10px; border-top: 1px solid var(--c-border);
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  }

  .btn {
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-ink);
    border-radius: var(--r-btn); padding: 7px 13px; font-size: 12.5px; font-weight: 600;
    cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
  }
  .btn:hover { opacity: 0.88; }
  .btn.primary { background: var(--c-primary); color: var(--c-on-primary); border-color: var(--c-primary); }
  .btn.picked { background: color-mix(in srgb, var(--c-primary) 14%, var(--c-surface)); color: var(--c-primary); border-color: var(--c-primary); }
  .btn-xs { padding: 4px 9px; font-size: 11.5px; }
  .pill {
    display: inline-flex; align-items: center; gap: 4px; font-size: 11px; font-weight: 600;
    padding: 2px 8px; border-radius: 99px;
    background: color-mix(in srgb, var(--c-primary) 14%, var(--c-surface)); color: var(--c-primary);
  }
  .num { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }

  .ref-section {
    margin-top: 32px; background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); padding: 18px 20px;
  }
  .ref-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 10px; margin-top: 12px; }
  .ref-card {
    display: block; padding: 12px 14px; border-radius: var(--r-btn);
    border: 1px solid var(--c-border); background: var(--c-canvas);
    text-decoration: none; color: inherit;
  }
  .ref-card:hover { border-color: var(--c-primary); }

  .dock {
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 60;
    background: var(--c-ink); color: var(--c-canvas);
    border-radius: 999px; padding: 9px 12px 9px 20px;
    box-shadow: 0 14px 40px rgba(0,0,0,0.34);
    display: none; align-items: center; gap: 12px; font-size: 13px; max-width: 94vw;
  }
  .dock.show { display: inline-flex; }
  .dock-btn {
    border: none; background: var(--c-primary); color: var(--c-on-primary);
    border-radius: 999px; padding: 7px 16px; font-size: 12.5px; font-weight: 600; cursor: pointer;
  }
  .dock-clear { border: none; background: transparent; color: inherit; opacity: 0.72; cursor: pointer; font-size: 12px; }

  .toast {
    position: fixed; top: 74px; right: 24px; z-index: 200;
    background: var(--c-ink); color: var(--c-canvas);
    padding: 10px 16px; border-radius: 10px; font-size: 13px; font-weight: 500;
    box-shadow: 0 10px 30px rgba(0,0,0,0.22);
    opacity: 0; transform: translateY(-8px); pointer-events: none; transition: all .2s;
  }
  .toast.show { opacity: 1; transform: translateY(0); }
  @keyframes p0Pulse { 0%,100%{box-shadow:0 0 0 0 rgba(220,38,38,0.65);} 50%{box-shadow:0 0 0 6px rgba(220,38,38,0);} }
</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand-title" href="./index.html">
        <div class="brand-mark">DH</div>
        <div>
          <h1>My Design Hub</h1>
          <p>${REPO_OWNER} · 个人设计规范中心</p>
        </div>
      </a>

      <nav class="nav-pills">
        <a class="nav-pill" href="./index.html">品牌风格 <span class="nav-count">134</span></a>
        <a class="nav-pill" href="./components.html">表单与组件 <span class="nav-count">45</span></a>
        <a class="nav-pill active" href="./bi-patterns.html">BI 与汇报 <span class="nav-count">36</span></a>
        <a class="nav-pill" href="./effects.html">视觉与动效 <span class="nav-count">72</span></a>
        <a class="nav-pill" href="./index.html#resources">UI/UX 资源 <span class="nav-count">426</span></a>
      </nav>

      <div class="skin-wrap">
        <span class="skin-label">皮肤：</span>
        <select id="skinSelect" class="skin-select" onchange="applySkin(this.value)"></select>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="intro-banner">
      <div>
        <h2>让线上 Agent 一次画出“老板 5 秒看懂”的专业 BI 与分析报告</h2>
        <p>在下面按分析目的挑好图表、配色规则、布局骨架与结论模块 → 勾选 <strong>「+ 加入汇报打包」</strong> → 底部一键打包（自动携带你选的<strong>涨跌色系习惯</strong>和<strong>品牌 DESIGN.md 直链</strong>）发给任意线上 Agent！</p>
      </div>
      <button class="btn primary" onclick="copyBiCatalogPrompt()">复制 BI 规范总索引给 Agent</button>
    </div>

    <div class="controls-bar">
      <input id="searchInput" class="search-input" type="text" placeholder="搜索 BI 规范（如 字体、思源、瀑布图、子弹图、热力图、色板、F型、摘要）..." oninput="renderGrid()" />
      <div class="cat-bar" id="catBar"></div>
    </div>

    <div id="fontPlaygroundBar" style="display:none;margin-bottom:16px;padding:12px 16px;border-radius:var(--r-card);background:var(--c-surface);border:1px solid var(--c-border);align-items:center;gap:10px;flex-wrap:wrap;">
      <strong style="font-size:12.5px;">实时试字预览：</strong>
      <input id="fontSampleInput" class="search-input" style="max-width:460px;height:34px;" value="2026 Q4 华东区经营分析复盘报告" oninput="ui.fontSample=this.value;renderGrid();const el=document.getElementById('fontSampleInput');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}" placeholder="输入你自己的报告标题，实时对比下方 8 套字体效果..." />
      <span style="font-size:12px;color:var(--c-muted);">全部 8 套均为免费可商用开源字体（点击卡片可复制 CDN 与 CSS）</span>
    </div>

    <div class="grid" id="grid"></div>

    <section class="ref-section">
      <h3 style="margin:0 0 4px;font-size:15px;">参考的国际数据可视化与商业报告标准</h3>
      <div class="ref-grid" id="refGrid"></div>
    </section>
  </main>

  <div class="dock" id="dock">
    <span id="dockCount">已选 0 项 BI 规范</span>
    <button class="dock-btn" onclick="copyBundlePrompt()">一键打包复制给线上 Agent</button>
    <button class="dock-clear" onclick="clearPicked()">清空</button>
  </div>

  <div class="toast" id="toast">已复制</div>

<script>
const CATEGORIES = ${safeJson(CATEGORIES)};
const PATTERNS = ${safeJson(PATTERNS)};
const SKINS = ${safeJson(SKIN_PRESETS)};
const REFS = ${safeJson(BI_REFS)};
const BI_JSON_URL = '${RAW_BASE}/bi-patterns.json';
const SPEC_RAW_BASE = '${RAW_BASE}/specs';

const ui = {
  cat: 'all',
  skinId: '__neutral__',
  picked: [],
  // Interactive demo states
  polarity: 'green-up', // 'green-up' | 'red-up'
  focusSeries: 'east',
  drillRegion: '华东',
  titleMode: 'action', // 'action' | 'plain'
  biGrain: 'month',
  biCompare: true,
  biShowFormula: false,
  hmPrimary: 'margin',
  hmOverlays: ['rev'],
  hmSelectedCell: '0-0',
  denseScale: 'compact',
  deckSlide: 0,
  deckNav: 'keys',
  storyStep: 0,
  cmpBench: 'budget',
  dataState: 'skeleton',
  typoGood: true,
  fontSample: '2026 Q4 华东区经营分析复盘报告',
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyText(text, msg = '已复制到剪贴板') {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  showToast(msg);
}

function posColor() { return ui.polarity === 'green-up' ? 'var(--c-success)' : 'var(--c-danger)'; }
function negColor() { return ui.polarity === 'green-up' ? 'var(--c-danger)' : 'var(--c-success)'; }

function hexLum(hex) {
  const n = parseInt((hex || '#ffffff').replace('#',''), 16);
  return 0.299*((n>>16)&255) + 0.587*((n>>8)&255) + 0.114*(n&255);
}

function applySkin(id, silent = false) {
  const s = SKINS.find(x => x.id === id) || SKINS[0];
  ui.skinId = s.id;
  try { localStorage.setItem('mdh_skin_id', s.id); } catch {}
  const r = document.documentElement.style;
  const isDark = s.theme === 'dark';
  const c = s.colors;
  r.setProperty('--c-canvas', c.canvas);
  r.setProperty('--c-surface', c.surface);
  r.setProperty('--c-surface-2', isDark ? 'color-mix(in srgb, ' + c.surface + ' 82%, #ffffff)' : 'color-mix(in srgb, ' + c.surface + ' 94%, #000000)');
  r.setProperty('--c-ink', c.ink);
  r.setProperty('--c-muted', 'color-mix(in srgb, ' + c.ink + ' 62%, ' + c.canvas + ')');
  r.setProperty('--c-border', isDark ? 'color-mix(in srgb, ' + c.canvas + ' 82%, #ffffff)' : 'color-mix(in srgb, ' + c.canvas + ' 86%, #000000)');
  r.setProperty('--c-primary', c.primary);
  r.setProperty('--c-on-primary', hexLum(c.primary) > 155 ? '#0b0c0e' : '#ffffff');
  r.setProperty('--c-success', c.success || '#16a34a');
  r.setProperty('--c-warning', c.warning || '#d97706');
  r.setProperty('--c-danger', c.danger || '#dc2626');
  r.setProperty('--r-card', s.cardRadius || '12px');
  r.setProperty('--r-btn', s.btnRadius || '8px');
  if (!silent && s.id !== '__neutral__') showToast('已同步切换为 ' + s.brandName + ' 视觉皮肤');
}

function copyBiCatalogPrompt() {
  copyText(\`请先读取我的 BI 看板与数据分析汇报规范库：\${BI_JSON_URL}\\n全局涨跌语义约定：\${ui.polarity==='green-up'?'绿涨红跌（国际/SaaS常规）':'红涨绿跌（中国金融习惯）'}。\\n请按我在对话中指定的 BI 规范 ID（如 bi-chart-waterfall、bi-palette-focus、bi-layout-f-exec、bi-exec-summary、bi-ibcs-number-rules）严格执行设计和排版。\`, '已复制 BI 规范总索引提示词');
}

function copySingle(id) {
  const p = PATTERNS.find(x => x.id === id);
  const skin = SKINS.find(s => s.id === ui.skinId);
  const specUrl = \`\${SPEC_RAW_BASE}/\${id}.md\`;
  const denseMap = { compact: '高密紧凑（10px 紧排，信息密度最大）', standard: '标准深度（16px 均衡）', major: '大章强区隔（大章强视觉区分 + 子节紧凑）' };
  const deckMap = { keys: 'PPT 左右翻页模式（键盘 ←/→ + 底部页码条）', snap: '滚轮整屏吸附模式（CSS scroll-snap-type: y mandatory）' };
  let txt = \`请严格按以下标准 BI Skill 规范文档（含参考 HTML/SVG 蓝图与执行红线）实现，不要自行改变结构：
【BI Skill 直链】\${specUrl}
\${p.promptSnippet}\`;
  if (id === 'bi-layout-dense-report') txt += \`\\n【指定章节尺度】\${denseMap[ui.denseScale]}\`;
  if (id === 'bi-layout-pitch-deck') txt += \`\\n【指定演讲翻页】\${deckMap[ui.deckNav]}\`;
  if (p.fontSpec) {
    txt += \`\\nGoogle Fonts CDN：<link href="\${p.fontSpec.cdn}" rel="stylesheet" />\\n标题 font-family: \${p.fontSpec.display}\\n正文 font-family: \${p.fontSpec.body}\\n数字/代码 font-family: \${p.fontSpec.num}\`;
  }
  txt += \`\\n涨跌色系约定：\${ui.polarity==='green-up'?'绿涨红跌（正向绿 / 负向红）':'红涨绿跌（正向红 / 负向绿）'}\`;
  if (skin && skin.rawUrl) {
    txt += \`\\n\\n【同时套用品牌风格】\${skin.brandName}（Style ID: \${skin.id}）\\n品牌 DESIGN.md 直链：\${skin.rawUrl}\`;
  }
  copyText(txt, \`已复制「\${p.name}」标准 Skill 指令（含蓝图直链）\`);
}

async function copyFullBlueprint(id) {
  const p = PATTERNS.find(x => x.id === id);
  const skin = SKINS.find(s => s.id === ui.skinId);
  const urls = [\`./specs/\${id}.md\`, \`\${SPEC_RAW_BASE}/\${id}.md\`];
  for (const u of urls) {
    try {
      const r = await fetch(u);
      if (r.ok) {
        let md = await r.text();
        md += \`\\n## 附加全局约束\\n- 涨跌色系：\${ui.polarity==='green-up'?'绿涨红跌':'红涨绿跌'}\\n\`;
        if (skin && skin.rawUrl) md += \`- 品牌风格：\${skin.brandName}（ID: \${skin.id}）：\${skin.rawUrl}\\n\`;
        await copyText(md, \`已复制「\${p.name}」完整 Skill 蓝图（含参考代码，免联网直接粘贴）\`);
        return;
      }
    } catch {}
  }
  copySingle(id);
}

function togglePick(id) {
  const i = ui.picked.indexOf(id);
  if (i >= 0) ui.picked.splice(i, 1); else ui.picked.push(id);
  document.getElementById('dock').classList.toggle('show', ui.picked.length > 0);
  document.getElementById('dockCount').textContent = \`已选 \${ui.picked.length} 项 BI 规范\`;
  renderGrid();
}

function clearPicked() {
  ui.picked = [];
  document.getElementById('dock').classList.remove('show');
  renderGrid();
}

function copyBundlePrompt() {
  const items = ui.picked.map(id => PATTERNS.find(x => x.id === id)).filter(Boolean);
  const skin = SKINS.find(s => s.id === ui.skinId);
  const lines = [
    '请为我设计/生成本次 BI 看板或数据分析汇报页面，严格遵循以下数据可视化与汇报规范：',
    \`- 全局涨跌色系锁定：\${ui.polarity==='green-up'?'绿涨红跌（正向增长绿，负向下降红）':'红涨绿跌（正向增长红，负向下降绿）'}\`,
    '',
  ];
  items.forEach((p, i) => {
    lines.push(\`\${i+1}. \${p.promptSnippet}\`);
    lines.push(\`   - 标准 Skill 蓝图直链（请先读取并严格复刻）：\${SPEC_RAW_BASE}/\${p.id}.md\`);
  });
  if (skin && skin.rawUrl) {
    lines.push('');
    lines.push(\`【整体视觉风格】请先读取并严格遵循 \${skin.brandName}（Style ID: \${skin.id}）的 DESIGN.md：\`);
    lines.push(skin.rawUrl);
  }
  copyText(lines.join('\\n'), \`已打包复制 \${items.length} 项 BI 汇报规范给 Agent\`);
}

function renderDemo(id) {
  const pos = posColor(), neg = negColor();
  const patObj = PATTERNS.find(x => x.id === id);

  // --- 8 Live Bilingual Font Pairing Specimens ---
  if (patObj && patObj.fontSpec) {
    const f = patObj.fontSpec;
    const sampleTitle = ui.fontSample.trim() || '2026 Q4 华东区经营分析复盘报告';
    const isDin = id === 'bi-font-din-condensed';
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="pill">\${f.license}</span>
        <button class="btn btn-xs" onclick="copyText('<link href=\\&quot;\${f.cdn}\\&quot; rel=\\&quot;stylesheet\\&quot; />','已复制 Google Fonts 引入链接')">复制 CDN Link</button>
      </div>
      <div style="padding:12px 14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:8px;">
        <div style="font-family:\${f.display};font-size:\${isDin?'26px':'21px'};font-weight:700;line-height:1.25;letter-spacing:-0.01em;color:var(--c-ink);">\${sampleTitle}</div>
        <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;">
          <span style="font-family:\${f.num};font-size:\${isDin?'34px':'24px'};font-weight:700;font-variant-numeric:tabular-nums;color:var(--c-primary);letter-spacing:\${isDin?'0.01em':'-0.02em'};">¥ 1,284,590.40</span>
          <span style="font-family:\${f.num};font-size:13px;font-weight:700;color:\${pos};">↑ +24.6% YoY</span>
          <span style="font-family:\${f.num};font-size:11.5px;color:var(--c-muted);">SKU-2026-0819</span>
        </div>
        <div style="font-family:\${f.body};font-size:13px;line-height:1.7;color:var(--c-muted);">正文样例：本季度华东大区净营收超目标 12.0%，企业版续费率提升至 94.2%。中西文与等宽数字对齐自然清晰。</div>
      </div>
      <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="\${f.display}">Display: \${f.display}</div>
    </div>\`;
  }

  if (id === 'bi-chart-waterfall') {
    // 6 bars: Start 100, +42, +18, -14, -6, End 140 (scale: 160 -> 110px height)
    const bars = [
      { label: '上月基数', y: 46, h: 68, val: '100', color: 'var(--c-muted)' },
      { label: '新签增长', y: 17, h: 29, val: '+42', color: pos },
      { label: '老客增购', y: 5, h: 12, val: '+18', color: pos },
      { label: '到期流失', y: 5, h: 10, val: '-14', color: neg },
      { label: '折扣让利', y: 15, h: 4, val: '-6', color: neg },
      { label: '本月净额', y: 19, h: 95, val: '140', color: 'var(--c-primary)' },
    ];
    return \`<div class="demo-box">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <strong style="font-size:12.5px;">Q4 营收净增归因拆解（单位：万元）</strong>
        <button class="btn btn-xs" onclick="ui.polarity=ui.polarity==='green-up'?'red-up':'green-up';renderGrid()">切换：\${ui.polarity==='green-up'?'绿涨红跌':'红涨绿跌'}</button>
      </div>
      <svg viewBox="0 0 420 144" width="100%" height="148" style="display:block;">
        <line x1="12" y1="114" x2="408" y2="114" stroke="var(--c-border)" stroke-width="1"/>
        \${bars.map((b, i) => {
          const x = 22 + i * 64;
          const next = bars[i + 1];
          const connY = i === 0 ? 46 : (i === 1 ? 17 : (i === 2 ? 5 : (i === 3 ? 15 : (i === 4 ? 19 : null))));
          return \`
            \${next && connY !== null ? \`<line x1="\${x+42}" y1="\${connY}" x2="\${x+64}" y2="\${connY}" stroke="var(--c-border)" stroke-dasharray="3 2" stroke-width="1"/>\` : ''}
            <rect x="\${x}" y="\${b.y}" width="42" height="\${Math.max(b.h,4)}" rx="4" fill="\${b.color}" fill-opacity="\${i===0?0.35:0.9}"/>
            <text x="\${x+21}" y="\${Math.max(b.y-4,11)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="\${b.color}" font-family="JetBrains Mono,monospace">\${b.val}</text>
            <text x="\${x+21}" y="131" text-anchor="middle" font-size="10.5" fill="var(--c-muted)">\${b.label}</text>
          \`;
        }).join('')}
      </svg>
    </div>\`;
  }

  if (id === 'bi-chart-bullet') {
    const rows = [
      { name: '华东大区', actual: 88, target: 80, label: '¥880w / 目标 800w (110%)' },
      { name: '华南大区', actual: 72, target: 80, label: '¥720w / 目标 800w (90%)' },
      { name: '华北大区', actual: 54, target: 75, label: '¥540w / 目标 750w (72%)' },
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--c-muted);">
        <span>灰带背景：差 (0-50) / 良 (50-80) / 优 (80-100)</span>
        <span><strong>｜</strong> 黑色竖线 = 目标线</span>
      </div>
      \${rows.map(r => \`<div>
        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
          <strong>\${r.name}</strong><span class="num" style="color:var(--c-muted);">\${r.label}</span>
        </div>
        <div style="position:relative;height:20px;border-radius:4px;overflow:hidden;display:flex;">
          <div style="width:50%;background:color-mix(in srgb,var(--c-ink) 12%,var(--c-surface));"></div>
          <div style="width:30%;background:color-mix(in srgb,var(--c-ink) 7%,var(--c-surface));"></div>
          <div style="width:20%;background:color-mix(in srgb,var(--c-ink) 3%,var(--c-surface));"></div>
          <div style="position:absolute;left:0;top:5px;height:10px;width:\${r.actual}%;background:\${r.actual>=r.target?'var(--c-primary)':'var(--c-warning)'};border-radius:0 3px 3px 0;"></div>
          <div style="position:absolute;left:\${r.target}%;top:1px;bottom:1px;width:3px;background:var(--c-ink);border-radius:2px;"></div>
        </div>
      </div>\`).join('')}
    </div>\`;
  }

  if (id === 'bi-chart-hbar-rank') {
    const rows = [
      ['企业官网自然流量（SEO）', 96, '¥482 万', true],
      ['行业解决方案生态伙伴', 74, '¥371 万', false],
      ['老客户口碑转介绍渠道', 58, '¥290 万', false],
      ['线下产业峰会精准获客', 36, '¥181 万', false],
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      \${rows.map(([name, w, val, hi]) => \`<div style="display:grid;grid-template-columns:165px 1fr 62px;gap:10px;align-items:center;font-size:12px;">
        <span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:\${hi?700:500};">\${name}</span>
        <div style="height:14px;background:var(--c-surface-2);border-radius:4px;overflow:hidden;">
          <div style="width:\${w}%;height:100%;background:\${hi?'var(--c-primary)':'color-mix(in srgb,var(--c-ink) 26%,var(--c-surface))'};border-radius:4px;"></div>
        </div>
        <span class="num" style="text-align:right;font-weight:\${hi?700:500};color:\${hi?'var(--c-primary)':'var(--c-ink)'};">\${val}</span>
      </div>\`).join('')}
    </div>\`;
  }

  if (id === 'bi-chart-funnel') {
    const stages = [
      { name: '1. 落地页访问 UV', val: '42,000', w: 100, step: null },
      { name: '2. 注册体验账号', val: '9,240', w: 72, step: '转化 22.0%' },
      { name: '3. 创建首个看板', val: '4,158', w: 48, step: '转化 45.0%' },
      { name: '4. 升级付费团队', val: '748', w: 28, step: '⚠ 瓶颈 18.0%' },
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:6px;">
      \${stages.map((s, i) => \`
        \${s.step ? \`<div style="text-align:center;font-size:11px;font-weight:700;color:\${i===3?'var(--c-warning)':'var(--c-muted)'};">↓ \${s.step}</div>\` : ''}
        <div style="display:flex;align-items:center;gap:10px;">
          <div style="width:130px;font-size:12px;font-weight:600;">\${s.name}</div>
          <div style="flex:1;display:flex;justify-content:center;">
            <div style="width:\${s.w}%;padding:6px 10px;border-radius:6px;text-align:center;font-size:12px;font-weight:700;background:color-mix(in srgb,var(--c-primary) \${100-i*20}%,var(--c-surface));color:\${i<2?'var(--c-on-primary)':'var(--c-ink)'};" class="num">\${s.val}</div>
          </div>
        </div>
      \`).join('')}
    </div>\`;
  }

  if (id === 'bi-chart-heatmap') {
    const cols = ['09:00','12:00','15:00','18:00','21:00'];
    const grid = [
      ['周一', [28, 52, 84, 65, 31]],
      ['周三', [34, 61, 95, 78, 42]],
      ['周五', [40, 74, 88, 60, 22]],
      ['周日', [12, 24, 38, 45, 68]],
    ];
    return \`<div class="demo-box">
      <div style="display:grid;grid-template-columns:46px repeat(5,1fr);gap:4px;font-size:11.5px;text-align:center;">
        <div></div>\${cols.map(c=>\`<div style="color:var(--c-muted);font-family:var(--font-mono);padding-bottom:3px;">\${c}</div>\`).join('')}
        \${grid.map(([day, vals]) => \`
          <div style="display:grid;place-items:center;font-weight:600;color:var(--c-muted);">\${day}</div>
          \${vals.map(v => \`<div class="num" style="padding:8px 4px;border-radius:5px;font-weight:700;background:color-mix(in srgb,var(--c-primary) \${v}%,var(--c-surface-2));color:\${v>58?'var(--c-on-primary)':'var(--c-ink)'};">\${v}</div>\`).join('')}
        \`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'bi-chart-heatmap-overlay') {
    const metricsMeta = {
      margin: { label: '毛利率', fmt: v => v + '%', norm: v => Math.min(95, Math.max(12, Math.round((v - 20) * 1.6))) },
      rev:    { label: '销售额', fmt: v => '¥' + v + 'w', norm: v => Math.min(95, Math.max(12, Math.round(v / 2.2))) },
      yoy:    { label: '同比',   fmt: v => (v >= 0 ? '+' : '') + v + '%', norm: v => Math.min(95, Math.max(12, Math.round((v + 15) * 1.9))) },
      aov:    { label: '客单价', fmt: v => '¥' + v, norm: v => Math.min(95, Math.max(12, Math.round(v / 120))) },
      conv:   { label: '转化率', fmt: v => v + '%', norm: v => Math.min(95, Math.max(12, Math.round(v * 9))) },
    };
    const cols = ['SaaS 订阅', '企业私有化', 'API 算力'];
    const rows = [
      { name: '华东', cells: [
        { margin: 74, rev: 186, yoy: 26, aov: 9800, conv: 8.4 },
        { margin: 52, rev: 124, yoy: 14, aov: 6200, conv: 5.1 },
        { margin: 63, rev: 92,  yoy: 34, aov: 4100, conv: 7.2 },
      ]},
      { name: '华南', cells: [
        { margin: 68, rev: 142, yoy: 18, aov: 8400, conv: 6.9 },
        { margin: 41, rev: 88,  yoy: -6, aov: 5300, conv: 3.8 },
        { margin: 59, rev: 76,  yoy: 22, aov: 3600, conv: 6.5 },
      ]},
      { name: '华北', cells: [
        { margin: 61, rev: 118, yoy: 11, aov: 7900, conv: 5.8 },
        { margin: 48, rev: 105, yoy: 8,  aov: 7100, conv: 4.9 },
        { margin: 35, rev: 44,  yoy: -9, aov: 2900, conv: 3.1 },
      ]},
    ];
    const pm = metricsMeta[ui.hmPrimary];
    const [sr, sc] = ui.hmSelectedCell.split('-').map(Number);
    const activeCell = rows[sr]?.cells[sc] || rows[0].cells[0];
    const activeLabel = rows[sr]?.name + ' × ' + cols[sc];

    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;">
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="color:var(--c-muted);font-weight:600;">着色主指标：</span>
          \${['margin','rev','yoy'].map(k=>\`<button class="btn btn-xs \${ui.hmPrimary===k?'primary':''}" onclick="setHmPrimary('\${k}')">\${metricsMeta[k].label}</button>\`).join('')}
        </div>
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <span style="color:var(--c-muted);font-weight:600;">叠加参考(≤2)：</span>
          \${Object.keys(metricsMeta).filter(k=>k!==ui.hmPrimary).map(k=>{
            const on = ui.hmOverlays.includes(k);
            return \`<button class="btn btn-xs \${on?'picked':''}" onclick="toggleHmOverlay('\${k}')">\${on?'✓ ':'+ '}\${metricsMeta[k].label}</button>\`;
          }).join('')}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:46px repeat(3,1fr);gap:5px;text-align:center;">
        <div></div>\${cols.map(c=>\`<div style="font-size:11.5px;font-weight:600;color:var(--c-muted);padding-bottom:2px;">\${c}</div>\`).join('')}
        \${rows.map((r, ri) => \`
          <div style="display:grid;place-items:center;font-size:12px;font-weight:700;color:var(--c-muted);">\${r.name}</div>
          \${r.cells.map((c, ci) => {
            const pct = pm.norm(c[ui.hmPrimary]);
            const darkTxt = pct <= 56;
            const fg = darkTxt ? 'var(--c-ink)' : 'var(--c-on-primary)';
            const subFg = darkTxt ? 'var(--c-muted)' : 'rgba(255,255,255,0.85)';
            const sel = ui.hmSelectedCell === (ri + '-' + ci);
            return \`<div onclick="ui.hmSelectedCell='\${ri}-\${ci}';renderGrid()" style="padding:8px 6px;border-radius:7px;cursor:pointer;background:color-mix(in srgb,var(--c-primary) \${pct}%,var(--c-surface-2));color:\${fg};outline:\${sel?'2px solid var(--c-ink)':'none'};outline-offset:1px;">
              <div class="num" style="font-size:14px;font-weight:700;">\${pm.fmt(c[ui.hmPrimary])}</div>
              \${ui.hmOverlays.map(ok => \`<div class="num" style="font-size:10.5px;color:\${subFg};margin-top:2px;">\${metricsMeta[ok].label} \${metricsMeta[ok].fmt(c[ok])}</div>\`).join('')}
            </div>\`;
          }).join('')}
        \`).join('')}
      </div>

      <div style="padding:8px 10px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:11.5px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <strong>全指标详情（\${activeLabel}）：</strong>
        <div class="num" style="display:flex;flex-wrap:wrap;gap:10px;color:var(--c-muted);">
          \${Object.entries(metricsMeta).map(([k,m])=>\`<span>\${m.label} <strong style="color:var(--c-ink);">\${m.fmt(activeCell[k])}</strong></span>\`).join('')}
        </div>
      </div>
    </div>\`;
  }

  if (id === 'bi-chart-quadrant') {
    const pts = [
      { x: 280, y: 38, r: 16, name: '企业直客', hi: true },
      { x: 245, y: 62, r: 11, name: '生态伙伴', hi: true },
      { x: 96, y: 42, r: 10, name: '内容社媒', hi: false },
      { x: 270, y: 116, r: 13, name: '搜索广告', hi: false },
      { x: 105, y: 122, r: 8, name: '线下展会', hi: false },
    ];
    return \`<div class="demo-box">
      <svg viewBox="0 0 380 156" width="100%" height="156" style="display:block;">
        <rect x="10" y="8" width="360" height="140" rx="6" fill="var(--c-canvas)" stroke="var(--c-border)"/>
        <line x1="190" y1="8" x2="190" y2="148" stroke="var(--c-border)" stroke-dasharray="4 3"/>
        <line x1="10" y1="78" x2="370" y2="78" stroke="var(--c-border)" stroke-dasharray="4 3"/>
        <text x="20" y="23" font-size="10" fill="var(--c-muted)" font-weight="600">潜力孵化（高利低速）</text>
        <text x="360" y="23" text-anchor="end" font-size="10" fill="var(--c-primary)" font-weight="700">★ 明星渠道（高利高速）</text>
        <text x="20" y="140" font-size="10" fill="var(--c-danger)" font-weight="600">待优化（低利低速）</text>
        <text x="360" y="140" text-anchor="end" font-size="10" fill="var(--c-muted)" font-weight="600">现金牛（薄利多销）</text>
        \${pts.map(p => \`
          <circle cx="\${p.x}" cy="\${p.y}" r="\${p.r}" fill="\${p.hi?'var(--c-primary)':'var(--c-muted)'}" fill-opacity="\${p.hi?0.28:0.18}" stroke="\${p.hi?'var(--c-primary)':'var(--c-muted)'}" stroke-width="1.8"/>
          <text x="\${p.x}" y="\${p.y+p.r+11}" text-anchor="middle" font-size="10" font-weight="\${p.hi?700:500}" fill="\${p.hi?'var(--c-ink)':'var(--c-muted)'}">\${p.name}</text>
        \`).join('')}
      </svg>
    </div>\`;
  }

  // --- 2. Palettes & Semantics ---
  if (id === 'bi-palette-focus') {
    const series = [
      { id: 'east', name: '华东大区', val: '¥482w', path: 'M12 88 L88 76 L164 62 L240 42 L316 18' },
      { id: 'south', name: '华南大区', val: '¥340w', path: 'M12 72 L88 68 L164 70 L240 58 L316 48' },
      { id: 'north', name: '华北大区', val: '¥265w', path: 'M12 64 L88 74 L164 66 L240 72 L316 68' },
      { id: 'west', name: '西南大区', val: '¥190w', path: 'M12 96 L88 92 L164 88 L240 86 L316 84' },
    ];
    return \`<div class="demo-box">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
        <span style="font-size:12px;color:var(--c-muted);">点击切换要聚焦汇报的线条（其余自动变灰退居背景）：</span>
        <div style="display:flex;gap:4px;">
          \${series.map(s=>\`<button class="btn btn-xs \${ui.focusSeries===s.id?'primary':''}" onclick="ui.focusSeries='\${s.id}';renderGrid()">\${s.name}</button>\`).join('')}
        </div>
      </div>
      <svg viewBox="0 0 390 112" width="100%" height="114" style="display:block;">
        \${series.filter(s=>s.id!==ui.focusSeries).map(s=>\`<path d="\${s.path}" fill="none" stroke="var(--c-border)" stroke-width="1.8" stroke-linecap="round"/>\`).join('')}
        \${series.filter(s=>s.id===ui.focusSeries).map(s=>{
          const endY = Number(s.path.split(' ').pop());
          return \`<path d="\${s.path}" fill="none" stroke="var(--c-primary)" stroke-width="3" stroke-linecap="round"/>
            <circle cx="316" cy="\${endY}" r="4" fill="var(--c-primary)"/>
            <text x="324" y="\${endY+4}" font-size="11" font-weight="700" fill="var(--c-primary)">\${s.name} \${s.val}</text>\`;
        }).join('')}
      </svg>
    </div>\`;
  }

  if (id === 'bi-palette-system') {
    const sets = [
      { title: '分类色板（Categorical · 多业务线对比）', hex: ['#2563eb','#0ea5e9','#10b981','#f59e0b','#8b5cf6','#ec4899'] },
      { title: '顺序色板（Sequential · 热力图/浓度）', hex: ['#eff6ff','#bfdbfe','#60a5fa','#2563eb','#1e3a8a'] },
      { title: '发散色板（Diverging · 正负利润/偏差）', hex: ['#dc2626','#fca5a5','#e5e7eb','#86efac','#16a34a'] },
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      \${sets.map(st => \`<div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;font-size:12px;">
          <strong>\${st.title}</strong>
          <button class="btn btn-xs" onclick="copyText('\${JSON.stringify(st.hex)}','已复制色板数组')">复制数组</button>
        </div>
        <div style="display:flex;gap:4px;height:24px;">
          \${st.hex.map(h=>\`<div style="flex:1;background:\${h};border-radius:4px;cursor:pointer;" title="\${h}（点击复制）" onclick="copyText('\${h}','已复制 \${h}')"></div>\`).join('')}
        </div>
      </div>\`).join('')}
    </div>\`;
  }

  if (id === 'bi-semantic-polarity') {
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs \${ui.polarity==='green-up'?'primary':''}" onclick="ui.polarity='green-up';renderGrid()">绿涨红跌（国际 / SaaS 常规）</button>
        <button class="btn btn-xs \${ui.polarity==='red-up'?'primary':''}" onclick="ui.polarity='red-up';renderGrid()">红涨绿跌（中国金融 / 股市习惯）</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:12px;">
        <div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
          <div style="color:var(--c-muted);">营收增长（正向）</div>
          <div class="num" style="font-size:16px;font-weight:700;color:\${pos};margin-top:4px;">↑ +24.6%</div>
        </div>
        <div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
          <div style="color:var(--c-muted);">毛利下滑（负向）</div>
          <div class="num" style="font-size:16px;font-weight:700;color:\${neg};margin-top:4px;">↓ -5.2%</div>
        </div>
        <div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
          <div style="color:var(--c-muted);">获客成本（逆向利好）</div>
          <div class="num" style="font-size:16px;font-weight:700;color:\${pos};margin-top:4px;">↓ -11.8% 利好</div>
        </div>
      </div>
    </div>\`;
  }

  // --- 3. Layouts ---
  if (id === 'bi-layout-f-exec') {
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:8px;font-size:11px;">
      <div style="padding:7px 10px;border-radius:6px;background:var(--c-surface-2);display:flex;justify-content:space-between;font-weight:600;">
        <span>① 顶栏：全局时间/大区筛选 + 同比开关</span><span style="color:var(--c-muted);">T+1 更新 · 导出</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">
        \${['KPI 1 总营收','KPI 2 毛利率','KPI 3 活跃数','KPI 4 转化率'].map(k=>\`<div style="padding:10px 8px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-canvas);text-align:center;font-weight:600;">\${k}</div>\`).join('')}
      </div>
      <div style="display:grid;grid-template-columns:2fr 1fr;gap:6px;">
        <div style="padding:20px 10px;border-radius:6px;border:1px dashed var(--c-primary);background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));text-align:center;font-weight:700;color:var(--c-primary);">③ 左 2/3：核心主趋势大图（折线/瀑布）</div>
        <div style="padding:20px 10px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-canvas);text-align:center;font-weight:600;">右 1/3：占比/Top排行</div>
      </div>
      <div style="padding:9px 10px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-surface-2);text-align:center;font-weight:600;">④ 底部：异常明细与可导出数据表</div>
    </div>\`;
  }

  if (id === 'bi-layout-drilldown') {
    const details = {
      '华东': [['杭州直客组','¥86w','+28%'],['上海政企组','¥56w','+19%']],
      '华南': [['深圳渠道组','¥54w','+12%'],['广州电商组','¥32w','-4%']],
      '华北': [['北京金融组','¥61w','+9%'],['天津制造组','¥24w','+6%']],
    };
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:8px;font-size:12px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="color:var(--c-muted);">点击中层大区卡片，底层明细表立即联动聚焦：</span>
        <span class="pill">当前钻取：\${ui.drillRegion}</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
        \${[['华东','¥142w'],['华南','¥86w'],['华北','¥85w']].map(([r,v])=>\`
          <div onclick="ui.drillRegion='\${r}';renderGrid()" style="padding:8px 10px;border-radius:6px;cursor:pointer;border:1.5px solid \${ui.drillRegion===r?'var(--c-primary)':'var(--c-border)'};background:\${ui.drillRegion===r?'color-mix(in srgb,var(--c-primary) 10%,var(--c-surface))':'var(--c-canvas)'};">
            <div style="font-size:11px;color:var(--c-muted);">\${r}大区（点我钻取）</div><strong class="num">\${v}</strong>
          </div>
        \`).join('')}
      </div>
      <div style="border:1px solid var(--c-border);border-radius:6px;overflow:hidden;">
        \${details[ui.drillRegion].map(d=>\`<div style="padding:6px 10px;border-bottom:1px solid var(--c-border);display:flex;justify-content:space-between;"><span>\${ui.drillRegion} · \${d[0]}</span><span class="num"><strong>\${d[1]}</strong> <span style="color:\${d[2].startsWith('+')?pos:neg};">\${d[2]}</span></span></div>\`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'bi-layout-memo-report') {
    return \`<div class="demo-box" style="background:var(--c-canvas);padding:12px;">
      <div style="max-width:440px;margin:0 auto;background:var(--c-surface);border:1px solid var(--c-border);border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:11.5px;">
        <div style="border-bottom:2px solid var(--c-primary);padding-bottom:6px;display:flex;justify-content:space-between;">
          <strong>2026 Q4 经营分析复盘报告</strong><span style="color:var(--c-muted);">960px 单栏阅读流</span>
        </div>
        <div style="padding:7px 9px;border-radius:6px;background:color-mix(in srgb,var(--c-primary) 9%,var(--c-surface));color:var(--c-primary);font-weight:600;">Executive Summary：核心结论 / 归因 / 3条建议</div>
        <div style="display:grid;grid-template-columns:1.6fr 1fr;gap:6px;">
          <div style="padding:14px 8px;border:1px solid var(--c-border);border-radius:6px;text-align:center;color:var(--c-muted);">章节 01 结论图（2/3）</div>
          <div style="padding:14px 8px;background:var(--c-surface-2);border-radius:6px;text-align:center;font-weight:600;">右侧洞察批注（1/3）</div>
        </div>
        <div style="font-size:10.5px;color:var(--c-muted);text-align:right;">附录：统计口径说明与数据更新时间 · 适配打印 PDF</div>
      </div>
    </div>\`;
  }

  if (id === 'bi-layout-dense-report') {
    const gap = ui.denseScale === 'compact' ? '6px' : (ui.denseScale === 'major' ? '14px' : '10px');
    const l1Pad = ui.denseScale === 'major' ? '10px 12px' : (ui.denseScale === 'compact' ? '5px 9px' : '7px 10px');
    const l1Size = ui.denseScale === 'major' ? '14px' : (ui.denseScale === 'compact' ? '12px' : '13px');
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <span style="font-size:11.5px;color:var(--c-muted);font-weight:600;">按需切换章节尺度：</span>
        <div style="display:flex;gap:4px;">
          \${[['compact','高密紧凑'],['standard','标准深度'],['major','大章强区隔']].map(([k,l])=>\`<button class="btn btn-xs \${ui.denseScale===k?'primary':''}" onclick="ui.denseScale='\${k}';renderGrid()">\${l}</button>\`).join('')}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:\${gap};background:var(--c-canvas);padding:10px;border-radius:var(--r-btn);border:1px solid var(--c-border);">
        <!-- L1 Chapter Header -->
        <div style="padding:\${l1Pad};border-radius:6px;background:color-mix(in srgb,var(--c-primary) 12%,var(--c-surface));border-left:4px solid var(--c-primary);display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:\${l1Size};color:var(--c-ink);">L1 第一大章 · Q4 区域经营深度诊断</strong>
          <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">CHAPTER 01</span>
        </div>

        <!-- L2 Subsections in tight 2-col grid -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:\${gap};">
          <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:6px;padding:8px 10px;">
            <div style="font-size:12px;font-weight:700;padding-left:6px;border-left:2.5px solid var(--c-primary);margin-bottom:6px;">L2 1.1 营收与毛利拆解</div>
            <div class="num" style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:11px;">
              <div style="padding:4px 6px;background:var(--c-canvas);border-radius:4px;">签约 <strong>¥1,400w</strong></div>
              <div style="padding:4px 6px;background:var(--c-canvas);border-radius:4px;">毛利 <strong style="color:\${pos};">64.2%</strong></div>
            </div>
            <div style="font-size:10.5px;color:var(--c-muted);margin-top:5px;">L3 口径：含税确认收入，不含退费</div>
          </div>
          <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:6px;padding:8px 10px;">
            <div style="font-size:12px;font-weight:700;padding-left:6px;border-left:2.5px solid var(--c-warning);margin-bottom:6px;">L2 1.2 异常流失风险项</div>
            <div style="font-size:11px;color:var(--c-muted);line-height:1.45;">华北中小客续费率 <strong class="num" style="color:\${neg};">-6.4%</strong>，集中于到期前 15 天未跟进客户。</div>
            <div style="font-size:10.5px;color:var(--c-muted);margin-top:5px;">L3 负责人：客户成功部 · 截至 12/12</div>
          </div>
        </div>

        <!-- Next L1 compact chapter indicator -->
        <div style="padding:\${l1Pad};border-radius:6px;background:var(--c-surface);border:1px solid var(--c-border);border-left:4px solid var(--c-muted);display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:\${l1Size};">L1 第二大章 · 渠道 ROI 与投放复盘</strong>
          <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);">CHAPTER 02</span>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'bi-layout-pitch-deck') {
    const slides = [
      {
        tag: 'SLIDE 01 · 封面页',
        body: \`<div style="text-align:center;padding:18px 10px;">
          <span class="pill">2026 Q4 经营汇报演讲</span>
          <div style="font-size:20px;font-weight:800;margin:10px 0 6px;letter-spacing:-0.02em;">聚焦大客户留存，实现净营收 +24.6% 突破</div>
          <div style="font-size:12px;color:var(--c-muted);">汇报人：商业分析团队 · 2026 年 12 月 · 一屏一主题演示模式</div>
        </div>\`,
      },
      {
        tag: 'SLIDE 02 · 大字核心结论页',
        body: \`<div style="display:grid;grid-template-columns:1fr 1.3fr;gap:14px;align-items:center;padding:6px 4px;">
          <div style="text-align:center;padding:14px;border-radius:10px;background:color-mix(in srgb,var(--c-primary) 10%,var(--c-surface));">
            <div style="font-size:11px;color:var(--c-muted);">Q4 净营收同比增速</div>
            <div class="num" style="font-size:34px;font-weight:800;color:var(--c-primary);margin:4px 0;">+24.6%</div>
            <div style="font-size:11px;font-weight:600;color:\${pos};">超额完成季度目标 12%</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;font-size:12.5px;font-weight:600;">
            <div>① 华东大区贡献 60% 核心增量</div>
            <div>② 企业版年框续费率提升至 94%</div>
            <div>③ 获客成本同比下降 11.8%</div>
          </div>
        </div>\`,
      },
      {
        tag: 'SLIDE 03 · 单图聚焦页',
        body: \`<div style="display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:13.5px;font-weight:700;">华东单区连续 4 季领跑，已成为绝对增长引擎</div>
          <div style="display:flex;align-items:flex-end;gap:12px;height:66px;padding:6px 16px;background:var(--c-canvas);border-radius:8px;">
            \${[['Q1',42],['Q2',58],['Q3',74],['Q4 ★',100]].map(([q,h],i)=>\`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
              <div style="width:100%;height:\${h}%;border-radius:4px 4px 0 0;background:\${i===3?'var(--c-primary)':'var(--c-border)'};"></div>
              <span style="font-size:10px;font-weight:700;color:\${i===3?'var(--c-primary)':'var(--c-muted)'};">\${q}</span>
            </div>\`).join('')}
          </div>
          <div style="font-size:11.5px;color:var(--c-primary);font-weight:600;">💡 演讲金句：单页只放 1 张核心图，让全场目光锁在同一结论上。</div>
        </div>\`,
      },
      {
        tag: 'SLIDE 04 · 行动与决议页',
        body: \`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 0;">
          \${[['01 立即执行','复制华东大客打法至华南','负责：销售部'],['02 重点止损','优化注册→首看板漏斗','负责：产品部'],['03 预算申请','追加 Q1 生态渠道 120w','待本次决议']].map(([k,t,o])=>\`
            <div style="padding:10px;border-radius:8px;background:var(--c-canvas);border:1px solid var(--c-border);">
              <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">\${k}</div>
              <div style="font-size:12px;font-weight:700;margin:5px 0;">\${t}</div>
              <div style="font-size:11px;color:var(--c-muted);">\${o}</div>
            </div>
          \`).join('')}
        </div>\`,
      },
    ];
    const cur = slides[ui.deckSlide];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div style="display:flex;gap:4px;">
          <button class="btn btn-xs \${ui.deckNav==='keys'?'primary':''}" onclick="ui.deckNav='keys';renderGrid()">PPT 左右翻页模式</button>
          <button class="btn btn-xs \${ui.deckNav==='snap'?'primary':''}" onclick="ui.deckNav='snap';renderGrid()">滚轮整屏吸附 (scroll-snap)</button>
        </div>
        <span style="font-size:11px;font-family:var(--font-mono);color:var(--c-muted);">\${cur.tag}</span>
      </div>

      <!-- 16:9 Slide Stage -->
      <div style="border:1.5px solid var(--c-border);border-radius:10px;background:var(--c-surface);padding:14px 16px;min-height:132px;display:flex;flex-direction:column;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.05);">
        \${cur.body}
      </div>

      <!-- Bottom Presenter Control Bar -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <button class="btn btn-xs" onclick="ui.deckSlide=(ui.deckSlide+3)%4;renderGrid()">◀ 上一屏</button>
        <div style="flex:1;display:flex;align-items:center;gap:6px;">
          <div style="flex:1;height:4px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;">
            <div style="width:\${((ui.deckSlide+1)/4)*100}%;height:100%;background:var(--c-primary);transition:width .2s;"></div>
          </div>
          <span class="num" style="font-size:11.5px;font-weight:700;color:var(--c-muted);">\${ui.deckSlide+1} / 4</span>
        </div>
        <button class="btn btn-xs primary" onclick="ui.deckSlide=(ui.deckSlide+1)%4;renderGrid()">下一屏 ▶</button>
      </div>
    </div>\`;
  }

  if (id === 'bi-layout-one-pager') {
    return \`<div class="demo-box" style="background:var(--c-canvas);padding:10px;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:8px;padding:10px 12px;display:flex;flex-direction:column;gap:7px;font-size:11px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--c-primary);padding-bottom:5px;">
          <strong>一页纸经营简报 · 2026 W50</strong>
          <span class="pill">单屏无滚动 · 适合截图/打印 A4</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;">
          \${[['GMV','¥140w','+18%'],['毛利','64%','+2pt'],['活跃','4.8k','+6%'],['告警','2项','需处理']].map(x=>\`
            <div style="padding:6px;border:1px solid var(--c-border);border-radius:5px;background:var(--c-canvas);">
              <div style="font-size:10px;color:var(--c-muted);">\${x[0]}</div>
              <div class="num" style="font-weight:700;font-size:13px;">\${x[1]} <span style="font-size:10px;color:var(--c-primary);">\${x[2]}</span></div>
            </div>
          \`).join('')}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
          <div style="padding:14px 8px;border:1px solid var(--c-border);border-radius:5px;text-align:center;color:var(--c-muted);">核心趋势图 A（左）</div>
          <div style="padding:14px 8px;border:1px solid var(--c-border);border-radius:5px;text-align:center;color:var(--c-muted);">结构对比图 B（右）</div>
        </div>
        <div style="padding:6px 8px;border-radius:5px;background:var(--c-surface-2);display:flex;justify-content:space-between;font-size:10.5px;">
          <span><strong>本周 3 条核心动作：</strong>① 推进华东大客签约 ② 修复支付超时 ③ 复盘 SMB 转化</span>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'bi-layout-scrollytelling') {
    const steps = [
      { idx: 0, title: '阶段 1 · Q1 起步蓄力', desc: '新产品上线初期，靠自然口碑缓慢爬坡至 ¥420w。', hi: 0 },
      { idx: 1, title: '阶段 2 · Q3 拐点爆发', desc: '企业版发布叠加生态渠道发力，单季跃升 +52%。', hi: 2 },
      { idx: 2, title: '阶段 3 · Q4 站稳高点', desc: '老客续费率达 94%，营收突破 ¥1,400w 新高。', hi: 3 },
    ];
    const cur = steps[ui.storyStep];
    const heights = [34, 48, 76, 100];
    const labels = ['Q1','Q2','Q3','Q4'];
    return \`<div class="demo-box" style="display:grid;grid-template-columns:1.1fr 1fr;gap:10px;align-items:stretch;">
      <div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;justify-content:space-between;">
        <div style="font-size:10.5px;font-family:var(--font-mono);color:var(--c-primary);font-weight:700;">PINNED CHART · 固定舞台</div>
        <div style="display:flex;align-items:flex-end;gap:10px;height:78px;padding-top:10px;">
          \${heights.map((h,i)=>\`<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end;">
            <div style="width:100%;height:\${h}%;border-radius:4px 4px 0 0;transition:all .2s;background:\${i===cur.hi?'var(--c-primary)':'var(--c-border)'};"></div>
            <span style="font-size:10px;font-weight:\${i===cur.hi?700:500};color:\${i===cur.hi?'var(--c-primary)':'var(--c-muted)'};">\${labels[i]}</span>
          </div>\`).join('')}
        </div>
        <div style="font-size:11px;color:var(--c-muted);margin-top:6px;">当前高亮：<strong>\${labels[cur.hi]}</strong>（点击右侧步骤切换）</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        \${steps.map(s=>\`<div onclick="ui.storyStep=\${s.idx};renderGrid()" style="padding:7px 9px;border-radius:6px;cursor:pointer;border:1px solid \${ui.storyStep===s.idx?'var(--c-primary)':'var(--c-border)'};background:\${ui.storyStep===s.idx?'color-mix(in srgb,var(--c-primary) 10%,var(--c-surface))':'var(--c-surface)'};">
          <div style="font-size:11.5px;font-weight:700;color:\${ui.storyStep===s.idx?'var(--c-primary)':'var(--c-ink)'};">\${s.title}</div>
          <div style="font-size:11px;color:var(--c-muted);margin-top:2px;line-height:1.4;">\${s.desc}</div>
        </div>\`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'bi-layout-compare-split') {
    const metrics = [
      ['签约总额', '¥1,120 万', '+25.0%', '¥1,400 万', true],
      ['新客转化率', '4.1%', '+0.7pt', '4.8%', true],
      ['获客成本 CAC', '¥2,400', '-12.5%', '¥2,100', true],
      ['中小客续费率', '86.0%', '-4.2pt', '81.8%', false],
    ];
    return \`<div class="demo-box" style="padding:0;overflow:hidden;font-size:12px;">
      <div style="display:grid;grid-template-columns:1fr 84px 1fr;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);font-weight:700;text-align:center;padding:8px 10px;">
        <span>对照组 · 2026 Q3</span><span style="color:var(--c-primary);">差值 Δ</span><span>本期 · 2026 Q4</span>
      </div>
      \${metrics.map(([name, left, delta, right, good]) => \`
        <div style="display:grid;grid-template-columns:1fr 84px 1fr;align-items:center;padding:8px 10px;border-bottom:1px solid var(--c-border);">
          <div style="display:flex;justify-content:space-between;padding-right:10px;"><span style="color:var(--c-muted);">\${name}</span><strong class="num">\${left}</strong></div>
          <div style="text-align:center;"><span class="num" style="padding:2px 7px;border-radius:99px;font-size:11px;font-weight:700;background:color-mix(in srgb,\${good?pos:neg} 14%,var(--c-surface));color:\${good?pos:neg};">\${delta}</span></div>
          <div style="display:flex;justify-content:space-between;padding-left:10px;"><strong class="num" style="color:var(--c-ink);">\${right}</strong><span style="color:var(--c-muted);">\${name}</span></div>
        </div>
      \`).join('')}
    </div>\`;
  }

  if (id === 'bi-layout-war-room') {
    return \`<div style="background:#0b1020;color:#e5edf7;border-radius:var(--r-card);padding:12px;border:1px solid #1e2a45;font-size:11px;">
      <div style="display:flex;justify-content:space-between;align-items:center;padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid #1e2a45;">
        <strong style="letter-spacing:0.06em;color:#60a5fa;">◉ 实时经营指挥中心 · WAR ROOM</strong>
        <span class="num" style="color:#34d399;">● LIVE · 02:45:18</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:8px;">
        <div style="background:#11192e;border:1px solid #1e2a45;border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:5px;">
          <div style="color:#94a3b8;font-weight:600;">左栏 · 区域实时排行</div>
          <div class="num" style="display:flex;justify-content:space-between;"><span>1. 华东</span><strong style="color:#60a5fa;">¥482w</strong></div>
          <div class="num" style="display:flex;justify-content:space-between;"><span>2. 华南</span><strong>¥340w</strong></div>
          <div class="num" style="display:flex;justify-content:space-between;"><span>3. 华北</span><strong>¥265w</strong></div>
        </div>
        <div style="background:#11192e;border:1px solid #2563eb;border-radius:6px;padding:10px;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:4px;">
          <div style="color:#94a3b8;">中栏 · 今日实时 GMV</div>
          <div class="num" style="font-size:24px;font-weight:800;color:#ffffff;letter-spacing:0.02em;">¥12,845,920</div>
          <div style="color:#34d399;font-weight:600;">目标达成率 108.4% ↑</div>
        </div>
        <div style="background:#11192e;border:1px solid #1e2a45;border-radius:6px;padding:8px;display:flex;flex-direction:column;gap:5px;">
          <div style="color:#94a3b8;font-weight:600;">右栏 · 实时告警流</div>
          <div style="color:#34d399;">● 支付成功率 99.9%</div>
          <div style="color:#fbbf24;">▲ 华南库存余 12%</div>
          <div style="color:#60a5fa;">● 新增企业大单 +1</div>
        </div>
      </div>
    </div>\`;
  }

  // --- 4. Storytelling ---
  if (id === 'bi-exec-summary') {
    const cols = [
      ['01 核心结论', 'Q4 营收 ¥1,400 万，超目标 12%，华东区贡献 60% 增量。', 'var(--c-primary)'],
      ['02 关键归因', '大客户续费率提升至 94%，但 SMB 自助渠道转化下降 4.2%。', 'var(--c-warning)'],
      ['03 行动建议', '1 月底前优化注册到首看板引导，预计挽回 ¥180 万/季 ARR。', 'var(--c-success)'],
    ];
    return \`<div class="demo-box" style="border-top:3px solid var(--c-primary);">
      <div style="font-size:11px;font-family:var(--font-mono);font-weight:700;color:var(--c-primary);margin-bottom:8px;">EXECUTIVE SUMMARY · 15秒速览</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
        \${cols.map(([t,b,c])=>\`<div style="padding:10px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);">
          <div style="font-size:11.5px;font-weight:700;color:\${c};margin-bottom:5px;">\${t}</div>
          <div style="font-size:12px;line-height:1.5;color:var(--c-ink);">\${b}</div>
        </div>\`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'bi-action-title-callout') {
    const isAct = ui.titleMode === 'action';
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs \${isAct?'primary':''}" onclick="ui.titleMode='action';renderGrid()">✅ 结论前置标题（推荐）</button>
        <button class="btn btn-xs \${!isAct?'primary':''}" onclick="ui.titleMode='plain';renderGrid()">❌ 传统流水账标题对比</button>
      </div>
      <div>
        <div style="font-size:14.5px;font-weight:700;color:\${isAct?'var(--c-ink)':'var(--c-muted)'};">
          \${isAct ? '华东区增长 24%，拉动整体 Q4 营收超额 12% 达成' : '2026 年 Q4 各大区销售额统计图表'}
        </div>
        <div style="font-size:11.5px;color:var(--c-muted);margin-top:2px;">口径：含税签约合同额 · 单位：万元 · 周期：2026.10–12</div>
      </div>
      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:10px;">
        <div style="padding:14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:flex-end;gap:8px;height:96px;">
          \${[92,58,52,34].map((h,i)=>\`<div style="flex:1;height:\${h}%;border-radius:4px 4px 0 0;background:\${i===0?'var(--c-primary)':'var(--c-border)'};"></div>\`).join('')}
        </div>
        <div style="padding:10px 12px;border-radius:var(--r-btn);background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));border-left:3px solid var(--c-primary);font-size:11.5px;line-height:1.55;">
          <div><strong>现象：</strong>华东单区占比升至 46%</div>
          <div><strong>归因：</strong>金融大客续约率 +9%</div>
          <div><strong>建议：</strong>将华东方案复制到华南</div>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'bi-typo-cjk-scale') {
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <span style="font-size:11.5px;color:var(--c-muted);font-weight:600;">中英数混排对比：</span>
        <div style="display:flex;gap:4px;">
          <button class="btn btn-xs \${ui.typoGood?'primary':''}" onclick="ui.typoGood=true;renderGrid()">✅ 专业中英数规范</button>
          <button class="btn btn-xs \${!ui.typoGood?'primary':''}" onclick="ui.typoGood=false;renderGrid()">❌ 常见不规范排版</button>
        </div>
      </div>
      \${ui.typoGood ? \`
        <div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:baseline;justify-content:space-between;"><span style="font-size:20px;font-weight:800;line-height:1.2;">H2 大章标题 21px</span><span class="num" style="font-size:11px;color:var(--c-muted);">700 · LH 1.3</span></div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;"><span style="font-size:15px;font-weight:700;">H3 图表结论标题 16px</span><span class="num" style="font-size:11px;color:var(--c-muted);">600 · LH 1.4</span></div>
          <div style="font-size:13.5px;line-height:1.72;color:var(--c-ink);">正文 14px（行高 1.7）：2026 Q4 华东区净营收达 <strong class="num"><span style="font-size:11px;opacity:.6;">¥</span> 1,284.5 <span style="font-size:11px;opacity:.6;">万</span></strong>，同比增长 <strong class="num" style="color:\${pos};">+24.6%</strong>。</div>
          <div style="font-size:11.5px;color:var(--c-muted);">Meta 注释 12px：西文优先字体栈 · 中英数字留空隙 · 单位降权 · tabular-nums</div>
        </div>
      \` : \`
        <div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px dashed var(--c-danger);font-size:13px;line-height:1.25;color:var(--c-muted);">
          <div style="font-style:italic;margin-bottom:4px;">❌反例：2026Q4华东区净营收达¥1284.5万，同比增长24.6%，行距太挤、中英文黏连、中文斜体锯齿、前后单位与主数字同大抢眼、注释小到9px看不清。</div>
        </div>
      \`}
    </div>\`;
  }

  if (id === 'bi-highlight-anomaly') {
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <!-- 4-level report text highlighting -->
      <div style="font-size:12.5px;line-height:1.8;color:var(--c-muted);">
        <div style="font-size:11px;font-weight:700;color:var(--c-ink);margin-bottom:4px;">报告内 4 级强调：</div>
        本季 <strong style="color:var(--c-ink);">L1 加粗关键词</strong> 保持稳健，其中
        <mark style="background:color-mix(in srgb,var(--c-warning) 24%,transparent);color:var(--c-ink);padding:1px 5px;border-radius:4px;font-weight:700;">L2 荧光笔高亮核心结论（每屏≤3处）</mark>，
        同时 <span style="color:var(--c-ink);font-weight:600;border-bottom:2.5px solid var(--c-primary);padding-bottom:1px;">L3 彩色粗下划线观点句</span> 建议重点推进。
        <div style="margin-top:6px;padding:6px 10px;border-left:3px solid var(--c-primary);background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));color:var(--c-ink);border-radius:0 6px 6px 0;font-size:12px;">
          <strong>L4 左竖线结论框：</strong>整段核心洞察独立成块，一眼聚焦。
        </div>
      </div>

      <!-- 4-level numeric anomaly alerts -->
      <div>
        <div style="font-size:11px;font-weight:700;color:var(--c-ink);margin-bottom:6px;">数字异常 4 级视觉提醒：</div>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;font-size:11.5px;">
          <div style="padding:7px 9px;border-radius:6px;position:relative;background:color-mix(in srgb,var(--c-warning) 11%,var(--c-surface));border:1px solid color-mix(in srgb,var(--c-warning) 30%,transparent);">
            <span style="position:absolute;top:5px;right:6px;width:6px;height:6px;border-radius:50%;background:var(--c-warning);"></span>
            <div style="color:var(--c-muted);">① 轻度关注（淡黄底+角点）</div>
            <strong class="num">84.2%（逼近 85% 线）</strong>
          </div>
          <div style="padding:7px 9px;border-radius:6px;background:var(--c-canvas);border:1px solid var(--c-border);display:flex;justify-content:space-between;align-items:center;">
            <span style="color:var(--c-muted);">② 中度预警</span>
            <span class="num" style="padding:2px 7px;border-radius:99px;font-weight:700;background:color-mix(in srgb,\${neg} 14%,var(--c-surface));color:\${neg};">↓ -8.4% 预警</span>
          </div>
          <div style="padding:7px 9px;border-radius:6px;background:color-mix(in srgb,var(--c-danger) 10%,var(--c-surface));border:1px solid var(--c-danger);color:var(--c-danger);font-weight:700;">
            <div>③ 严重超标（图标+阈值）</div>
            <span class="num">⚠ 3.85%（超红线 &gt;2.0%）</span>
          </div>
          <div style="padding:7px 9px;border-radius:6px;background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;">
            <span style="display:inline-flex;align-items:center;gap:6px;font-weight:700;color:var(--c-danger);">
              <span style="width:8px;height:8px;border-radius:50%;background:var(--c-danger);animation:p0Pulse 1.6s infinite;"></span>④ 实时 P0
            </span>
            <strong class="num" style="color:var(--c-danger);">延迟 820ms</strong>
          </div>
        </div>
      </div>
    </div>\`;
  }

  // --- 5. Governance & Number Rules ---
  if (id === 'bi-global-filter-freshness') {
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <div style="display:inline-flex;background:var(--c-surface-2);padding:2px;border-radius:6px;gap:2px;">
            \${[['day','日'],['week','周'],['month','月'],['quarter','季']].map(([k,l])=>\`<button class="btn btn-xs" style="border:none;background:\${ui.biGrain===k?'var(--c-primary)':'transparent'};color:\${ui.biGrain===k?'var(--c-on-primary)':'var(--c-muted)'};" onclick="ui.biGrain='\${k}';renderGrid()">\${l}</button>\`).join('')}
          </div>
          <button class="btn btn-xs \${ui.biCompare?'picked':''}" onclick="ui.biCompare=!ui.biCompare;renderGrid()">\${ui.biCompare?'✓ ':''}对比上期(环比)</button>
        </div>
        <div style="display:flex;align-items:center;gap:6px;font-size:11.5px;">
          <span style="color:var(--c-success);font-weight:600;">● T+1 更新 01:00</span>
          <button class="btn btn-xs" onclick="ui.biShowFormula=!ui.biShowFormula;renderGrid()">? 口径说明</button>
          <button class="btn btn-xs primary" onclick="showToast('触发导出 PDF / Excel')">导出</button>
        </div>
      </div>
      \${ui.biShowFormula ? \`<div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:12px;color:var(--c-muted);line-height:1.55;">
        <strong>净营收 MRR 口径：</strong>统计周期内已激活订阅合同月均摊金额 − 退款与折扣让利（不含一次性实施费）；数据每日凌晨 01:00 由数仓 T+1 同步。
      </div>\` : '<div style="font-size:11.5px;color:var(--c-muted);">点击右上角「? 口径说明」可展开查看指标计算公式，提升报告可信度。</div>'}
    </div>\`;
  }

  if (id === 'bi-compare-period-picker') {
    const benches = {
      none:   { label: '无对比', baseTitle: '', baseVal: '', delta: '', good: true },
      pop:    { label: '环比上季 (PoP)', baseTitle: '2026 Q3', baseVal: '¥1,180 万', delta: '+18.6%', good: true },
      yoy:    { label: '同比去年 (YoY)', baseTitle: '2025 Q4', baseVal: '¥1,060 万', delta: '+32.1%', good: true },
      budget: { label: '对比预算 (Target)', baseTitle: 'Q4 预算目标', baseVal: '¥1,250 万', delta: '+12.0% 超额', good: true },
    };
    const b = benches[ui.cmpBench];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
        <span class="pill">主周期：2026 Q4</span>
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          \${Object.entries(benches).map(([k,v])=>\`<button class="btn btn-xs \${ui.cmpBench===k?'primary':''}" onclick="ui.cmpBench='\${k}';renderGrid()">\${v.label}</button>\`).join('')}
        </div>
      </div>
      <div style="padding:12px 14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <div style="font-size:11.5px;color:var(--c-muted);">Q4 净签约总额</div>
          <div class="num" style="font-size:24px;font-weight:800;margin-top:2px;">¥1,400 万</div>
        </div>
        \${ui.cmpBench !== 'none' ? \`
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="text-align:right;">
              <div style="font-size:11px;color:var(--c-muted);">\${b.baseTitle}</div>
              <div class="num" style="font-size:14px;font-weight:700;">\${b.baseVal}</div>
            </div>
            <span class="num" style="padding:5px 10px;border-radius:99px;font-size:12.5px;font-weight:700;background:color-mix(in srgb,\${pos} 14%,var(--c-surface));color:\${pos};">\${b.delta}</span>
          </div>
        \` : '<span style="font-size:12px;color:var(--c-muted);">当前为纯实绩模式（点击上方切换环比/同比/预算对比）</span>'}
      </div>
    </div>\`;
  }

  if (id === 'bi-metric-glossary') {
    const items = [
      { name: '净毛利率 (Net Margin)', formula: '(确认净营收 − 直接云/实施成本) ÷ 确认净营收', scope: '包含：订阅+API；排除：一次性硬件代采与研发摊销', src: 'dws_fin_margin_d · T+1' },
      { name: '净金额留存率 (NDR)', formula: '(期初ARR + 增购 − 降配 − 流失) ÷ 期初ARR', scope: '仅统计满 12 个月的企业版签约客户群组', src: 'dws_crm_ndr_m · 月更' },
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:8px;">
      \${items.map(it=>\`<div style="padding:10px 12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;">
          <strong>\${it.name}</strong>
          <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);background:var(--c-surface);padding:2px 6px;border-radius:4px;border:1px solid var(--c-border);">\${it.src}</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--c-primary);margin-bottom:4px;">公式：\${it.formula}</div>
        <div style="font-size:11.5px;color:var(--c-muted);">边界：\${it.scope}</div>
      </div>\`).join('')}
    </div>\`;
  }

  if (id === 'bi-data-states') {
    const st = ui.dataState;
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        \${[['skeleton','① 加载骨架屏'],['empty','② 筛无结果空态'],['stale','③ 数据延迟警告'],['masked','④ 无权限脱敏']].map(([k,l])=>\`<button class="btn btn-xs \${st===k?'primary':''}" onclick="ui.dataState='\${k}';renderGrid()">\${l}</button>\`).join('')}
      </div>
      \${st === 'skeleton' ? \`
        <div style="padding:12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;flex-direction:column;gap:8px;">
          <div style="height:14px;width:36%;background:var(--c-border);border-radius:4px;"></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            <div style="height:54px;background:var(--c-surface-2);border-radius:6px;"></div>
            <div style="height:54px;background:var(--c-surface-2);border-radius:6px;"></div>
            <div style="height:54px;background:var(--c-surface-2);border-radius:6px;"></div>
          </div>
          <div style="font-size:11px;color:var(--c-muted);">等高占位骨架屏，避免图表加载前后页面剧烈跳动</div>
        </div>
      \` : st === 'empty' ? \`
        <div style="padding:20px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px dashed var(--c-border);text-align:center;">
          <div style="font-size:13px;font-weight:700;margin-bottom:4px;">当前筛选条件下暂无匹配数据</div>
          <div style="font-size:11.5px;color:var(--c-muted);margin-bottom:10px;">已选条件：华北大区 + 仅看逾期单（0 条记录）</div>
          <button class="btn btn-xs primary" onclick="showToast('已一键重置全部筛选条件')">一键重置筛选</button>
        </div>
      \` : st === 'stale' ? \`
        <div style="padding:12px 14px;border-radius:var(--r-btn);background:color-mix(in srgb,var(--c-warning) 14%,var(--c-surface));border:1px solid color-mix(in srgb,var(--c-warning) 40%,transparent);font-size:12px;line-height:1.5;">
          <strong style="color:var(--c-warning);">⚠ 数据时效预警（Stale Data）：</strong>底层数仓表 <code>dws_orders</code> 仍在重跑中，当前展示为昨日 01:00 快照（延迟 3 小时），请勿用于今日实时结算。
        </div>
      \` : \`
        <div style="padding:12px 14px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;">
          <div>
            <div style="color:var(--c-muted);">华东大区净毛利额（受限字段）</div>
            <div class="num" style="font-size:18px;font-weight:700;letter-spacing:0.15em;margin-top:3px;">¥ ****</div>
          </div>
          <button class="btn btn-xs primary" onclick="showToast('已发起财务数据权限申请')">🔒 申请查看权限</button>
        </div>
      \`}
    </div>\`;
  }

  // bi-ibcs-number-rules
  return \`<div class="demo-box" style="padding:0;overflow:hidden;">
    <table style="width:100%;border-collapse:collapse;font-size:12px;">
      <thead><tr style="background:var(--c-surface-2);color:var(--c-muted);text-align:left;"><th style="padding:8px 10px;">规范维度</th><th style="padding:8px 10px;">❌ 常见不规范写法</th><th style="padding:8px 10px;">✅ IBCS 专业标准</th></tr></thead>
      <tbody>
        <tr style="border-top:1px solid var(--c-border);"><td style="padding:8px 10px;font-weight:600;">千分位与对齐</td><td style="padding:8px 10px;color:var(--c-danger);">1284500（左对齐）</td><td style="padding:8px 10px;color:var(--c-success);font-weight:700;" class="num">1,284,500（右对齐等宽）</td></tr>
        <tr style="border-top:1px solid var(--c-border);"><td style="padding:8px 10px;font-weight:600;">单位与小数位</td><td style="padding:8px 10px;color:var(--c-danger);">12万 / 85000元 / 18.432%</td><td style="padding:8px 10px;color:var(--c-success);font-weight:700;" class="num">表头标“万元” · 12.0 / 8.5 / +18.4%</td></tr>
        <tr style="border-top:1px solid var(--c-border);"><td style="padding:8px 10px;font-weight:600;">空值 / 缺失值</td><td style="padding:8px 10px;color:var(--c-danger);">0 / null / NaN</td><td style="padding:8px 10px;color:var(--c-success);font-weight:700;" class="num">—（明确区分缺失与零值）</td></tr>
      </tbody>
    </table>
  </div>\`;
}

function setHmPrimary(k) {
  ui.hmPrimary = k;
  ui.hmOverlays = ui.hmOverlays.filter(x => x !== k);
  renderGrid();
}
function toggleHmOverlay(k) {
  if (ui.hmOverlays.includes(k)) {
    ui.hmOverlays = ui.hmOverlays.filter(x => x !== k);
  } else {
    if (ui.hmOverlays.length >= 2) {
      showToast('为防热力格拥挤，最多叠加 2 个副指标（共 3 项）；其余点击格子看详情');
      ui.hmOverlays.shift();
    }
    ui.hmOverlays.push(k);
  }
  renderGrid();
}

function renderCatBar() {
  document.getElementById('catBar').innerHTML = CATEGORIES.map(c =>
    \`<button class="cat-chip \${ui.cat===c.id?'active':''}" onclick="ui.cat='\${c.id}';renderCatBar();renderGrid()">\${c.label}</button>\`
  ).join('');
}

function renderGrid() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const fpBar = document.getElementById('fontPlaygroundBar');
  if (fpBar) fpBar.style.display = (ui.cat === 'fonts' || q.includes('字') || q.includes('font')) ? 'flex' : 'none';
  const list = PATTERNS.filter(p => {
    if (ui.cat !== 'all' && p.category !== ui.cat) return false;
    if (q && !(p.id + ' ' + p.name + ' ' + p.enName + ' ' + p.whenToUse + ' ' + p.specs.join(' ')).toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById('grid').innerHTML = list.map(p => {
    const isPicked = ui.picked.includes(p.id);
    return \`<article class="card \${isPicked?'picked':''}">
      <div class="card-head">
        <div class="title-row">
          <h3 class="card-title">\${p.name}</h3>
          <span class="id-badge" title="点击复制固定 BI 规范 ID" onclick="copyText('\${p.id}','已复制 BI 规范 ID: \${p.id}')">ID: \${p.id}</span>
        </div>
        <div class="card-en">\${p.enName} · \${p.categoryZh}</div>
        <p class="card-when"><strong>适用场景：</strong>\${p.whenToUse}</p>
      </div>

      <div class="demo-stage">\${renderDemo(p.id)}</div>

      <div class="card-foot">
        <ul class="spec-list">\${p.specs.map(s => \`<li>\${s}</li>\`).join('')}</ul>
        <div class="card-actions">
          <button class="btn primary" onclick="copySingle('\${p.id}')">复制 Skill 指令</button>
          <button class="btn" onclick="copyFullBlueprint('\${p.id}')" title="直接复制含参考代码的完整 Skill 文档，免联网也能高保真复刻">复制完整蓝图</button>
          <button class="btn \${isPicked?'picked':''}" onclick="togglePick('\${p.id}')">\${isPicked?'✓ 已选':'+ 打包'}</button>
        </div>
      </div>
    </article>\`;
  }).join('');
}

document.getElementById('skinSelect').innerHTML = SKINS.map(s => \`<option value="\${s.id}">\${s.name}</option>\`).join('');
try {
  const saved = localStorage.getItem('mdh_skin_id');
  if (saved && SKINS.some(s => s.id === saved)) {
    document.getElementById('skinSelect').value = saved;
    applySkin(saved, true);
  }
} catch {}
document.getElementById('refGrid').innerHTML = REFS.map(r => \`
  <a class="ref-card" href="\${r.url}" target="_blank" rel="noopener noreferrer">
    <div style="font-weight:700;font-size:13.5px;display:flex;justify-content:space-between;"><span>\${r.name}</span><span>↗</span></div>
    <div style="font-family:var(--font-mono);font-size:11px;color:var(--c-primary);margin:3px 0 5px;">\${r.repo}</div>
    <div style="font-size:12px;color:var(--c-muted);line-height:1.45;">\${r.focus}</div>
  </a>
\`).join('');
renderCatBar();
renderGrid();
</script>
</body>
</html>`;

fs.writeFileSync(OUT_BI_HTML, html, 'utf-8');
console.log(`Generated ${OUT_BI_JSON} (${(Buffer.byteLength(JSON.stringify(biJson), 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Generated ${OUT_BI_HTML} (${(Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`BI patterns: ${PATTERNS.length}, Skins loaded: ${SKIN_PRESETS.length}`);
