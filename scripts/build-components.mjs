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
const OUT_COMP_JSON = path.join(REPO_ROOT, 'components.json');
const OUT_COMP_HTML = path.join(REPO_ROOT, 'components.html');

const CATEGORIES = [
  { id: 'all', label: '全部组件 (45)' },
  { id: 'table', label: '表格展示方式 (16)' },
  { id: 'kpi', label: 'KPI 指标卡 (5)' },
  { id: 'layout-nav', label: '页面宽度与导航 (5)' },
  { id: 'overlay', label: '弹窗与浮层交互 (2)' },
  { id: 'section-divider', label: '页面章节分隔 (5)' },
  { id: 'hierarchy', label: '树状与层级结构' },
  { id: 'detail-form', label: '明细表与复杂表单' },
  { id: 'choice', label: '开关、多选与单选' },
  { id: 'dropdown', label: '下拉框与富输入' },
  { id: 'validation', label: '校验与字段规范' },
];

const GITHUB_REFS = [
  { name: 'GitHub Primer Forms', repo: 'primer/design', url: 'https://github.com/primer/design', focus: '表单字段解剖（Label / Caption / Validation / Required 标记与无障碍规范）' },
  { name: 'IBM Carbon Design System', repo: 'carbon-design-system/carbon', url: 'https://github.com/carbon-design-system/carbon', focus: '高密度企业级表单、数据表格、树形视图与多级筛选规范' },
  { name: 'Ant Design & ProComponents', repo: 'ant-design/ant-design', url: 'https://github.com/ant-design/ant-design', focus: '中后台最全的 Tree / Cascader / EditableTable / FormList / Transfer 规范' },
  { name: 'TanStack Table', repo: 'TanStack/table', url: 'https://github.com/TanStack/table', focus: '树形展开行（Sub-rows）、主从表展开（Master-Detail）与行内编辑状态模型' },
  { name: 'AG Grid', repo: 'ag-grid/ag-grid', url: 'https://github.com/ag-grid/ag-grid', focus: '企业级 Master-Detail 嵌套明细表、Tree Data 与单元格编辑标准' },
  { name: 'Atlassian Design System', repo: 'atlassian/atlaskit-mk-2', url: 'https://github.com/atlassian/atlaskit-mk-2', focus: '行内编辑（Inline Edit）、复杂筛选器与表单校验反馈模式' },
];

