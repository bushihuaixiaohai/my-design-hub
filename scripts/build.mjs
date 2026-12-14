import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');

// Repository configuration (update if you fork/rename)
const REPO_OWNER = 'bushihuaixiaohai';
const REPO_NAME = 'my-design-hub';
const BRANCH = 'main';
const RAW_BASE = `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}`;
const GITHUB_BASE = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
const PAGES_BASE = `https://${REPO_OWNER}.github.io/${REPO_NAME}`;

const README_PATH = path.join(REPO_ROOT, 'scripts', 'upstream-catalog.md');
const DESIGN_DIR = path.join(REPO_ROOT, 'styles');
const RES_README_PATH = path.join(REPO_ROOT, 'resources', 'awesome-design.md');
const OUT_HTML = path.join(REPO_ROOT, 'index.html');
const OUT_JSON = path.join(REPO_ROOT, 'index.json');

const CATEGORY_MAP = {
  'AI & LLM Platforms': { id: 'ai', zh: 'AI 与大模型', en: 'AI & LLM' },
  'Developer Tools & IDEs': { id: 'devtools', zh: '开发工具与 IDE', en: 'Dev Tools' },
  'Backend, Database & DevOps': { id: 'backend', zh: '后端与云原生', en: 'Backend & DevOps' },
  'Productivity & SaaS': { id: 'saas', zh: '效率与 SaaS', en: 'Productivity & SaaS' },
  'Design & Creative Tools': { id: 'design', zh: '设计与创意', en: 'Design & Creative' },
  'Fintech & Crypto': { id: 'fintech', zh: '金融科技', en: 'Fintech & Crypto' },
  'E-commerce & Retail': { id: 'ecommerce', zh: '电商与零售', en: 'E-commerce' },
  'Media & Consumer Tech': { id: 'consumer', zh: '媒体与消费科技', en: 'Media & Tech' },
  'Enterprise & Consulting': { id: 'enterprise', zh: '企业与咨询', en: 'Enterprise' },
  'Automotive': { id: 'auto', zh: '汽车品牌', en: 'Automotive' },
  'Retro Web · DESIGN.md Nostalgia': { id: 'retro', zh: '复古怀旧', en: 'Retro Web' },
};

const EXTRA_META = {
  slack: {
    displayName: 'Slack',
    slug: 'slack',
    tagline: 'Team messaging platform. Signature aubergine purple, clean white workspace, approachable typography',
    category: 'saas',
    categoryZh: '效率与 SaaS',
    categoryEn: 'Productivity & SaaS',
  },
};

