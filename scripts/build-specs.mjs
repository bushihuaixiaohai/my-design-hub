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
const SPECS_DIR = path.join(REPO_ROOT, 'specs');

fs.mkdirSync(SPECS_DIR, { recursive: true });

// Extract exact demo renderer snippet for a given ID from a build script so every Skill spec carries the TRUE reference blueprint!
function extractIfBlock(source, id) {
  const marker = `if (id === '${id}') {`;
  const idx = source.indexOf(marker);
  if (idx === -1) return null;
  let depth = 0;
  let i = idx + marker.length - 1;
  for (; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}') {
      depth--;
      if (depth === 0) break;
    }
  }
  return source.slice(idx, i + 1)
    .replace(/\\`/g, '`')
    .replace(/\\\$\{/g, '${')
    .trim();
}

function extractCaseBlock(source, id) {
  const marker = `case '${id}':`;
  const idx = source.indexOf(marker);
  if (idx === -1) return null;
  const rest = source.slice(idx);
  const next = rest.slice(marker.length).search(/\n\s+(?:case '|default:)/);
  const block = next === -1 ? rest : rest.slice(0, marker.length + next);
  return block
    .replace(/\\`/g, '`')
    .replace(/\\\$\{/g, '${')
    .trim();
}

function writeSkillMd({ id, name, enName, type, categoryZh, whenToUse, specs, tech, fontSpec, blueprint }) {
  const rawUrl = `${RAW_BASE}/specs/${id}.md`;
  const lines = [
    '---',
    `id: ${id}`,
    `name: ${name}`,
    `enName: ${enName || id}`,
    `type: ${type}`,
    `category: ${categoryZh}`,
    `specUrl: ${rawUrl}`,
    '---',
    '',
    `# ${name}（${enName || id}）`,
    '',
    '> **标准复用 Skill 规范**：请严格按照本文档的视觉结构、CSS 令牌接口、交互状态与参考蓝图实现，不要自行改变组件形态或删减交互控件。',
    '',
    '## 1. 适用场景（When to Use）',
    '',
    whenToUse || '',
    '',
    '## 2. 强制视觉与交互规范（Non-Negotiable Contract）',
    '',
    ...(specs && specs.length ? specs.map((s, i) => `${i + 1}. ${s}`) : [`1. 实现要点：${tech || name}`]),
    '',
  ];

  if (fontSpec) {
    lines.push('## 2.1 字体引入与 CSS 栈', '');
    lines.push(`- **授权**：${fontSpec.license}`);
    lines.push(`- **CDN**：\`<link href="${fontSpec.cdn}" rel="stylesheet" />\``);
    lines.push(`- **Display 标题**：\`${fontSpec.display}\``);
    lines.push(`- **Body 正文**：\`${fontSpec.body}\``);
    lines.push(`- **Number / Mono**：\`${fontSpec.num}\``, '');
  }

  lines.push(
    '## 3. 主题令牌接口（Theme Token Contract）',
    '',
    '实现时请统一使用以下语义 CSS 变量（若用户同时指定了品牌 `DESIGN.md`，请将对应品牌色值与圆角映射到这些变量）：',
    '',
    '```css',
    ':root {',
    '  --c-canvas: #f7f7f5;      /* 页面画布背景 */',
    '  --c-surface: #ffffff;     /* 卡片/控件表面 */',
    '  --c-surface-2: #f1f2f4;   /* 次级表头/斑马纹/凹槽 */',
    '  --c-ink: #141518;         /* 主文字 */',
    '  --c-muted: #5d6470;       /* 次要说明文字 */',
    '  --c-border: #e2e5ea;      /* 细分割线/边框 */',
    '  --c-primary: #2563eb;     /* 品牌主强调色 */',
    '  --c-on-primary: #ffffff;  /* 主按钮文字色 */',
    '  --c-success: #16a34a;     /* 成功/正向语义色 */',
    '  --c-warning: #d97706;     /* 预警语义色 */',
    '  --c-danger: #dc2626;      /* 告警/危险语义色 */',
    '  --r-card: 12px;           /* 卡片圆角 */',
    '  --r-btn: 8px;             /* 按钮与输入框圆角 */',
    '}',
    '```',
    '',
    '## 4. 标准参考实现蓝图（Exact Reference Blueprint）',
    '',
    '以下为画廊中验证通过的真实交互结构与样式蓝图。请保持其 **DOM 层级、布局比例、控件排布、数字对齐（`tabular-nums`）与交互反馈** 一致，仅替换业务字段与真实数据：',
    '',
    '```javascript',
    blueprint || `// Follow all specifications in Section 2 strictly for ${id}`,
    '```',
    '',
    '## 5. Agent 执行红线（Guardrails）',
    '',
    '1. **禁止擅自降级结构**：不得把参考蓝图中的核心交互控件（如筛选开关、锁定列/合计行、动态重算、三级联动、错误提示）省略成静态占位图。',
    '2. **保持视觉比例一致**：严格保留表头/行高密度、右对齐等宽数字、主次按钮层级与语义色反馈。',
    '3. **优先适配用户品牌风格**：如果提示词中附带了 `styles/<brand>/DESIGN.md`，先读取该品牌的配色、字体与圆角覆盖第 3 节的默认令牌，再按第 4 节蓝图结构渲染。',
    ''
  );

  fs.writeFileSync(path.join(SPECS_DIR, `${id}.md`), lines.join('\n'), 'utf-8');
}

const compSrc = fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'build-components.mjs'), 'utf-8');
const biSrc = fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'build-bi.mjs'), 'utf-8');
const fxSrc = fs.readFileSync(path.join(REPO_ROOT, 'scripts', 'build-effects.mjs'), 'utf-8');

const compJson = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'components.json'), 'utf-8'));
const biJson = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'bi-patterns.json'), 'utf-8'));
const fxJson = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'effects.json'), 'utf-8'));