const COMPONENTS = [
  {
    id: 'tree-view',
    name: '树状结构（可勾选 / 折叠）',
    enName: 'Checkable Tree View',
    category: 'hierarchy',
    categoryZh: '树状与层级结构',
    whenToUse: '展示有明确上下级隶属关系的数据，如组织部门架构、菜单权限分配、文件夹目录。',
    specs: [
      '每个父节点左侧带展开/折叠箭头（▸/▾），子节点按层级缩进 20px 并配竖向引导线。',
      '支持三态复选框（未选 / 半选 indeterminate "-" / 全选），勾选父节点自动级联全选子节点。',
      '节点右侧可显示子节点数量统计徽章，顶部建议配关键词过滤输入框。',
    ],
    promptSnippet: '【组件：树状结构（ID: tree-view / Checkable Tree View）】需要支持节点展开/折叠箭头、层级缩进引导线、父子三态级联勾选（全选/半选/未选）以及节点数量徽章。',
  },
  {
    id: 'cascader',
    name: '多级联动层级选择',
    enName: 'Cascader / Multi-Column Hierarchy',
    category: 'hierarchy',
    categoryZh: '树状与层级结构',
    whenToUse: '从固定多级分类中逐层向下精确选定一项，如省/市/区地址、商品一级/二级/三级类目、部门/小组。',
    specs: [
      '横向分列逐级展开（第1列 → 第2列 → 第3列），选中父项高亮并立即切换右侧子列内容。',
      '选中末级后在输入框回显完整层级路径（如 华东 / 浙江省 / 杭州市），支持一键清空。',
      '相比整棵树展开，更节省纵向空间，适合表单内的紧凑层级选择。',
    ],
    promptSnippet: '【组件：多级联动层级选择器（ID: cascader / Cascader）】需要横向多列逐级联动展开，选中父级自动刷新下一级列表，并在顶部回显用 "/" 分隔的完整层级路径。',
  },
  {
    id: 'tree-table',
    name: '树形展开表格',
    enName: 'Tree Data Table',
    category: 'hierarchy',
    tags: ['table'],
    categoryZh: '表格 · 树状与层级',
    whenToUse: '既要展示树状层级，又要对每一层对比金额、进度、负责人等多列数据（如 WBS 项目计划、预算科目拆分、BOM 物料清单）。',
    specs: [
      '第一列为树形主列：父行带展开/折叠按钮，子行相对父行缩进并显示层级连接符。',
      '父行展示子项的聚合汇总值（如总预算、平均完成率），数值列统一右对齐并使用等宽数字（tabular-nums）。',
      '支持全部展开 / 全部折叠快捷控制按钮。',
    ],
    promptSnippet: '【组件：树形展开表格（ID: tree-table / Tree Data Table）】第一列支持父子行折叠展开与层级缩进，父行自动汇总子行数值，金额/百分比列右对齐并使用 tabular-nums 等宽数字。',
  },
  {
    id: 'breadcrumb-stepper',
    name: '层级面包屑 & 分步进度条',
    enName: 'Breadcrumb & Stepper',
    category: 'hierarchy',
    categoryZh: '树状与层级结构',
    whenToUse: '面包屑用于标识当前页面在系统层级中的位置；分步进度条用于把超长表单拆成 3~5 个清晰步骤（如入驻申请、创建审批流）。',
    specs: [
      '面包屑层级间用 "/" 或 "›" 分隔，历史层级可点击返回，当前末级加粗不可点。',
      '步骤条区分三种状态：已完成（带 ✓ 图标）、进行中（主色高亮圆标）、未开始（浅灰编号）。',
      '支持横向步骤条，底部配“上一步 / 下一步 / 提交”明确动作区。',
    ],
    promptSnippet: '【组件：层级面包屑与分步表单进度条（ID: breadcrumb-stepper）】顶部提供可返回上级路径的面包屑导航；多步流程使用横向 Stepper，清晰区分已完成(✓)、进行中(主色高亮)、未开始三种状态。',
  },
  {
    id: 'master-detail-editable',
    name: '主从明细表（可编辑子表）',
    enName: 'Master-Detail Editable Table',
    category: 'detail-form',
    tags: ['table'],
    categoryZh: '表格 · 明细表与表单',
    whenToUse: '一张主单下挂多条动态明细行：采购申请单、费用报销单、销售订单、入库单等最核心的企业单据结构。',
    specs: [
      '上部为「主表信息区」（2~3 列网格：单号、申请人、日期、币种）；下部为「明细表区域」。',
      '明细行支持行内直接编辑（品名、数量、单价），修改数值实时自动计算该行“小计”与表底“合计总额”。',
      '每行末尾配删除图标按钮，表底提供虚线全宽「+ 添加一行明细」按钮。',
    ],
    promptSnippet: '【组件：主从可编辑明细表（ID: master-detail-editable / Master-Detail Form Table）】上方为多列主表基础信息，下方为动态可编辑子表：支持行内输入、实时自动算行小计与底部总计、单行删除以及“+ 添加一行”新增明细。',
  },
  {
    id: 'expandable-subtable',
    name: '展开式主从子表',
    enName: 'Expandable Row Master-Detail',
    category: 'detail-form',
    tags: ['table'],
    categoryZh: '表格 · 明细表与表单',
    whenToUse: '主列表展示汇总订单/批次，点击某行展开查看其内部包含的多个商品/子任务明细，无需跳转新页面。',
    specs: [
      '主表行首设展开触发按钮（▸/▾），展开后在当前行正下方插入浅色背景的嵌套子表区域。',
      '嵌套子表使用柔和内边距和细边框与主表视觉区分，避免视觉混乱。',
      '允许单行展开或同时展开多行进行对比。',
    ],
    promptSnippet: '【组件：展开式主从子表（ID: expandable-subtable / Expandable Master-Detail）】主表每行左侧提供展开图标，点击后在行内平滑展开浅色缩进的嵌套明细子表，展示该主单下的关联子记录。',
  },
  {
    id: 'form-layout-variants',
    name: '表单排版布局模式',
    enName: 'Form Layout Patterns',
    category: 'detail-form',
    categoryZh: '明细表与复杂表单',
    whenToUse: '决定整张表单的阅读节奏：简单登录/新建用单列垂直；中后台复杂编辑用双列分组网格；侧边快速编辑用抽屉表单。',
    specs: [
      '顶部标签（Top-aligned）：扫码最快、适配移动端与不同字长标签，最推荐。',
      '双列分组网格（2-Column Sectioned）：用清晰的分组标题+分割线将 10+ 字段归类，降低压迫感。',
      '操作栏（提交/取消）固定在表单底部或右侧对齐，主按钮与次按钮层级分明。',
    ],
    promptSnippet: '【组件：表单排版结构（ID: form-layout-variants）】采用顶部标签（Top-aligned Label）搭配双列分组卡片布局，不同业务区块用分组标题隔离，底部固定对齐“保存/取消”操作栏。',
  },
  {
    id: 'transfer-list',
    name: '左右穿梭框',
    enName: 'Transfer Dual-List',
    category: 'detail-form',
    categoryZh: '明细表与复杂表单',
    whenToUse: '从较长的候选池中挑选多项并直观看到“已选集合”，如给角色分配成员、自定义表格显示列、配置审批人。',
    specs: [
      '左右两个等高列表面板（待选项 / 已选项），顶部均带全选复选框、数量统计（如 2/6）和搜索框。',
      '中间放向右移入（→）与向左移出（←）操作按钮，无勾选项时按钮自动置灰禁用。',
    ],
    promptSnippet: '【组件：左右穿梭框（ID: transfer-list / Transfer）】左右双面板展示“待选列表”与“已选列表”，各带数量统计与全选框，中间用移入/移出按钮控制项在两栏间流转。',
  },
  {
    id: 'toggle-switch',
    name: '开关按钮',
    enName: 'Toggle Switch',
    category: 'choice',
    categoryZh: '开关、多选与单选',
    whenToUse: '控制某个功能的开启/关闭，且**点击后立即生效**（如开启消息通知、启用自动备份、深色模式）。',
    specs: [
      '胶囊轨道 + 圆形滑块，开启态使用品牌主色，关闭态使用中性灰，滑块平滑位移动画。',
      '配套清晰的功能名称与一句辅助说明文字；注意：需要点“保存”才生效的表单项更适合用复选框而非开关。',
      '需提供开启、关闭、禁用三种视觉态。',
    ],
    promptSnippet: '【组件：开关按钮（ID: toggle-switch / Toggle Switch）】用于即时生效的布尔开关，胶囊轨道+平滑圆形滑块，主色表示开启态，左侧配功能标题与简短说明文字，包含禁用态样式。',
  },
  {
    id: 'checkbox-group',
    name: '多选框组（含全选 / 半选）',
    enName: 'Checkbox Group & Indeterminate',
    category: 'choice',
    categoryZh: '开关、多选与单选',
    whenToUse: '从一组独立选项中勾选 0 个、1 个或多个（如通知渠道选择、导出字段勾选、筛选条件多选）。',
    specs: [
      '顶部可设「全选」主复选框，部分选中时主框自动显示半选短横线（−），全选时显示对勾（✓）。',
      '整个选项标签文字区域均可点击勾选（不要只让用户点 16px 小方框），支持横排或竖排带说明。',
    ],
    promptSnippet: '【组件：多选框组（ID: checkbox-group / Checkbox Group）】支持顶部“全选”三态联动（全选✓ / 半选− / 未选），整行标签可点击，选中态使用品牌主色填充。',
  },
  {
    id: 'radio-variants',
    name: '单选框 & 卡片式单选',
    enName: 'Radio / Segmented / Radio Card',
    category: 'choice',
    categoryZh: '开关、多选与单选',
    whenToUse: '多选一互斥场景：选项少且短用分段按钮；需要解释每个选项差异（如套餐、计费方式、发布策略）强烈推荐「卡片式单选」。',
    specs: [
      '基础单选（Radio）：经典圆环+实心圆点，适合 2~5 个短选项。',
      '卡片式单选（Radio Card）：每项是独立卡片（含标题、说明、价格/标签），选中时主色描边 + 淡色高亮背景 + 右上角选中标识。',
      '分段控制器（Segmented）：紧凑横向互斥切换，适合视图或模式切换。',
    ],
    promptSnippet: '【组件：卡片式单选与单选组（ID: radio-variants / Radio Cards）】互斥单选场景提供带标题与说明的卡片式单选（选中态主色边框+淡色底+对勾标记），以及紧凑型分段切换器。',
  },
  {
    id: 'select-single-search',
    name: '可搜索单选下拉框',
    enName: 'Searchable Single Select',
    category: 'dropdown',
    categoryZh: '下拉框与富输入',
    whenToUse: '选项数量大于 6 个的单选场景（如选择国家、客户、负责人、模型名称），避免用单选框占满页面。',
    specs: [
      '触发框右侧带旋转下拉箭头与悬停清空（×）按钮。',
      '展开面板顶部内置搜索框实时过滤，支持选项分组标题，已选项高亮并带右侧对勾（✓）。',
      '无匹配结果时显示友好空状态提示。',
    ],
    promptSnippet: '【组件：可搜索单选下拉框（ID: select-single-search / Searchable Select）】点击展开带顶部搜索输入框与分组标题的下拉面板，支持关键词实时过滤、已选项对勾高亮与一键清空。',
  },
  {
    id: 'select-multi-tags',
    name: '多选标签下拉框',
    enName: 'Multi-Select Tag Combobox',
    category: 'dropdown',
    categoryZh: '下拉框与富输入',
    whenToUse: '从较多候选项中选择多项（如技能标签、协作人员、关联业务线），同时保持输入框紧凑整洁。',
    specs: [
      '已选项目以带关闭按钮（×）的胶囊 Tag 展示在输入框内部，超出时自动换行或折叠为 "+N"。',
      '下拉列表中每项带复选状态勾选，点击直接增删，不会误关面板，右侧可一键清空全部。',
    ],
    promptSnippet: '【组件：多选标签下拉框（ID: select-multi-tags / Multi-Select Combobox）】输入框内以可点击 "×" 移除的 Tag 胶囊展示已选项，展开面板支持关键词搜索与连续多选勾选。',
  },
  {
    id: 'tree-select',
    name: '树形下拉选择器',
    enName: 'TreeSelect Dropdown',
    category: 'dropdown',
    categoryZh: '下拉框与富输入',
    whenToUse: '表单字段需要选择树状结构中的节点（如“所属部门”、“上级分类”、“目录位置”），又不想在表单里直接占一大块区域。',
    specs: [
      '收起时外观与标准下拉框完全一致；点开后下拉面板内部呈现可展开/折叠的树状目录。',
      '支持面板内快速搜索定位节点，选中后在输入框展示节点名或完整父子路径。',
    ],
    promptSnippet: '【组件：树形下拉选择器（ID: tree-select / TreeSelect）】结合下拉框的紧凑外观与树状目录结构，展开面板内可折叠/展开层级节点并选中回显到表单输入框。',
  },
  {
    id: 'date-number-slider',
    name: '日期区间、步进器与滑块',
    enName: 'Date Range / Stepper / Slider',
    category: 'dropdown',
    categoryZh: '下拉框与富输入',
    whenToUse: '精确录入数值、起止时间段或比例阈值（如报表时间范围、采购数量、折扣百分比、并发上限）。',
    specs: [
      '日期区间：内置快捷预设胶囊（近 7 天 / 近 30 天 / 本季度）+ 起止日期双框。',
      '数字步进器（Stepper）：左右 − / + 按钮 + 居中可手输等宽数字，到达极值自动禁用按钮。',
      '范围滑块（Slider）：轨道填充主色并实时同步显示精确数值徽章。',
    ],
    promptSnippet: '【组件：日期区间 / 数字步进器 / 范围滑块（ID: date-number-slider）】提供带“近7天/近30天”快捷预设的起止日期选择、带加减按钮的数字步进器，以及实时回显数值的滑动条。',
  },
  {
    id: 'form-validation-states',
    name: '表单字段与校验反馈规范',
    enName: 'Form Control Anatomy & Validation',
    category: 'validation',
    categoryZh: '校验与字段规范',
    whenToUse: '所有表单通用的专业底座规范（源自 GitHub Primer / IBM Carbon），确保用户填表不困惑、报错能立刻改对。',
    specs: [
      '永远保留独立 Label 标签，不要用会消失的 placeholder 替代标签；必填项用红色 * 明确标记。',
      '正常提示（Helper Caption）与校验错误（Error Message）统一紧贴输入框正下方，错误态用红色边框+图标+具体修正建议。',
      '明确区分「禁用态 Disabled（不可提交、灰显）」与「只读态 Read-only（可复制、清晰可读）」。',
    ],
    promptSnippet: '【组件：专业表单字段与校验规范（ID: form-validation-states）】遵循 Primer/Carbon 规范：独立清晰 Label（不用 placeholder 替代）、红色必填 * 标记、聚焦高亮、错误态红框+底部具体修正文案，以及明确的禁用态与只读态区分。',
  },
  {
    id: 'table-density-zebra',
    name: '密度切换 & 斑马纹 / 边框表格',
    enName: 'Density & Zebra Striping Table',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '不同角色对信息密度偏好不同（财务/运维喜欢紧凑多看行，管理层喜欢宽松易读），给用户自己切密度 + 斑马纹辅助横向对齐。',
    specs: [
      '提供三档行高密度：紧凑 Compact（32px）、标准 Default（44px）、宽松 Comfortable（56px）。',
      '支持一键开启/关闭隔行斑马纹（Zebra Striping）与纵向网格线（Bordered），宽表横向扫视不串行。',
      '悬停行柔和背景高亮，数字列统一右对齐且开启 tabular-nums。',
    ],
    promptSnippet: '【表格样式：密度切换与斑马纹表格（ID: table-density-zebra）】表头工具栏提供紧凑/标准/宽松三档行高切换、斑马纹开关与纵向边框开关，数字列右对齐并使用 tabular-nums 等宽字体。',
  },
  {
    id: 'table-grouped-summary',
    name: '分组折叠 & 小计/总计汇总表',
    enName: 'Grouped & Aggregated Summary Table',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '按大区、部门、状态或客户维度分组查看明细，并需要在每组顶部看到该组小计、表底看到全局总计（常见于销售报表、财务台账）。',
    specs: [
      '每个分组拥有独立折叠标题行（含分组名、条数徽章、该组聚合小计金额），点击可展开/收起组内明细。',
      '表格最底部固定高亮「总计行（Grand Total）」，使用加粗双细线顶边框与其他行区分。',
    ],
    promptSnippet: '【表格样式：分组折叠汇总表（ID: table-grouped-summary）】按业务维度分组展示，每组配可折叠的分组小计行（显示条数与分组汇总金额），表底配加粗高亮的全局总计行（Grand Total）。',
  },
  {
    id: 'table-frozen-columns',
    name: '冻结首列 / 尾列横向滚动宽表',
    enName: 'Frozen / Pinned Columns Wide Table',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '字段超过 8~15 列的宽表（如 ERP 订单、CRM 客户池、薪资明细），横向滚动看右侧字段时，最左侧名称和最右侧操作列始终固定不动。',
    specs: [
      '使用 CSS sticky 冻结首列（左侧）与操作列（右侧），并在冻结边界添加柔和投影区分滚动层。',
      '中间业务列可自由横向滑动，确保任何位置都能明确知道当前是哪条记录并直接点击操作。',
    ],
    promptSnippet: '【表格样式：冻结首尾列横向滚动宽表（ID: table-frozen-columns）】支持多列宽表横向滚动，最左侧标识列与最右侧操作列保持 sticky 吸边冻结并带柔和边界阴影。',
  },
  {
    id: 'table-multi-header',
    name: '多级复合表头报表（4 种设计风格）',
    enName: 'Multi-Level Grouped Header Table (4 Styles)',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '对比多个时间周期或指标大类（如 Q3 实际 vs Q4 预测），现提供 4 种专业表头风格实时切换：经典财务网格、现代彩色下划线、浅色块间隙分组、IBCS/麦肯锡无竖线风。',
    specs: [
      '经典财务网格风：双层浅灰底 + 完整横纵细框线，严谨对账首选。',
      '现代彩色下划线风：取消竖线，一级大类标题下方用不同主题色 2.5px 彩条区隔，现代 SaaS 最推荐。',
      '浅色块间隙分组风：每个一级大类独立淡色背景块 + 列组间留白间隙，分类极其直观。',
      'IBCS / 麦肯锡咨询风：纯白底 + 顶部粗线 + 无任何竖线，导出高管 PDF 报告最显专业。',
    ],
    promptSnippet: '【表格样式：多级复合表头表格（ID: table-multi-header）】支持双层合并表头（colspan/rowspan）对指标大类归类，可按需指定 4 种视觉风格之一（经典网格 / 现代彩色下划线 / 浅色块分组 / IBCS 咨询极简风）。',
  },
  {
    id: 'table-micro-progress',
    name: '表格内小型进度条（6 种微缩形态）',
    enName: 'In-Cell Micro Progress Bars (6 Variants)',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '在紧凑表格行内直观看完成率、占比构成、时间进度对比或正负偏差（无需跳出表格，高度控制在 6px~22px 内不撑高行距）。',
    specs: [
      '包含 6 种实战形态：① 基础实心进度条、② 阈值自动变色条（低红/中黄/高绿）、③ 带目标/时间基准线进度条、④ 多段堆叠构成条、⑤ 双向正负偏差条（中间 0 轴左右生长）、⑥ Excel 单元格背景填充数据条。',
      '配套右侧等宽数字（tabular-nums）右对齐，确保数值与图形双重可读。',
    ],
    promptSnippet: '【表格微件：表格内小型进度条（ID: table-micro-progress）】在紧凑行高内提供 6 种可选微缩进度条：基础条、阈值变色条、带目标基准线进度条、多段堆叠占比条、双向正负偏差条及单元格背景填充数据条，右侧配等宽对齐百分比。',
  },
  {
    id: 'table-sticky-quad-search',
    name: '四向冻结表（锁表头 / 锁首列 / 锁末列小计 / 锁合计 + 左上角搜索）',
    enName: '4-Edge Sticky Grid + Right Subtotal Lock + Corner Search',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '超多行、超多列的复杂财务/预算/进销存明细表：上下滚动锁表头和底部合计行，左右滚动同时锁住最左侧名称列和最右侧「小计/净毛利」列，并在表格左上角单元格内直接搜索！',
    specs: [
      '四边四角层级防穿帮规范（CSS sticky z-index 阶梯）：左上角搜索格 & 右上角小计头 z-index:5、左下角“合计”格 & 右下角总计格 z-index:6、底部合计行 z-index:4、冻结表头 z-index:3、冻结首列 & 冻结末列小计 z-index:2。',
      '支持 4 个独立开关按需组合（锁表头 / 锁首列 / 锁末列小计 / 锁底部合计行），满足不同屏幕宽度需求。',
      '左上角表头单元格直接内置紧凑搜索框，实时过滤行并自动重算锁定底部合计行。',
    ],
    promptSnippet: '【表格样式：四向冻结与左上角搜索明细表（ID: table-sticky-quad-search）】支持纵向冻结表头与按需冻结底部合计行，横向同时冻结最左侧名称列与最右侧“小计/总计”列（四角 z-index:5~6 防穿帮并配边界投影）；左上角首列单元格内置搜索输入框，实时过滤行并动态重算底部合计。',
  },
  {
    id: 'table-unit-currency-switcher',
    name: '币种 / 单位量级 / 数值形态切换表格',
    enName: 'Currency, Unit Scale & Display Mode Table',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '跨国业务、财务营收与经营看板必备：同一张表支持随时切换币种（CNY/USD/EUR）、量级（元/千/万/百万）以及展示形态（绝对值/占比%/环比Δ%），无需做多张重复报表。',
    specs: [
      '控制组置于表格右上角工具栏：币种选择 + 量级单位分段 + 数值形态分段（绝对值 / 列占比 % / 环比 Δ%）。',
      '切换量级后自动更新表头括号内单位（如“营收(万元)”）并统一小数位；单元格内不重复写单位。',
      '切换非本币时，表尾/表头副标题强制显示换算汇率与基准日（如 1 USD = 7.25 CNY），确保审计与汇报口径无争议。',
    ],
    promptSnippet: '【表格功能：币种/单位/形态切换栏（ID: table-unit-currency-switcher）】表格右上角提供三合一紧凑切换条（币种 CNY/USD/EUR + 单位量级 元/千/万/百万 + 展示形态 绝对值/占比%/环比Δ%）；切换即时重算数值、同步更新表头单位，并在表尾标明汇率基准日。',
  },
  {
    id: 'table-column-customizer',
    name: '自定义列显隐 & 角色视图方案表格',
    enName: 'Column Chooser & Role-Based Saved Views',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '一张表包含 15~30 个字段，但老板只想看 4 个核心列、财务要看成本税率、运营要看转化指标：通过“角色预设视图 + 齿轮列配置”让每个人只看自己关心的列。',
    specs: [
      '左上角提供快捷「角色视图胶囊」（如老板精简 / 财务全量 / 运营视图），一键切换整套列组合。',
      '右上角提供「⚙ 列配置」浮层：可自由勾选显示/隐藏单列、恢复默认列配置，并实时显示“当前展示 X / N 列”。',
    ],
    promptSnippet: '【表格功能：自定义列配置与角色视图（ID: table-column-customizer）】表格顶部提供角色预设视图切换（老板精简/财务全量/运营视图）以及右上角“⚙ 列配置”浮层，支持勾选显隐任意列、重置默认并实时提示已显示列数。',
  },
  {
    id: 'table-inline-click-edit',
    name: '单元格点击即编辑表格（类 Excel）',
    enName: 'Inline Click-to-Edit Spreadsheet Grid',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '高频批量修改价格、库存、排期或负责人（像 Excel / Airtable 一样点哪格改哪格，无需逐条点开弹窗）。',
    specs: [
      '点击任意可编辑单元格立即切换为输入框/下拉，回车或失焦确认。',
      '被修改过的单元格右上角显示主色小三角（脏数据标记 Dirty Indicator），顶部状态条实时统计“已修改 N 处”并提供一键保存/撤销。',
    ],
    promptSnippet: '【表格样式：类 Excel 单元格点击即编辑表格（ID: table-inline-click-edit）】点击单元格原地变为输入框，已改动单元格右上角显示脏数据角标，顶部栏实时提示修改计数并提供“保存全部 / 撤销”按钮。',
  },
  {
    id: 'table-batch-toolbar',
    name: '勾选触发批量操作栏表格',
    enName: 'Selection & Contextual Bulk-Action Bar',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '需要批量审批、批量导出、批量打标签或批量删除的列表（类似 Gmail / Linear / Stripe 后台）。',
    specs: [
      '未勾选时显示常规搜索/筛选栏；勾选 1 行及以上时，顶部平滑切换为高亮的「批量操作条」（显示“已选 N 项”及批量动作按钮）。',
      '被勾选行自动染淡色主色背景，表头复选框支持全选/半选联动，右侧提供一键取消选择。',
    ],
    promptSnippet: '【表格样式：勾选联动批量操作栏表格（ID: table-batch-toolbar）】行首带多选框，选中任意行后表格顶部自动切换为主色高亮的批量操作条（显示选中数量、批量审批/导出/删除及取消选择），选中行淡色高亮。',
  },
  {
    id: 'table-drawer-preview',
    name: '左表右详情分栏联动（Split View）',
    enName: 'Master Table + Side Detail Drawer',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '逐条审核工单、简历、合同或客户档案时，点左侧列表任意一行，右侧立即展示完整详情与快捷操作，不用反复前进后退切页。',
    specs: [
      '左侧保持精简核心列（名称/状态/金额），当前选中行用主色左竖条 + 高亮背景标出。',
      '右侧固定详情面板展示完整属性键值对、处理进度与主操作按钮，点击另一行无缝切换。',
    ],
    promptSnippet: '【表格样式：左表右详情分栏视图（ID: table-drawer-preview / Split View）】左侧为精简主表格（当前行带主色左指示条高亮），右侧为联动详情面板展示完整属性与快捷审批按钮，点击行无需跳转即可连续审核。',
  },
  {
    id: 'table-view-switcher',
    name: '表格 / 卡片 / 看板三视图切换',
    enName: 'Table / Card Grid / Kanban View Switcher',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '同一份业务数据既要支持精准对数（表格）、又要方便视觉浏览（卡片）或按流程推进状态（看板），类似 Notion / Linear / 飞书多维表格。',
    specs: [
      '右上角提供分段切换器：☰ 表格视图 / ⊞ 卡片网格 / ▥ 状态看板。',
      '三种视图共享同一套数据源与筛选状态，表格适合批量扫视，卡片适合富信息/移动端，看板适合按状态列分组推进。',
    ],
    promptSnippet: '【表格样式：多视图切换数据列表（ID: table-view-switcher）】右上角提供“表格 / 卡片网格 / 状态看板”三视图分段切换器，共享同一数据源，满足对数、视觉浏览与流程推进三种场景。',
  },
  {
    id: 'table-visual-cells',
    name: '数据可视化增强型表格',
    enName: 'Rich Visual Data Cells Table',
    category: 'table',
    tags: ['table'],
    categoryZh: '表格展示方式',
    whenToUse: '经营分析、渠道投放、健康度监控等需要一眼看出“谁好谁差、趋势是升是降”的高管/BI 表格。',
    specs: [
      '混合多种高信息密度单元格：主副标题双行 + 等宽编号、迷你折线趋势图（Sparkline）、热力底色单元格（按分数高低自动染绿/黄/红淡底）、成员头像堆叠与内嵌进度条。',
      '视觉元素克制对齐，确保图表服务于快速对比而不是制造花哨噪音。',
    ],
    promptSnippet: '【表格样式：数据可视化增强型表格（ID: table-visual-cells）】在单元格内融合双行标题、迷你 SVG 折线趋势图（Sparkline）、热力色阶评分格、内嵌进度条与堆叠头像，让数据异常与趋势一目了然。',
  },
  // --- 5 KPI Metric Card Patterns ---
  {
    id: 'kpi-trend-sparkline',
    name: '趋势折线 / 面积图 KPI 指标卡',
    enName: 'Trend Sparkline KPI Card',
    category: 'kpi',
    tags: ['kpi'],
    categoryZh: 'KPI 指标卡',
    whenToUse: '展示随时间波动的核心业务指标（如日活 DAU、月营收 MRR、订单量），既看当前大数字，又一眼看出近期走势是上升还是下滑。',
    specs: [
      '顶部：指标名称 + 环比/同比涨跌胶囊（绿升红降或按业务约定，带箭头 ↑/↓）。',
      '中部：超大加粗核心数值（开启 tabular-nums 等宽对齐）+ 副标题说明对比基准（如“较上月 +¥19,800”）。',
      '底部：内嵌轻量 SVG 迷你折线/渐变面积图（Sparkline），不画坐标轴噪音，突出趋势斜率。',
    ],
    promptSnippet: '【KPI 指标卡：趋势折线面积图款（ID: kpi-trend-sparkline）】顶部为指标标题+涨跌趋势徽章，中部为大号等宽核心数值与对比说明，底部配无坐标轴噪音的平滑 SVG 迷你折线面积图。',
  },
  {
    id: 'kpi-goal-progress',
    name: '目标进度条 / 环形仪表 KPI 卡',
    enName: 'Goal Progress & Ring Gauge KPI',
    category: 'kpi',
    tags: ['kpi'],
    categoryZh: 'KPI 指标卡',
    whenToUse: '有明确目标配额或上限容量的指标（如季度业绩达成率、预算消耗进度、存储空间使用率、SLA 达标率）。',
    specs: [
      '横向进度款：大数字 + “当前值 / 目标值”对照 + 圆角进度条（接近上限自动变预警色）+ 达成百分比。',
      '环形仪表款：右侧配 SVG 环形进度圈（Ring Gauge）居中显示百分比，视觉聚焦度极强。',
    ],
    promptSnippet: '【KPI 指标卡：目标进度与环形仪表款（ID: kpi-goal-progress）】展示“当前完成值 / 目标值”对照，搭配横向目标进度条或 SVG 环形进度仪表盘，到达阈值自动切换语义告警色。',
  },
  {
    id: 'kpi-comparison-multi',
    name: '多维对比 / 主副拆分 KPI 卡',
    enName: 'Multi-Dimension & Breakdown KPI',
    category: 'kpi',
    tags: ['kpi'],
    categoryZh: 'KPI 指标卡',
    whenToUse: '一个核心汇总数字下面需要同时看清构成拆解（如总营收拆分为“新签 / 续费 / 增购”，或“今日 / 昨日 / 近7日均值”横向对比）。',
    specs: [
      '上半区展示主指标大数值与整体环比；中间用细分割线隔开。',
      '下半区用 3 等分网格展示构成子项（含各子项数值与占比），用竖向细线分隔，一张卡片替代三张零散小卡。',
    ],
    promptSnippet: '【KPI 指标卡：多维对比与子项拆解款（ID: kpi-comparison-multi）】上半部突出核心总指标，下半部通过细分割线划分为 2~3 列子维度对照（如新签/续费/流失或今日/昨日/周均），信息紧凑且层次清晰。',
  },
  {
    id: 'kpi-hero-bento',
    name: '主次非对称 Bento 指标看板',
    enName: 'Hero + Sub-KPI Bento Grid',
    category: 'kpi',
    tags: ['kpi'],
    categoryZh: 'KPI 指标卡',
    whenToUse: '页面顶部有 1 个绝对核心的“北极星指标”（如总 GMV）和 4 个辅助观测指标，避免 5 张等大卡片平铺导致没有视觉焦点。',
    specs: [
      '左侧大卡占 1.3 倍宽且跨 2 行高度，放核心北极星指标 + 迷你柱状分布图 + 核心结论标签。',
      '右侧 2×2 紧凑网格放 4 个辅助次级指标，形成清晰的主次阅读节奏（Bento Box 便当盒美学）。',
    ],
    promptSnippet: '【KPI 指标卡：主次非对称 Bento 看板（ID: kpi-hero-bento）】采用左大右小 Bento 网格：左侧跨两行的主卡突出核心北极星指标与迷你柱状图，右侧 2×2 网格放 4 个辅助指标，主次分明。',
  },
  {
    id: 'kpi-status-alert',
    name: '阈值状态告警型 KPI 卡',
    enName: 'Threshold Alert & Live Status KPI',
    category: 'kpi',
    tags: ['kpi'],
    categoryZh: 'KPI 指标卡',
    whenToUse: '运维监控、风控大盘、供应链履约等需要立刻发现“哪项超标/亮红灯”的实时值守场景。',
    specs: [
      '卡片左侧配 4px 语义色竖条（正常绿 / 预警黄 / 严重红），顶部带状态指示圆点与状态文案。',
      '底部明确写出判断基准（如“安全阈值 < 100ms”）并提供快捷下钻链接（“排查异常 →”）。',
    ],
    promptSnippet: '【KPI 指标卡：阈值告警状态款（ID: kpi-status-alert）】卡片左侧带 4px 语义状态竖条（绿/黄/红），顶部显示实时状态点与标签，底部注明阈值规则并提供“排查/下钻”快捷入口。',
  },
  // --- 5 Page Section / Chapter Divider Patterns ---
  {
    id: 'section-accent-bar',
    name: '左色条 / 编号章节头 + 细分割线',
    enName: 'Accent Bar & Numbered Chapter Header',
    category: 'section-divider',
    tags: ['section-divider'],
    categoryZh: '页面章节分隔',
    whenToUse: '中后台详情页、经营报表、长表单最稳妥的章节分隔方式，结构严谨、扫描效率最高。',
    specs: [
      '支持两种头标风格一键切换：① 左侧 4px 品牌主色圆角竖条；② 等宽字体章节编号胶囊（01 / 02 / 03）。',
      '左侧放章节标题 + 一句灰字说明，右侧放该章节专属操作按钮（如“编辑本节 / 导出”），下方贯通 1px 细分割线。',
    ],
    promptSnippet: '【章节分隔：左色条/编号章节标题头（ID: section-accent-bar）】每个页面章节顶部使用“左侧 4px 主色竖条（或 01/02 编号徽章）+ 加粗章节名 + 副标题说明 + 右侧局部操作按钮 + 底部 1px 细分割线”。',
  },
  {
    id: 'section-centered-label',
    name: '居中文字 / 胶囊横线分隔',
    enName: 'Centered Text / Pill Horizontal Divider',
    category: 'section-divider',
    tags: ['section-divider'],
    categoryZh: '页面章节分隔',
    whenToUse: '长表单内部区分“必填基础项”与“选填高级项”，或时间线/文档里优雅划分大章节。',
    specs: [
      '支持实线、虚线、渐变淡出线三种线条质感，中间嵌入纯文字标题或胶囊徽章（如“第一章 · 结算配置”）。',
      '上下保留充足留白（24px~32px），避免文字与上方内容黏连。',
    ],
    promptSnippet: '【章节分隔：居中标签横线分隔符（ID: section-centered-label）】使用贯通实线或虚线，正中嵌入章节名称或胶囊徽章（支持实线/虚线/淡出渐变三种样式），上下留足呼吸间距。',
  },
  {
    id: 'section-band-alternation',
    name: '明暗色带交替区块（无边框分隔）',
    enName: 'Alternating Surface Band Sections',
    category: 'section-divider',
    tags: ['section-divider'],
    categoryZh: '页面章节分隔',
    whenToUse: '追求高级感与呼吸感的官网、产品介绍页、年度报告或现代 SaaS 工作台（Apple / Stripe / Linear 标志性手法）。',
    specs: [
      '不用生硬的线条框住每个模块，而是通过「纯白/主画布底 → 浅灰/柔和次表面底 → 深色反色强调带」的整幅背景色交替自然区分章节。',
      '每个色带配合较大的上下内边距（Section Padding）与左上角小型眉标（Eyebrow），视觉极具节奏感。',
    ],
    promptSnippet: '【章节分隔：明暗色带交替分区（ID: section-band-alternation）】取消生硬分割线，通过整幅背景色在 canvas / surface / 反色深色带之间交替切换，配合充足上下留白与眉标实现高级感章节分隔。',
  },
  {
    id: 'section-collapsible-accordion',
    name: '可折叠手风琴章节卡片',
    enName: 'Collapsible Accordion Chapter Cards',
    category: 'section-divider',
    tags: ['section-divider'],
    categoryZh: '页面章节分隔',
    whenToUse: '超长配置页、审批单、商品发布页（50+ 字段）——默认只展开当前核心章节，其余次要章节折叠收起，并显示完成状态。',
    specs: [
      '每个章节为独立卡片容器，标题栏显示序号、章节名、状态胶囊（如“已完成 4/4”或“选填”）以及右侧展开/收起箭头（▾/▸）。',
      '点击整个标题栏即可平滑展开或折叠该章节内容，显著降低长页面认知负担。',
    ],
    promptSnippet: '【章节分隔：可折叠手风琴章节卡片（ID: section-collapsible-accordion）】将长页面拆分为多个独立可折叠章节卡片，每个章节头显示序号、标题、填写进度状态徽章与展开箭头，支持按需展开收起。',
  },
  {
    id: 'section-tabs-anchor',
    name: '章节标签页 & 左侧目录锚点导航',
    enName: 'Chapter Tabs & Sticky TOC Anchor Rail',
    category: 'section-divider',
    tags: ['section-divider', 'layout-nav'],
    categoryZh: '页面章节分隔 · 导航',
    whenToUse: '信息量极大的详情页（如客户 360° 档案、系统设置中心、长文档）：用顶部 Tabs 隔离不同视图，或用左侧固定章节目录一键定位滚动。',
    specs: [
      '支持两种模式切换：① 顶部下划线章节 Tabs（带数据角标，切换互不干扰）；② 左侧固定章节大纲（当前阅读章节左侧高亮主色竖线，点击直达对应章节）。',
    ],
    promptSnippet: '【章节分隔：顶部章节 Tabs 与左侧目录锚点（ID: section-tabs-anchor）】提供带数量角标的顶部下划线章节标签页，以及左侧固定目录大纲（带主色左指示条标记当前章节，点击快速跳转定位）。',
  },
  // --- 3 New Page Container Width & Navigation Patterns ---
  {
    id: 'layout-page-width',
    name: 'HTML 报告页面宽度与留白规范（4 种容器尺度）',
    enName: 'Page Container Width & Margin Standards (4 Scales)',
    category: 'layout-nav',
    tags: ['layout-nav'],
    categoryZh: '页面宽度与导航',
    whenToUse: '做 HTML 数据报告或 BI 看板前先定好页面宽度：是要 100% 铺满屏幕、左右微留白、标准居中，还是像咨询报告一样居中大留白？直接一键选定发给 Agent。',
    specs: [
      '① 全屏铺满（full · width: 100%, padding: 0 16px）：适合大屏监控、超宽 15+ 列 ERP/BI 明细表。',
      '② 宽屏微留白（wide · max-width: 1480px, padding: 0 24px）：现代 BI 经营看板与工作台黄金尺寸，大屏利用率高又不贴边。',
      '③ 标准居中（standard · max-width: 1180px, margin: 0 auto）：常规多卡片分析页与 SaaS 详情页。',
      '④ 居中大留白阅读流（reading · max-width: 880px, margin: 0 auto）：最适合麦肯锡式数据分析长报告、文字+图表复盘与导出 PDF，左右留出大幅高级感空白。',
    ],
    promptSnippet: '【页面容器宽度规范（ID: layout-page-width）】明确约定页面主容器的 max-width 与左右留白 padding（支持 full 100%全屏 / wide 1480px微留白 / standard 1180px标准居中 / reading 880px居中大留白报告流）。',
  },
  {
    id: 'nav-sidebar-styles',
    name: '侧边栏目录导航样式（4 种经典风格）',
    enName: 'Sidebar Navigation & Report TOC Styles (4 Variants)',
    category: 'layout-nav',
    tags: ['layout-nav'],
    categoryZh: '页面宽度与导航',
    whenToUse: 'HTML 长报告或多模块 BI 系统的左侧/右侧目录导航：选一种清晰的侧栏风格，让读者随时知道自己在哪一章、并能一键跳章或折叠腾出视野。',
    specs: [
      '① 极简左竖线大纲（rail）：报告/文档目录首选，支持一级+二级缩进，当前章节用左侧 2px 主色竖线标出。',
      '② 柔和胶囊高亮侧栏（pill）：Linear / Notion 现代风，选中项淡主色胶囊底 + 图标 + 条数角标。',
      '③ 可折叠收起图标侧栏（collapsible）：点顶部按钮可从 220px 宽侧栏一键收起为 52px 窄图标条，为宽表格腾出最大空间。',
      '④ 悬浮进度目录卡（floating）：独立圆角悬浮卡片，顶部带当前报告阅读进度条（如 42%），视觉轻盈。',
    ],
    promptSnippet: '【侧边栏目录导航规范（ID: nav-sidebar-styles）】固定粘性（position: sticky）目录侧栏，支持 4 种可选样式：极简左竖线大纲(rail) / 柔和胶囊高亮(pill) / 可折叠收起窄图标条(collapsible) / 悬浮带进度条目录卡(floating)。',
  },
  {
    id: 'nav-inpage-tabs',
    name: '页面内 Tab 导航样式（5 种经典风格）',
    enName: 'In-Page Tab Navigation Styles (5 Variants)',
    category: 'layout-nav',
    tags: ['layout-nav'],
    categoryZh: '页面宽度与导航',
    whenToUse: '在同一页面内切换不同业务视角（如「经营概览 / 区域拆解 / 异常明细 / 口径说明」），不同层级用不同 Tab 形态，避免主次混淆。',
    specs: [
      '① 底部下划线 Tab（underline）：最清爽通用，适合页面顶层一级板块切换（可带数量角标）。',
      '② 胶囊填充 Tab（pill）：圆润轻快，适合页面中层维度/子主题切换。',
      '③ 分段控制槽 Tab（segmented）：浅灰凹槽 + 浮起高亮滑块，适合 2~4 个互斥视图（如按日/按周/按月或图表/表格切换）。',
      '④ 卡片连接页签（card）：当前页签与下方内容卡片边框融为一体，适合多明细表或表单分块。',
      '⑤ 左侧竖排 Tab（vertical）：适合 5~10 个较长中文标题的专题报告或系统配置。',
    ],
    promptSnippet: '【页面内 Tab 导航规范（ID: nav-inpage-tabs）】提供 5 种语义分明的页内 Tab 样式：底部下划线(underline) / 胶囊填充(pill) / 分段控制槽(segmented) / 卡片连接页签(card) / 左侧竖排页签(vertical)。',
  },
  {
    id: 'layout-page-header',
    name: '报告与看板页眉规范（4 种高度：极简 / 双层 / 封面高页眉 / 滚动自动收缩）',
    enName: 'Page Header Standards (Slim / Two-Row / Hero / Shrinking)',
    category: 'layout-nav',
    tags: ['layout-nav'],
    categoryZh: '页面宽度与导航',
    whenToUse: '决定页面顶部页眉是做矮省空间（BI 看板/宽表）还是做高定基调（正式 HTML 报告/PDF），或者用“首屏高页眉 + 滚下自动缩成 48px 吸顶条”两全其美！',
    specs: [
      '① 极简紧凑页眉（slim · 48~56px）：仅放站点名/报告简称 + 1~2 个主按钮，把最大纵向空间留给数据。',
      '② 标准双层页头（two-row · 88~112px）：上行放面包屑/标题/主操作，下行放元数据条（周期/T+1时间/汇报人）或一级 Tab。',
      '③ 封面叙事高页眉（hero · 180~260px）：期数眉标 + 大号结论标题 + 2~3 行背景导语 + 完整元信息带，适合正式分析报告（不吸顶）。',
      '④ 滚动自动收缩页眉（shrink）：顶部展示高页眉，向下滚动自动平滑收缩成 48px 极简吸顶条（吸顶条严格 ≤ 64px 防遮挡）。',
    ],
    promptSnippet: '【页眉高度与结构规范（ID: layout-page-header）】按页面定位选用：极简紧凑页眉(slim 52px)、标准双层页头(two-row 96px)、封面叙事高页眉(hero 200px 不吸顶)或滚动收缩混合页眉(shrink：顶部200px滚下自动缩为48px吸顶条)。',
  },
  // --- 2 Overlay / Modal / Drawer Patterns ---
  {
    id: 'overlay-modal-drawer',
    name: '弹窗与抽屉规范（居中弹窗 / 右侧抽屉 / 二次确认 / 全屏）',
    enName: 'Modal Dialog, Side Drawer, Confirm & Fullscreen Overlay',
    category: 'overlay',
    tags: ['overlay'],
    categoryZh: '弹窗与浮层交互',
    whenToUse: '区分 4 种阻断式浮层的正确用法：短表单用居中弹窗；不挡主表看详情/改复杂表单用右侧抽屉；删除/发布等危险操作用二次确认框；放大看宽表/大图表用全屏弹窗。',
    specs: [
      '① 居中弹窗（Modal · 480~640px）：带半透明暗色遮罩，右上角 × 关闭，底部右对齐「次按钮取消 + 主按钮确认」。',
      '② 右侧滑出抽屉（Drawer · 480~720px，BI 最推荐）：紧贴右侧全高滑出，保留左侧表格上下文，适合查明细、改配置、看指标口径。',
      '③ 二次确认框（Confirm · 400px）：带语义警示图标，主按钮写具体动词（如“确认删除 3 条”）而非模糊的“确定”。',
      '④ 全屏分析弹窗（Fullscreen · 94vw×92vh）：专用于图表放大钻取或超宽明细表专注编辑。',
    ],
    promptSnippet: '【弹窗规范：阻断式浮层体系（ID: overlay-modal-drawer）】按场景精确选用：短表单用居中弹窗(Modal 520px)、查详情/多字段编辑用右侧滑出抽屉(Side Drawer 560px)、高危操作用带明确动词主按钮的二次确认框(Confirm 400px)、图表/宽表放大用全屏弹窗(Fullscreen)。',
  },
  {
    id: 'overlay-popover-toast',
    name: '轻浮层与反馈规范（气泡卡 / 悬停提示 / Toast / 顶部横幅）',
    enName: 'Non-Blocking Overlays: Popover, Tooltip, Toast & Banner',
    category: 'overlay',
    tags: ['overlay'],
    categoryZh: '弹窗与浮层交互',
    whenToUse: '不需要打断用户当前操作的轻提示与快捷交互：查看指标公式用 Popover、解释图标用 Tooltip、操作成功回执用 Toast、系统/数据延迟公告用顶部 Banner。',
    specs: [
      '① 气泡交互卡（Popover）：点击触发，带小三角指向源元素，可承载公式说明、快捷筛选或微型表单，点外部即关。',
      '② 悬停文字提示（Tooltip）：仅放 1~2 行纯文本解释，深色高对比小胶囊，绝不在里面放按钮。',
      '③ 轻量反馈 Toast：右上角/顶部弹出并在 2~3 秒自动消失（成功绿 ✓ / 报错红 ✕），不阻断操作。',
      '④ 顶部全局横幅（Alert Banner）：常驻页面顶部通栏（如数据延迟/维护通知），支持右侧快捷动作或关闭按钮。',
    ],
    promptSnippet: '【浮层规范：轻交互与非阻断反馈（ID: overlay-popover-toast）】明确区分：点开看公式/小配置用带指向箭头的 Popover；纯文字解释用深色 Tooltip；操作结果用自动消失的 Toast；全局公告/延迟告警用顶部通栏 Alert Banner。',
  },
];