function parseReadmeCatalog(text) {
  const lines = text.split(/\r?\n/);
  const map = new Map();
  let currentCat = { id: 'other', zh: '其他', en: 'Other' };
  for (const line of lines) {
    const h3 = line.match(/^###\s+(.+?)\s*$/);
    if (h3) {
      const key = h3[1].trim();
      if (CATEGORY_MAP[key]) currentCat = CATEGORY_MAP[key];
      continue;
    }
    const item = line.match(/^-\s+\[\*\*(.+?)\*\*\]\(https:\/\/getdesign\.md\/([^/]+)\/design-md\)\s*-\s*(.+)$/);
    if (item) {
      const [, displayName, slug, tagline] = item;
      map.set(slug.trim(), {
        displayName: displayName.trim(),
        slug: slug.trim(),
        tagline: tagline.trim(),
        category: currentCat.id,
        categoryZh: currentCat.zh,
        categoryEn: currentCat.en,
      });
    }
  }
  for (const [k, v] of Object.entries(EXTRA_META)) {
    if (!map.has(k)) map.set(k, v);
  }
  return map;
}

function normalizeHex(hex) {
  if (!hex) return null;
  let s = hex.trim().replace(/^["']|["']$/g, '');
  const m = s.match(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  return '#' + h.toLowerCase();
}

function hexToRgb(hex) {
  const h = normalizeHex(hex);
  if (!h) return null;
  const n = parseInt(h.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function luminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 128;
  return 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
}

function saturation(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;
  const max = Math.max(rgb.r, rgb.g, rgb.b);
  const min = Math.min(rgb.r, rgb.g, rgb.b);
  return max === 0 ? 0 : (max - min) / max;
}

function contrastRatio(h1, h2) {
  const toLin = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const lum = (h) => {
    const rgb = hexToRgb(h);
    if (!rgb) return 0.5;
    return 0.2126 * toLin(rgb.r) + 0.7152 * toLin(rgb.g) + 0.0722 * toLin(rgb.b);
  };
  const l1 = lum(h1), l2 = lum(h2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function blendHex(hexA, hexB, ratio = 0.08) {
  const a = hexToRgb(hexA), b = hexToRgb(hexB);
  if (!a || !b) return hexA;
  const mix = (x, y) => Math.round(x * (1 - ratio) + y * ratio);
  return '#' + [mix(a.r, b.r), mix(a.g, b.g), mix(a.b, b.b)].map(v => v.toString(16).padStart(2, '0')).join('');
}

function parseFrontmatter(text) {
  if (!text.startsWith('---')) return null;
  const endIdx = text.indexOf('\n---', 3);
  if (endIdx === -1) return null;
  const fm = text.slice(3, endIdx);
  const lines = fm.split(/\r?\n/);

  let description = '';
  const colors = [];
  const colorMap = {};
  const typography = {};
  const rounded = {};

  let section = null;
  let currentTypoKey = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^[a-zA-Z0-9_-]+:/.test(line)) {
      const m = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      const key = m[1];
      const val = m[2].trim();
      section = key;
      currentTypoKey = null;
      if (key === 'description') {
        if (val && val !== '>' && val !== '|' && val !== '>-' && val !== '|-') {
          description = val.replace(/^["']|["']$/g, '');
        } else {
          const buf = [];
          while (i + 1 < lines.length && (/^\s+/.test(lines[i + 1]) || lines[i + 1].trim() === '')) {
            i++;
            buf.push(lines[i].trim());
          }
          description = buf.join(' ').trim().replace(/^["']|["']$/g, '');
        }
      }
      continue;
    }

    if (section === 'colors') {
      const m = line.match(/^\s+([a-zA-Z0-9_.-]+):\s*(.+)$/);
      if (m) {
        const k = m[1].trim();
        const hex = normalizeHex(m[2]);
        if (hex) {
          colorMap[k] = hex;
          colors.push({ name: k, hex, role: k });
        }
      }
    } else if (section === 'typography') {
      const sub = line.match(/^\s{2}([a-zA-Z0-9_.-]+):\s*$/);
      if (sub) {
        currentTypoKey = sub[1];
        typography[currentTypoKey] = {};
      } else if (currentTypoKey) {
        const prop = line.match(/^\s{4}([a-zA-Z0-9_.-]+):\s*(.+)$/);
        if (prop) {
          typography[currentTypoKey][prop[1]] = prop[2].trim().replace(/^["']|["']$/g, '');
        }
      }
    } else if (section === 'rounded' || section === 'radius' || section === 'borderRadius') {
      const m = line.match(/^\s+([a-zA-Z0-9_.-]+):\s*(.+)$/);
      if (m) {
        rounded[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
      }
    }
  }

  return { description, colors, colorMap, typography, rounded };
}

function parseMarkdownFallback(text) {
  let description = '';
  const themeMatch = text.match(/##\s*1\.\s*[^\n]+\n+([\s\S]*?)(?=\n##\s*2\.|\n\*\*Key)/i);
  if (themeMatch) {
    description = themeMatch[1].replace(/\s+/g, ' ').trim();
  }

  const colors = [];
  const colorMap = {};
  const paletteMatch = text.match(/##\s*2\.\s*[^\n]+\n([\s\S]*?)(?=\n##\s*3\.)/i);
  if (paletteMatch) {
    const block = paletteMatch[1];
    let subHeading = '';
    for (const line of block.split(/\r?\n/)) {
      const h3 = line.match(/^###\s+(.+)/);
      if (h3) {
        subHeading = h3[1].trim().toLowerCase();
        continue;
      }
      const cm = line.match(/^-\s+\*\*(.+?)\*\*\s*\(`?(#[0-9a-fA-F]{3,6})`?\)\s*[:—-]?\s*(.*)$/);
      if (cm) {
        const name = cm[1].trim();
        const hex = normalizeHex(cm[2]);
        const role = cm[3].trim() || subHeading;
        if (hex) {
          colors.push({ name, hex, role, section: subHeading });
          const slugKey = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          if (!colorMap[slugKey]) colorMap[slugKey] = hex;
        }
      }
    }
  }

  const typography = {};
  const typoMatch = text.match(/##\s*3\.\s*[^\n]+\n([\s\S]*?)(?=\n##\s*4\.)/i);
  if (typoMatch) {
    const tBlock = typoMatch[1];
    const disp = tBlock.match(/(?:Display|Title|Heading)[^`]*`([^`]+)`/i);
    const body = tBlock.match(/(?:Body|UI|Text)[^`]*`([^`]+)`/i);
    const mono = tBlock.match(/(?:Mono|Code)[^`]*`([^`]+)`/i);
    if (disp) typography['display-lg'] = { fontFamily: disp[1], fontWeight: '600' };
    if (body) typography['body'] = { fontFamily: body[1], fontWeight: '400' };
    if (mono) typography['mono'] = { fontFamily: mono[1], fontWeight: '400' };
  }

  const rounded = {};
  const radMatch = text.match(/(\d+px|9999px|500px)\s*(?:border-radius|radius|pill)/i) || text.match(/borderRadius[:\s]+(\d+px|9999px)/i);
  if (radMatch) rounded.md = radMatch[1];
  if (/pill|9999px|500px/i.test(text)) rounded.pill = '9999px';
  if (/zero-radius|0px radius|square corners/i.test(text)) rounded.md = '0px';

  return { description, colors, colorMap, typography, rounded };
}

function pickByKey(colorMap, patterns) {
  for (const pat of patterns) {
    for (const [k, v] of Object.entries(colorMap)) {
      if (pat.test(k)) return v;
    }
  }
  return null;
}

function pickFromColorsByRole(colors, patterns, filterFn = () => true) {
  for (const pat of patterns) {
    const found = colors.find(c => filterFn(c) && pat.test(c.name + ' ' + c.role));
    if (found) return found.hex;
  }
  return null;
}

function classifyFontStyle(fontStr) {
  if (!fontStr) return 'sans';
  const s = fontStr.toLowerCase();
  const first = s.split(',')[0].trim();
  if (/mono|code|courier|consolas|jetbrains|fira code|ibm plex mono|dm mono|geist mono|sf mono/i.test(first)) return 'mono';
  if (/serif|garamond|times|georgia|copernicus|tiempos|reckless|editorial|exposure|caslon|didot|bodoni|playfair|lora|merriweather/i.test(first) && !/sans/i.test(first)) return 'serif';
  if (/\bserif\b/i.test(s) && !/sans-serif/i.test(s)) return 'serif';
  return 'sans';
}

function extractBrand(slug, meta) {
  const filePath = path.join(DESIGN_DIR, slug, 'DESIGN.md');
  const text = fs.readFileSync(filePath, 'utf-8');
  const fm = parseFrontmatter(text);
  const parsed = fm || parseMarkdownFallback(text);

  const { colors, colorMap, typography, rounded } = parsed;
  const description = (parsed.description || meta?.tagline || '').trim();

  const uniqueColors = [];
  const seenHex = new Set();
  for (const c of colors) {
    if (!seenHex.has(c.hex)) {
      seenHex.add(c.hex);
      uniqueColors.push(c);
    }
  }

  // Detect dark-first intent from tagline + opening description
  const introText = ((meta?.tagline || '') + ' ' + description.slice(0, 260));
  const explicitDarkFirst = /\b(dark-first|dark theme|dark interface|dark ui|dark cinematic|dark emerald|dark dashboard|dark-native|dark premium|stark dark|near-black canvas|void-black|cinema-black|true black|midnight-navy|near-black listening|near-black app)\b/i.test(introText);
  const darkSurfaceToken = pickByKey(colorMap, [
    /^canvas-night$/, /^canvas-dark$/, /^bg-dark$/, /^surface-dark$/, /^canvas-deep$/, /^brand-dark-900$/, /^surface-night$/
  ]);

  // Canvas: prefer explicit canvas/bg token, respecting dark-first brands when canvas-night/dark exists
  let canvas = null;
  if (explicitDarkFirst && darkSurfaceToken && luminance(darkSurfaceToken) < 95) {
    canvas = darkSurfaceToken;
  }
  if (!canvas) {
    canvas = pickByKey(colorMap, [
      /^canvas$/, /^bg$/, /^background$/, /^page-bg$/, /^canvas-primary$/, /^bg-primary$/, /^canvas-dark$/, /^canvas-night$/, /^canvas-light$/, /^surface-0$/
    ]);
  }
  if (!canvas) {
    canvas = pickFromColorsByRole(
      colors,
      [/page background|deepest background|dominant background|canvas|true black|near black|void|white canvas/i],
      c => saturation(c.hex) < 0.38
    );
  }
  if (!canvas) {
    const darkHint = /\b(dark|black|midnight|void|obsidian|charcoal|cinema-black|near-black|true black)\b/i.test(introText);
    const neutrals = uniqueColors.filter(c => saturation(c.hex) < 0.35).sort((a, b) => luminance(a.hex) - luminance(b.hex));
    if (neutrals.length > 0) {
      canvas = darkHint ? neutrals[0].hex : neutrals[neutrals.length - 1].hex;
    } else {
      canvas = darkHint ? '#0d0e11' : '#ffffff';
    }
  }

  const isDark = luminance(canvas) < 115;

  // Surface: subtle card surface with low saturation and gentle separation from canvas
  let surface = isDark
    ? pickByKey(colorMap, [/^canvas-night-elevated$/, /^canvas-night-soft$/, /^surface-dark-elevated$/, /^surface-dark-soft$/, /^surface-elevated-dark$/, /^surface-1$/, /^surface$/, /^surface-card$/])
    : pickByKey(colorMap, [/^surface-1$/, /^surface$/, /^surface-card$/, /^surface-soft$/, /^canvas-soft$/, /^bg-surface$/, /^card$/, /^surface-elevated$/, /^panel$/, /^surface-2$/]);
  if (!surface || saturation(surface) > 0.35 || surface === canvas || contrastRatio(surface, canvas) > 4.2 || (isDark && luminance(surface) > 110) || (!isDark && luminance(surface) < 150)) {
    const roleSurf = pickFromColorsByRole(
      colors,
      [/cards?, containers|card surface|alternate surface|elevated surface|dark surface|light ash|soft surface/i],
      c => saturation(c.hex) < 0.35 && c.hex !== canvas && contrastRatio(c.hex, canvas) <= 3.5 && (isDark ? luminance(c.hex) < 110 : luminance(c.hex) > 150)
    );
    surface = roleSurf || (isDark ? blendHex(canvas, '#ffffff', 0.065) : blendHex(canvas, '#000000', 0.035));
  }

  // Ink (primary text)
  let ink = pickByKey(colorMap, [
    /^ink$/, /^text$/, /^text-primary$/, /^foreground$/, /^ink-primary$/, /^on-canvas$/, /^body-strong$/, /^body$/
  ]) || pickFromColorsByRole(colors, [/primary text|primary heading|text-base|headline|heading/i]);

  if (!ink || contrastRatio(ink, canvas) < 4.5) {
    const candidates = uniqueColors.filter(c => contrastRatio(c.hex, canvas) >= 5.5 && saturation(c.hex) < 0.35);
    if (candidates.length > 0) {
      candidates.sort((a, b) => contrastRatio(b.hex, canvas) - contrastRatio(a.hex, canvas));
      ink = candidates[0].hex;
    } else {
      ink = isDark ? '#f5f6f8' : '#111318';
    }
  }

  // Muted ink
  let inkMuted = pickByKey(colorMap, [
    /^ink-muted$/, /^ink-subtle$/, /^ink-secondary$/, /^muted$/, /^text-muted$/, /^text-secondary$/, /^ink-mute$/
  ]) || pickFromColorsByRole(colors, [/secondary text|muted|tertiary text|body text/i]);

  if (!inkMuted || contrastRatio(inkMuted, canvas) < 2.8 || contrastRatio(inkMuted, canvas) > contrastRatio(ink, canvas)) {
    inkMuted = blendHex(ink, canvas, 0.38);
  }

  // Primary accent — must have visible contrast against canvas & surface!
  let primary = pickByKey(colorMap, [
    /^primary$/, /^accent$/, /^brand$/, /^brand-primary$/, /^cta$/, /^primary-cta$/, /^accent-primary$/
  ]) || pickFromColorsByRole(colors, [
    /primary brand accent|primary cta|brand accent|action color|signature|gold accent/i
  ]);

  if (!primary || contrastRatio(primary, canvas) < 1.85) {
    const chromatic = uniqueColors.filter(c => saturation(c.hex) > 0.28 && contrastRatio(c.hex, canvas) >= 2.2);
    chromatic.sort((a, b) => (saturation(b.hex) * Math.min(contrastRatio(b.hex, canvas), 7)) - (saturation(a.hex) * Math.min(contrastRatio(a.hex, canvas), 7)));
    primary = chromatic[0]?.hex || ink;
  }

  // On-primary text
  let onPrimary = pickByKey(colorMap, [/^on-primary$/, /^primary-ink$/, /^cta-text$/]);
  if (!onPrimary || contrastRatio(onPrimary, primary) < 3.8) {
    onPrimary = contrastRatio('#ffffff', primary) >= contrastRatio('#0b0c0e', primary) ? '#ffffff' : '#0b0c0e';
  }

  // Hairline border
  let hairline = pickByKey(colorMap, [
    /^hairline$/, /^border$/, /^divider$/, /^border-subtle$/, /^hairline-soft$/, /^line$/
  ]) || pickFromColorsByRole(colors, [/border|divider|hairline|separator/i], c => saturation(c.hex) < 0.35);

  if (!hairline || contrastRatio(hairline, canvas) > 3.2 || hairline === canvas || saturation(hairline) > 0.35) {
    hairline = isDark ? blendHex(canvas, '#ffffff', 0.14) : blendHex(canvas, '#000000', 0.11);
  }

  // Secondary accents
  const secondaryAccents = uniqueColors
    .filter(c => c.hex !== primary && c.hex !== canvas && c.hex !== surface && c.hex !== ink && saturation(c.hex) > 0.25 && contrastRatio(c.hex, canvas) > 1.8)
    .slice(0, 3)
    .map(c => c.hex);

  // Semantic colors (success / warning / danger) with contrast-safe defaults
  let success = pickByKey(colorMap, [/success/, /positive/, /green/, /emerald/]) || (isDark ? '#34d399' : '#16a34a');
  let warning = pickByKey(colorMap, [/warn/, /amber/, /yellow/]) || (isDark ? '#fbbf24' : '#d97706');
  let danger = pickByKey(colorMap, [/error/, /danger/, /negative/, /destructive/, /red/, /ruby/]) || (isDark ? '#f87171' : '#dc2626');
  if (contrastRatio(success, surface) < 2.4) success = isDark ? '#34d399' : '#15803d';
  if (contrastRatio(warning, surface) < 2.4) warning = isDark ? '#fbbf24' : '#b45309';
  if (contrastRatio(danger, surface) < 2.4) danger = isDark ? '#f87171' : '#dc2626';

  // Typography
  const typoEntries = Object.entries(typography);
  const displayEntry = typoEntries.find(([k]) => /display|hero|h1|headline|title/i.test(k))?.[1] || typoEntries[0]?.[1] || {};
  const bodyEntry = typoEntries.find(([k]) => /^body|text|paragraph/i.test(k))?.[1] || typoEntries[1]?.[1] || displayEntry;
  const monoEntry = typoEntries.find(([k]) => /mono|code/i.test(k))?.[1] || null;
  const buttonEntry = typoEntries.find(([k]) => /button|cta/i.test(k))?.[1] || null;

  const displayFont = displayEntry.fontFamily || 'Inter, system-ui, sans-serif';
  const bodyFont = bodyEntry.fontFamily || 'Inter, system-ui, sans-serif';
  const monoFont = monoEntry?.fontFamily || 'JetBrains Mono, ui-monospace, monospace';
  const displayWeight = parseInt(displayEntry.fontWeight, 10) || 600;
  const displayTracking = displayEntry.letterSpacing || '-0.02em';
  const displayFontKind = classifyFontStyle(displayFont);
  const bodyFontKind = classifyFontStyle(bodyFont);

  // Radius
  let cardRadius = rounded.lg || rounded.md || rounded.card || rounded.xl || '10px';
  let btnRadius = (rounded.pill && /pill/i.test((meta?.tagline || '') + ' ' + description))
    ? '9999px'
    : (rounded.md || rounded.sm || rounded.button || cardRadius || '8px');
  if (/zero-radius|square corners|0px/i.test((meta?.tagline || '') + ' ' + description.slice(0, 260))) {
    cardRadius = '0px';
    btnRadius = '0px';
  }
  const sanitizeRadius = (v, fallback) => {
    if (!v) return fallback;
    const m = String(v).match(/(\d+(?:\.\d+)?(?:px|rem|%))/);
    return m ? m[1] : fallback;
  };
  cardRadius = sanitizeRadius(cardRadius, '10px');
  btnRadius = sanitizeRadius(btnRadius, '8px');
  if (parseInt(cardRadius, 10) > 28) cardRadius = '16px';

  // Key characteristics
  const keyChars = [];
  const kcMatch = text.match(/\*\*Key Characteristics:\*\*\s*\n([\s\S]*?)(?=\n##|\n\n\n)/i);
  if (kcMatch) {
    for (const l of kcMatch[1].split(/\r?\n/)) {
      const bm = l.match(/^-\s+(.+)/);
      if (bm) keyChars.push(bm[1].trim());
    }
  }

  // Visual Archetype & Signature DNA (so previews reflect true brand personality!)
  const gradientColors = Object.entries(colorMap)
    .filter(([k]) => /gradient|aurora|glow|magenta|ruby|violet|mint|peach|lavender|coral|cyan/i.test(k))
    .map(([, v]) => v)
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 3);
  if (gradientColors.length < 2) {
    for (const a of secondaryAccents) {
      if (!gradientColors.includes(a)) gradientColors.push(a);
    }
  }
  const hasMesh = /\b(gradient|mesh|aurora|glow|orb|prismatic|rainbow|pastel)\b/i.test(introText) && (gradientColors.length >= 1);
  const displayUppercase = /\b(uppercase|monumental|all-caps|futura)\b/i.test(introText);
  let archetype = 'clean-precision';
  let archetypeZh = '极简工程白底风';
  if (meta?.category === 'retro' || /1996|2001|beveled|retro|vintage/i.test(introText)) {
    archetype = 'retro-nostalgia';
    archetypeZh = '复古怀旧拟物风';
  } else if (hasMesh) {
    archetype = 'atmospheric-mesh';
    archetypeZh = '氛围渐变光晕风';
  } else if (cardRadius === '0px' || btnRadius === '0px' || /\b(zero-radius|square corners|severe|monumental|industrial)\b/i.test(introText)) {
    archetype = 'architectural-sharp';
    archetypeZh = '锐利零圆角建筑风';
  } else if (displayFontKind === 'serif' || /\b(editorial|magazine|broadsheet|paper-white|print)\b/i.test(introText)) {
    archetype = 'editorial-serif';
    archetypeZh = '人文衬线杂志风';
  } else if (isDark) {
    archetype = 'dark-terminal';
    archetypeZh = '极暗科技终端风';
  } else if (/\b(warm|cream|pastel|playful|pillowy|friendly|rounded|coral|organic)\b/i.test(introText)) {
    archetype = 'warm-friendly';
    archetypeZh = '温暖圆润亲和风';
  }

  return {
    slug,
    name: meta?.displayName || slug,
    category: meta?.category || 'other',
    categoryZh: meta?.categoryZh || '其他',
    categoryEn: meta?.categoryEn || 'Other',
    tagline: meta?.tagline || description.slice(0, 140),
    description: description.slice(0, 560),
    theme: isDark ? 'dark' : 'light',
    archetype,
    archetypeZh,
    tokens: {
      canvas,
      surface,
      darkBand: darkSurfaceToken || (isDark ? surface : '#111318'),
      ink,
      inkMuted,
      primary,
      onPrimary,
      hairline,
      accents: secondaryAccents,
      gradients: gradientColors.slice(0, 3),
      success,
      warning,
      danger,
      cardRadius,
      btnRadius,
      displayFont,
      bodyFont,
      monoFont,
      displayWeight,
      displayTracking,
      displayFontKind,
      bodyFontKind,
      displayUppercase,
      buttonUppercase: /uppercase/i.test(buttonEntry?.textTransform || '') || /uppercase button/i.test(description),
    },
    palette: uniqueColors.slice(0, 14),
    rounded,
    keyChars: keyChars.slice(0, 6),
    relPath: `styles/${slug}/DESIGN.md`,
    rawUrl: `${RAW_BASE}/styles/${slug}/DESIGN.md`,
    githubUrl: `${GITHUB_BASE}/blob/${BRANCH}/styles/${slug}/DESIGN.md`,
  };
}

function parseAwesomeDesignResources(text) {
  const RES_ZH = {
    'Stock': '免版权图库',
    'Color': '配色与渐变',
    'Icon and Logo': '图标与 Logo',
    'Typography': '字体与排版',
    'Toolkit': '设计工具箱',
    'Prototyping': '交互原型工具',
    'Mockup': '样机与展示',
    'User Testing': '用户测试',
    'Read and Digest': '设计博客与资讯',
    'Styleguide and Branding': '品牌与设计规范',
    'Tutorial': '设计教程',
    'Book': '设计书籍',
    'Award': '设计奖项',
    'Conference and Festival': '设计大会',
    'Podcast': '设计播客',
    'Community': '设计师社区',
  };
  const sections = [];
  let cur = null;
  for (const line of text.split(/\r?\n/)) {
    const h2 = line.match(/^##\s+(.+?)\s*$/);
    if (h2) {
      const title = h2[1].trim();
      if (title === 'Contributors' || title === 'License') {
        cur = null;
        continue;
      }
      cur = { id: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), title, zh: RES_ZH[title] || title, items: [] };
      sections.push(cur);
      continue;
    }
    if (!cur) continue;
    const m = line.match(/^-\s+\[([^\]]+)\]\((https?:\/\/[^)]+)\)\s*(.*)$/);
    if (m) {
      cur.items.push({
        name: m[1].trim(),
        url: m[2].trim(),
        desc: m[3].replace(/^["'\s-]+|["'\s]+$/g, '').trim(),
      });
    }
  }
  return sections.filter(s => s.items.length > 0);
}

// Execute parsing
const readmeText = fs.existsSync(README_PATH) ? fs.readFileSync(README_PATH, 'utf-8') : '';
const catalogMeta = parseReadmeCatalog(readmeText);
const slugs = fs.readdirSync(DESIGN_DIR).filter(d => fs.existsSync(path.join(DESIGN_DIR, d, 'DESIGN.md'))).sort();
const brands = slugs.map(slug => extractBrand(slug, catalogMeta.get(slug)));
const resources = fs.existsSync(RES_README_PATH) ? parseAwesomeDesignResources(fs.readFileSync(RES_README_PATH, 'utf-8')) : [];

// Generate lightweight machine-readable index.json for online Agents
const indexJson = {
  repo: `${REPO_OWNER}/${REPO_NAME}`,
  branch: BRANCH,
  rawBase: RAW_BASE,
  pagesUrl: `${PAGES_BASE}/`,
  resourcesRawUrl: `${RAW_BASE}/resources/awesome-design.md`,
  total: brands.length,
  generatedAt: new Date().toISOString(),
  styles: brands.map(b => ({
    id: b.slug,
    slug: b.slug,
    name: b.name,
    category: b.category,
    categoryZh: b.categoryZh,
    categoryEn: b.categoryEn,
    theme: b.theme,
    tagline: b.tagline,
    fontStyle: b.tokens.displayFontKind,
    fontDisplay: b.tokens.displayFont.split(',')[0].trim(),
    cardRadius: b.tokens.cardRadius,
    btnRadius: b.tokens.btnRadius,
    colors: {
      canvas: b.tokens.canvas,
      surface: b.tokens.surface,
      ink: b.tokens.ink,
      primary: b.tokens.primary,
      success: b.tokens.success,
      warning: b.tokens.warning,
      danger: b.tokens.danger,
    },
    rawUrl: b.rawUrl,
    githubUrl: b.githubUrl,
  })),
};
fs.writeFileSync(OUT_JSON, JSON.stringify(indexJson, null, 2), 'utf-8');

// Safe inline JSON serialization
const safeJson = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>My Design Hub — ${REPO_OWNER} 品牌设计规范与线上 Agent 调用画廊</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --shell-bg: #f7f7f5;
    --shell-surface: #ffffff;
    --shell-surface-2: #f1f1ee;
    --shell-ink: #141518;
    --shell-muted: #5d616b;
    --shell-border: #e4e4e0;
    --shell-accent: #141518;
    --shell-accent-ink: #ffffff;
    --shell-shadow: 0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.04);
    --shell-shadow-hover: 0 4px 12px rgba(0,0,0,0.06), 0 18px 36px rgba(0,0,0,0.08);
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --font-serif: 'Newsreader', Georgia, 'Times New Roman', serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace;
  }
  [data-shell-theme="dark"] {
    --shell-bg: #0b0c0e;
    --shell-surface: #131519;
    --shell-surface-2: #1b1e24;
    --shell-ink: #f3f4f6;
    --shell-muted: #9399a6;
    --shell-border: #262a33;
    --shell-accent: #f3f4f6;
    --shell-accent-ink: #0b0c0e;
    --shell-shadow: 0 1px 2px rgba(0,0,0,0.35), 0 8px 24px rgba(0,0,0,0.28);
    --shell-shadow-hover: 0 6px 18px rgba(0,0,0,0.45), 0 20px 42px rgba(0,0,0,0.45);
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0;
    background: var(--shell-bg);
    color: var(--shell-ink);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    min-height: 100vh;
  }
  button, input { font-family: inherit; }

  /* Top Bar */
  .topbar {
    position: sticky; top: 0; z-index: 40;
    background: color-mix(in srgb, var(--shell-bg) 86%, transparent);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--shell-border);
  }
  .topbar-inner {
    max-width: 1460px; margin: 0 auto;
    padding: 12px 24px;
    display: flex; align-items: center; justify-content: space-between; gap: 14px;
    flex-wrap: wrap;
  }
  .brand-title {
    display: flex; align-items: center; gap: 11px; text-decoration: none; color: inherit;
  }
  .brand-mark {
    width: 34px; height: 34px; border-radius: 9px;
    background: linear-gradient(135deg, #4f46e5, #0891b2); color: #ffffff;
    display: grid; place-items: center; font-weight: 800; font-size: 13px;
    letter-spacing: -0.04em; flex-shrink: 0;
  }
  .brand-title h1 {
    margin: 0; font-size: 15.5px; font-weight: 700; letter-spacing: -0.02em;
    display: flex; align-items: center; gap: 8px;
  }
  .brand-title p {
    margin: 2px 0 0; font-size: 11.5px; color: var(--shell-muted);
  }
  .view-switch {
    display: inline-flex; background: var(--shell-surface-2);
    border: 1px solid var(--shell-border); border-radius: 10px; padding: 3px; gap: 3px; flex-wrap: wrap;
  }
  .view-btn {
    border: none; background: transparent; color: var(--shell-muted);
    padding: 6px 11px; border-radius: 7px; font-size: 12.5px; font-weight: 600;
    cursor: pointer; transition: all .16s ease; display: inline-flex; align-items: center; gap: 6px;
    text-decoration: none; white-space: nowrap;
  }
  .view-btn:hover { color: var(--shell-ink); }
  .view-btn.active {
    background: var(--shell-surface); color: var(--shell-ink);
    box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  }
  .view-count {
    font-size: 10.5px; padding: 1px 6px; border-radius: 999px;
    background: var(--shell-surface-2); color: var(--shell-muted); font-weight: 600;
  }
  .topbar-actions {
    display: flex; align-items: center; gap: 8px;
  }
  .skin-wrap { display: flex; align-items: center; gap: 8px; }
  .skin-label { font-size: 12px; color: var(--shell-muted); font-weight: 600; }
  .skin-select {
    height: 36px; padding: 0 10px; border-radius: 8px;
    border: 1px solid var(--shell-border); background: var(--shell-surface); color: var(--shell-ink);
    font-size: 12.5px; max-width: 240px; cursor: pointer; outline: none;
  }
  .icon-btn {
    border: 1px solid var(--shell-border); background: var(--shell-surface);
    color: var(--shell-ink); border-radius: 9px; height: 36px; padding: 0 12px;
    font-size: 13px; font-weight: 500; cursor: pointer;
    display: inline-flex; align-items: center; gap: 6px; transition: all .15s;
  }
  .icon-btn:hover { border-color: var(--shell-muted); }
  .icon-btn.primary-pill {
    background: var(--shell-accent); color: var(--shell-accent-ink); border-color: var(--shell-accent);
  }

  /* Controls & Filters */
  .container {
    max-width: 1460px; margin: 0 auto; padding: 20px 24px 88px;
  }
  .controls-bar {
    display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
    margin-bottom: 14px;
  }
  .search-wrap {
    position: relative; flex: 1 1 280px; max-width: 440px;
  }
  .search-wrap svg {
    position: absolute; left: 13px; top: 50%; transform: translateY(-50%);
    color: var(--shell-muted); pointer-events: none;
  }
  .search-input {
    width: 100%; height: 40px; padding: 0 36px 0 38px;
    border-radius: 10px; border: 1px solid var(--shell-border);
    background: var(--shell-surface); color: var(--shell-ink);
    font-size: 13.5px; outline: none; transition: border-color .15s;
  }
  .search-input:focus { border-color: var(--shell-ink); }
  .search-clear {
    position: absolute; right: 8px; top: 50%; transform: translateY(-50%);
    border: none; background: transparent; color: var(--shell-muted);
    cursor: pointer; padding: 4px 6px; font-size: 14px; display: none;
  }
  .seg-group {
    display: inline-flex; background: var(--shell-surface);
    border: 1px solid var(--shell-border); border-radius: 10px; padding: 3px; gap: 2px;
  }
  .seg-btn {
    border: none; background: transparent; color: var(--shell-muted);
    padding: 6px 11px; border-radius: 7px; font-size: 12.5px; font-weight: 500;
    cursor: pointer; transition: all .15s; white-space: nowrap;
  }
  .seg-btn.active {
    background: var(--shell-accent); color: var(--shell-accent-ink);
  }
  .cat-bar {
    display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px;
  }
  .cat-chip {
    border: 1px solid var(--shell-border); background: var(--shell-surface);
    color: var(--shell-muted); border-radius: 999px;
    padding: 6px 12px; font-size: 12.5px; font-weight: 500;
    cursor: pointer; transition: all .15s;
  }
  .cat-chip:hover { color: var(--shell-ink); border-color: var(--shell-muted); }
  .cat-chip.active {
    background: var(--shell-accent); color: var(--shell-accent-ink); border-color: var(--shell-accent);
  }
  .stats-line {
    display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
    margin-bottom: 16px; font-size: 12.5px; color: var(--shell-muted);
  }

  /* Grid & Brand Cards */
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 18px;
  }
  .card {
    background: var(--shell-surface);
    border: 1px solid var(--shell-border);
    border-radius: 16px;
    overflow: hidden;
    display: flex; flex-direction: column;
    box-shadow: var(--shell-shadow);
    transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
  }
  .card:hover {
    transform: translateY(-3px);
    box-shadow: var(--shell-shadow-hover);
    border-color: color-mix(in srgb, var(--shell-ink) 26%, var(--shell-border));
  }
  .card.selected-compare {
    outline: 2px solid #5e6ad2; outline-offset: 1px;
  }

  /* Authentic Live Mini-UI Stage inside each card */
  .mini-stage {
    padding: 16px 16px 14px;
    cursor: pointer;
    position: relative;
    border-bottom: 1px solid var(--shell-border);
    min-height: 188px;
    display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
  }
  .mini-nav {
    display: flex; align-items: center; justify-content: space-between; font-size: 11px;
  }
  .mini-logo {
    font-weight: 700; display: flex; align-items: center; gap: 6px; letter-spacing: -0.02em;
  }
  .mini-dot {
    width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0;
  }
  .mini-nav-links {
    display: flex; gap: 8px; opacity: 0.72; font-size: 10px;
  }
  .mini-hero {
    display: flex; flex-direction: column; gap: 6px;
  }
  .mini-headline {
    font-size: 20px; line-height: 1.15; margin: 0;
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .mini-sub {
    font-size: 11.5px; line-height: 1.4; margin: 0;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  }
  .mini-row {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 2px;
  }
  .mini-btn {
    font-size: 11px; font-weight: 600; padding: 6px 12px;
    border: none; display: inline-flex; align-items: center; gap: 4px;
    white-space: nowrap;
  }
  .mini-card-chip {
    flex: 1; padding: 7px 10px; font-size: 10.5px;
    display: flex; align-items: center; justify-content: space-between;
    min-width: 0;
  }

  /* Swatch Strip */
  .swatch-strip {
    display: flex; height: 10px; width: 100%; overflow: hidden;
  }
  .swatch-seg {
    flex: 1; height: 100%; cursor: pointer; position: relative;
    transition: flex .15s ease;
  }
  .swatch-seg:hover { flex: 1.6; }

  /* Card Body */
  .card-body {
    padding: 14px 16px 15px; display: flex; flex-direction: column; gap: 10px; flex: 1;
  }
  .card-head {
    display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
  }
  .card-name {
    font-size: 15px; font-weight: 700; margin: 0; letter-spacing: -0.01em;
    display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
  }
  .slug-code {
    font-family: var(--font-mono); font-size: 11px; font-weight: 500;
    color: var(--shell-muted); background: var(--shell-surface-2);
    padding: 2px 6px; border-radius: 5px;
    border: 1px solid transparent; transition: all .14s;
  }
  .slug-code.copyable {
    cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
  }
  .slug-code.copyable:hover {
    color: var(--shell-ink); border-color: var(--shell-border); background: var(--shell-surface);
  }
  .card-tags {
    display: flex; gap: 5px; flex-wrap: wrap;
  }
  .tag {
    font-size: 11px; padding: 2px 8px; border-radius: 999px;
    background: var(--shell-surface-2); color: var(--shell-muted); font-weight: 500;
  }
  .card-desc {
    margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--shell-muted);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    flex: 1;
  }
  .card-actions {
    display: flex; align-items: center; gap: 6px; padding-top: 6px;
    border-top: 1px solid var(--shell-border);
  }
  .btn-sm {
    border: 1px solid var(--shell-border); background: var(--shell-surface);
    color: var(--shell-ink); border-radius: 8px; padding: 6px 10px;
    font-size: 12px; font-weight: 500; cursor: pointer; transition: all .15s;
    display: inline-flex; align-items: center; justify-content: center; gap: 5px;
  }
  .btn-sm:hover { background: var(--shell-surface-2); }
  .btn-sm.primary {
    background: var(--shell-accent); color: var(--shell-accent-ink); border-color: var(--shell-accent);
    flex: 1;
  }
  .btn-sm.primary:hover { opacity: 0.9; }
  .btn-sm.active-fav { color: #e59f00; border-color: #e59f00; }
  .btn-sm.active-cmp { background: #5e6ad2; color: #fff; border-color: #5e6ad2; }

  /* Floating Compare Dock */
  .compare-dock {
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
    z-index: 50; background: var(--shell-ink); color: var(--shell-bg);
    border-radius: 999px; padding: 8px 10px 8px 18px;
    box-shadow: 0 12px 36px rgba(0,0,0,0.32);
    display: none; align-items: center; gap: 12px; font-size: 13px;
  }
  .compare-dock.visible { display: inline-flex; }
  .compare-pills { display: flex; gap: 6px; align-items: center; }
  .cmp-pill {
    background: rgba(255,255,255,0.16); color: inherit;
    padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .cmp-pill button {
    border: none; background: transparent; color: inherit; cursor: pointer; padding: 0; font-size: 13px; opacity: 0.75;
  }
  .dock-btn {
    border: none; background: #5e6ad2; color: #fff; border-radius: 999px;
    padding: 7px 14px; font-size: 12.5px; font-weight: 600; cursor: pointer;
  }
  .dock-clear {
    border: none; background: transparent; color: inherit; opacity: 0.75; cursor: pointer; font-size: 12px;
  }

  /* Modal Overlay */
  .modal-backdrop {
    position: fixed; inset: 0; z-index: 100;
    background: rgba(0,0,0,0.58); backdrop-filter: blur(6px);
    display: none; align-items: center; justify-content: center; padding: 20px;
  }
  .modal-backdrop.open { display: flex; }
  .modal {
    width: min(1140px, 100%); max-height: 92vh;
    background: var(--shell-surface); color: var(--shell-ink);
    border: 1px solid var(--shell-border); border-radius: 20px;
    display: flex; flex-direction: column; overflow: hidden;
    box-shadow: 0 24px 80px rgba(0,0,0,0.35);
  }
  .modal-header {
    padding: 16px 22px; border-bottom: 1px solid var(--shell-border);
    display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
  }
  .modal-title-wrap { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .modal-title { margin: 0; font-size: 18px; font-weight: 700; }
  .modal-tabs {
    display: inline-flex; background: var(--shell-surface-2);
    border-radius: 9px; padding: 3px; gap: 3px;
  }
  .modal-tab {
    border: none; background: transparent; color: var(--shell-muted);
    padding: 6px 13px; border-radius: 7px; font-size: 12.5px; font-weight: 600; cursor: pointer;
  }
  .modal-tab.active { background: var(--shell-surface); color: var(--shell-ink); box-shadow: 0 1px 2px rgba(0,0,0,0.08); }
  .modal-close {
    border: 1px solid var(--shell-border); background: var(--shell-surface);
    color: var(--shell-ink); width: 34px; height: 34px; border-radius: 9px;
    cursor: pointer; font-size: 16px; display: grid; place-items: center;
  }
  .modal-body {
    padding: 22px; overflow-y: auto; flex: 1;
  }

  /* Live Preview Showcase inside Modal */
  .live-preview-frame {
    border-radius: 14px; overflow: hidden;
    border: 1px solid var(--shell-border);
  }
  .lp-nav {
    padding: 14px 28px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
  }
  .lp-nav-links { display: flex; gap: 20px; font-size: 13px; }
  .lp-hero {
    padding: 46px 28px 36px; max-width: 820px;
  }
  .lp-eyebrow {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 11.5px; font-weight: 600; padding: 4px 10px; margin-bottom: 16px;
  }
  .lp-h1 {
    margin: 0 0 14px; font-size: clamp(28px, 4vw, 44px); line-height: 1.1;
  }
  .lp-p {
    margin: 0 0 24px; font-size: 15.5px; line-height: 1.6; max-width: 620px;
  }
  .lp-cta-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
  .lp-btn {
    padding: 10px 20px; font-size: 13.5px; font-weight: 600; cursor: pointer; border: 1px solid transparent;
  }
  .lp-bento {
    padding: 0 28px 32px;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px;
  }
  .lp-card {
    padding: 18px; display: flex; flex-direction: column; gap: 8px;
  }
  .lp-metric { font-size: 26px; font-weight: 700; letter-spacing: -0.02em; }
  .lp-form-bar {
    margin: 0 28px 28px; padding: 18px 20px;
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;
  }
  .lp-input {
    padding: 9px 13px; font-size: 13px; outline: none; min-width: 220px; flex: 1;
  }

  /* Dashboard Preview Sub-bar & New Modules (KPI, Buttons, Filters, Table) */
  .lp-mode-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    margin-bottom: 14px;
  }
  .lp-section {
    padding: 20px 28px;
  }
  .lp-section-head {
    display: flex; align-items: baseline; justify-content: space-between; gap: 12px;
    margin-bottom: 14px; flex-wrap: wrap;
  }
  .lp-section-title {
    margin: 0; font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;
  }
  .lp-section-note {
    font-size: 12px; opacity: 0.72;
  }

  /* KPI Grid */
  .lp-kpi-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 12px;
  }
  .lp-kpi-card {
    padding: 16px 18px; display: flex; flex-direction: column; gap: 10px;
  }
  .lp-kpi-top {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px;
  }
  .lp-kpi-val-row {
    display: flex; align-items: baseline; justify-content: space-between; gap: 8px;
  }
  .lp-kpi-val {
    font-size: 26px; font-weight: 700; letter-spacing: -0.03em; font-variant-numeric: tabular-nums;
  }
  .lp-kpi-badge {
    font-size: 11px; font-weight: 600; padding: 2px 7px; font-variant-numeric: tabular-nums;
  }
  .lp-spark-bar {
    display: flex; align-items: flex-end; gap: 3px; height: 22px;
  }
  .lp-spark-bar span {
    flex: 1; border-radius: 2px; min-height: 4px;
  }
  .lp-progress-track {
    height: 6px; width: 100%; overflow: hidden;
  }
  .lp-progress-fill {
    height: 100%;
  }

  /* Hierarchical Buttons & Controls */
  .lp-btn-showcase {
    padding: 18px 20px; display: flex; flex-direction: column; gap: 16px;
  }
  .lp-ctrl-row {
    display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
  }
  .lp-ctrl-label {
    font-size: 11.5px; font-weight: 600; width: 92px; flex-shrink: 0; opacity: 0.78;
  }
  .lp-hbtn {
    display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    font-size: 13px; font-weight: 600; padding: 8px 15px; cursor: pointer;
    border: 1px solid transparent; transition: opacity .14s, transform .12s;
  }
  .lp-hbtn:hover:not(:disabled) { opacity: 0.88; }
  .lp-hbtn:active:not(:disabled) { transform: scale(0.98); }
  .lp-hbtn:disabled { opacity: 0.42; cursor: not-allowed; }
  .lp-hbtn-sm { padding: 5px 11px; font-size: 12px; }
  .lp-hbtn-lg { padding: 11px 22px; font-size: 14.5px; }
  .lp-seg-ctrl {
    display: inline-flex; padding: 3px; gap: 2px;
  }
  .lp-seg-item {
    border: none; background: transparent; padding: 5px 12px;
    font-size: 12px; font-weight: 600; cursor: pointer; transition: all .15s;
  }
  .lp-toggle-pill {
    width: 38px; height: 22px; border-radius: 999px; border: none; padding: 2px;
    cursor: pointer; display: inline-flex; align-items: center; transition: background .15s;
  }
  .lp-toggle-knob {
    width: 18px; height: 18px; border-radius: 50%; transition: transform .15s;
  }

  /* Filter Toolbar */
  .lp-filter-box {
    padding: 14px 16px; display: flex; flex-direction: column; gap: 12px;
  }
  .lp-filter-top {
    display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
  }
  .lp-filter-search {
    padding: 7px 12px; font-size: 12.5px; outline: none; flex: 1 1 200px; min-width: 180px;
  }
  .lp-filter-chip {
    padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer;
    border: 1px solid transparent; display: inline-flex; align-items: center; gap: 5px;
  }
  .lp-filter-active-row {
    display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 11.5px;
  }

  /* Data Table */
  .lp-table-wrap {
    overflow-x: auto;
  }
  .lp-table {
    width: 100%; border-collapse: collapse; font-size: 13px; text-align: left;
  }
  .lp-table th {
    padding: 11px 14px; font-size: 11.5px; font-weight: 600; letter-spacing: 0.03em;
    white-space: nowrap; user-select: none;
  }
  .lp-table td {
    padding: 12px 14px; vertical-align: middle;
  }
  .lp-table tbody tr { transition: background .12s; }
  .lp-table-foot {
    padding: 11px 16px; display: flex; align-items: center; justify-content: space-between;
    gap: 10px; flex-wrap: wrap; font-size: 12px;
  }
  .lp-page-btns { display: inline-flex; gap: 4px; }
  .lp-page-btn {
    min-width: 28px; height: 28px; padding: 0 8px; font-size: 12px; font-weight: 600;
    cursor: pointer; border: 1px solid transparent; display: inline-grid; place-items: center;
  }

  /* Spec Tab */
  .spec-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 10px; margin-bottom: 24px;
  }
  .swatch-card {
    border: 1px solid var(--shell-border); border-radius: 11px; overflow: hidden;
    background: var(--shell-surface); cursor: pointer; transition: transform .15s;
  }
  .swatch-card:hover { transform: translateY(-2px); }
  .swatch-color { height: 56px; position: relative; }
  .swatch-info { padding: 8px 10px; }
  .swatch-name { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .swatch-hex { font-family: var(--font-mono); font-size: 11.5px; color: var(--shell-muted); margin-top: 2px; }

  .info-panel {
    border: 1px solid var(--shell-border); border-radius: 12px;
    padding: 16px 18px; background: var(--shell-surface-2); margin-bottom: 18px;
  }
  .info-panel h4 { margin: 0 0 8px; font-size: 13.5px; }
  .info-panel p { margin: 0; font-size: 13px; line-height: 1.65; color: var(--shell-muted); }

  /* Prompt & Code Tab */
  .code-block-wrap {
    border: 1px solid var(--shell-border); border-radius: 12px; overflow: hidden; margin-bottom: 16px;
  }
  .code-block-head {
    padding: 10px 14px; background: var(--shell-surface-2);
    border-bottom: 1px solid var(--shell-border);
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    font-size: 13px; font-weight: 600;
  }
  .code-pre {
    margin: 0; padding: 14px; font-family: var(--font-mono); font-size: 12px;
    line-height: 1.6; overflow-x: auto; white-space: pre-wrap; word-break: break-all;
    background: var(--shell-surface); color: var(--shell-ink);
  }

  /* Compare Grid */
  .compare-cols {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 16px;
  }
  .compare-col {
    border: 1px solid var(--shell-border); border-radius: 14px; overflow: hidden;
    display: flex; flex-direction: column;
  }

  /* Resources View (awesome-design) */
  .res-section { margin-bottom: 28px; }
  .res-section-title {
    font-size: 16px; font-weight: 700; margin: 0 0 12px;
    display: flex; align-items: center; gap: 8px;
  }
  .res-grid {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); gap: 10px;
  }
  .res-card {
    display: flex; flex-direction: column; gap: 5px;
    padding: 13px 15px; border-radius: 12px;
    border: 1px solid var(--shell-border); background: var(--shell-surface);
    text-decoration: none; color: inherit; transition: all .15s;
  }
  .res-card:hover {
    border-color: var(--shell-ink); transform: translateY(-2px);
    box-shadow: var(--shell-shadow);
  }
  .res-name { font-size: 13.5px; font-weight: 600; display: flex; justify-content: space-between; align-items: center; }
  .res-desc { font-size: 12px; color: var(--shell-muted); line-height: 1.45; }
  .res-url { font-family: var(--font-mono); font-size: 11px; color: var(--shell-muted); opacity: 0.75; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  /* Toast */
  .toast {
    position: fixed; top: 76px; right: 24px; z-index: 200;
    background: var(--shell-ink); color: var(--shell-bg);
    padding: 10px 16px; border-radius: 10px; font-size: 13px; font-weight: 500;
    box-shadow: 0 10px 30px rgba(0,0,0,0.22);
    opacity: 0; transform: translateY(-8px); pointer-events: none; transition: all .2s;
  }
  .toast.show { opacity: 1; transform: translateY(0); }
  .empty-state {
    text-align: center; padding: 64px 20px; color: var(--shell-muted);
  }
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

      <nav class="view-switch">
        <button class="view-btn active" id="tabBrands" onclick="switchMainView('brands')">
          品牌风格 <span class="view-count" id="brandsTotalBadge">134</span>
        </button>
        <a class="view-btn" href="./components.html">
          表单与组件 <span class="view-count">45</span>
        </a>
        <a class="view-btn" href="./bi-patterns.html">
          BI 与汇报 <span class="view-count">36</span>
        </a>
        <a class="view-btn" href="./effects.html">
          视觉与动效 <span class="view-count">72</span>
        </a>
        <button class="view-btn" id="tabResources" onclick="switchMainView('resources')">
          UI/UX 资源 <span class="view-count" id="resTotalBadge">426</span>
        </button>
      </nav>

      <div class="skin-wrap">
        <span class="skin-label">皮肤：</span>
        <select id="skinSelect" class="skin-select" onchange="applyShellSkin(this.value)"></select>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- BRANDS VIEW -->
    <section id="brandsView">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding:12px 16px;border-radius:12px;background:var(--shell-surface);border:1px solid var(--shell-border);font-size:12.5px;color:var(--shell-muted);">
        <span>收录 134 套大厂品牌 DESIGN.md 设计规范，点击卡片可看实景工作台预览；将「Agent 绑定指令」粘贴一次到线上 Agent 系统提示词即可直接报 ID 切换风格。</span>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="icon-btn primary-pill" style="height:32px;font-size:12px;" onclick="copyText(buildAgentBindingPrompt(),'已复制 Agent 绑定指令（填入系统提示词后即可直接报 ID 切换风格）')">复制 Agent 绑定指令</button>
          <button class="icon-btn" style="height:32px;font-size:12px;" onclick="copyText(buildIndexPrompt(),'已复制总索引推荐提示词')">总索引选型</button>
        </div>
      </div>
      <div class="controls-bar">
        <div class="search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="searchInput" class="search-input" type="text" placeholder="搜索品牌、风格关键词、字体或色号（如 Linear、深色、serif、#5e6ad2）..." />
          <button id="searchClear" class="search-clear" onclick="clearSearch()">✕</button>
        </div>

        <div class="seg-group" id="themeFilter">
          <button class="seg-btn active" data-val="all">全部明暗</button>
          <button class="seg-btn" data-val="light">☀ 浅色</button>
          <button class="seg-btn" data-val="dark">☾ 深色</button>
        </div>

        <div class="seg-group" id="fontFilter">
          <button class="seg-btn active" data-val="all">全部字体</button>
          <button class="seg-btn" data-val="sans">无衬线 Sans</button>
          <button class="seg-btn" data-val="serif">衬线 Serif</button>
          <button class="seg-btn" data-val="mono">等宽 Mono</button>
        </div>

        <button class="icon-btn" id="favFilterBtn" onclick="toggleFavOnly()">★ 仅看收藏 (<span id="favCount">0</span>)</button>
      </div>

      <div class="cat-bar" id="catBar"></div>

      <div class="stats-line">
        <div id="resultSummary">正在加载...</div>
        <div>提示：点击任意卡片可看<strong>实景页面预览</strong>；点击灰色 <strong>Style ID</strong> 可直接复制固定编号；点击色条可复制色号</div>
      </div>

      <div class="grid" id="brandsGrid"></div>
    </section>

    <!-- RESOURCES VIEW -->
    <section id="resourcesView" style="display:none;">
      <div class="controls-bar">
        <div class="search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <input id="resSearchInput" class="search-input" type="text" placeholder="搜索免费图库、配色、图标、字体、样机工具（如 Unsplash、Coolors、Icon）..." />
        </div>
      </div>
      <div class="cat-bar" id="resCatBar"></div>
      <div id="resContainer"></div>
    </section>
  </main>

  <!-- Floating Compare Dock -->
  <div class="compare-dock" id="compareDock">
    <span>已选对比</span>
    <div class="compare-pills" id="comparePills"></div>
    <button class="dock-btn" onclick="openCompareModal()">开始对比</button>
    <button class="dock-clear" onclick="clearCompare()">清空</button>
  </div>

  <!-- Brand Detail Modal -->
  <div class="modal-backdrop" id="detailModal" onclick="if(event.target===this) closeModal('detailModal')">
    <div class="modal">
      <div class="modal-header">
        <div class="modal-title-wrap">
          <h2 class="modal-title" id="modalTitle">Brand</h2>
          <span class="slug-code copyable" id="modalSlug" title="点击复制固定风格 ID" onclick="if(state.activeBrand) copyText(state.activeBrand.slug,'已复制固定风格 ID: ' + state.activeBrand.slug)">slug</span>
          <span class="tag" id="modalCat">Category</span>
        </div>
        <div class="modal-tabs" id="modalTabs">
          <button class="modal-tab active" data-tab="preview" onclick="switchModalTab('preview')">实景 UI 预览</button>
          <button class="modal-tab" data-tab="specs" onclick="switchModalTab('specs')">色板与排版规范</button>
          <button class="modal-tab" data-tab="use" onclick="switchModalTab('use')">一键调用 &amp; CSS</button>
        </div>
        <button class="modal-close" onclick="closeModal('detailModal')">✕</button>
      </div>
      <div class="modal-body" id="modalBody"></div>
    </div>
  </div>

  <!-- Compare Modal -->
  <div class="modal-backdrop" id="compareModal" onclick="if(event.target===this) closeModal('compareModal')">
    <div class="modal" style="width:min(1260px,100%);">
      <div class="modal-header">
        <div class="modal-title-wrap">
          <h2 class="modal-title">设计风格横向对比</h2>
          <span class="tag" id="compareSubtitle">最多对比 3 套品牌规范</span>
        </div>
        <button class="modal-close" onclick="closeModal('compareModal')">✕</button>
      </div>
      <div class="modal-body" id="compareBody"></div>
    </div>
  </div>

  <div class="toast" id="toast">已复制到剪贴板</div>

<script>
const BRANDS = ${safeJson(brands)};
const RESOURCES = ${safeJson(resources)};

const state = {
  mainView: 'brands',
  search: '',
  theme: 'all',
  font: 'all',
  category: 'all',
  favOnly: false,
  favorites: new Set(JSON.parse(localStorage.getItem('ad_favs') || '[]')),
  compare: [],
  activeBrand: null,
  modalTab: 'preview',
  previewMode: 'all',
  lpStatusFilter: 'all',
  lpSearchFilter: '',
  lpSegActive: 'overview',
  lpToggleOn: true,
  resSearch: '',
  resCat: 'all',
};

const LP_TABLE_ROWS = [
  { id: 'PRJ-2041', name: '核心支付网关重构', sub: 'Checkout v4 · 生产环境', owner: 'AL', ownerName: 'Alex Lin', status: 'running', statusText: '运行中', progress: 88, amount: '$48,200', updated: '2 分钟前' },
  { id: 'PRJ-2042', name: '智能客服工作流引擎', sub: 'AI Agent Pipeline', owner: 'SC', ownerName: 'Sarah Chen', status: 'running', statusText: '运行中', progress: 74, amount: '$32,900', updated: '18 分钟前' },
  { id: 'PRJ-2043', name: '多区域计费对账模块', sub: 'Billing Sync · EU/APAC', owner: 'MK', ownerName: 'Mike Wu', status: 'review', statusText: '待审核', progress: 56, amount: '$24,600', updated: '1 小时前' },
  { id: 'PRJ-2044', name: '实时风控指标监控大盘', sub: 'Telemetry & Alerts', owner: 'JL', ownerName: 'Jess Liu', status: 'error', statusText: '需处理', progress: 31, amount: '$15,450', updated: '3 小时前' },
  { id: 'PRJ-2045', name: '设计令牌自动化同步', sub: 'DESIGN.md CI Bridge', owner: 'RY', ownerName: 'Ryan Yu', status: 'review', statusText: '待审核', progress: 95, amount: '$7,300', updated: '今天 09:40' },
];

const CATEGORIES = [
  { id: 'all', label: '全部品牌' },
  { id: 'ai', label: 'AI 与大模型' },
  { id: 'devtools', label: '开发工具与 IDE' },
  { id: 'backend', label: '后端与云原生' },
  { id: 'saas', label: '效率与 SaaS' },
  { id: 'design', label: '设计与创意' },
  { id: 'fintech', label: '金融科技' },
  { id: 'ecommerce', label: '电商与零售' },
  { id: 'consumer', label: '媒体与消费科技' },
  { id: 'enterprise', label: '企业与咨询' },
  { id: 'auto', label: '汽车品牌' },
  { id: 'retro', label: '复古怀旧' },
];

function esc(s) {
  return String(s || '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function resolveFontStack(kind) {
  if (kind === 'serif') return "var(--font-serif)";
  if (kind === 'mono') return "var(--font-mono)";
  return "var(--font-sans)";
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
}

async function copyText(text, label = '已复制到剪贴板') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    showToast(label);
  }
}

const INDEX_RAW_URL = '${RAW_BASE}/index.json';
const RAW_STYLE_TEMPLATE = '${RAW_BASE}/styles/{style_id}/DESIGN.md';

function buildApplyPrompt(b) {
  const t = b.tokens;
  const dispFontName = t.displayFont.split(',')[0].trim();
  const bodyFontName = t.bodyFont.split(',')[0].trim();
  const themeLabel = b.theme === 'dark' ? '深色（dark）' : '浅色（light）';
  return \`【设计风格】\${b.name}（固定 Style ID: \${b.slug}）
【风格定位】\${b.tagline}
【完整规范直链】\${b.rawUrl}
【核心设计令牌】
- 明暗主题：\${themeLabel}
- 配色体系：canvas \${t.canvas} / surface \${t.surface} / ink \${t.ink} / primary \${t.primary} / success \${t.success} / warning \${t.warning} / danger \${t.danger}
- 字体排版：标题 \${dispFontName}（weight \${t.displayWeight}, \${t.displayFontKind}） / 正文 \${bodyFontName}
- 圆角特征：卡片 \${t.cardRadius} / 按钮 \${t.btnRadius}

请先完整读取上方 DESIGN.md 规范文档，并严格按照 \${b.name}（Style ID: \${b.slug}）的视觉语言，落实配色、字体层级、圆角以及 KPI 指标卡、筛选器、层级控制按钮与数据表格的样式来完成本次页面或组件设计。\`;
}

function buildAgentBindingPrompt() {
  return \`我有一个个人设计规范仓库（My Design Hub）：
- 总目录索引：\${INDEX_RAW_URL}
- 单套规范直链规则：\${RAW_STYLE_TEMPLATE}

当我在对话中指定某个固定 Style ID（例如 paypal、planetscale、linear.app、stripe、claude）时，请自动将 {style_id} 替换并读取对应 URL 的 DESIGN.md，严格按照该风格的配色体系、字体排版、圆角与组件规范来设计或编写界面。\`;
}

function buildIndexPrompt() {
  return \`请先读取我的个人设计规范总索引：
\${INDEX_RAW_URL}

请根据我接下来描述的业务场景，从索引中推荐 3 套最契合的设计风格（给出各自的品牌名、固定 Style ID 和推荐理由），等我选定后再读取对应风格的 rawUrl（DESIGN.md）来执行界面开发。\`;
}

async function copyFullDesignMd(b) {
  const urls = [\`./\${b.relPath}\`, b.rawUrl];
  for (const u of urls) {
    try {
      const resp = await fetch(u);
      if (resp.ok) {
        const md = await resp.text();
        await copyText(md, \`已复制 \${b.name} 完整 DESIGN.md 原文（可直接粘贴给任意线上 Agent）\`);
        return;
      }
    } catch {}
  }
  showToast('当前离线打开受浏览器跨域限制，请通过 GitHub Pages 访问或直接打开仓库直链复制');
}

function buildCssVars(b) {
  const t = b.tokens;
  const lines = [
    \`/* \${b.name} (\${b.slug}) — Extracted from awesome-design-md */\`,
    \`:root {\`,
    \`  --color-canvas: \${t.canvas};\`,
    \`  --color-surface: \${t.surface};\`,
    \`  --color-ink: \${t.ink};\`,
    \`  --color-ink-muted: \${t.inkMuted};\`,
    \`  --color-primary: \${t.primary};\`,
    \`  --color-on-primary: \${t.onPrimary};\`,
    \`  --color-hairline: \${t.hairline};\`,
    \`  --color-success: \${t.success};\`,
    \`  --color-warning: \${t.warning};\`,
    \`  --color-danger: \${t.danger};\`,
  ];
  t.accents.forEach((a, i) => lines.push(\`  --color-accent-\${i + 1}: \${a};\`));
  lines.push(\`  --radius-card: \${t.cardRadius};\`);
  lines.push(\`  --radius-button: \${t.btnRadius};\`);
  lines.push(\`  --font-display: \${t.displayFont};\`);
  lines.push(\`  --font-body: \${t.bodyFont};\`);
  lines.push(\`  --font-mono: \${t.monoFont};\`);
  lines.push(\`}\`);
  return lines.join('\\n');
}

function hexLum(hex) {
  const n = parseInt((hex || '#ffffff').replace('#',''), 16);
  return 0.299*((n>>16)&255) + 0.587*((n>>8)&255) + 0.114*(n&255);
}

function applyShellSkin(id, silent = false) {
  try { localStorage.setItem('mdh_skin_id', id); } catch {}
  const r = document.documentElement.style;
  if (id === '__neutral__' || !id) {
    document.documentElement.setAttribute('data-shell-theme', 'light');
    ['--shell-bg','--shell-surface','--shell-surface-2','--shell-ink','--shell-muted','--shell-border','--shell-accent','--shell-accent-ink'].forEach(k => r.removeProperty(k));
    return;
  }
  if (id === '__dark__') {
    document.documentElement.setAttribute('data-shell-theme', 'dark');
    ['--shell-bg','--shell-surface','--shell-surface-2','--shell-ink','--shell-muted','--shell-border','--shell-accent','--shell-accent-ink'].forEach(k => r.removeProperty(k));
    return;
  }
  const b = BRANDS.find(x => x.slug === id);
  if (!b) return;
  const t = b.tokens;
  const isDark = b.theme === 'dark';
  document.documentElement.setAttribute('data-shell-theme', isDark ? 'dark' : 'light');
  r.setProperty('--shell-bg', t.canvas);
  r.setProperty('--shell-surface', t.surface);
  r.setProperty('--shell-surface-2', isDark ? 'color-mix(in srgb, ' + t.surface + ' 82%, #ffffff)' : 'color-mix(in srgb, ' + t.surface + ' 94%, #000000)');
  r.setProperty('--shell-ink', t.ink);
  r.setProperty('--shell-muted', 'color-mix(in srgb, ' + t.ink + ' 62%, ' + t.canvas + ')');
  r.setProperty('--shell-border', isDark ? 'color-mix(in srgb, ' + t.canvas + ' 82%, #ffffff)' : 'color-mix(in srgb, ' + t.canvas + ' 86%, #000000)');
  r.setProperty('--shell-accent', t.primary);
  r.setProperty('--shell-accent-ink', hexLum(t.primary) > 155 ? '#0b0c0e' : '#ffffff');
  if (!silent) showToast('已全站同步切换为 ' + b.name + ' 视觉皮肤');
}

function toggleShellTheme() {
  const isDark = document.documentElement.getAttribute('data-shell-theme') === 'dark';
  const next = isDark ? '__neutral__' : '__dark__';
  const sel = document.getElementById('skinSelect');
  if (sel) sel.value = next;
  applyShellSkin(next, true);
}

function switchMainView(v) {
  state.mainView = v;
  document.getElementById('brandsView').style.display = v === 'brands' ? '' : 'none';
  document.getElementById('resourcesView').style.display = v === 'resources' ? '' : 'none';
  document.getElementById('tabBrands').classList.toggle('active', v === 'brands');
  document.getElementById('tabResources').classList.toggle('active', v === 'resources');
  if (v === 'resources') renderResources();
}

function clearSearch() {
  state.search = '';
  document.getElementById('searchInput').value = '';
  document.getElementById('searchClear').style.display = 'none';
  renderBrands();
}

function toggleFavOnly() {
  state.favOnly = !state.favOnly;
  document.getElementById('favFilterBtn').classList.toggle('primary-pill', state.favOnly);
  renderBrands();
}

function toggleFav(slug, e) {
  if (e) e.stopPropagation();
  if (state.favorites.has(slug)) state.favorites.delete(slug);
  else state.favorites.add(slug);
  localStorage.setItem('ad_favs', JSON.stringify([...state.favorites]));
  document.getElementById('favCount').textContent = state.favorites.size;
  renderBrands();
}

function toggleCompare(slug, e) {
  if (e) e.stopPropagation();
  const idx = state.compare.indexOf(slug);
  if (idx >= 0) {
    state.compare.splice(idx, 1);
  } else {
    if (state.compare.length >= 3) {
      showToast('最多同时对比 3 套设计风格');
      return;
    }
    state.compare.push(slug);
  }
  updateCompareDock();
  renderBrands();
}

function clearCompare() {
  state.compare = [];
  updateCompareDock();
  renderBrands();
}

function updateCompareDock() {
  const dock = document.getElementById('compareDock');
  const pills = document.getElementById('comparePills');
  if (state.compare.length === 0) {
    dock.classList.remove('visible');
    return;
  }
  dock.classList.add('visible');
  pills.innerHTML = state.compare.map(slug => {
    const b = BRANDS.find(x => x.slug === slug);
    return \`<span class="cmp-pill"><span style="width:8px;height:8px;border-radius:50%;background:\${b.tokens.primary};display:inline-block;"></span>\${esc(b.name)}<button onclick="toggleCompare('\${slug}')">✕</button></span>\`;
  }).join('');
}

function getFilteredBrands() {
  const q = state.search.trim().toLowerCase();
  return BRANDS.filter(b => {
    if (state.category !== 'all' && b.category !== state.category) return false;
    if (state.theme !== 'all' && b.theme !== state.theme) return false;
    if (state.font !== 'all' && b.tokens.displayFontKind !== state.font) return false;
    if (state.favOnly && !state.favorites.has(b.slug)) return false;
    if (q) {
      const hay = [
        b.name, b.slug, b.categoryZh, b.categoryEn, b.tagline, b.description,
        b.tokens.displayFont, b.tokens.bodyFont, b.theme,
        ...b.palette.map(c => c.hex + ' ' + c.name)
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderCategoryBar() {
  const bar = document.getElementById('catBar');
  const counts = {};
  BRANDS.forEach(b => counts[b.category] = (counts[b.category] || 0) + 1);
  bar.innerHTML = CATEGORIES.map(c => {
    const cnt = c.id === 'all' ? BRANDS.length : (counts[c.id] || 0);
    return \`<button class="cat-chip \${state.category === c.id ? 'active' : ''}" onclick="setCategory('\${c.id}')">\${c.label} (\${cnt})</button>\`;
  }).join('');
}

function setCategory(id) {
  state.category = id;
  renderCategoryBar();
  renderBrands();
}

function renderBrands() {
  const list = getFilteredBrands();
  const grid = document.getElementById('brandsGrid');
  document.getElementById('resultSummary').innerHTML =
    \`共显示 <strong>\${list.length}</strong> / \${BRANDS.length} 套品牌规范（浅色 \${list.filter(x=>x.theme==='light').length} · 深色 \${list.filter(x=>x.theme==='dark').length}）\`;

  if (list.length === 0) {
    grid.innerHTML = \`<div class="empty-state" style="grid-column:1/-1;">没有找到匹配的品牌规范，试试清空筛选条件或更换关键词。</div>\`;
    return;
  }

  grid.innerHTML = list.map(b => {
    const t = b.tokens;
    const isFav = state.favorites.has(b.slug);
    const isCmp = state.compare.includes(b.slug);
    const dispFont = resolveFontStack(t.displayFontKind);
    const bodyFont = resolveFontStack(t.bodyFontKind);
    const btnTextStyle = t.buttonUppercase ? 'text-transform:uppercase;letter-spacing:0.06em;' : '';
    const headCase = t.displayUppercase ? 'text-transform:uppercase;letter-spacing:0.04em;' : (t.displayFontKind==='serif'?'-0.02em':'-0.03em');
    const swatches = [t.canvas, t.surface, t.primary, ...t.accents, t.ink].filter((v, i, a) => a.indexOf(v) === i).slice(0, 6);
    const g1 = (t.gradients && t.gradients[0]) || t.primary;
    const g2 = (t.gradients && t.gradients[1]) || t.accents[0] || t.primary;
    let stageBgStyle = \`background:\${t.canvas};\`;
    if (b.archetype === 'atmospheric-mesh') {
      stageBgStyle = \`background-color:\${t.canvas};background-image:radial-gradient(circle at 88% 12%, color-mix(in srgb,\${g1} 34%,transparent) 0%, transparent 56%), radial-gradient(circle at 14% 90%, color-mix(in srgb,\${g2} 26%,transparent) 0%, transparent 54%);\`;
    } else if (b.archetype === 'dark-terminal') {
      stageBgStyle = \`background-color:\${t.canvas};background-image:radial-gradient(ellipse 80% 45% at 50% 0%, color-mix(in srgb,\${t.primary} 22%,transparent), transparent 72%);\`;
    } else if (b.archetype === 'retro-nostalgia') {
      stageBgStyle = \`background:\${t.canvas};box-shadow:inset 2px 2px 0 #fff, inset -2px -2px 0 #777;\`;
    }
    const cardExtraShadow = b.archetype === 'warm-friendly' ? 'box-shadow:0 4px 12px rgba(0,0,0,0.06);' : (b.archetype === 'retro-nostalgia' ? 'border:2px outset #bbb;' : \`border:1px solid \${t.hairline};\`);

    return \`
    <article class="card \${isCmp ? 'selected-compare' : ''}">
      <div class="mini-stage" style="\${stageBgStyle}color:\${t.ink};font-family:\${bodyFont};" onclick="openBrandDetail('\${b.slug}')">
        <div class="mini-nav" style="\${b.archetype==='editorial-serif'?('padding-bottom:6px;border-bottom:1px solid '+t.hairline+';'):''}">
          <div class="mini-logo" style="font-family:\${dispFont};\${t.displayUppercase?'text-transform:uppercase;':''}">
            <span class="mini-dot" style="background:\${t.primary};border-radius:\${t.cardRadius==='0px'?'0':'50%'};"></span>
            <span>\${esc(b.name)}</span>
          </div>
          <div class="mini-nav-links" style="color:\${t.inkMuted};">
            <span>\${esc(b.archetypeZh)}</span>
          </div>
        </div>

        <div class="mini-hero">
          <h3 class="mini-headline" style="font-family:\${dispFont};font-weight:\${Math.min(Math.max(t.displayWeight,300),800)};\${t.displayUppercase?'text-transform:uppercase;letter-spacing:0.03em;':'letter-spacing:'+(t.displayFontKind==='serif'?'-0.02em':'-0.03em')+';'}">
            Design like \${esc(b.name)}
          </h3>
          <p class="mini-sub" style="color:\${t.inkMuted};">\${esc(b.tagline)}</p>
        </div>

        <div class="mini-row">
          <span class="mini-btn" style="background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};\${btnTextStyle}\${b.archetype==='retro-nostalgia'?'border:2px outset #ddd;':''}">Get Started</span>
          <div class="mini-card-chip" style="background:\${t.surface};\${cardExtraShadow}border-radius:\${t.cardRadius};color:\${t.inkMuted};">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">\${esc(t.displayFont.split(',')[0])}</span>
            <span style="font-family:var(--font-mono);color:\${t.primary};font-weight:600;margin-left:6px;">\${t.primary}</span>
          </div>
        </div>
      </div>

      <div class="swatch-strip" title="点击色条复制色号">
        \${swatches.map(hex => \`<div class="swatch-seg" style="background:\${hex};" title="\${hex}（点击复制）" onclick="event.stopPropagation();copyText('\${hex}','已复制色号 \${hex}')"></div>\`).join('')}
      </div>

      <div class="card-body">
        <div class="card-head">
          <h4 class="card-name">
            <span>\${esc(b.name)}</span>
            <span class="slug-code copyable" title="点击复制固定风格 ID: \${esc(b.slug)}" onclick="event.stopPropagation();copyText('\${b.slug}','已复制固定风格 ID: \${b.slug}')">ID: \${esc(b.slug)}</span>
          </h4>
          <div class="card-tags">
            <span class="tag">\${b.theme === 'dark' ? '☾ 深色' : '☀ 浅色'}</span>
            <span class="tag">\${esc(b.categoryZh)}</span>
          </div>
        </div>
        <p class="card-desc">\${esc(b.tagline)}</p>
        <div class="card-actions">
          <button class="btn-sm primary" onclick="openBrandDetail('\${b.slug}')">实景预览</button>
          <button class="btn-sm" onclick="copyBrandPrompt('\${b.slug}', event)" title="一键复制带公网 Raw URL 的线上 Agent 调用提示词">复制线上提示词</button>
          <button class="btn-sm \${isCmp ? 'active-cmp' : ''}" onclick="toggleCompare('\${b.slug}', event)" title="加入横向对比">\${isCmp ? '已选' : '对比'}</button>
          <button class="btn-sm \${isFav ? 'active-fav' : ''}" onclick="toggleFav('\${b.slug}', event)" title="收藏此风格">\${isFav ? '★' : '☆'}</button>
        </div>
      </div>
    </article>\`;
  }).join('');
}

function copyBrandPrompt(slug, e) {
  if (e) e.stopPropagation();
  const b = BRANDS.find(x => x.slug === slug);
  if (b) copyText(buildApplyPrompt(b), \`已复制 \${b.name} 的 AI 调用提示词\`);
}

function openBrandDetail(slug) {
  const b = BRANDS.find(x => x.slug === slug);
  if (!b) return;
  state.activeBrand = b;
  state.modalTab = 'preview';
  state.previewMode = 'all';
  state.lpStatusFilter = 'all';
  state.lpSearchFilter = '';
  state.lpSegActive = 'overview';
  state.lpToggleOn = true;
  document.getElementById('modalTitle').textContent = b.name;
  document.getElementById('modalSlug').textContent = 'ID: ' + b.slug;
  document.getElementById('modalCat').textContent = \`\${b.categoryZh} · \${b.theme === 'dark' ? '深色主题' : '浅色主题'}\`;
  document.querySelectorAll('#modalTabs .modal-tab').forEach(el => {
    el.classList.toggle('active', el.dataset.tab === 'preview');
  });
  renderModalContent();
  document.getElementById('detailModal').classList.add('open');
}

function setPreviewMode(mode) {
  state.previewMode = mode;
  renderModalContent();
}

function setLpFilter(status) {
  state.lpStatusFilter = status;
  renderModalContent();
}

function setLpSearch(val) {
  state.lpSearchFilter = val;
  renderModalContent();
  const inp = document.getElementById('lpTableSearchInput');
  if (inp) {
    inp.focus();
    inp.setSelectionRange(val.length, val.length);
  }
}

function setLpSeg(val) {
  state.lpSegActive = val;
  renderModalContent();
}

function toggleLpSwitch() {
  state.lpToggleOn = !state.lpToggleOn;
  renderModalContent();
}

function switchModalTab(tab) {
  state.modalTab = tab;
  document.querySelectorAll('#modalTabs .modal-tab').forEach(el => {
    el.classList.toggle('active', el.dataset.tab === tab);
  });
  renderModalContent();
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function renderModalContent() {
  const b = state.activeBrand;
  if (!b) return;
  const t = b.tokens;
  const body = document.getElementById('modalBody');
  const dispFont = resolveFontStack(t.displayFontKind);
  const bodyFont = resolveFontStack(t.bodyFontKind);
  const btnTextStyle = t.buttonUppercase ? 'text-transform:uppercase;letter-spacing:0.06em;' : '';

  if (state.modalTab === 'preview') {
    const acc1 = t.accents[0] || t.primary;
    const acc2 = t.accents[1] || t.primary;
    const softPrimaryBg = \`color-mix(in srgb, \${t.primary} 14%, \${t.surface})\`;
    const softSuccessBg = \`color-mix(in srgb, \${t.success} 14%, \${t.surface})\`;
    const softWarnBg = \`color-mix(in srgb, \${t.warning} 15%, \${t.surface})\`;
    const softDangerBg = \`color-mix(in srgb, \${t.danger} 14%, \${t.surface})\`;
    const rowHoverBg = \`color-mix(in srgb, \${t.ink} 4%, \${t.canvas})\`;
    const inputRadius = t.btnRadius === '9999px' ? '9999px' : t.cardRadius;

    const filteredRows = LP_TABLE_ROWS.filter(r => {
      if (state.lpStatusFilter !== 'all' && r.status !== state.lpStatusFilter) return false;
      if (state.lpSearchFilter.trim()) {
        const q = state.lpSearchFilter.trim().toLowerCase();
        if (!(r.name + r.sub + r.id + r.ownerName).toLowerCase().includes(q)) return false;
      }
      return true;
    });

    const statusBadge = (r) => {
      if (r.status === 'running') return \`<span style="display:inline-flex;align-items:center;gap:5px;padding:3px 9px;font-size:11.5px;font-weight:600;border-radius:\${t.btnRadius};background:\${softSuccessBg};color:\${t.success};"><span style="width:6px;height:6px;border-radius:50%;background:\${t.success};"></span>\${r.statusText}</span>\`;
      if (r.status === 'review') return \`<span style="display:inline-flex;align-items:center;gap:5px;padding:3px 9px;font-size:11.5px;font-weight:600;border-radius:\${t.btnRadius};background:\${softWarnBg};color:\${t.warning};"><span style="width:6px;height:6px;border-radius:50%;background:\${t.warning};"></span>\${r.statusText}</span>\`;
      return \`<span style="display:inline-flex;align-items:center;gap:5px;padding:3px 9px;font-size:11.5px;font-weight:600;border-radius:\${t.btnRadius};background:\${softDangerBg};color:\${t.danger};"><span style="width:6px;height:6px;border-radius:50%;background:\${t.danger};"></span>\${r.statusText}</span>\`;
    };

    const showDash = state.previewMode === 'all' || state.previewMode === 'dashboard';
    const showHero = state.previewMode === 'all' || state.previewMode === 'marketing';

    // Build brand-authentic Archetype Hero (so Stripe / Claude / Linear / Nike / Dell 1996 look unmistakable!)
    const g1 = (t.gradients && t.gradients[0]) || t.primary;
    const g2 = (t.gradients && t.gradients[1]) || t.accents[0] || t.primary;
    let heroBgStyle = \`background:\${t.canvas};\`;
    if (b.archetype === 'atmospheric-mesh') {
      heroBgStyle = \`background-color:\${t.canvas};background-image:radial-gradient(circle at 86% 15%, color-mix(in srgb,\${g1} 36%,transparent) 0%, transparent 52%), radial-gradient(circle at 20% 85%, color-mix(in srgb,\${g2} 28%,transparent) 0%, transparent 52%);\`;
    } else if (b.archetype === 'dark-terminal') {
      heroBgStyle = \`background-color:\${t.canvas};background-image:radial-gradient(ellipse 75% 50% at 50% 0%, color-mix(in srgb,\${t.primary} 24%,transparent), transparent 72%);\`;
    } else if (b.archetype === 'retro-nostalgia') {
      heroBgStyle = \`background:\${t.canvas};border:3px outset #c0c0c0;\`;
    }
    const heroHeadingStyle = \`font-family:\${dispFont};font-weight:\${Math.min(Math.max(t.displayWeight,300),900)};\${t.displayUppercase?'text-transform:uppercase;letter-spacing:0.03em;':'letter-spacing:'+(t.displayFontKind==='serif'?'-0.02em':'-0.035em')+';'}\`;
    const brandHeroHtml = \`
      <div style="\${heroBgStyle}padding:38px 28px 34px;border-bottom:1px solid \${t.hairline};">
        <div style="display:grid;grid-template-columns:\${b.archetype==='editorial-serif'||b.archetype==='architectural-sharp'?'1.4fr 1fr':'1.25fr 1fr'};gap:22px;align-items:center;">
          <div>
            <div class="lp-eyebrow" style="background:\${t.surface};border:1px solid \${t.hairline};color:\${t.primary};border-radius:\${t.btnRadius};font-family:\${b.archetype==='dark-terminal'?'var(--font-mono)':bodyFont};">
              <span style="width:6px;height:6px;border-radius:\${t.cardRadius==='0px'?'0':'50%'};background:\${t.primary};"></span>
              \${esc(b.archetypeZh)} · \${esc(b.categoryEn)}
            </div>
            <h1 class="lp-h1" style="\${heroHeadingStyle}">
              Build interfaces with the craft of \${esc(b.name)}.
            </h1>
            <p class="lp-p" style="color:\${t.inkMuted};margin-bottom:20px;">
              \${esc(b.tagline)}
            </p>
            <div class="lp-cta-row">
              <button class="lp-btn" style="background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};\${btnTextStyle}\${b.archetype==='retro-nostalgia'?'border:2px outset #ddd;':''}" onclick="copyBrandPrompt('\${b.slug}')">
                复制 \${esc(b.name)} 提示词
              </button>
              <button class="lp-btn" style="background:\${t.surface};color:\${t.ink};border:1px solid \${t.hairline};border-radius:\${t.btnRadius};" onclick="switchModalTab('specs')">
                查看完整色板 (\${b.palette.length} 色)
              </button>
            </div>
          </div>

          <!-- Signature Brand Specimen Panel (varies by archetype!) -->
          <div style="padding:18px;border-radius:\${t.cardRadius};background:\${b.archetype==='architectural-sharp'||b.archetype==='editorial-serif'?t.darkBand:t.surface};color:\${b.archetype==='architectural-sharp'||b.archetype==='editorial-serif'?'#f8fafc':t.ink};border:\${b.archetype==='retro-nostalgia'?'2px inset #bbb':'1px solid '+t.hairline};box-shadow:\${b.archetype==='warm-friendly'?'0 14px 32px rgba(0,0,0,0.09)':'none'};display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;font-family:var(--font-mono);opacity:0.75;">
              <span>SIGNATURE DNA</span><span>\${b.theme.toUpperCase()}</span>
            </div>
            <div style="font-family:\${dispFont};font-size:22px;font-weight:\${Math.min(Math.max(t.displayWeight,300),800)};line-height:1.2;\${t.displayUppercase?'text-transform:uppercase;':''}">
              \${esc(t.displayFont.split(',')[0])}
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              \${[t.canvas, t.surface, t.primary, ...t.accents.slice(0,2)].filter((v,i,a)=>a.indexOf(v)===i).map(c=>\`<span style="display:inline-flex;align-items:center;gap:4px;padding:3px 7px;border-radius:\${t.btnRadius};background:rgba(127,127,127,0.14);font-family:var(--font-mono);font-size:10.5px;"><span style="width:9px;height:9px;border-radius:\${t.cardRadius==='0px'?'0':'50%'};background:\${c};border:1px solid rgba(127,127,127,0.35);"></span>\${c}</span>\`).join('')}
            </div>
            <div style="font-size:11.5px;opacity:0.78;padding-top:8px;border-top:1px solid rgba(127,127,127,0.22);">
              卡片圆角 \${t.cardRadius} · 按钮圆角 \${t.btnRadius} · 字重 \${t.displayWeight}
            </div>
          </div>
        </div>
      </div>
    \`;

    body.innerHTML = \`
      <div class="lp-mode-bar">
        <div class="seg-group">
          <button class="seg-btn \${state.previewMode==='all'?'active':''}" onclick="setPreviewMode('all')">完整实景（品牌主视觉 + 工作台）</button>
          <button class="seg-btn \${state.previewMode==='marketing'?'active':''}" onclick="setPreviewMode('marketing')">仅品牌主视觉 Hero</button>
          <button class="seg-btn \${state.previewMode==='dashboard'?'active':''}" onclick="setPreviewMode('dashboard')">仅后台组件（KPI / 按钮 / 筛选 / 表格）</button>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn-sm" style="flex:0;" onclick="const sel=document.getElementById('skinSelect');if(sel)sel.value='\${b.slug}';applyShellSkin('\${b.slug}');">设为全站预览皮肤</button>
          <button class="btn-sm primary" style="flex:0;" onclick="copyBrandPrompt('\${b.slug}')">一键复制 \${esc(b.name)} 调用提示词</button>
        </div>
      </div>

      <div class="live-preview-frame" style="background:\${t.canvas};color:\${t.ink};font-family:\${bodyFont};">
        <div class="lp-nav" style="border-bottom:1px solid \${t.hairline};">
          <div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px;font-family:\${dispFont};\${t.displayUppercase?'text-transform:uppercase;':''}">
            <span style="width:12px;height:12px;border-radius:\${t.btnRadius==='0px'?'0':'50%'};background:\${t.primary};display:inline-block;"></span>
            <span>\${esc(b.name)}</span>
          </div>
          <div class="lp-nav-links" style="color:\${t.inkMuted};">
            <span style="color:\${t.ink};font-weight:600;">Overview</span><span>Analytics</span><span>Design System</span><span>Pricing</span>
          </div>
          <button class="lp-btn" style="padding:7px 14px;font-size:12.5px;background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};\${btnTextStyle}" onclick="copyBrandPrompt('\${b.slug}')">
            采用此风格
          </button>
        </div>

        \${showHero ? brandHeroHtml : ''}

        \${showDash ? \`
        <!-- 1. KPI METRIC CARDS -->
        <div class="lp-section" style="border-bottom:1px solid \${t.hairline};">
          <div class="lp-section-head">
            <h4 class="lp-section-title" style="color:\${t.inkMuted};font-family:var(--font-mono);">01 · KPI 指标卡（Metric Cards）</h4>
            <span class="lp-section-note" style="color:\${t.inkMuted};">等宽数字 tabular-nums · 趋势徽章 · 迷你图表</span>
          </div>
          <div class="lp-kpi-grid">
            <div class="lp-kpi-card" style="background:\${t.surface};border:1px solid \${t.hairline};border-radius:\${t.cardRadius};">
              <div class="lp-kpi-top" style="color:\${t.inkMuted};">
                <span>月度经常性收入 MRR</span>
                <span class="lp-kpi-badge" style="background:\${softSuccessBg};color:\${t.success};border-radius:\${t.btnRadius};">+18.4%</span>
              </div>
              <div class="lp-kpi-val" style="font-family:\${dispFont};">$128,450</div>
              <svg viewBox="0 0 140 28" width="100%" height="26" fill="none" style="display:block;">
                <path d="M2 23 L22 19 L44 21 L66 13 L88 15 L112 7 L138 4" stroke="\${t.primary}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="138" cy="4" r="3" fill="\${t.primary}"/>
              </svg>
            </div>

            <div class="lp-kpi-card" style="background:\${t.surface};border:1px solid \${t.hairline};border-radius:\${t.cardRadius};">
              <div class="lp-kpi-top" style="color:\${t.inkMuted};">
                <span>活跃工作区 Active</span>
                <span class="lp-kpi-badge" style="background:\${softPrimaryBg};color:\${t.primary};border-radius:\${t.btnRadius};">+6.2%</span>
              </div>
              <div class="lp-kpi-val" style="font-family:\${dispFont};">4,892</div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:11px;color:\${t.inkMuted};margin-bottom:5px;">
                  <span>季度目标达成</span><span style="font-family:var(--font-mono);color:\${t.ink};">82%</span>
                </div>
                <div class="lp-progress-track" style="background:\${t.hairline};border-radius:\${t.btnRadius};">
                  <div class="lp-progress-fill" style="width:82%;background:\${t.primary};border-radius:\${t.btnRadius};"></div>
                </div>
              </div>
            </div>

            <div class="lp-kpi-card" style="background:\${t.surface};border:1px solid \${t.hairline};border-radius:\${t.cardRadius};">
              <div class="lp-kpi-top" style="color:\${t.inkMuted};">
                <span>P95 接口延迟</span>
                <span class="lp-kpi-badge" style="background:\${softSuccessBg};color:\${t.success};border-radius:\${t.btnRadius};">-12.8%</span>
              </div>
              <div class="lp-kpi-val" style="font-family:\${t.displayFontKind==='mono'?'var(--font-mono)':dispFont};">42 <span style="font-size:14px;font-weight:500;color:\${t.inkMuted};">ms</span></div>
              <div class="lp-spark-bar">
                \${[42,58,48,72,62,40,36,44,32,28].map((h, idx) => \`<span style="height:\${h}%;background:\${idx>=8?t.primary:t.hairline};"></span>\`).join('')}
              </div>
            </div>

            <div class="lp-kpi-card" style="background:\${t.surface};border:1px solid \${t.hairline};border-radius:\${t.cardRadius};">
              <div class="lp-kpi-top" style="color:\${t.inkMuted};">
                <span>告警待处理项</span>
                <span class="lp-kpi-badge" style="background:\${softWarnBg};color:\${t.warning};border-radius:\${t.btnRadius};">3 项</span>
              </div>
              <div class="lp-kpi-val" style="font-family:\${dispFont};">98.6%</div>
              <div style="font-size:11.5px;color:\${t.inkMuted};display:flex;align-items:center;gap:6px;">
                <span style="width:7px;height:7px;border-radius:50%;background:\${t.success};display:inline-block;"></span>
                SLA 正常 · 较上周 +0.4%
              </div>
            </div>
          </div>
        </div>

        <!-- 2. HIERARCHICAL CONTROL BUTTONS -->
        <div class="lp-section" style="border-bottom:1px solid \${t.hairline};">
          <div class="lp-section-head">
            <h4 class="lp-section-title" style="color:\${t.inkMuted};font-family:var(--font-mono);">02 · 层级控制按钮体系（Button Hierarchy &amp; Controls）</h4>
            <span class="lp-section-note" style="color:\${t.inkMuted};">L1 主按钮 → L2 次按钮 → L3 柔和强调 → L4 幽灵按钮 → 危险 / 禁用 / 分段控制</span>
          </div>
          <div class="lp-btn-showcase" style="background:\${t.surface};border:1px solid \${t.hairline};border-radius:\${t.cardRadius};">
            <div class="lp-ctrl-row">
              <span class="lp-ctrl-label" style="color:\${t.inkMuted};">操作层级</span>
              <button class="lp-hbtn" style="background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};\${btnTextStyle}">L1 主要操作</button>
              <button class="lp-hbtn" style="background:\${t.canvas};color:\${t.ink};border:1px solid \${t.hairline};border-radius:\${t.btnRadius};">L2 次要操作</button>
              <button class="lp-hbtn" style="background:\${softPrimaryBg};color:\${t.primary};border-radius:\${t.btnRadius};">L3 柔和强调</button>
              <button class="lp-hbtn" style="background:transparent;color:\${t.inkMuted};border-radius:\${t.btnRadius};">L4 轻量文字</button>
              <button class="lp-hbtn" style="background:\${softDangerBg};color:\${t.danger};border:1px solid color-mix(in srgb, \${t.danger} 35%, transparent);border-radius:\${t.btnRadius};">危险删除</button>
              <button class="lp-hbtn" disabled style="background:\${t.hairline};color:\${t.inkMuted};border-radius:\${t.btnRadius};">禁用态</button>
            </div>

            <div class="lp-ctrl-row" style="padding-top:12px;border-top:1px solid \${t.hairline};">
              <span class="lp-ctrl-label" style="color:\${t.inkMuted};">尺寸与分段</span>
              <button class="lp-hbtn lp-hbtn-sm" style="background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};">Small</button>
              <button class="lp-hbtn" style="background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};">Medium</button>
              <button class="lp-hbtn lp-hbtn-lg" style="background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};">Large CTA</button>

              <div class="lp-seg-ctrl" style="background:\${t.canvas};border:1px solid \${t.hairline};border-radius:\${t.btnRadius};margin-left:auto;">
                \${[['overview','概览'],['metrics','报表'],['logs','日志'],['audit','审计']].map(([val, lbl]) => \`
                  <button class="lp-seg-item" onclick="setLpSeg('\${val}')" style="border-radius:\${t.btnRadius==='0px'?'0px':(t.btnRadius==='9999px'?'9999px':'6px')};background:\${state.lpSegActive===val?t.primary:'transparent'};color:\${state.lpSegActive===val?t.onPrimary:t.inkMuted};">\${lbl}</button>
                \`).join('')}
              </div>

              <div style="display:inline-flex;align-items:center;gap:8px;font-size:12px;color:\${t.inkMuted};">
                <button class="lp-toggle-pill" onclick="toggleLpSwitch()" style="background:\${state.lpToggleOn?t.primary:t.hairline};" title="点击切换开关">
                  <span class="lp-toggle-knob" style="background:\${state.lpToggleOn?t.onPrimary:t.canvas};transform:translateX(\${state.lpToggleOn?'16px':'0px'});"></span>
                </button>
                <span>自动同步</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 3. FILTERS + 4. DATA TABLE -->
        <div class="lp-section" style="\${showHero ? \`border-bottom:1px solid \${t.hairline};\` : ''}">
          <div class="lp-section-head">
            <h4 class="lp-section-title" style="color:\${t.inkMuted};font-family:var(--font-mono);">03 · 多维筛选器 &amp; 数据表格（Filters &amp; Data Table）</h4>
            <span class="lp-section-note" style="color:\${t.inkMuted};">可实时点击下方状态胶囊或搜索框体验筛选联动</span>
          </div>

          <div style="background:\${t.surface};border:1px solid \${t.hairline};border-radius:\${t.cardRadius};overflow:hidden;">
            <!-- Filter Toolbar -->
            <div class="lp-filter-box" style="border-bottom:1px solid \${t.hairline};">
              <div class="lp-filter-top">
                <input id="lpTableSearchInput" class="lp-filter-search" type="text" placeholder="搜索项目名、编号或负责人..." value="\${esc(state.lpSearchFilter)}" oninput="setLpSearch(this.value)" style="background:\${t.canvas};color:\${t.ink};border:1px solid \${t.hairline};border-radius:\${inputRadius};" />

                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  \${[['all','全部 (5)'],['running','运行中 (2)'],['review','待审核 (2)'],['error','需处理 (1)']].map(([val, lbl]) => \`
                    <button class="lp-filter-chip" onclick="setLpFilter('\${val}')" style="border-radius:\${t.btnRadius};background:\${state.lpStatusFilter===val?t.primary:t.canvas};color:\${state.lpStatusFilter===val?t.onPrimary:t.inkMuted};border-color:\${state.lpStatusFilter===val?t.primary:t.hairline};">\${lbl}</button>
                  \`).join('')}
                </div>

                <button class="lp-filter-chip" style="border-radius:\${t.btnRadius};background:\${t.canvas};color:\${t.ink};border-color:\${t.hairline};">近 30 天 ▾</button>
                <button class="lp-filter-chip" style="border-radius:\${t.btnRadius};background:\${t.canvas};color:\${t.ink};border-color:\${t.hairline};">导出 CSV</button>
              </div>

              <div class="lp-filter-active-row" style="color:\${t.inkMuted};">
                <span>当前筛选条件：</span>
                <span style="padding:2px 8px;border-radius:\${t.btnRadius};background:\${softPrimaryBg};color:\${t.primary};font-weight:600;">周期: 近 30 天 ×</span>
                \${state.lpStatusFilter !== 'all' ? \`<span style="padding:2px 8px;border-radius:\${t.btnRadius};background:\${softPrimaryBg};color:\${t.primary};font-weight:600;cursor:pointer;" onclick="setLpFilter('all')">状态: \${state.lpStatusFilter} ×</span>\` : ''}
                \${state.lpSearchFilter ? \`<span style="padding:2px 8px;border-radius:\${t.btnRadius};background:\${softPrimaryBg};color:\${t.primary};font-weight:600;cursor:pointer;" onclick="setLpSearch('')">关键词: "\${esc(state.lpSearchFilter)}" ×</span>\` : ''}
                \${(state.lpStatusFilter !== 'all' || state.lpSearchFilter) ? \`<button style="border:none;background:transparent;color:\${t.primary};font-size:11.5px;font-weight:600;cursor:pointer;text-decoration:underline;" onclick="state.lpStatusFilter='all';state.lpSearchFilter='';renderModalContent()">重置全部</button>\` : ''}
              </div>
            </div>

            <!-- Data Table -->
            <div class="lp-table-wrap" style="background:\${t.canvas};">
              <table class="lp-table">
                <thead>
                  <tr style="background:\${t.surface};color:\${t.inkMuted};border-bottom:1px solid \${t.hairline};">
                    <th style="width:36px;"><input type="checkbox" style="accent-color:\${t.primary};" /></th>
                    <th>项目名称 / 模块 ↕</th>
                    <th>负责人</th>
                    <th>运行状态</th>
                    <th style="min-width:120px;">完成进度</th>
                    <th style="text-align:right;">预算规模 ↕</th>
                    <th style="text-align:right;">操作</th>
                  </tr>
                </thead>
                <tbody>
                  \${filteredRows.length === 0 ? \`
                    <tr><td colspan="7" style="text-align:center;padding:28px;color:\${t.inkMuted};">无匹配数据，点击上方“重置全部”恢复。</td></tr>
                  \` : filteredRows.map(r => \`
                    <tr style="border-bottom:1px solid \${t.hairline};" onmouseover="this.style.background='\${rowHoverBg}'" onmouseout="this.style.background='transparent'">
                      <td><input type="checkbox" style="accent-color:\${t.primary};" /></td>
                      <td>
                        <div style="font-weight:600;color:\${t.ink};">\${r.name}</div>
                        <div style="font-size:11.5px;color:\${t.inkMuted};font-family:var(--font-mono);margin-top:2px;">\${r.id} · \${r.sub}</div>
                      </td>
                      <td>
                        <div style="display:inline-flex;align-items:center;gap:7px;">
                          <span style="width:24px;height:24px;border-radius:50%;background:\${softPrimaryBg};color:\${t.primary};font-size:10.5px;font-weight:700;display:inline-grid;place-items:center;">\${r.owner}</span>
                          <span style="font-size:12.5px;color:\${t.ink};">\${r.ownerName}</span>
                        </div>
                      </td>
                      <td>\${statusBadge(r)}</td>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px;">
                          <div class="lp-progress-track" style="flex:1;background:\${t.hairline};border-radius:\${t.btnRadius};">
                            <div class="lp-progress-fill" style="width:\${r.progress}%;background:\${r.status==='error'?t.danger:t.primary};border-radius:\${t.btnRadius};"></div>
                          </div>
                          <span style="font-size:11.5px;font-family:var(--font-mono);color:\${t.inkMuted};min-width:32px;text-align:right;">\${r.progress}%</span>
                        </div>
                      </td>
                      <td style="text-align:right;font-family:var(--font-mono);font-weight:600;font-variant-numeric:tabular-nums;">\${r.amount}</td>
                      <td style="text-align:right;">
                        <button class="lp-hbtn lp-hbtn-sm" style="background:\${t.surface};color:\${t.ink};border:1px solid \${t.hairline};border-radius:\${t.btnRadius};">详情</button>
                      </td>
                    </tr>
                  \`).join('')}
                </tbody>
              </table>
            </div>

            <!-- Table Footer & Pagination -->
            <div class="lp-table-foot" style="background:\${t.surface};color:\${t.inkMuted};">
              <span>显示第 1–\${filteredRows.length} 条，共 48 条记录</span>
              <div class="lp-page-btns">
                <button class="lp-page-btn" style="background:\${t.canvas};color:\${t.inkMuted};border-color:\${t.hairline};border-radius:\${t.btnRadius};">‹</button>
                <button class="lp-page-btn" style="background:\${t.primary};color:\${t.onPrimary};border-color:\${t.primary};border-radius:\${t.btnRadius};">1</button>
                <button class="lp-page-btn" style="background:\${t.canvas};color:\${t.ink};border-color:\${t.hairline};border-radius:\${t.btnRadius};">2</button>
                <button class="lp-page-btn" style="background:\${t.canvas};color:\${t.ink};border-color:\${t.hairline};border-radius:\${t.btnRadius};">3</button>
                <button class="lp-page-btn" style="background:\${t.canvas};color:\${t.inkMuted};border-color:\${t.hairline};border-radius:\${t.btnRadius};">›</button>
              </div>
            </div>
          </div>
        </div>
        \` : ''}
      </div>
    \`;
  } else if (state.modalTab === 'specs') {
    const roundedEntries = Object.entries(b.rounded || {});
    body.innerHTML = \`
      <div class="info-panel">
        <h4>设计语言与氛围说明</h4>
        <p>\${esc(b.description)}</p>
      </div>

      <h3 style="margin:0 0 12px;font-size:14.5px;">提取色板（共 \${b.palette.length} 个核心色值，点击任意色块复制）</h3>
      <div class="spec-grid">
        \${b.palette.map(c => \`
          <div class="swatch-card" onclick="copyText('\${c.hex}','已复制 \${esc(c.name)}: \${c.hex}')">
            <div class="swatch-color" style="background:\${c.hex};"></div>
            <div class="swatch-info">
              <div class="swatch-name" title="\${esc(c.name)}">\${esc(c.name)}</div>
              <div class="swatch-hex">\${c.hex}</div>
            </div>
          </div>
        \`).join('')}
      </div>

      <div class="info-panel">
        <h4>字体与排版系统</h4>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:10px;font-size:12.5px;">
          <div><strong>Display 标题字体：</strong><br><span style="color:var(--shell-muted);font-family:var(--font-mono);">\${esc(t.displayFont)}</span></div>
          <div><strong>Body 正文字体：</strong><br><span style="color:var(--shell-muted);font-family:var(--font-mono);">\${esc(t.bodyFont)}</span></div>
          <div><strong>Mono 代码字体：</strong><br><span style="color:var(--shell-muted);font-family:var(--font-mono);">\${esc(t.monoFont)}</span></div>
          <div><strong>卡片 / 按钮圆角：</strong><br><span style="color:var(--shell-muted);font-family:var(--font-mono);">Card \${t.cardRadius} · Button \${t.btnRadius}</span></div>
        </div>
      </div>

      \${roundedEntries.length ? \`
        <div class="info-panel">
          <h4>圆角阶梯 Tokens</h4>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px;">
            \${roundedEntries.slice(0, 8).map(([k, v]) => \`
              <div style="display:flex;align-items:center;gap:8px;padding:6px 10px;background:var(--shell-surface);border:1px solid var(--shell-border);border-radius:8px;font-size:12px;">
                <span style="width:20px;height:20px;background:\${t.primary};border-radius:\${v};display:inline-block;"></span>
                <strong>\${esc(k)}</strong> <span style="font-family:var(--font-mono);color:var(--shell-muted);">\${esc(v)}</span>
              </div>
            \`).join('')}
          </div>
        </div>
      \` : ''}
    \`;
  } else {
    const promptApply = buildApplyPrompt(b);
    const promptBind = buildAgentBindingPrompt();
    const promptIndex = buildIndexPrompt();
    const cssVars = buildCssVars(b);
    body.innerHTML = \`
      <div class="code-block-wrap">
        <div class="code-block-head">
          <span>方式 1：单次调用提示词（含固定 Style ID、风格定位、核心令牌与 Raw URL）</span>
          <button class="btn-sm primary" style="flex:0;" onclick="copyText(buildApplyPrompt(state.activeBrand),'已复制 ' + state.activeBrand.name + '（ID: ' + state.activeBrand.slug + '）线上调用提示词')">一键复制</button>
        </div>
        <pre class="code-pre">\${esc(promptApply)}</pre>
      </div>

      <div class="code-block-wrap">
        <div class="code-block-head">
          <span>方式 2：一次性绑定到线上 Agent 系统提示词（以后直接报 ID 即可切换）</span>
          <button class="btn-sm" onclick="copyText(buildAgentBindingPrompt(),'已复制 Agent 通用绑定指令')">一键复制绑定指令</button>
        </div>
        <pre class="code-pre">\${esc(promptBind)}</pre>
      </div>

      <div class="code-block-wrap">
        <div class="code-block-head">
          <span>方式 3：不支持联网的线上 Agent（直接抓取并复制完整 DESIGN.md 原文）</span>
          <div style="display:flex;gap:6px;">
            <button class="btn-sm primary" style="flex:0;" onclick="copyFullDesignMd(state.activeBrand)">抓取并复制全文</button>
            <a class="btn-sm" href="\${esc(b.rawUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">打开 Raw 原文 ↗</a>
          </div>
        </div>
        <pre class="code-pre">固定 Style ID：\${esc(b.slug)}
公网 Raw 直链：\${esc(b.rawUrl)}
GitHub 浏览页：\${esc(b.githubUrl)}</pre>
      </div>

      <div class="code-block-wrap">
        <div class="code-block-head">
          <span>方式 4：让线上 Agent 自动读 index.json 总目录按需推荐</span>
          <button class="btn-sm" onclick="copyText(buildIndexPrompt(),'已复制总目录提示词')">一键复制</button>
        </div>
        <pre class="code-pre">\${esc(promptIndex)}</pre>
      </div>

      <div class="code-block-wrap">
        <div class="code-block-head">
          <span>方式 5：前端项目直接复制 CSS Variables</span>
          <button class="btn-sm" onclick="copyText(buildCssVars(state.activeBrand),'已复制 CSS Variables')">一键复制 CSS</button>
        </div>
        <pre class="code-pre">\${esc(cssVars)}</pre>
      </div>
    \`;
  }
}

function openCompareModal() {
  if (state.compare.length < 1) return;
  const selected = state.compare.map(s => BRANDS.find(b => b.slug === s)).filter(Boolean);
  document.getElementById('compareSubtitle').textContent = \`正在横向对比 \${selected.length} 套品牌规范\`;
  document.getElementById('compareBody').innerHTML = \`
    <div class="compare-cols">
      \${selected.map(b => {
        const t = b.tokens;
        const dispFont = resolveFontStack(t.displayFontKind);
        const bodyFont = resolveFontStack(t.bodyFontKind);
        return \`
        <div class="compare-col">
          <div style="padding:20px;background:\${t.canvas};color:\${t.ink};font-family:\${bodyFont};min-height:230px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-family:\${dispFont};font-size:15px;">\${esc(b.name)}</strong>
              <span style="font-size:11px;padding:2px 8px;border-radius:999px;background:\${t.surface};border:1px solid \${t.hairline};color:\${t.inkMuted};">\${b.theme==='dark'?'Dark':'Light'}</span>
            </div>
            <div>
              <div style="font-family:\${dispFont};font-size:24px;font-weight:\${Math.min(Math.max(t.displayWeight,300),800)};line-height:1.15;margin-bottom:8px;">
                Crafted UI System
              </div>
              <div style="font-size:12.5px;color:\${t.inkMuted};line-height:1.5;">\${esc(b.tagline)}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span style="padding:7px 14px;font-size:12px;font-weight:600;background:\${t.primary};color:\${t.onPrimary};border-radius:\${t.btnRadius};">Primary CTA</span>
              <span style="padding:7px 12px;font-size:12px;background:\${t.surface};color:\${t.ink};border:1px solid \${t.hairline};border-radius:\${t.btnRadius};">Secondary</span>
            </div>
          </div>
          <div style="padding:14px 16px;background:var(--shell-surface);display:flex;flex-direction:column;gap:8px;font-size:12.5px;flex:1;">
            <div><strong>画布 / 卡片：</strong> <span class="slug-code">\${t.canvas}</span> <span class="slug-code">\${t.surface}</span></div>
            <div><strong>主强调色：</strong> <span class="slug-code" style="border-left:8px solid \${t.primary};">\${t.primary}</span></div>
            <div><strong>标题字体：</strong> <span style="color:var(--shell-muted);">\${esc(t.displayFont.split(',')[0])} (\${t.displayFontKind})</span></div>
            <div><strong>圆角特征：</strong> <span style="color:var(--shell-muted);">Card \${t.cardRadius} · Btn \${t.btnRadius}</span></div>
            <div style="margin-top:auto;padding-top:10px;display:flex;gap:6px;">
              <button class="btn-sm primary" onclick="closeModal('compareModal');openBrandDetail('\${b.slug}')">实景预览</button>
              <button class="btn-sm" onclick="copyBrandPrompt('\${b.slug}')">复制提示词</button>
            </div>
          </div>
        </div>\`;
      }).join('')}
    </div>
  \`;
  document.getElementById('compareModal').classList.add('open');
}

function renderResources() {
  const q = state.resSearch.trim().toLowerCase();
  const catBar = document.getElementById('resCatBar');
  catBar.innerHTML = [
    \`<button class="cat-chip \${state.resCat==='all'?'active':''}" onclick="state.resCat='all';renderResources()">全部资源</button>\`,
    ...RESOURCES.map(s => \`<button class="cat-chip \${state.resCat===s.id?'active':''}" onclick="state.resCat='\${s.id}';renderResources()">\${esc(s.zh)} (\${s.items.length})</button>\`)
  ].join('');

  const sections = RESOURCES.filter(s => state.resCat === 'all' || s.id === state.resCat).map(s => {
    const items = q
      ? s.items.filter(it => (it.name + ' ' + it.desc + ' ' + it.url + ' ' + s.zh + ' ' + s.title).toLowerCase().includes(q))
      : s.items;
    return { ...s, items };
  }).filter(s => s.items.length > 0);

  const container = document.getElementById('resContainer');
  if (sections.length === 0) {
    container.innerHTML = \`<div class="empty-state">没有找到匹配的设计资源。</div>\`;
    return;
  }

  container.innerHTML = sections.map(s => \`
    <div class="res-section">
      <h3 class="res-section-title">\${esc(s.zh)} <span class="tag">\${esc(s.title)} · \${s.items.length}</span></h3>
      <div class="res-grid">
        \${s.items.map(it => \`
          <a class="res-card" href="\${esc(it.url)}" target="_blank" rel="noopener noreferrer">
            <div class="res-name"><span>\${esc(it.name)}</span><span style="opacity:0.45;">↗</span></div>
            \${it.desc ? \`<div class="res-desc">\${esc(it.desc)}</div>\` : ''}
            <div class="res-url">\${esc(it.url.replace(/^https?:\\/\\//,''))}</div>
          </a>
        \`).join('')}
      </div>
    </div>
  \`).join('');
}

// Event bindings
document.getElementById('searchInput').addEventListener('input', (e) => {
  state.search = e.target.value;
  document.getElementById('searchClear').style.display = state.search ? 'block' : 'none';
  renderBrands();
});
document.getElementById('resSearchInput').addEventListener('input', (e) => {
  state.resSearch = e.target.value;
  renderResources();
});
document.querySelectorAll('#themeFilter .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.theme = btn.dataset.val;
    document.querySelectorAll('#themeFilter .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderBrands();
  });
});
document.querySelectorAll('#fontFilter .seg-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    state.font = btn.dataset.val;
    document.querySelectorAll('#fontFilter .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
    renderBrands();
  });
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal('detailModal');
    closeModal('compareModal');
  }
});

// Init
const skinSel = document.getElementById('skinSelect');
if (skinSel) {
  skinSel.innerHTML = [
    '<option value="__neutral__">默认清爽浅色（推荐）</option>',
    '<option value="__dark__">默认极简深色</option>',
    ...BRANDS.map(b => \`<option value="\${b.slug}">\${esc(b.name)} (\${b.slug}) · \${b.theme==='dark'?'深色':'浅色'}</option>\`)
  ].join('');
  try {
    const saved = localStorage.getItem('mdh_skin_id');
    if (saved && [...skinSel.options].some(o => o.value === saved)) {
      skinSel.value = saved;
      applyShellSkin(saved, true);
    }
  } catch {}
}
document.getElementById('brandsTotalBadge').textContent = BRANDS.length;
document.getElementById('resTotalBadge').textContent = RESOURCES.reduce((sum, s) => sum + s.items.length, 0);
document.getElementById('favCount').textContent = state.favorites.size;
renderCategoryBar();
renderBrands();
if (window.location.hash === '#resources') switchMainView('resources');
</script>
</body>
</html>`;

fs.writeFileSync(OUT_HTML, html, 'utf-8');
console.log(`Generated ${OUT_JSON} (${(Buffer.byteLength(JSON.stringify(indexJson), 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Generated ${OUT_HTML} (${(Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Brands: ${brands.length} (Light: ${brands.filter(b => b.theme === 'light').length}, Dark: ${brands.filter(b => b.theme === 'dark').length})`);
console.log(`Resources: ${resources.length} sections, ${resources.reduce((s, r) => s + r.items.length, 0)} items`);
