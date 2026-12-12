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
  { id: 'all', label: '全部组件 (16)' },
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
    categoryZh: '树状与层级结构',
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
    categoryZh: '明细表与复杂表单',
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
    categoryZh: '明细表与复杂表单',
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
    max-width: 1440px; margin: 0 auto; padding: 13px 24px;
    display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  }
  .brand-title { display: flex; align-items: center; gap: 11px; }
  .brand-mark {
    width: 34px; height: 34px; border-radius: var(--r-btn);
    background: var(--c-primary); color: var(--c-on-primary);
    display: grid; place-items: center; font-weight: 700; font-size: 13px;
  }
  .brand-title h1 { margin: 0; font-size: 16px; font-weight: 700; letter-spacing: -0.02em; }
  .brand-title p { margin: 2px 0 0; font-size: 12px; color: var(--c-muted); }

  .nav-pills {
    display: inline-flex; background: var(--c-surface-2);
    border: 1px solid var(--c-border); border-radius: 10px; padding: 3px; gap: 3px;
  }
  .nav-pill {
    text-decoration: none; color: var(--c-muted); font-size: 13px; font-weight: 600;
    padding: 7px 14px; border-radius: 7px; transition: all .15s;
  }
  .nav-pill:hover { color: var(--c-ink); }
  .nav-pill.active {
    background: var(--c-surface); color: var(--c-ink);
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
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
      <div class="brand-title">
        <div class="brand-mark">UI</div>
        <div>
          <h1>表单与结构组件图鉴</h1>
          <p>看图选组件 · 16 类企业表单/树形/明细表可交互样板 · 一键复制给线上 Agent</p>
        </div>
      </div>

      <nav class="nav-pills">
        <a class="nav-pill" href="./index.html">134 品牌设计规范</a>
        <a class="nav-pill active" href="./components.html">表单与结构组件图鉴</a>
      </nav>

      <div class="skin-wrap">
        <span class="skin-label">套用品牌皮肤：</span>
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

function applySkin(id) {
  ui.skinId = id;
  const s = SKINS.find(x => x.id === id) || SKINS[0];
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
  if (id !== '__neutral__') showToast('已切换为 ' + s.brandName + ' 视觉皮肤');
}

function copyAllCatalogUrl() {
  copyText(\`请先读取我的表单与组件规范图鉴：\${COMP_JSON_URL}\\n当我提到某个组件 ID（如 tree-view、cascader、master-detail-editable、toggle-switch、select-multi-tags）时，请严格按其中的 specs 交互规范来实现组件。\`, '已复制组件图鉴索引提示词');
}

function copySingleComp(id) {
  const comp = COMPONENTS.find(c => c.id === id);
  const skin = SKINS.find(s => s.id === ui.skinId);
  let txt = comp.promptSnippet + '\\n规范细节：\\n' + comp.specs.map((x, i) => \`\${i+1}. \${x}\`).join('\\n');
  if (skin && skin.rawUrl) {
    txt += \`\\n\\n【同时套用品牌风格】\${skin.brandName}（Style ID: \${skin.id}）\\n规范直链：\${skin.rawUrl}\`;
  }
  copyText(txt, \`已复制「\${comp.name}」组件规范给 Agent\`);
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
    c.specs.forEach(s => lines.push(\`   - \${s}\`));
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

function renderCatBar() {
  document.getElementById('catBar').innerHTML = CATEGORIES.map(c =>
    \`<button class="cat-chip \${ui.cat===c.id?'active':''}" onclick="ui.cat='\${c.id}';renderCatBar();renderGrid()">\${c.label}</button>\`
  ).join('');
}

function renderGrid() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const list = COMPONENTS.filter(c => {
    if (ui.cat !== 'all' && c.category !== ui.cat) return false;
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
          <button class="btn primary" onclick="copySingleComp('\${c.id}')">复制组件指令给 Agent</button>
          <button class="btn \${isPicked?'picked':''}" onclick="togglePick('\${c.id}')">\${isPicked?'✓ 已加入组合':'+ 加入组合打包'}</button>
        </div>
      </div>
    </article>\`;
  }).join('');
}

// Init
document.getElementById('skinSelect').innerHTML = SKINS.map(s => \`<option value="\${s.id}">\${s.name}</option>\`).join('');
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