// Load brand themes from index.json so users can live-skin the entire component gallery!
const indexJson = JSON.parse(fs.readFileSync(INDEX_JSON_PATH, 'utf-8'));
const SKIN_PRESETS = [
  {
    id: '__neutral__',
    name: '默认清爽中性风（推荐先看结构）',
    theme: 'light',
    colors: {
      canvas: '#f7f7f5',
      surface: '#ffffff',
      ink: '#141518',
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

// Write machine-readable components.json
const compJson = {
  repo: `${REPO_OWNER}/${REPO_NAME}`,
  branch: BRANCH,
  rawUrl: `${RAW_BASE}/components.json`,
  galleryUrl: `https://${REPO_OWNER}.github.io/${REPO_NAME}/components.html`,
  total: COMPONENTS.length,
  generatedAt: new Date().toISOString(),
  references: GITHUB_REFS,
  components: COMPONENTS,
};
fs.writeFileSync(OUT_COMP_JSON, JSON.stringify(compJson, null, 2), 'utf-8');

const safeJson = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>表单与结构组件图鉴 — My Design Hub</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    --c-canvas: #f7f7f5;
    --c-surface: #ffffff;
    --c-surface-2: #f1f2f4;
    --c-ink: #141518;
    --c-muted: #5d6470;
    --c-border: #e2e5ea;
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
    background: var(--c-canvas);
    color: var(--c-ink);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
  }
  button, input, select { font-family: inherit; }

  /* Topbar */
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

  .skin-wrap {
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  }
  .skin-label { font-size: 12px; color: var(--c-muted); font-weight: 600; }
  .skin-select {
    height: 36px; padding: 0 10px; border-radius: var(--r-btn);
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-ink);
    font-size: 12.5px; max-width: 260px; outline: none; cursor: pointer;
  }

  /* Main */
  .container { max-width: 1440px; margin: 0 auto; padding: 20px 24px 100px; }
  .intro-banner {
    background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); padding: 16px 20px; margin-bottom: 18px;
    display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
  }
  .intro-banner h2 { margin: 0 0 4px; font-size: 15px; }
  .intro-banner p { margin: 0; font-size: 13px; color: var(--c-muted); line-height: 1.5; }

  .controls-bar {
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-bottom: 16px;
  }
  .search-input {
    height: 38px; padding: 0 14px; border-radius: var(--r-btn);
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-ink);
    font-size: 13px; flex: 1 1 260px; max-width: 380px; outline: none;
  }
  .search-input:focus { border-color: var(--c-primary); }
  .cat-bar { display: flex; flex-wrap: wrap; gap: 6px; flex: 1; }
  .cat-chip {
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-muted);
    padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 500; cursor: pointer;
  }
  .cat-chip.active {
    background: var(--c-primary); color: var(--c-on-primary); border-color: var(--c-primary);
  }

  /* Component Cards Grid */
  .comp-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(560px, 1fr)); gap: 20px;
  }
  @media (max-width: 640px) {
    .comp-grid { grid-template-columns: 1fr; }
  }
  .comp-card {
    background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); overflow: hidden;
    display: flex; flex-direction: column;
    transition: border-color .16s, box-shadow .16s;
  }
  .comp-card.picked {
    outline: 2px solid var(--c-primary); outline-offset: 1px;
  }
  .comp-head {
    padding: 15px 18px; border-bottom: 1px solid var(--c-border);
    display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  }
  .comp-title-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .comp-title { margin: 0; font-size: 15.5px; font-weight: 700; }
  .comp-en { font-size: 12px; color: var(--c-muted); }
  .id-badge {
    font-family: var(--font-mono); font-size: 11px; font-weight: 600;
    padding: 2px 7px; border-radius: 5px;
    background: var(--c-surface-2); color: var(--c-muted);
    border: 1px solid var(--c-border); cursor: pointer;
  }
  .id-badge:hover { color: var(--c-ink); border-color: var(--c-primary); }
  .comp-when {
    margin: 5px 0 0; font-size: 12.5px; color: var(--c-muted); line-height: 1.5;
  }

  /* Interactive Demo Stage */
  .demo-stage {
    padding: 18px; background: var(--c-canvas); border-bottom: 1px solid var(--c-border);
    min-height: 190px;
  }
  .demo-box {
    background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); padding: 14px 16px;
  }

  /* Spec & Actions Footer */
  .comp-foot {
    padding: 14px 18px; display: flex; flex-direction: column; gap: 12px; flex: 1;
  }
  .spec-list {
    margin: 0; padding-left: 18px; font-size: 12.5px; color: var(--c-muted); line-height: 1.6;
  }
  .spec-list li { margin-bottom: 3px; }
  .comp-actions {
    margin-top: auto; padding-top: 10px; border-top: 1px solid var(--c-border);
    display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
  }
  .btn {
    border: 1px solid var(--c-border); background: var(--c-surface); color: var(--c-ink);
    border-radius: var(--r-btn); padding: 7px 13px; font-size: 12.5px; font-weight: 600;
    cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: all .14s;
  }
  .btn:hover { opacity: 0.88; }
  .btn.primary { background: var(--c-primary); color: var(--c-on-primary); border-color: var(--c-primary); }
  .btn.picked { background: color-mix(in srgb, var(--c-primary) 14%, var(--c-surface)); color: var(--c-primary); border-color: var(--c-primary); }
  .btn-xs { padding: 4px 9px; font-size: 11.5px; }

  /* Reusable Interactive Demo Primitives */
  .d-input {
    width: 100%; padding: 7px 10px; font-size: 12.5px;
    background: var(--c-canvas); color: var(--c-ink);
    border: 1px solid var(--c-border); border-radius: var(--r-btn); outline: none;
  }
  .d-input:focus { border-color: var(--c-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--c-primary) 18%, transparent); }
  .d-label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 5px; color: var(--c-ink); }
  .d-req { color: var(--c-danger); margin-left: 2px; }
  .d-help { font-size: 11.5px; color: var(--c-muted); margin-top: 4px; }
  .d-err { font-size: 11.5px; color: var(--c-danger); margin-top: 4px; font-weight: 500; }
  .d-pill {
    display: inline-flex; align-items: center; gap: 4px; font-size: 11.5px; font-weight: 600;
    padding: 2px 8px; border-radius: var(--r-btn);
    background: color-mix(in srgb, var(--c-primary) 14%, var(--c-surface)); color: var(--c-primary);
  }

  /* Tree */
  .tree-node { user-select: none; }
  .tree-row {
    display: flex; align-items: center; gap: 6px; padding: 5px 8px; border-radius: 6px;
    font-size: 13px; cursor: pointer;
  }
  .tree-row:hover { background: var(--c-surface-2); }
  .tree-arrow {
    width: 18px; height: 18px; display: inline-grid; place-items: center;
    font-size: 10px; color: var(--c-muted); border-radius: 4px;
  }
  .tree-children {
    margin-left: 16px; padding-left: 10px; border-left: 1px dashed var(--c-border);
  }
  .chk-box {
    width: 16px; height: 16px; border-radius: 4px; flex-shrink: 0;
    border: 1.5px solid var(--c-border); background: var(--c-surface);
    display: inline-grid; place-items: center; font-size: 11px; font-weight: 700; color: var(--c-on-primary);
  }
  .chk-box.on, .chk-box.indet { background: var(--c-primary); border-color: var(--c-primary); }

  /* Cascader */
  .casc-cols {
    display: grid; grid-template-columns: repeat(3, 1fr);
    border: 1px solid var(--c-border); border-radius: var(--r-btn); overflow: hidden;
    background: var(--c-surface); margin-top: 8px;
  }
  .casc-col { border-right: 1px solid var(--c-border); max-height: 150px; overflow-y: auto; padding: 4px; }
  .casc-col:last-child { border-right: none; }
  .casc-item {
    padding: 6px 8px; font-size: 12.5px; border-radius: 6px; cursor: pointer;
    display: flex; justify-content: space-between; align-items: center;
  }
  .casc-item:hover { background: var(--c-surface-2); }
  .casc-item.active {
    background: color-mix(in srgb, var(--c-primary) 14%, var(--c-surface));
    color: var(--c-primary); font-weight: 600;
  }

  /* Tables inside Demos */
  .d-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  .d-table th {
    text-align: left; padding: 8px 10px; font-size: 11.5px; color: var(--c-muted);
    background: var(--c-surface-2); border-bottom: 1px solid var(--c-border); font-weight: 600;
  }
  .d-table td { padding: 8px 10px; border-bottom: 1px solid var(--c-border); vertical-align: middle; }
  .num { text-align: right; font-family: var(--font-mono); font-variant-numeric: tabular-nums; }

  /* Switch */
  .sw-track {
    width: 40px; height: 22px; border-radius: 999px; border: none; padding: 2px;
    background: var(--c-border); cursor: pointer; display: inline-flex; align-items: center;
    transition: background .15s; flex-shrink: 0;
  }
  .sw-track.on { background: var(--c-primary); }
  .sw-track:disabled { opacity: 0.45; cursor: not-allowed; }
  .sw-knob {
    width: 18px; height: 18px; border-radius: 50%; background: #fff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2); transition: transform .15s;
  }
  .sw-track.on .sw-knob { transform: translateX(18px); }

  /* Radio Cards */
  .radio-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .radio-card {
    padding: 11px 12px; border-radius: var(--r-btn);
    border: 1.5px solid var(--c-border); background: var(--c-surface);
    cursor: pointer; transition: all .14s;
  }
  .radio-card.active {
    border-color: var(--c-primary);
    background: color-mix(in srgb, var(--c-primary) 9%, var(--c-surface));
  }

  /* Transfer */
  .transfer-wrap { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; }
  .transfer-panel {
    border: 1px solid var(--c-border); border-radius: var(--r-btn); background: var(--c-surface); overflow: hidden;
  }
  .transfer-head {
    padding: 7px 10px; background: var(--c-surface-2); border-bottom: 1px solid var(--c-border);
    font-size: 11.5px; font-weight: 600; display: flex; justify-content: space-between;
  }
  .transfer-body { padding: 6px; min-height: 116px; display: flex; flex-direction: column; gap: 3px; }
  .transfer-item {
    display: flex; align-items: center; gap: 6px; padding: 5px 7px; border-radius: 6px;
    font-size: 12px; cursor: pointer;
  }
  .transfer-item:hover { background: var(--c-surface-2); }

  /* GitHub References Section */
  .ref-section {
    margin-top: 32px; background: var(--c-surface); border: 1px solid var(--c-border);
    border-radius: var(--r-card); padding: 18px 20px;
  }
  .ref-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 10px; margin-top: 12px;
  }
  .ref-card {
    display: block; padding: 12px 14px; border-radius: var(--r-btn);
    border: 1px solid var(--c-border); background: var(--c-canvas);
    text-decoration: none; color: inherit; transition: border-color .14s;
  }
  .ref-card:hover { border-color: var(--c-primary); }

  /* Floating Composer Dock */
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
        <a class="nav-pill active" href="./components.html">表单与组件 <span class="nav-count">45</span></a>
        <a class="nav-pill" href="./bi-patterns.html">BI 与汇报 <span class="nav-count">36</span></a>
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
        <h2>怎么用这页跟 Agent 精准提需求？</h2>
        <p>直接点击下面每个组件体验真实交互 → 点 <strong>「复制组件指令」</strong> 发给线上 Agent；如果一个页面要用到多种组件，点 <strong>「+ 加入组合」</strong> 勾选多个，底部一键打包成完整页面规范（如果右上角选了品牌皮肤，还会自动附带品牌 <code>DESIGN.md</code> 直链）。</p>
      </div>
      <button class="btn primary" onclick="copyAllCatalogUrl()">复制组件图鉴 JSON 索引给 Agent</button>
    </div>

    <div class="controls-bar">
      <input id="searchInput" class="search-input" type="text" placeholder="搜索组件（如 树状、明细表、开关、多选、下拉、穿梭框、校验）..." oninput="renderGrid()" />
      <div class="cat-bar" id="catBar"></div>
    </div>

    <div class="comp-grid" id="compGrid"></div>

    <section class="ref-section">
      <h3 style="margin:0 0 4px;font-size:15px;">参考的 GitHub 权威企业级表单与组件规范</h3>
      <p style="margin:0;font-size:12.5px;color:var(--c-muted);">本图鉴的组件命名与交互规范综合提炼自以下开源设计系统：</p>
      <div class="ref-grid" id="refGrid"></div>
    </section>
  </main>

  <div class="dock" id="composerDock">
    <span id="dockCount">已选 0 个组件</span>
    <button class="dock-btn" onclick="copyBundlePrompt()">一键打包复制给线上 Agent</button>
    <button class="dock-clear" onclick="clearPicked()">清空</button>
  </div>

  <div class="toast" id="toast">已复制</div>

<script>
const CATEGORIES = ${safeJson(CATEGORIES)};
const COMPONENTS = ${safeJson(COMPONENTS)};
const SKINS = ${safeJson(SKIN_PRESETS)};
const REFS = ${safeJson(GITHUB_REFS)};
const COMP_JSON_URL = '${RAW_BASE}/components.json';
const SPEC_RAW_BASE = '${RAW_BASE}/specs';