let count = 0;
let withBlueprint = 0;

for (const c of compJson.components) {
  let bp = extractIfBlock(compSrc, c.id);
  if (!bp && c.id === 'form-validation-states') {
    const m = compSrc.match(/\/\/ form-validation-states[\s\S]*?return \\`([\s\S]*?)\\`;/);
    if (m) bp = m[0].replace(/\\`/g, '`').replace(/\\\$\{/g, '${');
  }
  if (bp) withBlueprint++;
  writeSkillMd({
    id: c.id,
    name: c.name,
    enName: c.enName,
    type: 'component',
    categoryZh: c.categoryZh,
    whenToUse: c.whenToUse,
    specs: c.specs,
    blueprint: bp,
  });
  count++;
}

for (const p of biJson.patterns) {
  let bp = extractIfBlock(biSrc, p.id);
  if (!bp && p.id === 'bi-ibcs-number-rules') {
    const m = biSrc.match(/\/\/ bi-ibcs-number-rules[\s\S]*?return \\`([\s\S]*?)\\`;/);
    if (m) bp = m[0].replace(/\\`/g, '`').replace(/\\\$\{/g, '${');
  }
  if (!bp && p.fontSpec) {
    bp = `/* Font Pairing: ${p.id} */\n:root {\n  --font-display: ${p.fontSpec.display};\n  --font-body: ${p.fontSpec.body};\n  --font-num: ${p.fontSpec.num};\n}`;
  }
  if (bp) withBlueprint++;
  writeSkillMd({
    id: p.id,
    name: p.name,
    enName: p.enName,
    type: 'bi-pattern',
    categoryZh: p.categoryZh,
    whenToUse: p.whenToUse,
    specs: p.specs,
    fontSpec: p.fontSpec,
    blueprint: bp,
  });
  count++;
}

for (const fx of fxJson.effects) {
  const bp = extractCaseBlock(fxSrc, fx.id);
  if (bp) withBlueprint++;
  writeSkillMd({
    id: fx.id,
    name: fx.name,
    enName: fx.en,
    type: 'effect',
    categoryZh: fx.catZh,
    whenToUse: fx.brief,
    tech: fx.tech,
    blueprint: bp,
  });
  count++;
}

console.log(`Generated ${count} Skill spec files in specs/ (${withBlueprint} with extracted live reference blueprints).`);