const ui = {
  cat: 'all',
  skinId: '__neutral__',
  picked: [],
  // Interactive demo states
  treeOpen: { org: true, tech: true, ops: false },
  treeChecked: { fe: true, be: true, qa: false, hr: false, fin: false },
  casc: { l1: '华东', l2: '浙江省', l3: '杭州市' },
  treeTblOpen: { p1: true, p2: false },
  stepIdx: 1,
  mdRows: [
    { id: 1, item: '云服务器 ECS（8C16G）', qty: 3, price: 1200 },
    { id: 2, item: '对象存储 OSS（5TB 包年）', qty: 1, price: 860 },
  ],
  expOpen: { ord1: true, ord2: false },
  layoutMode: 'two-col',
  tfLeft: ['客户名称', '合同编号', '跟进状态', '创建时间'],
  tfRight: ['项目名称', '预算金额'],
  tfSelLeft: new Set(['客户名称']),
  tfSelRight: new Set(),
  switches: { notify: true, autoSave: false, audit: true },
  checks: { email: true, sms: false, webhook: true, dingtalk: false },
  radioCard: 'pro',
  radioSeg: 'week',
  singleOpen: false,
  singleVal: 'Linear（深色工程风）',
  singleQ: '',
  multiOpen: false,
  multiVals: ['前端开发', 'UI 设计'],
  treeSelOpen: false,
  treeSelVal: '研发中心 / 前端架构组',
  datePreset: '30d',
  stepperVal: 5,
  sliderVal: 72,
  // New interactive table pattern states
  tblDensity: 'default',
  tblZebra: true,
  tblBordered: false,
  grpOpen: { east: true, south: true },
  inlineData: [
    { id: 'SKU-101', name: '企业网关 Pro', price: 2400, stock: 42 },
    { id: 'SKU-102', name: '高防流量包 1TB', price: 890, stock: 128 },
    { id: 'SKU-103', name: '专属私有部署版', price: 15800, stock: 6 },
  ],
  inlineDirty: {},
  inlineEditing: null,
  batchSelected: new Set(['T-01', 'T-02']),
  splitActive: 'TK-301',
  multiView: 'table',
  // New KPI & Section Divider demo states
  secHeaderStyle: 'bar',
  secLineStyle: 'solid',
  accOpen: { s1: true, s2: false, s3: false },
  secNavMode: 'anchor',
  secActiveTab: 'overview',
  secActiveAnchor: 'c1',
  mhStyle: 'accent',
  quadLockHeader: true,
  quadLockCol: true,
  quadLockRight: true,
  quadLockTotal: true,
  quadSearch: '',
  pageWidthMode: 'wide',
  sideNavStyle: 'rail',
  sideNavCollapsed: false,
  sideNavActive: 'ch2',
  tabStyle: 'underline',
  tabActive: 't1',
  // New states for currency/unit table, column customizer, and overlays
  tblCurr: 'CNY',
  tblUnit: 'wan',
  tblMode: 'abs',
  colView: 'exec',
  colCfgOpen: false,
  colVisible: { region: true, rev: true, margin: true, yoy: true, cost: false, owner: false },
  ovType: 'drawer',
  popOpen: true,
  hdrMode: 'shrink',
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

function copyAllCatalogUrl() {
  copyText(\`请先读取我的表单与组件规范图鉴：\${COMP_JSON_URL}\\n当我提到某个组件 ID（如 tree-view、cascader、master-detail-editable、toggle-switch、select-multi-tags）时，请严格按其中的 specs 交互规范来实现组件。\`, '已复制组件图鉴索引提示词');
}

function copySingleComp(id) {
  const comp = COMPONENTS.find(c => c.id === id);
  const skin = SKINS.find(s => s.id === ui.skinId);
  const specUrl = \`\${SPEC_RAW_BASE}/\${id}.md\`;
  const mhLabels = { classic: '经典财务网格框线风', accent: '现代彩色下划线分组风', tinted: '浅色块间隙分组风', ibcs: 'IBCS/麦肯锡咨询无竖线风' };
  const pwLabels = { full: '全屏铺满（width: 100%, padding: 0 16px）', wide: '宽屏微留白（max-width: 1480px, padding: 0 24px）', standard: '标准居中（max-width: 1180px, margin: 0 auto）', reading: '居中大留白阅读流（max-width: 880px, margin: 0 auto）' };
  const snLabels = { rail: '极简左竖线大纲（rail）', pill: '柔和胶囊高亮侧栏（pill）', collapsible: '可折叠收起窄图标侧栏（collapsible）', floating: '悬浮带阅读进度目录卡（floating）' };
  const tbLabels = { underline: '底部下划线 Tab（underline）', pill: '胶囊填充 Tab（pill）', segmented: '分段控制槽 Tab（segmented）', card: '卡片连接页签（card）', vertical: '左侧竖排 Tab（vertical）' };
  const ovLabels = { modal: '居中弹窗（Center Modal · 520px）', drawer: '右侧滑出抽屉（Side Drawer · 560px）', confirm: '高危二次确认框（Confirm Dialog · 400px）', fullscreen: '全屏沉浸分析弹窗（Fullscreen Modal）' };
  const hdrLabels = { slim: '极简紧凑页眉（52px · 仅站点名与主按钮）', 'two-row': '标准双层页头（96px · 标题操作+元数据/Tab）', hero: '封面叙事型高页眉（200px · 导语与完整元数据，随页面滚走）', shrink: '滚动收缩混合页眉（顶部200px高页眉 → 滚下自动缩成48px吸顶条）' };
  let txt = \`请严格按以下标准组件 Skill 规范文档（含参考 HTML/CSS 蓝图与交互红线）实现组件，不要自行改成其他形态：
【组件 Skill 直链】\${specUrl}
\${comp.promptSnippet}\`;
  if (id === 'table-multi-header') txt += \`\\n【指定变体】\${mhLabels[ui.mhStyle]}（\${ui.mhStyle}）\`;
  if (id === 'layout-page-width') txt += \`\\n【指定变体】\${pwLabels[ui.pageWidthMode]}\`;
  if (id === 'nav-sidebar-styles') txt += \`\\n【指定变体】\${snLabels[ui.sideNavStyle]}\`;
  if (id === 'nav-inpage-tabs') txt += \`\\n【指定变体】\${tbLabels[ui.tabStyle]}\`;
  if (id === 'overlay-modal-drawer') txt += \`\\n【指定变体】\${ovLabels[ui.ovType]}\`;
  if (id === 'layout-page-header') txt += \`\\n【指定变体】\${hdrLabels[ui.hdrMode]}\`;
  if (skin && skin.rawUrl) {
    txt += \`\\n\\n【同时套用品牌视觉风格】\${skin.brandName}（Style ID: \${skin.id}）\\n品牌 DESIGN.md 直链：\${skin.rawUrl}\`;
  }
  copyText(txt, \`已复制「\${comp.name}」标准 Skill 指令（含蓝图直链）\`);
}

async function copyFullBlueprint(id) {
  const comp = COMPONENTS.find(c => c.id === id);
  const skin = SKINS.find(s => s.id === ui.skinId);
  const urls = [\`./specs/\${id}.md\`, \`\${SPEC_RAW_BASE}/\${id}.md\`];
  for (const u of urls) {
    try {
      const r = await fetch(u);
      if (r.ok) {
        let md = await r.text();
        if (skin && skin.rawUrl) {
          md += \`\\n## 6. 附加品牌风格\\n请同时读取并遵循 \${skin.brandName}（ID: \${skin.id}）：\${skin.rawUrl}\\n\`;
        }
        await copyText(md, \`已复制「\${comp.name}」完整 Skill 蓝图（含参考代码，免联网直接粘贴）\`);
        return;
      }
    } catch {}
  }
  copySingleComp(id);
}

function togglePick(id) {
  const i = ui.picked.indexOf(id);
  if (i >= 0) ui.picked.splice(i, 1);
  else ui.picked.push(id);
  updateDock();
  renderGrid();
}

function clearPicked() {
  ui.picked = [];
  updateDock();
  renderGrid();
}

function updateDock() {
  const dock = document.getElementById('composerDock');
  dock.classList.toggle('show', ui.picked.length > 0);
  document.getElementById('dockCount').textContent = \`已选 \${ui.picked.length} 个组件\`;
}

function copyBundlePrompt() {
  const items = ui.picked.map(id => COMPONENTS.find(c => c.id === id)).filter(Boolean);
  const skin = SKINS.find(s => s.id === ui.skinId);
  const lines = ['请为我设计/开发以下界面，页面需包含并严格落实以下组件规范：', ''];
  items.forEach((c, idx) => {
    lines.push(\`\${idx + 1}. \${c.promptSnippet}\`);
    lines.push(\`   - 标准 Skill 蓝图直链（请先读取并严格按参考结构实现）：\${SPEC_RAW_BASE}/\${c.id}.md\`);
  });
  if (skin && skin.rawUrl) {
    lines.push('');
    lines.push(\`【整体视觉风格】请先读取并严格遵循 \${skin.brandName}（Style ID: \${skin.id}）的 DESIGN.md：\`);
    lines.push(skin.rawUrl);
  }
  copyText(lines.join('\\n'), \`已打包复制 \${items.length} 个组件需求提示词\`);
}

// --- Interactive Demo Renderers ---
function renderDemo(id) {
  if (id === 'tree-view') {
    const techKids = ['fe','be','qa'];
    const opsKids = ['hr','fin'];
    const allKids = [...techKids, ...opsKids];
    const st = (arr) => {
      const n = arr.filter(k => ui.treeChecked[k]).length;
      return n === 0 ? '' : (n === arr.length ? 'on' : 'indet');
    };
    const box = (state) => \`<span class="chk-box \${state}">\${state==='on'?'✓':(state==='indet'?'−':'')}</span>\`;
    return \`<div class="demo-box">
      <div class="tree-node">
        <div class="tree-row" onclick="toggleTreeGroup(['fe','be','qa','hr','fin'])">
          <span class="tree-arrow" onclick="event.stopPropagation();ui.treeOpen.org=!ui.treeOpen.org;renderGrid()">\${ui.treeOpen.org?'▾':'▸'}</span>
          \${box(st(allKids))} <strong>总公司组织架构</strong> <span class="d-pill" style="margin-left:auto;">\${allKids.filter(k=>ui.treeChecked[k]).length}/5</span>
        </div>
        \${ui.treeOpen.org ? \`<div class="tree-children">
          <div class="tree-row" onclick="toggleTreeGroup(['fe','be','qa'])">
            <span class="tree-arrow" onclick="event.stopPropagation();ui.treeOpen.tech=!ui.treeOpen.tech;renderGrid()">\${ui.treeOpen.tech?'▾':'▸'}</span>
            \${box(st(techKids))} <span>研发中心</span> <span style="margin-left:auto;font-size:11px;color:var(--c-muted);">3 个小组</span>
          </div>
          \${ui.treeOpen.tech ? \`<div class="tree-children">
            \${[['fe','前端架构组'],['be','后端平台组'],['qa','质量保障组']].map(([k,n])=>\`
              <div class="tree-row" onclick="ui.treeChecked['\${k}']=!ui.treeChecked['\${k}'];renderGrid()">
                <span class="tree-arrow"></span>\${box(ui.treeChecked[k]?'on':'')}<span>\${n}</span>
              </div>\`).join('')}
          </div>\` : ''}
          <div class="tree-row" onclick="toggleTreeGroup(['hr','fin'])">
            <span class="tree-arrow" onclick="event.stopPropagation();ui.treeOpen.ops=!ui.treeOpen.ops;renderGrid()">\${ui.treeOpen.ops?'▾':'▸'}</span>
            \${box(st(opsKids))} <span>职能运营部</span> <span style="margin-left:auto;font-size:11px;color:var(--c-muted);">2 个小组</span>
          </div>
          \${ui.treeOpen.ops ? \`<div class="tree-children">
            \${[['hr','人力资源组'],['fin','财务核算组']].map(([k,n])=>\`
              <div class="tree-row" onclick="ui.treeChecked['\${k}']=!ui.treeChecked['\${k}'];renderGrid()">
                <span class="tree-arrow"></span>\${box(ui.treeChecked[k]?'on':'')}<span>\${n}</span>
              </div>\`).join('')}
          </div>\` : ''}
        </div>\` : ''}
      </div>
    </div>\`;
  }

  if (id === 'cascader') {
    const data = {
      '华东': { '浙江省': ['杭州市','宁波市','温州市'], '江苏省': ['南京市','苏州市','无锡市'] },
      '华南': { '广东省': ['深圳市','广州市','珠海市'], '福建省': ['厦门市','福州市'] },
      '华北': { '北京市': ['海淀区','朝阳区','东城区'], '天津市': ['和平区','滨海新区'] },
    };
    const l2Map = data[ui.casc.l1];
    const l3Arr = l2Map[ui.casc.l2] || [];
    return \`<div class="demo-box">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-size:12px;color:var(--c-muted);">已选路径：</span>
        <span class="d-pill" style="flex:1;justify-content:space-between;">\${ui.casc.l1} / \${ui.casc.l2} / \${ui.casc.l3} <span style="opacity:.6;">▾</span></span>
      </div>
      <div class="casc-cols">
        <div class="casc-col">\${Object.keys(data).map(k=>\`<div class="casc-item \${ui.casc.l1===k?'active':''}" onclick="pickCasc1('\${k}')"><span>\${k}</span><span>›</span></div>\`).join('')}</div>
        <div class="casc-col">\${Object.keys(l2Map).map(k=>\`<div class="casc-item \${ui.casc.l2===k?'active':''}" onclick="pickCasc2('\${k}')"><span>\${k}</span><span>›</span></div>\`).join('')}</div>
        <div class="casc-col">\${l3Arr.map(k=>\`<div class="casc-item \${ui.casc.l3===k?'active':''}" onclick="ui.casc.l3='\${k}';renderGrid()"><span>\${k}</span>\${ui.casc.l3===k?'<span>✓</span>':''}</div>\`).join('')}</div>
      </div>
    </div>\`;
  }

  if (id === 'tree-table') {
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th>预算科目 / 子项（树形主列）</th><th>负责人</th><th class="num">预算金额</th><th class="num">执行率</th></tr></thead>
        <tbody>
          <tr style="font-weight:600;background:color-mix(in srgb,var(--c-primary) 4%,var(--c-surface));">
            <td style="cursor:pointer;" onclick="ui.treeTblOpen.p1=!ui.treeTblOpen.p1;renderGrid()">\${ui.treeTblOpen.p1?'▾':'▸'} Q4 云基础设施总预算</td>
            <td>张伟</td><td class="num">¥360,000</td><td class="num">76%</td>
          </tr>
          \${ui.treeTblOpen.p1 ? \`
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ 计算集群与 GPU 节点</td><td>李明</td><td class="num">¥240,000</td><td class="num">82%</td></tr>
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ CDN 与带宽费用</td><td>王芳</td><td class="num">¥120,000</td><td class="num">64%</td></tr>
          \` : ''}
          <tr style="font-weight:600;">
            <td style="cursor:pointer;" onclick="ui.treeTblOpen.p2=!ui.treeTblOpen.p2;renderGrid()">\${ui.treeTblOpen.p2?'▾':'▸'} Q4 市场投放预算</td>
            <td>陈静</td><td class="num">¥180,000</td><td class="num">51%</td>
          </tr>
          \${ui.treeTblOpen.p2 ? \`
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ 线上广告投放</td><td>陈静</td><td class="num">¥110,000</td><td class="num">58%</td></tr>
            <tr><td style="padding-left:28px;color:var(--c-muted);">└ 线下行业峰会</td><td>赵磊</td><td class="num">¥70,000</td><td class="num">40%</td></tr>
          \` : ''}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'breadcrumb-stepper') {
    const steps = ['填写基本信息', '配置审批流程', '预览并发布'];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:14px;">
      <div style="font-size:12px;color:var(--c-muted);display:flex;align-items:center;gap:6px;">
        <span style="cursor:pointer;text-decoration:underline;">首页</span> › <span style="cursor:pointer;text-decoration:underline;">采购管理</span> › <strong style="color:var(--c-ink);">新建采购申请</strong>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        \${steps.map((s, idx) => {
          const done = idx < ui.stepIdx, cur = idx === ui.stepIdx;
          return \`<div onclick="ui.stepIdx=\${idx};renderGrid()" style="flex:1;display:flex;align-items:center;gap:7px;cursor:pointer;">
            <span style="width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;flex-shrink:0;background:\${done||cur?'var(--c-primary)':'var(--c-surface-2)'};color:\${done||cur?'var(--c-on-primary)':'var(--c-muted)'};">\${done?'✓':idx+1}</span>
            <span style="font-size:12.5px;font-weight:\${cur?700:500};color:\${cur?'var(--c-ink)':'var(--c-muted)'};">\${s}</span>
            \${idx<2?'<span style="flex:1;height:1px;background:var(--c-border);"></span>':''}
          </div>\`;
        }).join('')}
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button class="btn btn-xs" onclick="ui.stepIdx=Math.max(0,ui.stepIdx-1);renderGrid()">上一步</button>
        <button class="btn btn-xs primary" onclick="ui.stepIdx=Math.min(2,ui.stepIdx+1);renderGrid()">\${ui.stepIdx===2?'完成提交':'下一步'}</button>
      </div>
    </div>\`;
  }

  if (id === 'master-detail-editable') {
    const total = ui.mdRows.reduce((s, r) => s + (Number(r.qty)||0)*(Number(r.price)||0), 0);
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding-bottom:10px;border-bottom:1px solid var(--c-border);">
        <div><span class="d-label">采购单号（主表）</span><input class="d-input" value="PO-2026-0819" readonly /></div>
        <div><span class="d-label">申请部门</span><input class="d-input" value="研发平台部" /></div>
        <div><span class="d-label">币种</span><input class="d-input" value="CNY (¥)" readonly /></div>
      </div>
      <table class="d-table">
        <thead><tr><th>物料/服务名称</th><th style="width:74px;">数量</th><th style="width:94px;">单价 (¥)</th><th class="num" style="width:92px;">小计</th><th style="width:42px;"></th></tr></thead>
        <tbody>
          \${ui.mdRows.map((r, i) => \`<tr>
            <td><input class="d-input" style="padding:4px 7px;" value="\${r.item}" oninput="ui.mdRows[\${i}].item=this.value" /></td>
            <td><input class="d-input num" type="number" min="1" style="padding:4px 6px;" value="\${r.qty}" oninput="ui.mdRows[\${i}].qty=Number(this.value)||0;renderGrid()" /></td>
            <td><input class="d-input num" type="number" min="0" style="padding:4px 6px;" value="\${r.price}" oninput="ui.mdRows[\${i}].price=Number(this.value)||0;renderGrid()" /></td>
            <td class="num" style="font-weight:600;">¥\${((r.qty||0)*(r.price||0)).toLocaleString()}</td>
            <td><button class="btn btn-xs" style="color:var(--c-danger);border-color:transparent;" onclick="ui.mdRows.splice(\${i},1);renderGrid()">✕</button></td>
          </tr>\`).join('')}
        </tbody>
      </table>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <button class="btn btn-xs" style="border-style:dashed;" onclick="ui.mdRows.push({id:Date.now(),item:'新增服务项',qty:1,price:500});renderGrid()">+ 添加一行明细</button>
        <div style="font-size:13px;">合计总额：<strong class="num" style="color:var(--c-primary);font-size:15px;">¥\${total.toLocaleString()}</strong></div>
      </div>
    </div>\`;
  }

  if (id === 'expandable-subtable') {
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th style="width:32px;"></th><th>主订单号</th><th>客户名称</th><th class="num">订单总额</th></tr></thead>
        <tbody>
          <tr>
            <td style="cursor:pointer;text-align:center;" onclick="ui.expOpen.ord1=!ui.expOpen.ord1;renderGrid()">\${ui.expOpen.ord1?'▾':'▸'}</td>
            <td><strong>ORD-9021</strong></td><td>星辰科技有限公司</td><td class="num">¥18,400</td>
          </tr>
          \${ui.expOpen.ord1 ? \`
            <tr><td colspan="4" style="background:var(--c-canvas);padding:10px 14px 10px 36px;">
              <div style="font-size:11.5px;font-weight:600;color:var(--c-muted);margin-bottom:6px;">关联明细子表（2 项）</div>
              <table class="d-table" style="background:var(--c-surface);border:1px solid var(--c-border);">
                <tr><td>企业版年费订阅 × 10 席位</td><td>已交付</td><td class="num">¥12,000</td></tr>
                <tr><td>专属实施培训服务 × 2 天</td><td>排期中</td><td class="num">¥6,400</td></tr>
              </table>
            </td></tr>
          \` : ''}
          <tr>
            <td style="cursor:pointer;text-align:center;" onclick="ui.expOpen.ord2=!ui.expOpen.ord2;renderGrid()">\${ui.expOpen.ord2?'▾':'▸'}</td>
            <td><strong>ORD-9022</strong></td><td>远景数科集团</td><td class="num">¥9,600</td>
          </tr>
          \${ui.expOpen.ord2 ? \`
            <tr><td colspan="4" style="background:var(--c-canvas);padding:10px 14px 10px 36px;">
              <div style="font-size:11.5px;color:var(--c-muted);">关联明细子表：标准版 API 额度包 × 1 · ¥9,600</div>
            </td></tr>
          \` : ''}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'form-layout-variants') {
    const isTwo = ui.layoutMode === 'two-col';
    return \`<div class="demo-box">
      <div style="display:flex;gap:6px;margin-bottom:12px;">
        <button class="btn btn-xs \${isTwo?'primary':''}" onclick="ui.layoutMode='two-col';renderGrid()">双列分组网格（后台推荐）</button>
        <button class="btn btn-xs \${!isTwo?'primary':''}" onclick="ui.layoutMode='one-col';renderGrid()">单列垂直流（表单向导）</button>
      </div>
      <div style="font-size:11.5px;font-weight:700;color:var(--c-muted);margin-bottom:8px;text-transform:uppercase;">基础信息区块</div>
      <div style="display:grid;grid-template-columns:\${isTwo?'1fr 1fr':'1fr'};gap:10px;">
        <div><label class="d-label">项目名称<span class="d-req">*</span></label><input class="d-input" value="供应链协同系统 2.0" /></div>
        <div><label class="d-label">所属业务线</label><input class="d-input" value="核心中台" /></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px;padding-top:10px;border-top:1px solid var(--c-border);">
        <button class="btn btn-xs">取消</button>
        <button class="btn btn-xs primary">保存配置</button>
      </div>
    </div>\`;
  }

  if (id === 'transfer-list') {
    return \`<div class="demo-box">
      <div class="transfer-wrap">
        <div class="transfer-panel">
          <div class="transfer-head"><span>待选列</span><span>\${ui.tfSelLeft.size}/\${ui.tfLeft.length}</span></div>
          <div class="transfer-body">
            \${ui.tfLeft.map(x => \`<div class="transfer-item" onclick="toggleTf('L','\${x}')"><span class="chk-box \${ui.tfSelLeft.has(x)?'on':''}">\${ui.tfSelLeft.has(x)?'✓':''}</span><span>\${x}</span></div>\`).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <button class="btn btn-xs primary" \${ui.tfSelLeft.size===0?'disabled':''} onclick="moveTf('R')">→</button>
          <button class="btn btn-xs" \${ui.tfSelRight.size===0?'disabled':''} onclick="moveTf('L')">←</button>
        </div>
        <div class="transfer-panel">
          <div class="transfer-head"><span>已展示列</span><span>\${ui.tfSelRight.size}/\${ui.tfRight.length}</span></div>
          <div class="transfer-body">
            \${ui.tfRight.map(x => \`<div class="transfer-item" onclick="toggleTf('R','\${x}')"><span class="chk-box \${ui.tfSelRight.has(x)?'on':''}">\${ui.tfSelRight.has(x)?'✓':''}</span><span>\${x}</span></div>\`).join('')}
          </div>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'toggle-switch') {
    const rows = [
      ['notify', '异常告警实时推送', '触发 P0 指标阈值时立即发送通知', false],
      ['autoSave', '表单草稿自动保存', '每 30 秒自动缓存未提交的填写内容', false],
      ['audit', '强制操作审计日志（禁用示例）', '企业安全策略锁定开启，不可关闭', true],
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      \${rows.map(([k, title, sub, dis]) => \`
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div>
            <div style="font-size:13px;font-weight:600;">\${title}</div>
            <div style="font-size:11.5px;color:var(--c-muted);">\${sub}</div>
          </div>
          <button class="sw-track \${ui.switches[k]?'on':''}" \${dis?'disabled':''} onclick="ui.switches['\${k}']=!ui.switches['\${k}'];renderGrid()"><span class="sw-knob"></span></button>
        </div>
      \`).join('')}
    </div>\`;
  }

  if (id === 'checkbox-group') {
    const keys = [['email','邮件通知'],['sms','短信提醒'],['webhook','Webhook 回调'],['dingtalk','钉钉/飞书群']];
    const cnt = keys.filter(([k]) => ui.checks[k]).length;
    const allState = cnt === 0 ? '' : (cnt === keys.length ? 'on' : 'indet');
    return \`<div class="demo-box">
      <div style="display:flex;align-items:center;gap:8px;padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--c-border);cursor:pointer;" onclick="toggleAllChecks()">
        <span class="chk-box \${allState}">\${allState==='on'?'✓':(allState==='indet'?'−':'')}</span>
        <strong style="font-size:13px;">全选通知渠道</strong>
        <span class="d-pill" style="margin-left:auto;">已选 \${cnt}/4</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        \${keys.map(([k, lbl]) => \`
          <div style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:6px 8px;border-radius:6px;background:var(--c-canvas);" onclick="ui.checks['\${k}']=!ui.checks['\${k}'];renderGrid()">
            <span class="chk-box \${ui.checks[k]?'on':''}">\${ui.checks[k]?'✓':''}</span>
            <span style="font-size:12.5px;">\${lbl}</span>
          </div>
        \`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'radio-variants') {
    const plans = [
      ['free', '标准版', '适合个人快速试水', '免费'],
      ['pro', '专业版', '多团队协作与完整权限', '¥199/月'],
      ['ent', '企业版', '私有部署与 SLA 保障', '联系报价'],
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div class="radio-cards">
        \${plans.map(([k, n, d, p]) => \`
          <div class="radio-card \${ui.radioCard===k?'active':''}" onclick="ui.radioCard='\${k}';renderGrid()">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="font-size:13px;">\${n}</strong>
              <span style="font-size:12px;color:var(--c-primary);font-weight:700;">\${ui.radioCard===k?'●':'○'}</span>
            </div>
            <div style="font-size:11.5px;color:var(--c-muted);margin-bottom:6px;">\${d}</div>
            <div style="font-size:12px;font-weight:700;font-family:var(--font-mono);">\${p}</div>
          </div>
        \`).join('')}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span style="font-size:12px;color:var(--c-muted);">分段互斥单选：</span>
        <div style="display:inline-flex;background:var(--c-canvas);border:1px solid var(--c-border);border-radius:var(--r-btn);padding:2px;gap:2px;">
          \${[['day','按日'],['week','按周'],['month','按月']].map(([k,l])=>\`
            <button style="border:none;padding:4px 12px;font-size:12px;font-weight:600;border-radius:6px;cursor:pointer;background:\${ui.radioSeg===k?'var(--c-primary)':'transparent'};color:\${ui.radioSeg===k?'var(--c-on-primary)':'var(--c-muted)'};" onclick="ui.radioSeg='\${k}';renderGrid()">\${l}</button>
          \`).join('')}
        </div>
      </div>
    </div>\`;
  }

  if (id === 'select-single-search') {
    const opts = ['Linear（深色工程风）','Stripe（金融科技风）','Claude（暖白编辑风）','Apple（极简留白风）','Vercel（黑白开发风）'];
    const filtered = opts.filter(o => o.toLowerCase().includes(ui.singleQ.toLowerCase()));
    return \`<div class="demo-box">
      <label class="d-label">选择默认视觉主题</label>
      <div class="d-input" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;" onclick="ui.singleOpen=!ui.singleOpen;renderGrid()">
        <span>\${ui.singleVal}</span><span style="color:var(--c-muted);">\${ui.singleOpen?'▴':'▾'}</span>
      </div>
      \${ui.singleOpen ? \`<div style="margin-top:6px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-surface);padding:6px;">
        <input class="d-input" style="margin-bottom:6px;" placeholder="输入关键词过滤..." value="\${ui.singleQ}" oninput="ui.singleQ=this.value;renderGrid()" />
        \${filtered.map(o => \`<div class="casc-item \${ui.singleVal===o?'active':''}" onclick="ui.singleVal='\${o}';ui.singleOpen=false;renderGrid()"><span>\${o}</span>\${ui.singleVal===o?'<span>✓</span>':''}</div>\`).join('') || '<div style="padding:8px;font-size:12px;color:var(--c-muted);text-align:center;">无匹配项</div>'}
      </div>\` : '<div class="d-help">点击上方下拉框展开带搜索过滤的选项列表</div>'}
    </div>\`;
  }

  if (id === 'select-multi-tags') {
    const opts = ['前端开发','UI 设计','产品经理','后端架构','数据分析','测试 QA'];
    return \`<div class="demo-box">
      <label class="d-label">协作岗位标签（多选）</label>
      <div class="d-input" style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;min-height:36px;cursor:pointer;" onclick="ui.multiOpen=!ui.multiOpen;renderGrid()">
        \${ui.multiVals.map(v => \`<span class="d-pill">\${v} <span style="cursor:pointer;" onclick="event.stopPropagation();ui.multiVals=ui.multiVals.filter(x=>x!=='\${v}');renderGrid()">×</span></span>\`).join('') || '<span style="color:var(--c-muted);">点击选择多个标签...</span>'}
        <span style="margin-left:auto;color:var(--c-muted);">\${ui.multiOpen?'▴':'▾'}</span>
      </div>
      \${ui.multiOpen ? \`<div style="margin-top:6px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-surface);padding:6px;display:grid;grid-template-columns:1fr 1fr;gap:4px;">
        \${opts.map(o => {
          const on = ui.multiVals.includes(o);
          return \`<div class="casc-item \${on?'active':''}" onclick="toggleMulti('\${o}')"><span>\${o}</span><span>\${on?'✓':''}</span></div>\`;
        }).join('')}
      </div>\` : '<div class="d-help">点 Tag 上的 × 可快速删除，点击框体展开多选面板</div>'}
    </div>\`;
  }

  if (id === 'tree-select') {
    const items = ['研发中心 / 前端架构组','研发中心 / 后端平台组','设计中心 / 交互设计组','产品部 / 数据产品组'];
    return \`<div class="demo-box">
      <label class="d-label">归属上级部门（TreeSelect）</label>
      <div class="d-input" style="display:flex;justify-content:space-between;cursor:pointer;" onclick="ui.treeSelOpen=!ui.treeSelOpen;renderGrid()">
        <span>\${ui.treeSelVal}</span><span style="color:var(--c-muted);">\${ui.treeSelOpen?'▴':'▾'}</span>
      </div>
      \${ui.treeSelOpen ? \`<div style="margin-top:6px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-surface);padding:8px;">
        <div style="font-size:12px;font-weight:600;padding:3px 6px;">▾ 总公司</div>
        <div class="tree-children">
          \${items.map(it => \`<div class="casc-item \${ui.treeSelVal===it?'active':''}" onclick="ui.treeSelVal='\${it}';ui.treeSelOpen=false;renderGrid()"><span>\${it}</span>\${ui.treeSelVal===it?'<span>✓</span>':''}</div>\`).join('')}
        </div>
      </div>\` : '<div class="d-help">收起像普通下拉框，展开后可按树状目录层级选择</div>'}
    </div>\`;
  }

  if (id === 'date-number-slider') {
    const map = { '7d': ['2026-12-06','2026-12-13'], '30d': ['2026-11-13','2026-12-13'], 'q': ['2026-10-01','2026-12-13'] };
    const [d1, d2] = map[ui.datePreset];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span class="d-label" style="margin:0;">统计日期区间</span>
          <div style="display:flex;gap:4px;">
            \${[['7d','近7天'],['30d','近30天'],['q','本季度']].map(([k,l])=>\`<button class="btn btn-xs \${ui.datePreset===k?'primary':''}" onclick="ui.datePreset='\${k}';renderGrid()">\${l}</button>\`).join('')}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:6px;align-items:center;">
          <input class="d-input num" style="text-align:center;" value="\${d1}" readonly />
          <span style="color:var(--c-muted);">→</span>
          <input class="d-input num" style="text-align:center;" value="\${d2}" readonly />
        </div>
      </div>
      <div style="display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:center;">
        <div>
          <span class="d-label">步进器（数量）</span>
          <div style="display:inline-flex;align-items:center;border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
            <button class="btn btn-xs" style="border:none;border-radius:0;" onclick="ui.stepperVal=Math.max(1,ui.stepperVal-1);renderGrid()">−</button>
            <span class="num" style="padding:0 12px;font-weight:700;">\${ui.stepperVal}</span>
            <button class="btn btn-xs" style="border:none;border-radius:0;" onclick="ui.stepperVal++;renderGrid()">+</button>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;"><span class="d-label">告警阈值滑块</span><span class="d-pill">\${ui.sliderVal}%</span></div>
          <input type="range" min="0" max="100" value="\${ui.sliderVal}" style="width:100%;accent-color:var(--c-primary);" oninput="ui.sliderVal=this.value;renderGrid()" />
        </div>
      </div>
    </div>\`;
  }

  // --- 9 New Interactive Table Display Demos ---
  if (id === 'table-density-zebra') {
    const pad = ui.tblDensity === 'compact' ? '4px 10px' : (ui.tblDensity === 'comfortable' ? '13px 12px' : '8px 10px');
    const rows = [
      ['INV-8821', '云主机续费账单', '已结清', '¥12,400'],
      ['INV-8822', 'AI 推理算力包', '待支付', '¥28,900'],
      ['INV-8823', '安全合规审计费', '已结清', '¥6,500'],
      ['INV-8824', '跨区专线带宽费', '已结清', '¥4,280'],
    ];
    const bdr = ui.tblBordered ? 'border-right:1px solid var(--c-border);' : '';
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
        <div style="display:inline-flex;gap:4px;">
          \${[['compact','紧凑'],['default','标准'],['comfortable','宽松']].map(([k,l])=>\`<button class="btn btn-xs \${ui.tblDensity===k?'primary':''}" onclick="ui.tblDensity='\${k}';renderGrid()">\${l}</button>\`).join('')}
        </div>
        <div style="display:inline-flex;gap:6px;">
          <button class="btn btn-xs \${ui.tblZebra?'picked':''}" onclick="ui.tblZebra=!ui.tblZebra;renderGrid()">\${ui.tblZebra?'✓ ':''}斑马纹</button>
          <button class="btn btn-xs \${ui.tblBordered?'picked':''}" onclick="ui.tblBordered=!ui.tblBordered;renderGrid()">\${ui.tblBordered?'✓ ':''}纵向边框</button>
        </div>
      </div>
      <table class="d-table">
        <thead><tr><th style="\${bdr}">账单号</th><th style="\${bdr}">项目名称</th><th style="\${bdr}">状态</th><th class="num">金额</th></tr></thead>
        <tbody>
          \${rows.map((r, i) => \`<tr style="background:\${ui.tblZebra && i%2===1 ? 'var(--c-surface-2)' : 'transparent'};">
            <td style="padding:\${pad};font-family:var(--font-mono);\${bdr}">\${r[0]}</td>
            <td style="padding:\${pad};\${bdr}">\${r[1]}</td>
            <td style="padding:\${pad};\${bdr}"><span class="d-pill">\${r[2]}</span></td>
            <td class="num" style="padding:\${pad};font-weight:600;">\${r[3]}</td>
          </tr>\`).join('')}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'table-grouped-summary') {
    const groups = [
      { key: 'east', title: '华东大区', sub: '¥142,000', rows: [['杭州渠道部', '18 单', '¥86,000'], ['上海直客组', '11 单', '¥56,000']] },
      { key: 'south', title: '华南大区', sub: '¥86,500', rows: [['深圳政企组', '9 单', '¥54,500'], ['广州电商组', '7 单', '¥32,000']] },
    ];
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th>区域 / 销售团队</th><th class="num">成交单数</th><th class="num">回款金额</th></tr></thead>
        <tbody>
          \${groups.map(g => \`
            <tr style="background:var(--c-surface-2);font-weight:700;cursor:pointer;" onclick="ui.grpOpen['\${g.key}']=!ui.grpOpen['\${g.key}'];renderGrid()">
              <td>\${ui.grpOpen[g.key]?'▾':'▸'} \${g.title} <span class="d-pill" style="margin-left:6px;">\${g.rows.length} 组</span></td>
              <td class="num" style="color:var(--c-muted);">小计</td>
              <td class="num" style="color:var(--c-primary);">\${g.sub}</td>
            </tr>
            \${ui.grpOpen[g.key] ? g.rows.map(r => \`<tr><td style="padding-left:26px;">\${r[0]}</td><td class="num">\${r[1]}</td><td class="num">\${r[2]}</td></tr>\`).join('') : ''}
          \`).join('')}
          <tr style="background:color-mix(in srgb,var(--c-primary) 10%,var(--c-surface));font-weight:700;border-top:2px solid var(--c-primary);">
            <td>全局总计（Grand Total）</td><td class="num">45 单</td><td class="num" style="color:var(--c-primary);">¥228,500</td>
          </tr>
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'table-frozen-columns') {
    const rows = [
      ['ORD-401', '星辰科技', '华东', '企业版', '张伟', '已签约', '¥96,000', '2026-12-10'],
      ['ORD-402', '远景数科', '华南', '专业版', '李明', '审批中', '¥42,800', '2026-12-11'],
      ['ORD-403', '云帆智造', '华北', '定制版', '陈静', '待回款', '¥185,000', '2026-12-12'],
    ];
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:6px 12px;font-size:11.5px;color:var(--c-muted);background:var(--c-surface-2);border-bottom:1px solid var(--c-border);">← 左右拖动下方表格体验首列「订单号」与尾列「操作」吸边冻结 →</div>
      <div style="overflow-x:auto;">
        <table class="d-table" style="min-width:740px;">
          <thead>
            <tr>
              <th style="position:sticky;left:0;z-index:2;background:var(--c-surface-2);box-shadow:2px 0 6px rgba(0,0,0,0.06);">订单号（冻结）</th>
              <th>客户名称</th><th>大区</th><th>版本</th><th>负责人</th><th>状态</th><th class="num">合同额</th><th>签约日期</th>
              <th style="position:sticky;right:0;z-index:2;background:var(--c-surface-2);text-align:right;box-shadow:-2px 0 6px rgba(0,0,0,0.06);">操作（冻结）</th>
            </tr>
          </thead>
          <tbody>
            \${rows.map(r => \`<tr>
              <td style="position:sticky;left:0;background:var(--c-surface);font-family:var(--font-mono);font-weight:600;box-shadow:2px 0 6px rgba(0,0,0,0.05);">\${r[0]}</td>
              <td>\${r[1]}</td><td>\${r[2]}</td><td>\${r[3]}</td><td>\${r[4]}</td><td><span class="d-pill">\${r[5]}</span></td><td class="num">\${r[6]}</td><td style="font-family:var(--font-mono);">\${r[7]}</td>
              <td style="position:sticky;right:0;background:var(--c-surface);text-align:right;box-shadow:-2px 0 6px rgba(0,0,0,0.05);"><button class="btn btn-xs">查看</button></td>
            </tr>\`).join('')}
          </tbody>
        </table>
      </div>
    </div>\`;
  }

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

    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
        <span style="font-size:11.5px;color:var(--c-muted);font-weight:600;margin-right:4px;">切换表头风格：</span>
        \${[['accent','现代彩色下划线'],['classic','经典财务网格'],['tinted','浅色块分组'],['ibcs','IBCS/麦肯锡风']].map(([k,l])=>\`<button class="btn btn-xs \${st===k?'primary':''}" onclick="ui.mhStyle='\${k}';renderGrid()">\${l}</button>\`).join('')}
      </div>
      <table class="d-table">
        <thead>
          <tr>
            <th rowspan="2" style="\${leftTh}">业务产线</th>
            <th colspan="3" style="\${g1Th}\${vSplit}">Q3 实际业绩表现</th>
            <th colspan="2" style="\${g2Th}">Q4 经营预测</th>
          </tr>
          <tr>
            <th class="num" style="\${subBg1}\${subBorderB}">目标</th>
            <th class="num" style="\${subBg1}\${subBorderB}">实际</th>
            <th class="num" style="\${subBg1}\${subBorderB}\${vSplit}">达成差</th>
            <th class="num" style="\${subBg2}\${subBorderB}">预测额</th>
            <th class="num" style="\${subBg2}\${subBorderB}">环比</th>
          </tr>
        </thead>
        <tbody>
          \${rows.map(r => \`<tr>
            <td style="font-weight:600;\${isClassic?'border-right:1px solid var(--c-border);':''}">\${r[0]}</td>
            <td class="num">\${r[1]}</td>
            <td class="num" style="font-weight:600;">\${r[2]}</td>
            <td class="num" style="\${vSplit}color:\${r[3].startsWith('+')?'var(--c-success)':'var(--c-danger)'};font-weight:600;">\${r[3]}</td>
            <td class="num">\${r[4]}</td>
            <td class="num" style="color:var(--c-success);font-weight:600;">\${r[5]}</td>
          </tr>\`).join('')}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'table-micro-progress') {
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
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
    </div>\`;
  }

  if (id === 'table-sticky-quad-search') {
    const allRows = [
      { id: '华东-杭州', q1: 128, q2: 145, q3: 162, q4: 188, cost: 240, profit: 383 },
      { id: '华东-上海', q1: 164, q2: 172, q3: 181, q4: 210, cost: 295, profit: 432 },
      { id: '华东-南京', q1: 76,  q2: 84,  q3: 92,  q4: 108, cost: 152, profit: 208 },
      { id: '华南-深圳', q1: 142, q2: 150, q3: 166, q4: 194, cost: 268, profit: 384 },
      { id: '华南-广州', q1: 98,  q2: 104, q3: 112, q4: 126, cost: 185, profit: 255 },
      { id: '华北-北京', q1: 156, q2: 160, q3: 174, q4: 198, cost: 284, profit: 404 },
      { id: '华北-天津', q1: 62,  q2: 68,  q3: 71,  q4: 82,  cost: 124, profit: 159 },
      { id: '西南-成都', q1: 88,  q2: 96,  q3: 108, q4: 124, cost: 176, profit: 240 },
    ];
    const q = ui.quadSearch.trim().toLowerCase();
    const rows = q ? allRows.filter(r => r.id.toLowerCase().includes(q)) : allRows;
    const sum = (k) => rows.reduce((s, r) => s + r[k], 0);

    const thSticky = ui.quadLockHeader ? 'position:sticky;top:0;z-index:3;' : '';
    const colSticky = ui.quadLockCol ? 'position:sticky;left:0;z-index:2;box-shadow:2px 0 6px rgba(0,0,0,0.06);' : '';
    const rightSticky = ui.quadLockRight ? 'position:sticky;right:0;z-index:2;box-shadow:-2px 0 6px rgba(0,0,0,0.06);' : '';
    const tlCorner = (ui.quadLockHeader || ui.quadLockCol)
      ? \`position:sticky;\${ui.quadLockHeader?'top:0;':''}\${ui.quadLockCol?'left:0;':''}z-index:5;box-shadow:2px 0 6px rgba(0,0,0,0.08);\`
      : '';
    const trCorner = (ui.quadLockHeader || ui.quadLockRight)
      ? \`position:sticky;\${ui.quadLockHeader?'top:0;':''}\${ui.quadLockRight?'right:0;':''}z-index:5;box-shadow:-2px 0 6px rgba(0,0,0,0.08);\`
      : '';
    const footSticky = ui.quadLockTotal ? 'position:sticky;bottom:0;z-index:4;box-shadow:0 -2px 6px rgba(0,0,0,0.07);' : '';
    const blCorner = (ui.quadLockTotal || ui.quadLockCol)
      ? \`position:sticky;\${ui.quadLockTotal?'bottom:0;':''}\${ui.quadLockCol?'left:0;':''}z-index:6;box-shadow:2px -2px 6px rgba(0,0,0,0.09);\`
      : '';
    const brCorner = (ui.quadLockTotal || ui.quadLockRight)
      ? \`position:sticky;\${ui.quadLockTotal?'bottom:0;':''}\${ui.quadLockRight?'right:0;':''}z-index:6;box-shadow:-2px -2px 6px rgba(0,0,0,0.09);\`
      : '';

    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:7px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;">
        <div style="display:flex;gap:5px;flex-wrap:wrap;">
          <button class="btn btn-xs \${ui.quadLockHeader?'picked':''}" onclick="ui.quadLockHeader=!ui.quadLockHeader;renderGrid()">\${ui.quadLockHeader?'✓ ':''}锁表头</button>
          <button class="btn btn-xs \${ui.quadLockCol?'picked':''}" onclick="ui.quadLockCol=!ui.quadLockCol;renderGrid()">\${ui.quadLockCol?'✓ ':''}锁首列</button>
          <button class="btn btn-xs \${ui.quadLockRight?'picked':''}" onclick="ui.quadLockRight=!ui.quadLockRight;renderGrid()">\${ui.quadLockRight?'✓ ':''}锁末列小计</button>
          <button class="btn btn-xs \${ui.quadLockTotal?'picked':''}" onclick="ui.quadLockTotal=!ui.quadLockTotal;renderGrid()">\${ui.quadLockTotal?'✓ ':''}锁底部合计</button>
        </div>
        <span style="color:var(--c-muted);">上下左右拖动 · 左上角试搜“华东”</span>
      </div>

      <div style="max-height:218px;overflow:auto;position:relative;">
        <table class="d-table" style="min-width:740px;border-collapse:separate;border-spacing:0;">
          <thead>
            <tr>
              <th style="width:148px;min-width:148px;padding:5px 8px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);\${tlCorner}">
                <div style="position:relative;display:flex;align-items:center;">
                  <input id="quadSearchInput" class="d-input" style="padding:4px 22px 4px 7px;font-size:11.5px;background:var(--c-surface);" placeholder="🔍 搜大区/城市..." value="\${ui.quadSearch}" oninput="setQuadSearch(this.value)" />
                  \${ui.quadSearch ? \`<span onclick="setQuadSearch('')" style="position:absolute;right:6px;cursor:pointer;font-size:11px;color:var(--c-muted);">✕</span>\` : ''}
                </div>
              </th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);\${thSticky}">Q1 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);\${thSticky}">Q2 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);\${thSticky}">Q3 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);\${thSticky}">Q4 营收(万)</th>
              <th class="num" style="background:var(--c-surface-2);border-bottom:1px solid var(--c-border);\${thSticky}">总成本(万)</th>
              <th class="num" style="width:104px;min-width:104px;background:color-mix(in srgb,var(--c-primary) 9%,var(--c-surface-2));color:var(--c-primary);border-bottom:1px solid var(--c-border);\${trCorner}">小计/毛利</th>
            </tr>
          </thead>
          <tbody>
            \${rows.length === 0 ? \`
              <tr><td colspan="7" style="text-align:center;padding:24px;color:var(--c-muted);">无匹配行，点击左上角 ✕ 清空搜索</td></tr>
            \` : rows.map(r => \`<tr>
              <td style="font-weight:600;background:var(--c-surface);\${colSticky}">\${r.id}</td>
              <td class="num">¥\${r.q1}</td>
              <td class="num">¥\${r.q2}</td>
              <td class="num">¥\${r.q3}</td>
              <td class="num" style="font-weight:600;">¥\${r.q4}</td>
              <td class="num" style="color:var(--c-muted);">¥\${r.cost}</td>
              <td class="num" style="background:var(--c-surface);color:var(--c-success);font-weight:700;\${rightSticky}">¥\${r.profit}</td>
            </tr>\`).join('')}
          </tbody>
          <tfoot>
            <tr style="font-weight:700;">
              <td style="background:color-mix(in srgb,var(--c-primary) 11%,var(--c-surface));border-top:2px solid var(--c-primary);color:var(--c-primary);\${blCorner}">合计（\${rows.length} 行）</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);\${footSticky}">¥\${sum('q1')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);\${footSticky}">¥\${sum('q2')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);\${footSticky}">¥\${sum('q3')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);\${footSticky}">¥\${sum('q4')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 8%,var(--c-surface));border-top:2px solid var(--c-primary);\${footSticky}">¥\${sum('cost')}</td>
              <td class="num" style="background:color-mix(in srgb,var(--c-primary) 14%,var(--c-surface));border-top:2px solid var(--c-primary);color:var(--c-primary);\${brCorner}">¥\${sum('profit')}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>\`;
  }

  if (id === 'table-unit-currency-switcher') {
    const currMap = {
      CNY: { sym: '¥', rate: 1, note: '本币 CNY（无需汇率换算）' },
      USD: { sym: '$', rate: 1 / 7.25, note: '汇率基准：1 USD = 7.25 CNY · 2026-12-12' },
      EUR: { sym: '€', rate: 1 / 7.82, note: '汇率基准：1 EUR = 7.82 CNY · 2026-12-12' },
    };
    const unitMap = {
      yuan: { label: '元', div: 1, dec: 0 },
      k:    { label: '千元', div: 1000, dec: 1 },
      wan:  { label: '万元', div: 10000, dec: 2 },
      m:    { label: '百万', div: 1000000, dec: 2 },
    };
    const raw = [
      { name: '华东大区', q3: 4120000, q4: 5180000 },
      { name: '华南大区', q3: 3250000, q4: 3640000 },
      { name: '华北大区', q3: 2890000, q4: 2740000 },
    ];
    const cm = currMap[ui.tblCurr];
    const um = unitMap[ui.tblUnit];
    const totQ3 = raw.reduce((s, r) => s + r.q3, 0);
    const totQ4 = raw.reduce((s, r) => s + r.q4, 0);
    const fmtAmt = (v) => cm.sym + ((v * cm.rate) / um.div).toLocaleString('en-US', { minimumFractionDigits: um.dec, maximumFractionDigits: um.dec });
    const unitTag = ui.tblMode === 'abs' ? \`(\${ui.tblCurr} · \${um.label})\` : (ui.tblMode === 'share' ? '(列占比 %)' : '(环比变化)');

    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;font-size:11.5px;">
        <div style="display:flex;gap:4px;align-items:center;">
          \${['CNY','USD','EUR'].map(c=>\`<button class="btn btn-xs \${ui.tblCurr===c?'primary':''}" onclick="ui.tblCurr='\${c}';renderGrid()">\${currMap[c].sym} \${c}</button>\`).join('')}
        </div>
        <div style="display:flex;gap:4px;align-items:center;">
          \${[['yuan','元'],['k','千'],['wan','万'],['m','百万']].map(([k,l])=>\`<button class="btn btn-xs \${ui.tblUnit===k?'picked':''}" onclick="ui.tblUnit='\${k}';renderGrid()">\${l}</button>\`).join('')}
        </div>
        <div style="display:flex;gap:4px;align-items:center;">
          \${[['abs','绝对值'],['share','占比%'],['mom','环比Δ%']].map(([k,l])=>\`<button class="btn btn-xs \${ui.tblMode===k?'primary':''}" onclick="ui.tblMode='\${k}';renderGrid()">\${l}</button>\`).join('')}
        </div>
      </div>
      <table class="d-table">
        <thead><tr><th>大区</th><th class="num">Q3 营收 \${unitTag}</th><th class="num">Q4 营收 \${unitTag}</th></tr></thead>
        <tbody>
          \${raw.map(r => {
            const mom = ((r.q4 - r.q3) / r.q3 * 100);
            const c1 = ui.tblMode === 'abs' ? fmtAmt(r.q3) : (ui.tblMode === 'share' ? (r.q3 / totQ3 * 100).toFixed(1) + '%' : '基期 100%');
            const c2 = ui.tblMode === 'abs' ? fmtAmt(r.q4) : (ui.tblMode === 'share' ? (r.q4 / totQ4 * 100).toFixed(1) + '%' : (mom >= 0 ? '+' : '') + mom.toFixed(1) + '%');
            return \`<tr>
              <td style="font-weight:600;">\${r.name}</td>
              <td class="num" style="color:var(--c-muted);">\${c1}</td>
              <td class="num" style="font-weight:700;color:\${ui.tblMode==='mom'?(mom>=0?'var(--c-success)':'var(--c-danger)'):'var(--c-ink)'};">\${c2}</td>
            </tr>\`;
          }).join('')}
          <tr style="font-weight:700;background:color-mix(in srgb,var(--c-primary) 7%,var(--c-surface));">
            <td>合计</td>
            <td class="num">\${ui.tblMode==='abs'?fmtAmt(totQ3):(ui.tblMode==='share'?'100.0%':'—')}</td>
            <td class="num" style="color:var(--c-primary);">\${ui.tblMode==='abs'?fmtAmt(totQ4):(ui.tblMode==='share'?'100.0%':'+'+((totQ4-totQ3)/totQ3*100).toFixed(1)+'%')}</td>
          </tr>
        </tbody>
      </table>
      <div style="padding:6px 12px;font-size:11px;color:var(--c-muted);background:var(--c-canvas);display:flex;justify-content:space-between;">
        <span>\${cm.note}</span><span>单位统一标注于表头 · tabular-nums</span>
      </div>
    </div>\`;
  }

  if (id === 'table-column-customizer') {
    const allCols = [
      ['region', '大区', false],
      ['rev', '营收(万)', true],
      ['margin', '毛利率', true],
      ['yoy', '同比', true],
      ['cost', '成本(万)', true],
      ['owner', '负责人', false],
    ];
    const data = [
      { region: '华东大区', rev: '¥518', margin: '68.4%', yoy: '+25.7%', cost: '¥164', owner: '张伟' },
      { region: '华南大区', rev: '¥364', margin: '61.2%', yoy: '+12.0%', cost: '¥141', owner: '陈静' },
      { region: '华北大区', rev: '¥274', margin: '54.8%', yoy: '-5.2%',  cost: '¥124', owner: '李明' },
    ];
    const activeCols = allCols.filter(([k]) => ui.colVisible[k]);
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;">
        <div style="display:flex;gap:4px;flex-wrap:wrap;">
          \${[['exec','老板精简视图'],['fin','财务全字段'],['ops','大区运营视图']].map(([k,l])=>\`<button class="btn btn-xs \${ui.colView===k?'primary':''}" onclick="applyColView('\${k}')">\${l}</button>\`).join('')}
        </div>
        <button class="btn btn-xs \${ui.colCfgOpen?'picked':''}" onclick="ui.colCfgOpen=!ui.colCfgOpen;renderGrid()">⚙ 列配置 (\${activeCols.length}/6)</button>
      </div>
      \${ui.colCfgOpen ? \`
        <div style="padding:8px 12px;background:var(--c-canvas);border-bottom:1px solid var(--c-border);display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px;">
          <span style="color:var(--c-muted);font-weight:600;">勾选展示列：</span>
          \${allCols.map(([k,l])=>\`<span onclick="if('\${k}'!=='region'){ui.colVisible['\${k}']=!ui.colVisible['\${k}'];ui.colView='custom';renderGrid();}" style="display:inline-flex;align-items:center;gap:4px;cursor:\${k==='region'?'not-allowed':'pointer'};opacity:\${k==='region'?0.6:1};"><span class="chk-box \${ui.colVisible[k]?'on':''}">\${ui.colVisible[k]?'✓':''}</span>\${l}</span>\`).join('')}
        </div>
      \` : ''}
      <table class="d-table">
        <thead><tr>\${activeCols.map(([,l,isN])=>\`<th class="\${isN?'num':''}">\${l}</th>\`).join('')}</tr></thead>
        <tbody>
          \${data.map(r=>\`<tr>\${activeCols.map(([k,,isN])=>\`<td class="\${isN?'num':''}" style="font-weight:\${k==='region'||k==='rev'?600:400};">\${r[k]}</td>\`).join('')}</tr>\`).join('')}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'overlay-modal-drawer') {
    const t = ui.ovType;
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        \${[['drawer','右侧滑出抽屉（BI推荐）'],['modal','居中标准弹窗'],['confirm','高危二次确认框'],['fullscreen','全屏分析弹窗']].map(([k,l])=>\`<button class="btn btn-xs \${t===k?'primary':''}" onclick="ui.ovType='\${k}';renderGrid()">\${l}</button>\`).join('')}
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
        <div style="position:absolute;inset:0;background:rgba(15,23,42,0.38);display:flex;align-items:\${t==='drawer'?'stretch':'center'};justify-content:\${t==='drawer'?'flex-end':'center'};padding:\${t==='drawer'?'0':(t==='fullscreen'?'8px':'14px')};">
          \${t === 'drawer' ? \`
            <div style="width:54%;background:var(--c-surface);border-left:1px solid var(--c-border);display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;box-shadow:-8px 0 24px rgba(0,0,0,0.18);">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;padding-bottom:8px;border-bottom:1px solid var(--c-border);"><span>订单详情抽屉（560px）</span><span style="opacity:.6;">✕</span></div>
                <div style="font-size:11.5px;color:var(--c-muted);margin-top:8px;line-height:1.5;">保留左侧主表上下文不被完全遮住，最适合查看详情、编辑多字段表单或查看指标口径。</div>
              </div>
              <div style="display:flex;justify-content:flex-end;gap:6px;padding-top:8px;border-top:1px solid var(--c-border);">
                <button class="btn btn-xs">取消</button><button class="btn btn-xs primary">保存修改</button>
              </div>
            </div>
          \` : t === 'modal' ? \`
            <div style="width:68%;background:var(--c-surface);border-radius:var(--r-card);padding:12px 14px;box-shadow:0 16px 40px rgba(0,0,0,0.24);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;"><span>新建报表订阅（Center Modal · 520px）</span><span style="opacity:.6;">✕</span></div>
              <div style="font-size:11.5px;color:var(--c-muted);">聚焦处理 2~5 个字段的短任务，Esc 或点遮罩可关闭。</div>
              <div style="height:26px;border-radius:6px;border:1px solid var(--c-border);background:var(--c-canvas);"></div>
              <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:4px;">
                <button class="btn btn-xs">取消</button><button class="btn btn-xs primary">立即创建</button>
              </div>
            </div>
          \` : t === 'confirm' ? \`
            <div style="width:60%;background:var(--c-surface);border-radius:var(--r-card);padding:14px;box-shadow:0 16px 40px rgba(0,0,0,0.26);display:flex;flex-direction:column;gap:8px;">
              <div style="display:flex;align-items:center;gap:7px;font-size:13px;font-weight:700;color:var(--c-danger);"><span>⚠</span><span>确认删除已选的 3 条预算单？</span></div>
              <div style="font-size:11.5px;color:var(--c-muted);line-height:1.45;">删除后关联子明细将一并移除且不可撤销。</div>
              <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:4px;">
                <button class="btn btn-xs">暂不删除</button>
                <button class="btn btn-xs" style="background:var(--c-danger);color:#fff;border-color:var(--c-danger);">确认删除 3 条</button>
              </div>
            </div>
          \` : \`
            <div style="width:100%;height:100%;background:var(--c-surface);border-radius:8px;padding:12px 14px;display:flex;flex-direction:column;justify-content:space-between;">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;padding-bottom:8px;border-bottom:1px solid var(--c-border);">
                <span>全屏沉浸分析模式（Fullscreen · 94vw × 92vh）</span><button class="btn btn-xs">退出全屏 ✕</button>
              </div>
              <div style="flex:1;margin:8px 0;border:1px dashed var(--c-primary);border-radius:6px;display:grid;place-items:center;font-size:12px;color:var(--c-primary);background:color-mix(in srgb,var(--c-primary) 6%,var(--c-surface));">超大可视化画布 / 20列超宽财务明细专注编辑区</div>
            </div>
          \`}
        </div>
      </div>
    </div>\`;
  }

  if (id === 'overlay-popover-toast') {
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <!-- Top Alert Banner -->
      <div style="padding:7px 10px;border-radius:6px;background:color-mix(in srgb,var(--c-warning) 14%,var(--c-surface));border:1px solid color-mix(in srgb,var(--c-warning) 35%,transparent);font-size:11.5px;display:flex;justify-content:space-between;align-items:center;color:var(--c-ink);">
        <span><strong>▲ 顶部通栏横幅（Banner）：</strong>今日 T+1 数仓任务延迟约 20 分钟，预计 09:30 完成更新。</span>
        <span style="font-weight:700;color:var(--c-warning);cursor:pointer;" onclick="showToast('已刷新数据状态')">重试</span>
      </div>

      <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:12px;align-items:start;">
        <!-- Popover Demo -->
        <div>
          <div style="display:flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;margin-bottom:6px;">
            <span>净毛利率 64.2%</span>
            <button class="btn btn-xs \${ui.popOpen?'picked':''}" onclick="ui.popOpen=!ui.popOpen;renderGrid()">? 口径气泡</button>
          </div>
          \${ui.popOpen ? \`<div style="padding:9px 11px;border-radius:8px;background:var(--c-surface);border:1px solid var(--c-border);box-shadow:0 8px 22px rgba(0,0,0,0.1);font-size:11.5px;color:var(--c-muted);line-height:1.5;">
            <strong style="color:var(--c-ink);display:block;margin-bottom:3px;">Popover 气泡交互卡</strong>
            公式 = (净营收 − 直接云成本) ÷ 净营收；点击外部即收起，不锁死页面。
          </div>\` : '<div style="font-size:11.5px;color:var(--c-muted);">点击上方「? 口径气泡」弹出非阻断卡片</div>'}
        </div>

        <!-- Tooltip + Toast Triggers -->
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:inline-flex;align-items:center;gap:6px;">
            <span style="padding:4px 8px;border-radius:6px;background:var(--c-ink);color:var(--c-canvas);font-size:11px;">Tooltip：深色极简纯文本提示</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-xs primary" onclick="showToast('✓ 保存成功（2 秒后自动消失的 Toast）')">触发成功 Toast</button>
            <button class="btn btn-xs" style="color:var(--c-danger);" onclick="showToast('✕ 导出超时，请缩小时间区间重试')">触发报错 Toast</button>
          </div>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'table-inline-click-edit') {
    const dirtyCnt = Object.keys(ui.inlineDirty).length;
    const cell = (idx, field, isNum) => {
      const key = idx + ':' + field;
      const isEd = ui.inlineEditing === key;
      const isDirty = ui.inlineDirty[key];
      const val = ui.inlineData[idx][field];
      if (isEd) {
        return \`<td class="\${isNum?'num':''}" style="padding:4px 6px;"><input class="d-input \${isNum?'num':''}" autofocus type="\${isNum?'number':'text'}" value="\${val}" onblur="saveInlineCell(\${idx},'\${field}',this.value,\${isNum})" onkeydown="if(event.key==='Enter') this.blur()" /></td>\`;
      }
      return \`<td class="\${isNum?'num':''}" style="cursor:text;position:relative;" title="点击直接编辑" onclick="ui.inlineEditing='\${key}';renderGrid()">
        \${isDirty ? '<span style="position:absolute;top:0;right:0;width:0;height:0;border-top:8px solid var(--c-primary);border-left:8px solid transparent;"></span>' : ''}
        \${isNum && field==='price' ? '¥' + Number(val).toLocaleString() : val}
      </td>\`;
    };
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:7px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);display:flex;justify-content:space-between;align-items:center;font-size:12px;">
        <span style="color:var(--c-muted);">点击任意商品名、单价或库存格即可原地修改 \${dirtyCnt ? \`· <strong style="color:var(--c-primary);">已改动 \${dirtyCnt} 处</strong>\` : ''}</span>
        \${dirtyCnt ? \`<div style="display:flex;gap:5px;"><button class="btn btn-xs" onclick="ui.inlineDirty={};renderGrid()">清除标记</button><button class="btn btn-xs primary" onclick="ui.inlineDirty={};showToast('已批量保存修改');renderGrid()">保存全部</button></div>\` : ''}
      </div>
      <table class="d-table">
        <thead><tr><th>SKU</th><th>商品名称（可点击编辑）</th><th class="num">单价（可点击）</th><th class="num">库存（可点击）</th></tr></thead>
        <tbody>
          \${ui.inlineData.map((r, i) => \`<tr>
            <td style="font-family:var(--font-mono);color:var(--c-muted);">\${r.id}</td>
            \${cell(i,'name',false)}\${cell(i,'price',true)}\${cell(i,'stock',true)}
          </tr>\`).join('')}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'table-batch-toolbar') {
    const rows = [
      ['T-01', '华东区 Q4 市场费用报销', '李明', '¥14,200'],
      ['T-02', '研发测试服务器采购单', '张伟', '¥32,000'],
      ['T-03', '外部设计顾问结算单', '陈静', '¥8,500'],
    ];
    const cnt = ui.batchSelected.size;
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      \${cnt > 0 ? \`
        <div style="padding:8px 12px;background:var(--c-primary);color:var(--c-on-primary);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12.5px;">
          <strong>已选中 \${cnt} 条单据</strong>
          <div style="display:flex;gap:6px;align-items:center;">
            <button class="btn btn-xs" style="background:rgba(255,255,255,0.18);color:inherit;border-color:transparent;" onclick="showToast('已批量审批通过 '+ui.batchSelected.size+' 条')">批量审批</button>
            <button class="btn btn-xs" style="background:rgba(255,255,255,0.18);color:inherit;border-color:transparent;" onclick="showToast('已导出选中数据')">导出</button>
            <button class="btn btn-xs" style="background:transparent;color:inherit;border-color:rgba(255,255,255,0.35);" onclick="ui.batchSelected.clear();renderGrid()">取消</button>
          </div>
        </div>
      \` : \`
        <div style="padding:8px 12px;background:var(--c-surface-2);border-bottom:1px solid var(--c-border);font-size:12px;color:var(--c-muted);">
          勾选下方任意行，顶部栏将立即切换为高亮批量操作条
        </div>
      \`}
      <table class="d-table">
        <thead><tr><th style="width:32px;"></th><th>待审批单据</th><th>提交人</th><th class="num">金额</th></tr></thead>
        <tbody>
          \${rows.map(r => {
            const on = ui.batchSelected.has(r[0]);
            return \`<tr style="cursor:pointer;background:\${on?'color-mix(in srgb,var(--c-primary) 9%,var(--c-surface))':'transparent'};" onclick="toggleBatchRow('\${r[0]}')">
              <td><span class="chk-box \${on?'on':''}">\${on?'✓':''}</span></td>
              <td style="font-weight:\${on?600:400};">\${r[1]}</td><td>\${r[2]}</td><td class="num">\${r[3]}</td>
            </tr>\`;
          }).join('')}
        </tbody>
      </table>
    </div>\`;
  }

  if (id === 'table-drawer-preview') {
    const items = [
      { id: 'TK-301', title: '支付回调超时告警', owner: 'Alex', status: '处理中', sla: '剩余 18m', detail: '华东节点 Webhook 响应超过 3000ms，已触发自动重试队列，需核查网关限流阈值。' },
      { id: 'TK-302', title: '大客户权限角色扩容', owner: 'Sarah', status: '待审核', sla: '剩余 2h', detail: '星辰科技申请将企业管理员席位由 20 扩容至 50，商务合同已归档。' },
      { id: 'TK-303', title: '月度发票自动开具失败', owner: 'Mike', status: '已完成', sla: '已闭环', detail: '税号格式校验修复完成，已重推开票并发送 PDF 至客户财务邮箱。' },
    ];
    const cur = items.find(x => x.id === ui.splitActive) || items[0];
    return \`<div class="demo-box" style="padding:0;overflow:hidden;display:grid;grid-template-columns:1.15fr 1fr;">
      <div style="border-right:1px solid var(--c-border);">
        <table class="d-table">
          <thead><tr><th>工单列表（点击行切换）</th><th>状态</th></tr></thead>
          <tbody>
            \${items.map(it => {
              const act = it.id === cur.id;
              return \`<tr style="cursor:pointer;background:\${act?'color-mix(in srgb,var(--c-primary) 10%,var(--c-surface))':'transparent'};box-shadow:\${act?'inset 3px 0 0 var(--c-primary)':'none'};" onclick="ui.splitActive='\${it.id}';renderGrid()">
                <td><div style="font-weight:600;font-size:12.5px;">\${it.title}</div><div style="font-size:11px;font-family:var(--font-mono);color:var(--c-muted);">\${it.id} · \${it.owner}</div></td>
                <td><span class="d-pill">\${it.status}</span></td>
              </tr>\`;
            }).join('')}
          </tbody>
        </table>
      </div>
      <div style="padding:12px 14px;background:var(--c-canvas);display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-family:var(--font-mono);font-size:11.5px;color:var(--c-primary);font-weight:700;">\${cur.id}</span>
          <span class="d-pill">\${cur.sla}</span>
        </div>
        <strong style="font-size:13.5px;">\${cur.title}</strong>
        <p style="margin:0;font-size:12px;color:var(--c-muted);line-height:1.55;">\${cur.detail}</p>
        <div style="margin-top:auto;padding-top:8px;display:flex;gap:6px;">
          <button class="btn btn-xs primary" onclick="showToast('已处理 '+ui.splitActive)">立即处理</button>
          <button class="btn btn-xs">转派</button>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'table-view-switcher') {
    const items = [
      { id: 'FE-12', name: '设计令牌自动同步', status: '进行中', owner: 'AL', score: '85%' },
      { id: 'FE-15', name: '表格虚拟滚动优化', status: '待开始', owner: 'SC', score: '20%' },
      { id: 'FE-18', name: '审批流表单校验器', status: '已完成', owner: 'MK', score: '100%' },
    ];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:12px;color:var(--c-muted);">同一份数据实时切换 3 种视图：</span>
        <div style="display:inline-flex;gap:4px;">
          \${[['table','☰ 表格'],['card','⊞ 卡片'],['kanban','▥ 看板']].map(([k,l])=>\`<button class="btn btn-xs \${ui.multiView===k?'primary':''}" onclick="ui.multiView='\${k}';renderGrid()">\${l}</button>\`).join('')}
        </div>
      </div>
      \${ui.multiView === 'table' ? \`
        <table class="d-table">
          <thead><tr><th>编号</th><th>任务名</th><th>状态</th><th class="num">进度</th></tr></thead>
          <tbody>\${items.map(x=>\`<tr><td style="font-family:var(--font-mono);">\${x.id}</td><td style="font-weight:600;">\${x.name}</td><td><span class="d-pill">\${x.status}</span></td><td class="num">\${x.score}</td></tr>\`).join('')}</tbody>
        </table>
      \` : ui.multiView === 'card' ? \`
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          \${items.map(x=>\`<div style="padding:10px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-family:var(--font-mono);color:var(--c-muted);"><span>\${x.id}</span><span>\${x.score}</span></div>
            <strong style="font-size:12.5px;">\${x.name}</strong>
            <div><span class="d-pill">\${x.status}</span></div>
          </div>\`).join('')}
        </div>
      \` : \`
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
          \${['待开始','进行中','已完成'].map(col=>\`<div style="padding:8px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);">
            <div style="font-size:11.5px;font-weight:700;color:var(--c-muted);margin-bottom:6px;">\${col}</div>
            \${items.filter(x=>x.status===col).map(x=>\`<div style="padding:8px;border:1px solid var(--c-border);border-radius:6px;background:var(--c-surface);font-size:12px;font-weight:600;">\${x.name}<div style="font-size:11px;color:var(--c-muted);margin-top:3px;">\${x.id} · \${x.score}</div></div>\`).join('')}
          </div>\`).join('')}
        </div>
      \`}
    </div>\`;
  }

  if (id === 'table-visual-cells') {
    const rows = [
      { name: '搜索引擎投放', sub: 'SEM · 华东', path: 'M2 16 L18 14 L34 11 L50 8 L66 4', score: 94, level: 'success', team: ['A','L'], pct: 92 },
      { name: '内容社媒矩阵', sub: '小红书/B站', path: 'M2 10 L18 13 L34 9 L50 12 L66 10', score: 71, level: 'warning', team: ['S','C','M'], pct: 68 },
      { name: '线下展会线索', sub: 'Q4 峰会', path: 'M2 5 L18 8 L34 11 L50 14 L66 16', score: 43, level: 'danger', team: ['R'], pct: 41 },
    ];
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <table class="d-table">
        <thead><tr><th>渠道名称</th><th>近7日趋势</th><th style="text-align:center;">热力评分</th><th>协作人</th><th style="width:110px;">达成率</th></tr></thead>
        <tbody>
          \${rows.map(r => \`<tr>
            <td><div style="font-weight:600;">\${r.name}</div><div style="font-size:11px;color:var(--c-muted);">\${r.sub}</div></td>
            <td><svg width="68" height="20" viewBox="0 0 68 20" fill="none"><path d="\${r.path}" stroke="var(--c-\${r.level})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></td>
            <td style="text-align:center;"><span class="num" style="display:inline-block;padding:3px 9px;border-radius:6px;font-weight:700;background:color-mix(in srgb,var(--c-\${r.level}) 16%,var(--c-surface));color:var(--c-\${r.level});">\${r.score} 分</span></td>
            <td><div style="display:flex;">\${r.team.map((m,i)=>\`<span style="width:22px;height:22px;border-radius:50%;background:var(--c-primary);color:var(--c-on-primary);border:2px solid var(--c-surface);font-size:10px;font-weight:700;display:grid;place-items:center;margin-left:\${i?-6:0}px;">\${m}</span>\`).join('')}</div></td>
            <td><div style="display:flex;align-items:center;gap:6px;"><div style="flex:1;height:6px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:\${r.pct}%;height:100%;background:var(--c-\${r.level});"></div></div><span class="num" style="font-size:11px;">\${r.pct}%</span></div></td>
          </tr>\`).join('')}
        </tbody>
      </table>
    </div>\`;
  }

  // --- 5 KPI Metric Card Demos ---
  if (id === 'kpi-trend-sparkline') {
    return \`<div class="demo-box" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--c-canvas);border:none;padding:0;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--c-muted);">
          <span>月经常性收入 MRR</span>
          <span style="padding:2px 7px;border-radius:99px;font-size:11px;font-weight:700;background:color-mix(in srgb,var(--c-success) 15%,var(--c-surface));color:var(--c-success);">↑ +18.4%</span>
        </div>
        <div class="num" style="text-align:left;font-size:26px;font-weight:700;letter-spacing:-0.03em;">¥128,450</div>
        <div style="font-size:11.5px;color:var(--c-muted);">较上月同期 +¥19,920</div>
        <svg viewBox="0 0 160 36" width="100%" height="34" fill="none">
          <defs><linearGradient id="spGrad1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--c-primary)" stop-opacity="0.28"/><stop offset="100%" stop-color="var(--c-primary)" stop-opacity="0"/></linearGradient></defs>
          <path d="M2 30 L26 24 L52 27 L80 16 L108 18 L134 9 L158 4 L158 36 L2 36 Z" fill="url(#spGrad1)"/>
          <path d="M2 30 L26 24 L52 27 L80 16 L108 18 L134 9 L158 4" stroke="var(--c-primary)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="158" cy="4" r="3" fill="var(--c-primary)"/>
        </svg>
      </div>
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;flex-direction:column;gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--c-muted);">
          <span>客户流失率 Churn</span>
          <span style="padding:2px 7px;border-radius:99px;font-size:11px;font-weight:700;background:color-mix(in srgb,var(--c-danger) 15%,var(--c-surface));color:var(--c-danger);">↑ +0.6%</span>
        </div>
        <div class="num" style="text-align:left;font-size:26px;font-weight:700;letter-spacing:-0.03em;">2.4%</div>
        <div style="font-size:11.5px;color:var(--c-muted);">需重点回访 SMB 续约客户</div>
        <svg viewBox="0 0 160 36" width="100%" height="34" fill="none">
          <path d="M2 28 L30 26 L60 22 L90 25 L120 14 L158 9" stroke="var(--c-danger)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="158" cy="9" r="3" fill="var(--c-danger)"/>
        </svg>
      </div>
    </div>\`;
  }

  if (id === 'kpi-goal-progress') {
    const pct = 82;
    const dash = 157;
    const off = Math.round(dash * (1 - pct / 100));
    return \`<div class="demo-box" style="display:grid;grid-template-columns:1.1fr 1fr;gap:12px;background:var(--c-canvas);border:none;padding:0;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--c-muted);"><span>Q4 销售额目标进度</span><strong style="color:var(--c-primary);">82%</strong></div>
        <div>
          <span class="num" style="font-size:24px;font-weight:700;">¥820k</span>
          <span style="font-size:12px;color:var(--c-muted);margin-left:6px;">/ 目标 ¥1,000k</span>
        </div>
        <div>
          <div style="height:8px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;">
            <div style="width:82%;height:100%;background:var(--c-primary);border-radius:99px;"></div>
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--c-muted);margin-top:5px;"><span>距目标还差 ¥180k</span><span>剩余 18 天</span></div>
        </div>
      </div>
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <div style="font-size:12px;color:var(--c-muted);margin-bottom:6px;">年度预算消耗率</div>
          <div class="num" style="text-align:left;font-size:22px;font-weight:700;">¥4.1M</div>
          <div style="font-size:11.5px;color:var(--c-warning);font-weight:600;margin-top:4px;">● 接近 85% 预警线</div>
        </div>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="25" fill="none" stroke="var(--c-surface-2)" stroke-width="6"/>
          <circle cx="32" cy="32" r="25" fill="none" stroke="var(--c-warning)" stroke-width="6" stroke-dasharray="\${dash}" stroke-dashoffset="\${off}" stroke-linecap="round" transform="rotate(-90 32 32)"/>
          <text x="32" y="36" text-anchor="middle" font-size="13" font-weight="700" fill="var(--c-ink)">82%</text>
        </svg>
      </div>
    </div>\`;
  }

  if (id === 'kpi-comparison-multi') {
    return \`<div class="demo-box" style="padding:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:12px;border-bottom:1px solid var(--c-border);">
        <div>
          <div style="font-size:12px;color:var(--c-muted);">本月签约总合同额（含构成拆解）</div>
          <div class="num" style="text-align:left;font-size:28px;font-weight:700;margin-top:3px;">¥642,800</div>
        </div>
        <span class="d-pill">较上月 +14.2%</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:0;padding-top:12px;">
        \${[['新签客户','¥368,000','占比 57%'],['老客续费','¥194,800','占比 30%'],['增购扩容','¥80,000','占比 13%']].map((x, i) => \`
          <div style="padding:\${i===0?'0 10px 0 0':(i===2?'0 0 0 12px':'0 12px')};\${i>0?'border-left:1px solid var(--c-border);':''}">
            <div style="font-size:11.5px;color:var(--c-muted);">\${x[0]}</div>
            <div class="num" style="text-align:left;font-size:15px;font-weight:700;margin:3px 0;">\${x[1]}</div>
            <div style="font-size:11px;color:var(--c-primary);font-weight:600;">\${x[2]}</div>
          </div>
        \`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'kpi-hero-bento') {
    return \`<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:10px;">
      <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-card);padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
        <div>
          <span class="d-pill">★ 北极星核心指标</span>
          <div style="font-size:12.5px;color:var(--c-muted);margin-top:8px;">平台月度交易总额 GMV</div>
          <div class="num" style="text-align:left;font-size:30px;font-weight:700;margin-top:2px;">¥12.48M</div>
        </div>
        <div style="display:flex;align-items:flex-end;gap:4px;height:36px;">
          \${[42,56,48,66,74,69,88,100].map((h,i)=>\`<span style="flex:1;height:\${h}%;border-radius:3px;background:\${i===7?'var(--c-primary)':'color-mix(in srgb,var(--c-primary) 28%,var(--c-surface-2))'};"></span>\`).join('')}
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        \${[['付费企业','1,284','+6.4%'],['客单价','¥9,720','+2.1%'],['转化率','4.82%','+0.5%'],['复购率','68.5%','+3.2%']].map(k=>\`
          <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-btn);padding:10px 11px;">
            <div style="font-size:11px;color:var(--c-muted);">\${k[0]}</div>
            <div class="num" style="text-align:left;font-size:16px;font-weight:700;margin:3px 0;">\${k[1]}</div>
            <div style="font-size:11px;color:var(--c-success);font-weight:600;">\${k[2]}</div>
          </div>
        \`).join('')}
      </div>
    </div>\`;
  }

  if (id === 'kpi-status-alert') {
    const cards = [
      { title: 'API 可用性 SLA', val: '99.98%', rule: '安全线 ≥ 99.9%', status: '运行正常', color: 'success', act: '查看监控 →' },
      { title: '队列积压任务', val: '1,420', rule: '预警线 > 1,000', status: '轻度预警', color: 'warning', act: '扩容消费 →' },
      { title: '支付失败率', val: '3.85%', rule: '红线 > 2.0%', status: '严重告警', color: 'danger', act: '立即排查 →' },
    ];
    return \`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
      \${cards.map(c=>\`
        <div style="background:var(--c-surface);border:1px solid var(--c-border);border-left:4px solid var(--c-\${c.color});border-radius:var(--r-btn);padding:12px;display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:var(--c-\${c.color});">
            <span style="width:7px;height:7px;border-radius:50%;background:var(--c-\${c.color});"></span>\${c.status}
          </div>
          <div style="font-size:12px;color:var(--c-muted);">\${c.title}</div>
          <div class="num" style="text-align:left;font-size:21px;font-weight:700;">\${c.val}</div>
          <div style="font-size:11px;color:var(--c-muted);padding-top:6px;border-top:1px solid var(--c-border);display:flex;justify-content:space-between;">
            <span>\${c.rule}</span>
            <span style="color:var(--c-primary);font-weight:600;cursor:pointer;" onclick="showToast('进入 \${c.title}')">\${c.act}</span>
          </div>
        </div>
      \`).join('')}
    </div>\`;
  }

  // --- 5 Page Section / Chapter Divider Demos ---
  if (id === 'section-accent-bar') {
    const isNum = ui.secHeaderStyle === 'num';
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:14px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs \${!isNum?'primary':''}" onclick="ui.secHeaderStyle='bar';renderGrid()">左侧主色竖条风</button>
        <button class="btn btn-xs \${isNum?'primary':''}" onclick="ui.secHeaderStyle='num';renderGrid()">等宽编号章节风 (01/02)</button>
      </div>
      \${[['01','基本信息与归属','用于标识单据来源部门与负责人','编辑本节'],['02','财务结算明细','汇总各渠道费用并校验税率','导出明细']].map(([n,t,s,btn])=>\`
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-bottom:9px;border-bottom:1px solid var(--c-border);">
            <div style="display:flex;align-items:center;gap:10px;">
              \${isNum
                ? \`<span style="font-family:var(--font-mono);font-size:11.5px;font-weight:700;padding:3px 7px;border-radius:6px;background:var(--c-primary);color:var(--c-on-primary);">\${n}</span>\`
                : \`<span style="width:4px;height:28px;border-radius:99px;background:var(--c-primary);flex-shrink:0;"></span>\`}
              <div>
                <div style="font-size:14px;font-weight:700;">\${t}</div>
                <div style="font-size:11.5px;color:var(--c-muted);">\${s}</div>
              </div>
            </div>
            <button class="btn btn-xs">\${btn}</button>
          </div>
          <div style="padding:10px 0 2px;font-size:12px;color:var(--c-muted);">（此处放置「\${t}」对应的表单或表格内容区域...）</div>
        </div>
      \`).join('')}
    </div>\`;
  }

  if (id === 'section-centered-label') {
    const lineCss = ui.secLineStyle === 'dashed'
      ? 'border-top:1px dashed var(--c-border);'
      : (ui.secLineStyle === 'fade'
        ? 'height:1px;background:linear-gradient(90deg,transparent,var(--c-border),transparent);border:none;'
        : 'border-top:1px solid var(--c-border);');
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:16px;">
      <div style="display:flex;gap:6px;">
        \${[['solid','实线分隔'],['dashed','虚线分隔'],['fade','两端淡出渐变']].map(([k,l])=>\`<button class="btn btn-xs \${ui.secLineStyle===k?'primary':''}" onclick="ui.secLineStyle='\${k}';renderGrid()">\${l}</button>\`).join('')}
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span style="flex:1;\${lineCss}"></span>
        <span style="font-size:12px;font-weight:700;color:var(--c-muted);letter-spacing:0.06em;">第一章 · 核心必填字段</span>
        <span style="flex:1;\${lineCss}"></span>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span style="flex:1;\${lineCss}"></span>
        <span class="d-pill">第二章 · 高级配置（选填）</span>
        <span style="flex:1;\${lineCss}"></span>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <span style="font-size:12px;font-weight:700;color:var(--c-ink);">左对齐标题 + 右延展细线</span>
        <span style="flex:1;\${lineCss}"></span>
      </div>
    </div>\`;
  }

  if (id === 'section-band-alternation') {
    return \`<div class="demo-box" style="padding:0;overflow:hidden;">
      <div style="padding:14px 18px;background:var(--c-surface);">
        <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">SECTION 01 · CANVAS BAND</div>
        <div style="font-size:14px;font-weight:700;margin-top:3px;">浅色主画布章节（无生硬边框）</div>
        <div style="font-size:12px;color:var(--c-muted);margin-top:2px;">依靠背景明暗对比与上下留白自然分隔章节。</div>
      </div>
      <div style="padding:14px 18px;background:var(--c-surface-2);">
        <div style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-primary);font-weight:700;">SECTION 02 · TINTED SURFACE BAND</div>
        <div style="font-size:14px;font-weight:700;margin-top:3px;">柔和浅灰交替色带</div>
        <div style="font-size:12px;color:var(--c-muted);margin-top:2px;">适合放数据总览、客户案例或参数对照表。</div>
      </div>
      <div style="padding:14px 18px;background:var(--c-ink);color:var(--c-canvas);">
        <div style="font-family:var(--font-mono);font-size:10.5px;opacity:0.75;font-weight:700;">SECTION 03 · INVERSE EMPHASIS BAND</div>
        <div style="font-size:14px;font-weight:700;margin-top:3px;">反色深色强调章节带</div>
        <div style="font-size:12px;opacity:0.78;margin-top:2px;">制造强视觉停顿，常用于核心数据亮点或行动召唤（CTA）。</div>
      </div>
    </div>\`;
  }

  if (id === 'section-collapsible-accordion') {
    const secs = [
      ['s1', '01', '基础项目信息', '已完成 4/4', 'success', '包含项目名称、所属部门、负责人与预算周期等必填基础字段。'],
      ['s2', '02', '审批流与权限配置', '进行中 1/3', 'warning', '配置多级审批人节点、抄送角色以及数据可见范围规则。'],
      ['s3', '03', 'Webhook 与第三方集成', '选填', 'primary', '配置外部回调地址、签名密钥与失败重试策略（默认折叠减少干扰）。'],
    ];
    return \`<div style="display:flex;flex-direction:column;gap:8px;">
      \${secs.map(([k, num, title, badge, clr, bodyTxt]) => \`
        <div style="background:var(--c-surface);border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;background:\${ui.accOpen[k]?'var(--c-surface-2)':'var(--c-surface)'};" onclick="ui.accOpen['\${k}']=!ui.accOpen['\${k}'];renderGrid()">
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--c-muted);">\${num}</span>
              <strong style="font-size:13px;">\${title}</strong>
              <span style="font-size:11px;padding:2px 7px;border-radius:99px;font-weight:600;background:color-mix(in srgb,var(--c-\${clr}) 14%,var(--c-surface));color:var(--c-\${clr});">\${badge}</span>
            </div>
            <span style="font-size:11px;color:var(--c-muted);">\${ui.accOpen[k]?'▾ 收起':'▸ 展开'}</span>
          </div>
          \${ui.accOpen[k] ? \`<div style="padding:12px 14px;font-size:12.5px;color:var(--c-muted);border-top:1px solid var(--c-border);">\${bodyTxt}</div>\` : ''}
        </div>
      \`).join('')}
    </div>\`;
  }

  if (id === 'section-tabs-anchor') {
    const isAnchor = ui.secNavMode === 'anchor';
    const tabs = [['overview','概览摘要',''],['finance','财务明细','12'],['logs','审批记录','4'],['settings','高级设置','']];
    const anchors = [['c1','01 经营摘要','展示本季度核心 KPI 指标与环比变化结论。'],['c2','02 渠道拆解','按华东/华南/华北区域对比各渠道投入产出比。'],['c3','03 风险与待办','列出超预算告警项及需要管理层审批的待办清单。']];
    const activeA = anchors.find(a => a[0] === ui.secActiveAnchor) || anchors[0];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-xs \${isAnchor?'primary':''}" onclick="ui.secNavMode='anchor';renderGrid()">左侧目录锚点导航</button>
        <button class="btn btn-xs \${!isAnchor?'primary':''}" onclick="ui.secNavMode='tabs';renderGrid()">顶部下划线章节 Tabs</button>
      </div>
      \${isAnchor ? \`
        <div style="display:grid;grid-template-columns:150px 1fr;gap:14px;border-top:1px solid var(--c-border);padding-top:12px;">
          <div style="display:flex;flex-direction:column;gap:3px;border-left:2px solid var(--c-border);">
            \${anchors.map(([k,l])=>\`<div onclick="ui.secActiveAnchor='\${k}';renderGrid()" style="padding:6px 10px;font-size:12px;cursor:pointer;margin-left:-2px;border-left:2px solid \${ui.secActiveAnchor===k?'var(--c-primary)':'transparent'};color:\${ui.secActiveAnchor===k?'var(--c-primary)':'var(--c-muted)'};font-weight:\${ui.secActiveAnchor===k?700:500};">\${l}</div>\`).join('')}
          </div>
          <div style="padding:10px 12px;background:var(--c-canvas);border-radius:var(--r-btn);border:1px solid var(--c-border);">
            <strong style="font-size:13.5px;">\${activeA[1]}</strong>
            <p style="margin:6px 0 0;font-size:12.5px;color:var(--c-muted);line-height:1.55;">\${activeA[2]}</p>
          </div>
        </div>
      \` : \`
        <div>
          <div style="display:flex;gap:16px;border-bottom:1px solid var(--c-border);">
            \${tabs.map(([k,l,cnt])=>\`
              <div onclick="ui.secActiveTab='\${k}';renderGrid()" style="padding:8px 2px;font-size:13px;cursor:pointer;margin-bottom:-1px;border-bottom:2px solid \${ui.secActiveTab===k?'var(--c-primary)':'transparent'};color:\${ui.secActiveTab===k?'var(--c-primary)':'var(--c-muted)'};font-weight:\${ui.secActiveTab===k?700:500};display:inline-flex;align-items:center;gap:5px;">
                <span>\${l}</span>\${cnt?\`<span style="font-size:10.5px;padding:1px 6px;border-radius:99px;background:var(--c-surface-2);color:var(--c-muted);">\${cnt}</span>\`:''}
              </div>
            \`).join('')}
          </div>
          <div style="padding:12px 2px 2px;font-size:12.5px;color:var(--c-muted);">当前激活章节视图：<strong>\${tabs.find(t=>t[0]===ui.secActiveTab)[1]}</strong>（不同业务板块彻底隔离，避免单页无限拉长）</div>
        </div>
      \`}
    </div>\`;
  }

  // --- 3 New Page Container Width & Navigation Demos ---
  if (id === 'layout-page-width') {
    const modes = {
      full:     { label: '全屏铺满 100%', css: 'width: 100%; padding: 0 16px;', barW: '97%', desc: '几乎无左右空白 · 适合监控大屏与 15+ 列超宽明细表' },
      wide:     { label: '宽屏微留白',    css: 'max-width: 1480px; padding: 0 24px;', barW: '86%', desc: '左右略留呼吸边距 · BI 经营看板与工作台首选' },
      standard: { label: '标准居中',      css: 'max-width: 1180px; margin: 0 auto;', barW: '70%', desc: '左右均衡留白 · 通用 SaaS 分析页与卡片列表' },
      reading:  { label: '居中大留白报告', css: 'max-width: 880px; margin: 0 auto;', barW: '52%', desc: '左右留出大幅高级感空白 · 咨询级数据分析长报告 / PDF' },
    };
    const m = modes[ui.pageWidthMode];
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        \${Object.entries(modes).map(([k,v])=>\`<button class="btn btn-xs \${ui.pageWidthMode===k?'primary':''}" onclick="ui.pageWidthMode='\${k}';renderGrid()">\${v.label}</button>\`).join('')}
      </div>
      <!-- Simulated browser viewport showing exact side margins -->
      <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);background:repeating-linear-gradient(45deg,var(--c-canvas),var(--c-canvas) 6px,var(--c-surface-2) 6px,var(--c-surface-2) 12px);padding:10px 6px;">
        <div style="width:\${m.barW};margin:0 auto;background:var(--c-surface);border:1.5px solid var(--c-primary);border-radius:6px;padding:12px;transition:width .22s ease;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;">
            <strong style="color:var(--c-primary);">内容主容器（\${m.label}）</strong>
            <span style="font-family:var(--font-mono);font-size:10.5px;color:var(--c-muted);">\${m.css}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
            <div style="height:26px;border-radius:4px;background:var(--c-surface-2);"></div>
            <div style="height:26px;border-radius:4px;background:var(--c-surface-2);"></div>
            <div style="height:26px;border-radius:4px;background:var(--c-surface-2);"></div>
          </div>
          <div style="height:36px;border-radius:4px;background:color-mix(in srgb,var(--c-primary) 10%,var(--c-surface));display:grid;place-items:center;font-size:11px;color:var(--c-muted);">\${m.desc}</div>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'nav-sidebar-styles') {
    const items = [
      { id: 'ch1', icon: '◈', title: '01 执行摘要', sub: false, cnt: '' },
      { id: 'ch2', icon: '▤', title: '02 经营趋势分析', sub: false, cnt: '4' },
      { id: 'ch2a', icon: '·', title: '华东大区拆解', sub: true, cnt: '' },
      { id: 'ch3', icon: '⊞', title: '03 异常明细账', sub: false, cnt: '12' },
      { id: 'ch4', icon: '◎', title: '04 行动建议', sub: false, cnt: '' },
    ];
    const st = ui.sideNavStyle;
    const isCol = st === 'collapsible' && ui.sideNavCollapsed;
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;align-items:center;">
        \${[['rail','极简左竖线大纲'],['pill','柔和胶囊侧栏'],['collapsible','可折叠收起图标条'],['floating','悬浮进度目录卡']].map(([k,l])=>\`<button class="btn btn-xs \${st===k?'primary':''}" onclick="ui.sideNavStyle='\${k}';renderGrid()">\${l}</button>\`).join('')}
      </div>

      <div style="display:grid;grid-template-columns:\${isCol?'56px':'190px'} 1fr;gap:12px;transition:grid-template-columns .2s;align-items:start;">
        <!-- Sidebar Preview -->
        <div style="background:\${st==='floating'?'var(--c-surface)':'var(--c-canvas)'};border:1px solid var(--c-border);border-radius:\${st==='floating'?'12px':'var(--r-btn)'};padding:\${st==='floating'?'10px':'8px'};box-shadow:\${st==='floating'?'0 6px 18px rgba(0,0,0,0.08)':'none'};">
          \${st==='collapsible' ? \`
            <div style="display:flex;justify-content:\${isCol?'center':'space-between'};align-items:center;padding:2px 4px 8px;border-bottom:1px solid var(--c-border);margin-bottom:6px;font-size:11px;font-weight:700;">
              \${isCol?'':'<span>报告目录</span>'}
              <button class="btn btn-xs" style="padding:2px 6px;" onclick="ui.sideNavCollapsed=!ui.sideNavCollapsed;renderGrid()">\${isCol?'»':'«'}</button>
            </div>
          \` : st==='floating' ? \`
            <div style="margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--c-muted);margin-bottom:4px;"><span>阅读进度</span><strong style="color:var(--c-primary);">42%</strong></div>
              <div style="height:4px;background:var(--c-surface-2);border-radius:99px;overflow:hidden;"><div style="width:42%;height:100%;background:var(--c-primary);"></div></div>
            </div>
          \` : ''}

          <div style="display:flex;flex-direction:column;gap:2px;\${st==='rail'?'border-left:2px solid var(--c-border);':''}">
            \${items.filter(it => !(isCol && it.sub)).map(it => {
              const act = ui.sideNavActive === it.id;
              if (st === 'rail') {
                return \`<div onclick="ui.sideNavActive='\${it.id}';renderGrid()" style="padding:5px 8px 5px \${it.sub?20:10}px;font-size:12px;cursor:pointer;margin-left:-2px;border-left:2px solid \${act?'var(--c-primary)':'transparent'};color:\${act?'var(--c-primary)':'var(--c-muted)'};font-weight:\${act?700:500};">\${it.title}</div>\`;
              }
              return \`<div onclick="ui.sideNavActive='\${it.id}';renderGrid()" style="padding:6px 8px;padding-left:\${isCol?8:(it.sub?22:8)}px;border-radius:\${st==='pill'?'99px':'6px'};font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:\${isCol?'center':'space-between'};background:\${act?'color-mix(in srgb,var(--c-primary) 13%,var(--c-surface))':'transparent'};color:\${act?'var(--c-primary)':'var(--c-muted)'};font-weight:\${act?700:500};" title="\${it.title}">
                <span style="display:inline-flex;align-items:center;gap:6px;"><span>\${it.icon}</span>\${isCol?'':\`<span>\${it.title}</span>\`}</span>
                \${!isCol && it.cnt ? \`<span style="font-size:10px;padding:1px 6px;border-radius:99px;background:var(--c-surface);color:var(--c-muted);">\${it.cnt}</span>\` : ''}
              </div>\`;
            }).join('')}
          </div>
        </div>

        <!-- Right Main Content Mock -->
        <div style="padding:14px;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);min-height:142px;">
          <div style="font-size:11px;font-family:var(--font-mono);color:var(--c-primary);font-weight:700;">ACTIVE CHAPTER</div>
          <strong style="font-size:14px;display:block;margin:4px 0 6px;">\${items.find(x=>x.id===ui.sideNavActive)?.title || ''}</strong>
          <div style="font-size:12px;color:var(--c-muted);line-height:1.55;">右侧主内容区保持滚动阅读，左侧目录采用 <code>position: sticky</code> 固定跟随；切换上方 4 种风格按钮可直观对比不同侧栏质感。</div>
        </div>
      </div>
    </div>\`;
  }

  if (id === 'nav-inpage-tabs') {
    const tabs = [
      ['t1', '经营总览', ''],
      ['t2', '大区拆解', '6'],
      ['t3', '异常明细', '14'],
      ['t4', '口径说明', ''],
    ];
    const st = ui.tabStyle;
    const activeLbl = tabs.find(x => x[0] === ui.tabActive)?.[1] || '';

    let navHtml = '';
    if (st === 'underline') {
      navHtml = \`<div style="display:flex;gap:18px;border-bottom:1px solid var(--c-border);">
        \${tabs.map(([k,l,c])=>\`<div onclick="ui.tabActive='\${k}';renderGrid()" style="padding:8px 2px;font-size:13px;cursor:pointer;margin-bottom:-1px;border-bottom:2px solid \${ui.tabActive===k?'var(--c-primary)':'transparent'};color:\${ui.tabActive===k?'var(--c-primary)':'var(--c-muted)'};font-weight:\${ui.tabActive===k?700:500};display:inline-flex;align-items:center;gap:5px;">\${l}\${c?\`<span style="font-size:10.5px;padding:1px 6px;border-radius:99px;background:var(--c-surface-2);">\${c}</span>\`:''}</div>\`).join('')}
      </div>\`;
    } else if (st === 'pill') {
      navHtml = \`<div style="display:flex;gap:6px;flex-wrap:wrap;">
        \${tabs.map(([k,l,c])=>\`<button onclick="ui.tabActive='\${k}';renderGrid()" style="border:1px solid \${ui.tabActive===k?'var(--c-primary)':'var(--c-border)'};background:\${ui.tabActive===k?'var(--c-primary)':'var(--c-canvas)'};color:\${ui.tabActive===k?'var(--c-on-primary)':'var(--c-muted)'};padding:6px 13px;border-radius:999px;font-size:12.5px;font-weight:600;cursor:pointer;">\${l}\${c?' ('+c+')':''}</button>\`).join('')}
      </div>\`;
    } else if (st === 'segmented') {
      navHtml = \`<div style="display:inline-flex;background:var(--c-surface-2);padding:3px;border-radius:var(--r-btn);border:1px solid var(--c-border);gap:2px;">
        \${tabs.map(([k,l])=>\`<button onclick="ui.tabActive='\${k}';renderGrid()" style="border:none;padding:6px 14px;border-radius:6px;font-size:12.5px;font-weight:600;cursor:pointer;background:\${ui.tabActive===k?'var(--c-surface)':'transparent'};color:\${ui.tabActive===k?'var(--c-ink)':'var(--c-muted)'};box-shadow:\${ui.tabActive===k?'0 1px 3px rgba(0,0,0,0.1)':'none'};">\${l}</button>\`).join('')}
      </div>\`;
    } else if (st === 'card') {
      navHtml = \`<div style="display:flex;gap:4px;border-bottom:1px solid var(--c-border);">
        \${tabs.map(([k,l,c])=>\`<div onclick="ui.tabActive='\${k}';renderGrid()" style="padding:7px 14px;font-size:12.5px;font-weight:\${ui.tabActive===k?700:500};cursor:pointer;border:1px solid \${ui.tabActive===k?'var(--c-border)':'transparent'};border-bottom:\${ui.tabActive===k?'1px solid var(--c-canvas)':'none'};border-radius:7px 7px 0 0;margin-bottom:-1px;background:\${ui.tabActive===k?'var(--c-canvas)':'transparent'};color:\${ui.tabActive===k?'var(--c-primary)':'var(--c-muted)'};">\${l}\${c?' · '+c:''}</div>\`).join('')}
      </div>\`;
    }

    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:12px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        \${[['underline','① 下划线'],['pill','② 胶囊填充'],['segmented','③ 分段控制槽'],['card','④ 卡片连接'],['vertical','⑤ 左侧竖排']].map(([k,l])=>\`<button class="btn btn-xs \${st===k?'primary':''}" onclick="ui.tabStyle='\${k}';renderGrid()">\${l}</button>\`).join('')}
      </div>

      \${st === 'vertical' ? \`
        <div style="display:grid;grid-template-columns:136px 1fr;gap:12px;">
          <div style="display:flex;flex-direction:column;gap:3px;border-right:1px solid var(--c-border);padding-right:8px;">
            \${tabs.map(([k,l,c])=>\`<div onclick="ui.tabActive='\${k}';renderGrid()" style="padding:7px 10px;border-radius:6px;font-size:12.5px;cursor:pointer;display:flex;justify-content:space-between;background:\${ui.tabActive===k?'color-mix(in srgb,var(--c-primary) 12%,var(--c-surface))':'transparent'};color:\${ui.tabActive===k?'var(--c-primary)':'var(--c-muted)'};font-weight:\${ui.tabActive===k?700:500};"><span>\${l}</span><span>\${c}</span></div>\`).join('')}
          </div>
          <div style="padding:12px;border-radius:var(--r-btn);background:var(--c-canvas);border:1px solid var(--c-border);font-size:12.5px;color:var(--c-muted);">
            当前页签：<strong style="color:var(--c-ink);">\${activeLbl}</strong>（竖排 Tab 适合 6~10 个较长标题的专题分析或系统设置）
          </div>
        </div>
      \` : \`
        <div>
          \${navHtml}
          <div style="padding:12px 14px;background:var(--c-canvas);border:\${st==='card'?'1px solid var(--c-border);border-top:none;border-radius:0 0 8px 8px;':'1px solid var(--c-border);border-radius:var(--r-btn);margin-top:10px;'}font-size:12.5px;color:var(--c-muted);">
            当前页签内容区：<strong style="color:var(--c-ink);">\${activeLbl}</strong>
          </div>
        </div>
      \`}
    </div>\`;
  }

  if (id === 'layout-page-header') {
    const m = ui.hdrMode;
    return \`<div class="demo-box" style="display:flex;flex-direction:column;gap:10px;">
      <div style="display:flex;flex-wrap:wrap;gap:5px;">
        \${[['slim','① 极简紧凑 (52px)'],['two-row','② 标准双层 (96px)'],['hero','③ 封面高页眉 (200px)'],['shrink','④ 滚动自动收缩（可滚体验）']].map(([k,l])=>\`<button class="btn btn-xs \${m===k?'primary':''}" onclick="ui.hdrMode='\${k}';renderGrid()">\${l}</button>\`).join('')}
      </div>
      \${m === 'slim' ? \`
        <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="height:48px;padding:0 14px;background:var(--c-surface);border-bottom:1px solid var(--c-border);display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:8px;"><span style="width:22px;height:22px;border-radius:6px;background:var(--c-primary);color:var(--c-on-primary);display:grid;place-items:center;font-size:10px;font-weight:800;">BI</span><strong style="font-size:13.5px;">营收监控看板</strong></div>
            <div style="display:flex;gap:6px;"><button class="btn btn-xs">刷新</button><button class="btn btn-xs primary">导出</button></div>
          </div>
          <div style="padding:26px 14px;background:var(--c-canvas);text-align:center;font-size:12px;color:var(--c-muted);">最大屏高留给下方图表与宽表（吸顶也绝不遮挡）</div>
        </div>
      \` : m === 'two-row' ? \`
        <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="padding:10px 14px;background:var(--c-surface);border-bottom:1px solid var(--c-border);display:flex;flex-direction:column;gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div><div style="font-size:10.5px;color:var(--c-muted);">经营分析 / 季度复盘</div><strong style="font-size:15px;">2026 Q4 经营分析总览</strong> <span class="d-pill">已发布</span></div>
              <div style="display:flex;gap:6px;"><button class="btn btn-xs">分享</button><button class="btn btn-xs primary">导出 PDF</button></div>
            </div>
            <div style="display:flex;gap:14px;font-size:11.5px;color:var(--c-muted);padding-top:6px;border-top:1px solid var(--c-border);">
              <span>周期：2026.10–12</span><span>数据更新：T+1 01:00</span><span>汇报：商业分析部</span>
            </div>
          </div>
          <div style="padding:18px 14px;background:var(--c-canvas);text-align:center;font-size:12px;color:var(--c-muted);">正文数据区</div>
        </div>
      \` : m === 'hero' ? \`
        <div style="border:1px solid var(--c-border);border-radius:var(--r-btn);overflow:hidden;">
          <div style="padding:16px 18px;background:linear-gradient(135deg,color-mix(in srgb,var(--c-primary) 13%,var(--c-surface)),var(--c-surface));border-bottom:1px solid var(--c-border);">
            <div style="font-family:var(--font-mono);font-size:10.5px;font-weight:700;color:var(--c-primary);">EXECUTIVE REPORT · 2026 Q4 · 内部资料</div>
            <div style="font-size:18px;font-weight:800;margin:5px 0 6px;">华东大区增长 24%，驱动 Q4 净营收超额 12% 达成</div>
            <p style="margin:0 0 10px;font-size:12px;color:var(--c-muted);line-height:1.55;">本报告汇总 2026 年第四季度各区域签约额、续费留存与获客效率，重点拆解华东标杆打法及 SMB 渠道转化瓶颈，并提出下季度 3 项落地动作。</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;font-size:11px;color:var(--c-muted);"><span>撰写：商业分析团队</span><span>统计口径：含税签约额</span><span>更新：2026-12-13</span></div>
          </div>
        </div>
      \` : \`
        <div onscroll="onShrinkHdr(this)" style="height:164px;overflow-y:auto;border:1px solid var(--c-border);border-radius:var(--r-btn);background:var(--c-canvas);position:relative;">
          <div class="sh-mini" style="position:sticky;top:0;z-index:4;height:40px;padding:0 12px;background:var(--c-surface);border-bottom:1px solid var(--c-border);display:none;align-items:center;justify-content:space-between;box-shadow:0 3px 10px rgba(0,0,0,0.08);">
            <strong style="font-size:12.5px;">Q4 经营复盘报告（已自动收缩为 40px 吸顶条）</strong>
            <button class="btn btn-xs primary">导出 PDF</button>
          </div>
          <div style="padding:14px 16px;background:linear-gradient(135deg,color-mix(in srgb,var(--c-primary) 12%,var(--c-surface)),var(--c-surface));border-bottom:1px solid var(--c-border);">
            <div style="font-size:10.5px;font-weight:700;color:var(--c-primary);">↓ 在此框内向下滚动体验“高页眉 → 极简吸顶条”收缩 ↓</div>
            <div style="font-size:16px;font-weight:800;margin:4px 0;">2026 Q4 经营深度复盘报告</div>
            <div style="font-size:11.5px;color:var(--c-muted);">开篇完整展示背景导语与统计口径，向下滚动正文后顶部自动切换为极简 48px 吸顶条，既气派又不遮挡内容。</div>
          </div>
          <div style="padding:14px 16px;font-size:12px;color:var(--c-muted);line-height:2.2;">第一章 · 核心结论摘要<br>第二章 · 华东大区增长拆解<br>第三章 · 渠道转化漏斗与异常排查<br>第四章 · 2027 Q1 行动建议与预算申请</div>
        </div>
      \`}
    </div>\`;
  }

  // form-validation-states
  return \`<div class="demo-box" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
    <div>
      <label class="d-label">工作邮箱（报错示例）<span class="d-req">*</span></label>
      <input class="d-input" value="not-an-email" style="border-color:var(--c-danger);" />
      <div class="d-err">✕ 请输入有效邮箱格式，如 name@company.com</div>
    </div>
    <div>
      <label class="d-label">项目域名（校验通过）<span class="d-req">*</span></label>
      <input class="d-input" value="my-design-hub" style="border-color:var(--c-success);" />
      <div class="d-help" style="color:var(--c-success);">✓ 该标识可用，支持小写字母与连字符</div>
    </div>
    <div>
      <label class="d-label">系统编号（只读 Read-only）</label>
      <input class="d-input" value="SYS-2026-001" readonly style="background:var(--c-surface-2);" />
      <div class="d-help">可选中复制，但不可修改</div>
    </div>
    <div>
      <label class="d-label">审批结果（禁用 Disabled）</label>
      <input class="d-input" value="待上级审批" disabled style="opacity:0.55;cursor:not-allowed;" />
      <div class="d-help">当前阶段不可交互</div>
    </div>
  </div>\`;
}

// Helper event handlers
function toggleTreeGroup(keys) {
  const allOn = keys.every(k => ui.treeChecked[k]);
  keys.forEach(k => ui.treeChecked[k] = !allOn);
  renderGrid();
}
function pickCasc1(l1) {
  const map = { '华东': ['浙江省','杭州市'], '华南': ['广东省','深圳市'], '华北': ['北京市','海淀区'] };
  ui.casc = { l1, l2: map[l1][0], l3: map[l1][1] };
  renderGrid();
}
function pickCasc2(l2) {
  const first3 = { '浙江省':'杭州市','江苏省':'南京市','广东省':'深圳市','福建省':'厦门市','北京市':'海淀区','天津市':'和平区' };
  ui.casc.l2 = l2; ui.casc.l3 = first3[l2] || '';
  renderGrid();
}
function toggleTf(side, item) {
  const set = side === 'L' ? ui.tfSelLeft : ui.tfSelRight;
  if (set.has(item)) set.delete(item); else set.add(item);
  renderGrid();
}
function moveTf(dir) {
  if (dir === 'R') {
    const mv = [...ui.tfSelLeft];
    ui.tfLeft = ui.tfLeft.filter(x => !ui.tfSelLeft.has(x));
    ui.tfRight.push(...mv);
    ui.tfSelLeft.clear();
  } else {
    const mv = [...ui.tfSelRight];
    ui.tfRight = ui.tfRight.filter(x => !ui.tfSelRight.has(x));
    ui.tfLeft.push(...mv);
    ui.tfSelRight.clear();
  }
  renderGrid();
}
function toggleAllChecks() {
  const keys = Object.keys(ui.checks);
  const allOn = keys.every(k => ui.checks[k]);
  keys.forEach(k => ui.checks[k] = !allOn);
  renderGrid();
}
function toggleMulti(o) {
  if (ui.multiVals.includes(o)) ui.multiVals = ui.multiVals.filter(x => x !== o);
  else ui.multiVals.push(o);
  renderGrid();
}
function saveInlineCell(idx, field, val, isNum) {
  const parsed = isNum ? (Number(val) || 0) : val;
  if (ui.inlineData[idx][field] !== parsed) {
    ui.inlineData[idx][field] = parsed;
    ui.inlineDirty[idx + ':' + field] = true;
  }
  ui.inlineEditing = null;
  renderGrid();
}
function toggleBatchRow(id) {
  if (ui.batchSelected.has(id)) ui.batchSelected.delete(id);
  else ui.batchSelected.add(id);
  renderGrid();
}
function setQuadSearch(val) {
  ui.quadSearch = val;
  renderGrid();
  const inp = document.getElementById('quadSearchInput');
  if (inp) {
    inp.focus();
    inp.setSelectionRange(val.length, val.length);
  }
}
function applyColView(v) {
  ui.colView = v;
  if (v === 'exec') ui.colVisible = { region: true, rev: true, margin: true, yoy: true, cost: false, owner: false };
  else if (v === 'fin') ui.colVisible = { region: true, rev: true, margin: true, yoy: true, cost: true, owner: true };
  else ui.colVisible = { region: true, rev: true, margin: false, yoy: true, cost: false, owner: true };
  renderGrid();
}
function onShrinkHdr(el) {
  const bar = el.querySelector('.sh-mini');
  if (bar) bar.style.display = el.scrollTop > 52 ? 'flex' : 'none';
}

function renderCatBar() {
  document.getElementById('catBar').innerHTML = CATEGORIES.map(c =>
    \`<button class="cat-chip \${ui.cat===c.id?'active':''}" onclick="ui.cat='\${c.id}';renderCatBar();renderGrid()">\${c.label}</button>\`
  ).join('');
}

function renderGrid() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const list = COMPONENTS.filter(c => {
    if (ui.cat !== 'all') {
      const matchCat = c.category === ui.cat || (Array.isArray(c.tags) && c.tags.includes(ui.cat));
      if (!matchCat) return false;
    }
    if (q && !(c.id + ' ' + c.name + ' ' + c.enName + ' ' + c.whenToUse + ' ' + c.specs.join(' ')).toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById('compGrid').innerHTML = list.map(c => {
    const isPicked = ui.picked.includes(c.id);
    return \`<article class="comp-card \${isPicked?'picked':''}">
      <div class="comp-head">
        <div>
          <div class="comp-title-row">
            <h3 class="comp-title">\${c.name}</h3>
            <span class="id-badge" title="点击复制固定组件 ID" onclick="copyText('\${c.id}','已复制组件 ID: \${c.id}')">ID: \${c.id}</span>
          </div>
          <div class="comp-en">\${c.enName} · \${c.categoryZh}</div>
          <p class="comp-when"><strong>适用场景：</strong>\${c.whenToUse}</p>
        </div>
      </div>

      <div class="demo-stage">\${renderDemo(c.id)}</div>

      <div class="comp-foot">
        <ul class="spec-list">\${c.specs.map(s => \`<li>\${s}</li>\`).join('')}</ul>
        <div class="comp-actions">
          <button class="btn primary" onclick="copySingleComp('\${c.id}')">复制 Skill 指令</button>
          <button class="btn" onclick="copyFullBlueprint('\${c.id}')" title="直接复制含标准 HTML/CSS 参考代码的完整 Skill 文档，免联网也可 100% 复刻">复制完整蓝图</button>
          <button class="btn \${isPicked?'picked':''}" onclick="togglePick('\${c.id}')">\${isPicked?'✓ 已选':'+ 打包'}</button>
        </div>
      </div>
    </article>\`;
  }).join('');
}

// Init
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
    <div style="font-family:var(--font-mono);font-size:11px;color:var(--c-primary);margin:3px 0 5px;">github.com/\${r.repo}</div>
    <div style="font-size:12px;color:var(--c-muted);line-height:1.45;">\${r.focus}</div>
  </a>
\`).join('');
renderCatBar();
renderGrid();
</script>
</body>
</html>`;

fs.writeFileSync(OUT_COMP_HTML, html, 'utf-8');
console.log(`Generated ${OUT_COMP_JSON} (${(Buffer.byteLength(JSON.stringify(compJson), 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Generated ${OUT_COMP_HTML} (${(Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Total interactive components: ${COMPONENTS.length}, Skins loaded: ${SKIN_PRESETS.length}`);
