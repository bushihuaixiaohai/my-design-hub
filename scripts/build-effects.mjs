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
const OUT_JSON = path.join(REPO_ROOT, 'effects.json');
const OUT_HTML = path.join(REPO_ROOT, 'effects.html');

const CATEGORIES = [
  { id: 'all', label: '全部效果 (72)' },
  { id: 'style', label: '1. 视觉风格 (10)' },
  { id: 'light', label: '2. 光影与纹理 (10)' },
  { id: 'motion', label: '3. 动画 (12)' },
  { id: 'mouse', label: '4. 鼠标交互 (10)' },
  { id: 'scroll', label: '5. 滚动 (10)' },
  { id: 'type', label: '6. 字体排印 (10)' },
  { id: 'layout', label: '7. 布局 (10)' },
];

const EFFECTS = [
  // 1. 视觉风格 (10)
  { id: 'fx-bento-grid', name: '便当网格', en: 'Bento Grid', cat: 'style', catZh: '视觉风格', brief: '苹果风格大小错落的圆角模块化卡片网格', tech: 'CSS Grid, asymmetric col/row spans, 16px+ radius' },
  { id: 'fx-glassmorphism', name: '玻璃拟态', en: 'Glassmorphism', cat: 'style', catZh: '视觉风格', brief: '半透明背景 + 高斯模糊 + 1px 亮边模拟磨砂玻璃', tech: 'backdrop-filter: blur(16px), rgba surface, hairline top highlight' },
  { id: 'fx-neumorphism', name: '新拟物化', en: 'Neumorphism', cat: 'style', catZh: '视觉风格', brief: '同色底面搭配左上亮影与右下暗影的柔和浮雕质感', tech: 'Dual soft shadows (-6px -6px light, +6px +6px dark) on low-contrast base' },
  { id: 'fx-claymorphism', name: '黏土拟态', en: 'Claymorphism', cat: 'style', catZh: '视觉风格', brief: '超大圆角 + 双重内阴影 + 柔和外阴影打造的蓬松 3D 黏土感', tech: 'border-radius: 28px, inset top highlight + inset bottom shade + soft drop shadow' },
  { id: 'fx-neobrutalism', name: '新粗野主义', en: 'Neo-Brutalism', cat: 'style', catZh: '视觉风格', brief: '高饱和撞色 + 粗黑实线边框 + 无模糊硬偏移阴影', tech: '3px solid #000 border, box-shadow: 5px 5px 0 #000, zero blur, bold typography' },
  { id: 'fx-mesh-gradient', name: '网格渐变', en: 'Mesh Gradient', cat: 'style', catZh: '视觉风格', brief: '多个色彩锚点有机融合形成的柔和弥散背景', tech: 'Layered multi-point radial-gradient blobs blended smoothly' },
  { id: 'fx-aurora-gradient', name: '极光渐变', en: 'Aurora Gradient', cat: 'style', catZh: '视觉风格', brief: '如北极光般缓慢流动呼吸的青/紫/绿大面积发光色带', tech: 'Animated blurred conic/radial light ribbons on deep dark canvas' },
  { id: 'fx-film-grain', name: '胶片颗粒', en: 'Film Grain', cat: 'style', catZh: '视觉风格', brief: '在渐变或背景上叠加细微随机噪点，营造复古电影胶片质感', tech: 'SVG feTurbulence fractalNoise overlay with low opacity & mix-blend-mode' },
  { id: 'fx-halftone', name: '半调', en: 'Halftone', cat: 'style', catZh: '视觉风格', brief: '用规则排列的网点疏密模拟印刷明暗的复古波普质感', tech: 'radial-gradient dot matrix pattern with size/contrast modulation' },
  { id: 'fx-duotone', name: '双色调', en: 'Duotone', cat: 'style', catZh: '视觉风格', brief: '将画面高光与暗部强行映射到两种对比鲜明的主题色', tech: 'Grayscale contrast map + mix-blend-mode multiply/screen dual color overlay' },

  // 2. 光影与纹理 (10)
  { id: 'fx-glow', name: '发光效果', en: 'Glow Effect', cat: 'light', catZh: '光影与纹理', brief: '元素边缘向外柔和散发彩色霓虹光晕，突出核心焦点', tech: 'Multi-layered colored box-shadow / drop-shadow bloom' },
  { id: 'fx-inner-shadow', name: '内阴影', en: 'Inner Shadow', cat: 'light', catZh: '光影与纹理', brief: '阴影投射在容器内部，制造按压凹陷或嵌入式纵深感', tech: 'box-shadow: inset 0 4px 12px rgba(0,0,0,0.45)' },
  { id: 'fx-layered-shadow', name: '多层阴影', en: 'Layered Shadow', cat: 'light', catZh: '光影与纹理', brief: '叠加 4~6 层由小到大逐级扩散的阴影，模拟真实物理衰减', tech: 'Stacked multi-step box-shadow (1px, 4px, 12px, 28px blur progression)' },
  { id: 'fx-ambient-shadow', name: '环境阴影', en: 'Ambient Shadow', cat: 'light', catZh: '光影与纹理', brief: '超大模糊半径、极低不透明度的染色漫反射柔和阴影', tech: 'Colored blurred pseudo-element beneath card (filter: blur(22px))' },
  { id: 'fx-backdrop-blur', name: '背景模糊', en: 'Backdrop Blur', cat: 'light', catZh: '光影与纹理', brief: '仅对元素背后透出的内容做实时高斯模糊，保持前景文字锐利', tech: 'backdrop-filter: blur(12px) saturate(160%)' },
  { id: 'fx-spotlight', name: '聚光灯效果', en: 'Spotlight Effect', cat: 'light', catZh: '光影与纹理', brief: '光标化作手电筒，移动时实时照亮卡片表面与微弱边框（移入体验）', tech: 'CSS radial-gradient centered at mouse --x/--y coordinates' },
  { id: 'fx-gradient-border', name: '渐变边框', en: 'Gradient Border', cat: 'light', catZh: '光影与纹理', brief: '卡片或按钮外缘呈现流动彩色渐变细边，科技感极强', tech: 'Conic/linear gradient wrapper with 1.5px padding or border-box mask' },
  { id: 'fx-specular-highlight', name: '高光', en: 'Specular Highlight', cat: 'light', catZh: '光影与纹理', brief: '如玻璃或金属表面划过的锐利斜向反光扫光带', tech: 'Skewed linear-gradient sheen sweeping across surface on hover/loop' },
  { id: 'fx-chromatic-aberration', name: '色差', en: 'Chromatic Aberration', cat: 'light', catZh: '光影与纹理', brief: '模仿镜头光学色散，红/青通道轻微错位产生赛博视觉张力', tech: 'Offset red (#ff2a5f) and cyan (#00f0ff) text-shadow / drop-shadow channels' },
  { id: 'fx-liquid-glass', name: '液态玻璃', en: 'Liquid Glass', cat: 'light', catZh: '光影与纹理', brief: '通透折射玻璃球/胶囊，带高对比边缘反光、内折射与流动感', tech: 'Backdrop blur + bright inner rim highlight + curved specular reflection' },

  // 3. 动画 (12)
  { id: 'fx-stagger', name: '交错动画', en: 'Stagger Animation', cat: 'motion', catZh: '动画', brief: '列表或卡片按固定时间间隔（如 60ms）依次入场，形成波浪节奏', tech: 'Sequential animation-delay: calc(var(--i) * 70ms)' },
  { id: 'fx-spring', name: '弹簧动画', en: 'Spring Physics', cat: 'motion', catZh: '动画', brief: '基于真实弹簧阻尼物理曲线，带有生动回弹与自然惯性', tech: 'Spring cubic-bezier(0.34, 1.56, 0.64, 1) or spring physics solver' },
  { id: 'fx-easing', name: '缓动', en: 'Easing Curves', cat: 'motion', catZh: '动画', brief: '对比机械匀速（Linear）与自然先快后慢缓动（Ease-Out Expo）的质感差距', tech: 'cubic-bezier(0.16, 1, 0.3, 1) vs linear' },
  { id: 'fx-fade-in', name: '淡入', en: 'Fade In', cat: 'motion', catZh: '动画', brief: '透明度从 0 平滑过渡至 1 的克制显形效果', tech: 'opacity: 0 -> 1 with smooth ease-out' },
  { id: 'fx-slide-in', name: '滑入', en: 'Slide In', cat: 'motion', catZh: '动画', brief: '元素从方向边缘（下/左/右）伴随淡入平稳滑入到位', tech: 'transform: translateY(20px) -> 0 + opacity: 0 -> 1' },
  { id: 'fx-scale-anim', name: '缩放动画', en: 'Scale Animation', cat: 'motion', catZh: '动画', brief: '弹窗、徽章或按钮从小到大弹性展开的聚焦动效', tech: 'transform: scale(0.72) -> 1 + opacity' },
  { id: 'fx-morphing', name: '变形', en: 'Morphing', cat: 'motion', catZh: '动画', brief: '几何轮廓在不同形状（圆/方/有机液滴）之间无缝连续变形', tech: 'Animated border-radius 8-value organic morph or SVG path interpolation' },
  { id: 'fx-shared-element', name: '共享元素转场', en: 'Shared Element Transition', cat: 'motion', catZh: '动画', brief: '点击缩略卡时，元素本身平滑放大演变为详情视图，保持空间连续性', tech: 'View Transitions API or matched-geometry FLIP expansion' },
  { id: 'fx-flip', name: 'FLIP 动画', en: 'FLIP Layout Animation', cat: 'motion', catZh: '动画', brief: '列表排序或网格重排时，每个元素从旧位置平滑飞到新位置（点按钮体验）', tech: 'First-Last-Invert-Play getBoundingClientRect() transform delta' },
  { id: 'fx-overshoot', name: '过冲', en: 'Overshoot', cat: 'motion', catZh: '动画', brief: '运动故意略微冲过终点线后再回落到位，增强弹性活力', tech: 'Keyframe 0% -> 70% (114%) -> 100% (100%)' },
  { id: 'fx-hitstop', name: '顿帧', en: 'Hitstop / Freeze Frame', cat: 'motion', catZh: '动画', brief: '撞击瞬间刻意停顿 80~140ms + 微震，赋予动作沉重打击感', tech: 'Impact pause frame + micro screen-shake before follow-through' },
  { id: 'fx-impact-frame', name: '冲击帧', en: 'Impact Frame', cat: 'motion', catZh: '动画', brief: '爆发瞬间插入 1~2 帧高反差黑白/反色放射闪烁，拉满视觉冲击力', tech: 'Brief high-contrast inverted flash frame + radial burst lines on peak' },

  // 4. 鼠标交互 (10)
  { id: 'fx-magnetic-button', name: '磁性按钮', en: 'Magnetic Button', cat: 'mouse', catZh: '鼠标交互', brief: '光标靠近时按钮像带磁力般轻微向指针方向吸附偏移（移入体验）', tech: 'Mouse offset vector * attraction factor applied to transform: translate()' },
  { id: 'fx-3d-tilt', name: '3D 倾斜', en: '3D Perspective Tilt', cat: 'mouse', catZh: '鼠标交互', brief: '随鼠标在卡片上的位置实时计算 X/Y 轴透视倾斜与反光（移入体验）', tech: 'perspective(600px) rotateX() rotateY() + dynamic glare overlay' },
  { id: 'fx-hover-reveal', name: '悬停显现', en: 'Hover Reveal', cat: 'mouse', catZh: '鼠标交互', brief: '默认只看干净封面，鼠标悬停时优雅滑出隐藏的操作按钮与详情', tech: 'Overlay translateY(100%) -> 0 & opacity 0 -> 1 on :hover' },
  { id: 'fx-hover-lift', name: '悬停浮起', en: 'Hover Lift', cat: 'mouse', catZh: '鼠标交互', brief: '悬停时卡片轻微上浮 6px 并加深扩散投影，反馈清晰可点击', tech: 'transform: translateY(-6px) + elevated box-shadow transition' },
  { id: 'fx-cursor-trail', name: '光标轨迹', en: 'Cursor Trail', cat: 'mouse', catZh: '鼠标交互', brief: '鼠标移动时身后留下一串逐级缩小并淡出的柔和光点拖尾（移入体验）', tech: 'Interpolated trailing nodes following pointer with staggered decay' },
  { id: 'fx-custom-cursor', name: '自定义光标', en: 'Custom Cursor', cat: 'mouse', catZh: '鼠标交互', brief: '区域内隐藏系统箭头，换为带反色或磁吸放大态的定制圆环指针（移入体验）', tech: 'cursor: none + floating ring synced to mouse coords with hover state scale' },
  { id: 'fx-image-magnifier', name: '图像放大镜', en: 'Image Magnifier Loupe', cat: 'mouse', catZh: '鼠标交互', brief: '鼠标悬停处出现圆形放大镜，2.5× 局部放大细节（移入体验）', tech: 'Circular loupe lens mapping cursor ratio to zoomed background-position' },
  { id: 'fx-ripple', name: '涟漪效果', en: 'Click Ripple', cat: 'mouse', catZh: '鼠标交互', brief: '点击任意位置从落点向外扩散水波涟漪，Material 经典触控反馈（点击体验）', tech: 'Dynamic circle span spawned at click (x,y) scaling 0 -> 4 with fade' },
  { id: 'fx-particle-trail', name: '粒子拖尾', en: 'Particle Trail', cat: 'mouse', catZh: '鼠标交互', brief: '光标划过时持续迸发四散飘落并渐隐的彩色微粒（移入体验）', tech: 'Pointer-spawned lightweight DOM/Canvas particles with velocity & gravity' },
  { id: 'fx-cursor-gradient', name: '跟随光标的渐变', en: 'Cursor-Following Gradient', cat: 'mouse', catZh: '鼠标交互', brief: '整片背景的多彩光晕随鼠标平滑游走，营造动态交互氛围（移入体验）', tech: 'Live radial-gradient CSS variables --mx/--my updated on pointermove' },

  // 5. 滚动 (10)
  { id: 'fx-parallax', name: '视差滚动', en: 'Parallax Scroll', cat: 'scroll', catZh: '滚动', brief: '背景、中景、前景以不同速度随滚动移动，创造立体景深（框内滚动体验）', tech: 'Layer translateY(scrollTop * speedFactor) with distinct depth multipliers' },
  { id: 'fx-scroll-reveal', name: '滚动显现', en: 'Scroll Reveal', cat: 'scroll', catZh: '滚动', brief: '内容块进入视口时触发淡入上移入场动画（框内向下滚体验）', tech: 'IntersectionObserver toggling .visible class on viewport entry' },
  { id: 'fx-scroll-snap', name: '滚动吸附', en: 'Scroll Snap', cat: 'scroll', catZh: '滚动', brief: '滚动松手后自动精准对齐吸附到每一页/每一张卡片边界（框内滚体验）', tech: 'scroll-snap-type: y mandatory + scroll-snap-align: start' },
  { id: 'fx-scroll-driven', name: '滚动驱动动画', en: 'Scroll-Driven Animation', cat: 'scroll', catZh: '滚动', brief: '旋转、缩放、位移进度直接与滚动条位置 1:1 绑定，回滚即倒放（框内滚体验）', tech: 'Scroll progress ratio (0..1) directly driving transform/rotate/scale' },
  { id: 'fx-sticky-scroll', name: '粘性滚动', en: 'Sticky Scroll', cat: 'scroll', catZh: '滚动', brief: '标题或导航滚到顶部后自动吸顶固定，直到离开所属章节（框内滚体验）', tech: 'position: sticky; top: 0 inside scrolling container' },
  { id: 'fx-horizontal-scroll', name: '横向滚动', en: 'Horizontal Scroll', cat: 'scroll', catZh: '滚动', brief: '卡片轨道沿水平方向流畅滑动并支持吸附对齐（左右拖动/滚轮体验）', tech: 'overflow-x: auto; display: flex; scroll-snap-type: x mandatory' },
  { id: 'fx-scroll-progress', name: '滚动进度', en: 'Scroll Progress Bar', cat: 'scroll', catZh: '滚动', brief: '顶部细进度条实时显示当前长文档/报告的阅读百分比（框内滚体验）', tech: 'Fixed top bar width = (scrollTop / (scrollHeight - clientHeight)) * 100%' },
  { id: 'fx-scroll-scrub', name: '滚动逐帧控制', en: 'Scroll Scrubbing', cat: 'scroll', catZh: '滚动', brief: '像苹果产品页一样，用滚动条精准控制序列帧 / 动画播放帧（框内滚体验）', tech: 'Map scroll progress to frame index (0..N) or SVG path dashoffset' },
  { id: 'fx-scrollytelling', name: '滚动叙事', en: 'Scrollytelling', cat: 'scroll', catZh: '滚动', brief: '左侧画面固定不动，右侧文字随滚动推进实时切换左侧高亮状态（框内滚体验）', tech: 'Sticky visual stage paired with scroll-tracked narrative step cards' },
  { id: 'fx-infinite-scroll', name: '无限滚动', en: 'Infinite Scroll', cat: 'scroll', catZh: '滚动', brief: '列表滑到底部自动无缝追加加载下一批数据，无需点翻页（滚到底体验）', tech: 'Bottom sentinel check appending next batch with loading shimmer' },

  // 6. 字体排印 (10)
  { id: 'fx-kinetic-type', name: '动态字体', en: 'Kinetic Typography', cat: 'type', catZh: '字体排印', brief: '把文字本身作为主角进行波浪律动、弹性起伏的动态排印', tech: 'Per-character span animation with staggered wave keyframes' },
  { id: 'fx-typewriter', name: '打字机效果', en: 'Typewriter Effect', cat: 'type', catZh: '字体排印', brief: '文字逐字敲出并配闪烁竖线光标，常用于 AI 界面与标语演示', tech: 'Timed character slice + blinking caret border-right' },
  { id: 'fx-text-scramble', name: '文字乱码', en: 'Text Scramble Decode', cat: 'type', catZh: '字体排印', brief: '字符先经过随机符号快速跳动再逐位锁定解码为真实文案（点击/悬停重播）', tech: 'RequestAnimationFrame glyph substitution resolving left-to-right' },
  { id: 'fx-gradient-text', name: '渐变文字', en: 'Gradient Text', cat: 'type', catZh: '字体排印', brief: '用彩色流光渐变填充大号标题字形内部，提升首屏视觉吸睛度', tech: 'background-clip: text; color: transparent; animated background-position' },
  { id: 'fx-text-reveal', name: '文字显现', en: 'Text Mask Reveal', cat: 'type', catZh: '字体排印', brief: '文字藏在不可见裁切遮罩下方，自下而上干净利落滑出显现', tech: 'overflow: hidden wrapper + inner translateY(110%) -> 0' },
  { id: 'fx-marquee', name: '文字跑马灯', en: 'Infinite Marquee', cat: 'type', catZh: '字体排印', brief: '无缝循环横向滚动的品牌 Logo 或公告文字带，悬停可暂停', tech: 'Duplicated flex track translating 0% -> -50% continuously' },
  { id: 'fx-count-up', name: '数字递增动画', en: 'Count-Up Number', cat: 'type', catZh: '字体排印', brief: '核心 KPI 数值从 0 伴随缓动快速滚动攀升到目标值（点击重播）', tech: 'Ease-out RAF counter with tabular-nums & locale thousand separators' },
  { id: 'fx-variable-font', name: '可变字体动画', en: 'Variable Font Animation', cat: 'type', catZh: '字体排印', brief: '字重（Weight）与字距（Tracking）平滑呼吸变化，富有生命力', tech: 'Animated font-variation-settings "wght" / letter-spacing' },
  { id: 'fx-text-stroke', name: '文字描边', en: 'Text Stroke / Outline', cat: 'type', catZh: '字体排印', brief: '空心描边大字排版，悬停时可丝滑填充实心色彩，杂志感十足', tech: '-webkit-text-stroke: 1.5px; color: transparent; hover fill' },
  { id: 'fx-glitch-text', name: '故障效果', en: 'Glitch Text', cat: 'type', catZh: '字体排印', brief: '模拟信号干扰的切片错位与红青双色抖动，适合科技/游戏风', tech: 'Dual ::before/::after clip-path slices with erratic translate jitter' },

  // 7. 布局 (10)
  { id: 'fx-masonry', name: '瀑布流布局', en: 'Masonry Grid', cat: 'layout', catZh: '布局', brief: 'Pinterest 风格不等高卡片紧密咬合排布，告别传统等高留白空洞', tech: 'CSS columns / masonry layout packing variable-height items cleanly' },
  { id: 'fx-split-screen', name: '分屏', en: 'Split Screen', cat: 'layout', catZh: '布局', brief: '页面左右 50/50 强对比分割（如左深色视觉 + 右浅色表单或文案）', tech: 'grid-template-columns: 1fr 1fr full-height contrasting halves' },
  { id: 'fx-asymmetric', name: '非对称布局', en: 'Asymmetric Layout', cat: 'layout', catZh: '布局', brief: '刻意打破对称均衡（如 7:3 偏置 + 错位留白），营造高端杂志艺术张力', tech: 'Intentional uneven grid tracks + offset vertical rhythm' },
  { id: 'fx-hero-section', name: '首屏区域', en: 'Hero Section', cat: 'layout', catZh: '布局', brief: '打开网页第一眼的主视觉舞台：眉标 + 大标题 + 副文案 + 主/次 CTA 按钮', tech: 'Above-the-fold focal hierarchy with eyebrow, display H1, and dual CTAs' },
  { id: 'fx-sticky-nav', name: '粘性导航', en: 'Sticky Navbar', cat: 'layout', catZh: '布局', brief: '顶部导航栏随页面滚动始终固定在视口顶端并带毛玻璃底色（框内滚体验）', tech: 'position: sticky; top: 0; backdrop-filter: blur(10px)' },
  { id: 'fx-responsive-grid', name: '响应式网格', en: 'Responsive Grid', cat: 'layout', catZh: '布局', brief: '同一套卡片在桌面 4 列 / 平板 2 列 / 手机 1 列之间自动流畅折行（点按钮切）', tech: 'grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))' },
  { id: 'fx-fab', name: '悬浮操作按钮', en: 'Floating Action Button (FAB)', cat: 'layout', catZh: '布局', brief: '固定在右下角的圆形主操作按钮，点击可扇形展开快捷新建菜单（点击体验）', tech: 'Fixed bottom-right circular primary button + expandable speed-dial items' },
  { id: 'fx-bottom-sheet', name: '底部面板', en: 'Bottom Sheet', cat: 'layout', catZh: '布局', brief: '从视口底部向上滑出的圆角操作/详情面板，顶部带拖拽把手（点击体验）', tech: 'Slide-up panel with top drag handle & backdrop dim (mobile/tablet friendly)' },
  { id: 'fx-drawer', name: '抽屉', en: 'Side Drawer', cat: 'layout', catZh: '布局', brief: '从左侧或右侧平滑拉出的全高侧边面板，适合目录导航或详情编辑（点击体验）', tech: 'Off-canvas translateX(-100%/100%) -> 0 slide panel with backdrop' },
  { id: 'fx-lightbox', name: '灯箱', en: 'Media Lightbox', cat: 'layout', catZh: '布局', brief: '点击小图/图表后在暗色遮罩正中全尺寸放大聚焦查看（点击体验）', tech: 'Dark overlay zoom preview with caption & close control' },
];

const indexJson = JSON.parse(fs.readFileSync(INDEX_JSON_PATH, 'utf-8'));
const SKIN_PRESETS = [
  {
    id: '__neutral__',
    name: '默认清爽浅色（推荐）',
    theme: 'light',
    colors: { canvas: '#f4f6fa', surface: '#ffffff', ink: '#111827', primary: '#4f46e5', success: '#16a34a', warning: '#d97706', danger: '#dc2626' },
    rawUrl: '',
  },
  {
    id: '__dark__',
    name: '默认炫酷深色舞台',
    theme: 'dark',
    colors: { canvas: '#0c0e14', surface: '#141822', ink: '#f3f5f9', primary: '#6366f1', success: '#34d399', warning: '#fbbf24', danger: '#f87171' },
    rawUrl: '',
  },
  ...indexJson.styles.map(s => ({
    id: s.id,
    name: `${s.name} (${s.id}) · ${s.theme === 'dark' ? '深色' : '浅色'}`,
    brandName: s.name,
    theme: s.theme,
    colors: s.colors,
    rawUrl: s.rawUrl,
  })),
];

const jsonOut = {
  repo: `${REPO_OWNER}/${REPO_NAME}`,
  branch: BRANCH,
  rawUrl: `${RAW_BASE}/effects.json`,
  galleryUrl: `https://${REPO_OWNER}.github.io/${REPO_NAME}/effects.html`,
  total: EFFECTS.length,
  generatedAt: new Date().toISOString(),
  categories: CATEGORIES,
  effects: EFFECTS,
};
fs.writeFileSync(OUT_JSON, JSON.stringify(jsonOut, null, 2), 'utf-8');

const safeJson = (obj) => JSON.stringify(obj).replace(/<\//g, '<\\/');

const html = `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>视觉风格与交互动效可视化词典（72 项） — My Design Hub</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200..900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #0c0e14;
    --surface: #141822;
    --surface-2: #1c2231;
    --ink: #f3f5f9;
    --muted: #94a0b8;
    --border: #262e42;
    --primary: #6366f1;
    --primary-2: #22d3ee;
    --on-primary: #ffffff;
    --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Consolas, monospace;
  }
  [data-theme="light"] {
    --bg: #f4f6fa;
    --surface: #ffffff;
    --surface-2: #eef1f6;
    --ink: #111827;
    --muted: #5b6578;
    --border: #dfe4ee;
    --primary: #4f46e5;
    --primary-2: #0891b2;
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0; padding: 0; background: var(--bg); color: var(--ink);
    font-family: var(--font-sans); -webkit-font-smoothing: antialiased; min-height: 100vh;
  }
  button, input { font-family: inherit; }

  /* Topbar */
  .topbar {
    position: sticky; top: 0; z-index: 40;
    background: color-mix(in srgb, var(--bg) 86%, transparent);
    backdrop-filter: blur(14px); border-bottom: 1px solid var(--border);
  }
  .topbar-inner {
    max-width: 1460px; margin: 0 auto; padding: 12px 24px;
    display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
  }
  .brand-title { display: flex; align-items: center; gap: 11px; text-decoration: none; color: inherit; }
  .brand-mark {
    width: 34px; height: 34px; border-radius: 9px;
    background: linear-gradient(135deg, #4f46e5, #0891b2); color: #fff;
    display: grid; place-items: center; font-weight: 800; font-size: 13px; flex-shrink: 0;
  }
  .brand-title h1 { margin: 0; font-size: 15.5px; font-weight: 700; letter-spacing: -0.02em; }
  .brand-title p { margin: 2px 0 0; font-size: 11.5px; color: var(--muted); }
  .nav-pills {
    display: inline-flex; background: var(--surface-2);
    border: 1px solid var(--border); border-radius: 10px; padding: 3px; gap: 3px; flex-wrap: wrap;
  }
  .nav-pill {
    text-decoration: none; color: var(--muted); font-size: 12.5px; font-weight: 600;
    padding: 6px 11px; border-radius: 7px; transition: all .15s;
    display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;
  }
  .nav-pill:hover { color: var(--ink); }
  .nav-pill.active { background: var(--surface); color: var(--ink); box-shadow: 0 1px 3px rgba(0,0,0,0.08); }
  .nav-count {
    font-size: 10.5px; padding: 1px 6px; border-radius: 999px;
    background: var(--surface-2); color: var(--muted); font-weight: 600;
  }
  .skin-wrap { display: flex; align-items: center; gap: 8px; }
  .skin-label { font-size: 12px; color: var(--muted); font-weight: 600; }
  .skin-select {
    height: 36px; padding: 0 10px; border-radius: 8px;
    border: 1px solid var(--border); background: var(--surface); color: var(--ink);
    font-size: 12.5px; max-width: 240px; cursor: pointer; outline: none;
  }

  .container { max-width: 1460px; margin: 0 auto; padding: 20px 24px 104px; }
  .controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 16px; }
  .search-input {
    height: 38px; padding: 0 14px; border-radius: 10px;
    border: 1px solid var(--border); background: var(--surface); color: var(--ink);
    font-size: 13px; flex: 1 1 260px; max-width: 380px; outline: none;
  }
  .search-input:focus { border-color: var(--primary); }
  .cat-bar { display: flex; flex-wrap: wrap; gap: 6px; flex: 1; }
  .cat-chip {
    border: 1px solid var(--border); background: var(--surface); color: var(--muted);
    padding: 6px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 500; cursor: pointer;
  }
  .cat-chip.active { background: var(--primary); color: #fff; border-color: var(--primary); }

  /* Grid & Cards */
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(330px, 1fr)); gap: 18px; }
  .card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 16px;
    overflow: hidden; display: flex; flex-direction: column;
    transition: border-color .16s, transform .16s;
  }
  .card.picked { outline: 2px solid var(--primary); outline-offset: 1px; }
  .stage {
    height: 184px; position: relative; overflow: hidden;
    background: color-mix(in srgb, var(--bg) 70%, var(--surface));
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center; padding: 14px;
  }
  .stage-badge {
    position: absolute; top: 8px; right: 8px; z-index: 12;
    font-size: 10.5px; padding: 3px 8px; border-radius: 99px;
    background: rgba(0,0,0,0.48); color: #fff; backdrop-filter: blur(6px);
    border: 1px solid rgba(255,255,255,0.14); cursor: pointer;
  }
  .stage-hint {
    position: absolute; bottom: 6px; left: 10px; z-index: 10;
    font-size: 10px; color: var(--muted); opacity: 0.78; pointer-events: none;
  }
  .card-body { padding: 14px 16px 15px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
  .card-title-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; flex-wrap: wrap; }
  .card-name { margin: 0; font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 6px; }
  .card-en { font-size: 11.5px; color: var(--muted); font-weight: 500; }
  .id-pill {
    font-family: var(--font-mono); font-size: 10.5px; padding: 2px 6px; border-radius: 5px;
    background: var(--surface-2); color: var(--muted); border: 1px solid var(--border); cursor: pointer;
  }
  .id-pill:hover { color: var(--ink); border-color: var(--primary); }
  .card-brief { margin: 0; font-size: 12.5px; color: var(--muted); line-height: 1.5; flex: 1; }
  .card-actions { display: flex; gap: 6px; padding-top: 8px; border-top: 1px solid var(--border); }
  .btn {
    border: 1px solid var(--border); background: var(--surface-2); color: var(--ink);
    border-radius: 8px; padding: 6px 11px; font-size: 12px; font-weight: 600; cursor: pointer;
  }
  .btn:hover { opacity: 0.88; }
  .btn.primary { background: var(--primary); color: #fff; border-color: var(--primary); flex: 1; }
  .btn.picked { background: color-mix(in srgb, var(--primary) 22%, var(--surface)); color: #a5b4fc; border-color: var(--primary); }
  [data-theme="light"] .btn.picked { color: var(--primary); }

  /* Floating Dock & Toast */
  .dock {
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 60;
    background: #111827; color: #fff; border: 1px solid rgba(255,255,255,0.16);
    border-radius: 999px; padding: 9px 12px 9px 20px; box-shadow: 0 14px 40px rgba(0,0,0,0.45);
    display: none; align-items: center; gap: 12px; font-size: 13px;
  }
  .dock.show { display: inline-flex; }
  .dock-btn { border: none; background: var(--primary); color: #fff; border-radius: 999px; padding: 7px 16px; font-size: 12.5px; font-weight: 600; cursor: pointer; }
  .dock-clear { border: none; background: transparent; color: #cbd5e1; cursor: pointer; font-size: 12px; }
  .toast {
    position: fixed; top: 74px; right: 24px; z-index: 200;
    background: #111827; color: #fff; border: 1px solid rgba(255,255,255,0.14);
    padding: 10px 16px; border-radius: 10px; font-size: 13px; font-weight: 500;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3); opacity: 0; transform: translateY(-8px);
    pointer-events: none; transition: all .2s;
  }
  .toast.show { opacity: 1; transform: translateY(0); }

  /* ======== 72 EFFECT ANIMATIONS & STYLES ======== */
  @keyframes auroraMove { 0%{transform:translate(-15%,-10%) rotate(0deg) scale(1);} 50%{transform:translate(15%,10%) rotate(25deg) scale(1.18);} 100%{transform:translate(-15%,-10%) rotate(0deg) scale(1);} }
  @keyframes spinBorder { to { transform: rotate(360deg); } }
  @keyframes sheenSweep { 0%{transform:translateX(-160%) skewX(-24deg);} 45%,100%{transform:translateX(260%) skewX(-24deg);} }
  @keyframes staggerIn { 0%{opacity:0;transform:translateY(18px);} 100%{opacity:1;transform:translateY(0);} }
  @keyframes springPop { 0%{transform:scale(0.3);} 100%{transform:scale(1);} }
  @keyframes raceMove { 0%{transform:translateX(0);} 100%{transform:translateX(175px);} }
  @keyframes fadeInDemo { 0%{opacity:0;} 100%{opacity:1;} }
  @keyframes slideInDemo { 0%{opacity:0;transform:translateX(-48px);} 100%{opacity:1;transform:translateX(0);} }
  @keyframes scaleDemo { 0%{opacity:0;transform:scale(0.45);} 100%{opacity:1;transform:scale(1);} }
  @keyframes morphBlob {
    0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;transform:rotate(0deg);}
    33%{border-radius:16px;transform:rotate(12deg);}
    66%{border-radius:50%;transform:rotate(-8deg);}
  }
  @keyframes overshootDemo { 0%{transform:translateX(-80px);} 68%{transform:translateX(22px);} 100%{transform:translateX(0);} }
  @keyframes hitstopStrike {
    0%{transform:translateX(-72px);}
    32%{transform:translateX(-8px);}
    48%{transform:translateX(-8px) scale(1.18,0.84);} /* freeze hitstop */
    55%{transform:translateX(-4px);}
    100%{transform:translateX(56px);}
  }
  @keyframes hitstopTarget {
    0%,32%{transform:translateX(0);}
    36%{transform:translateX(3px) rotate(3deg);}
    42%{transform:translateX(-3px) rotate(-3deg);}
    48%{transform:translateX(0);}
    100%{transform:translateX(56px) rotate(14deg);opacity:0.4;}
  }
  @keyframes impactFlash {
    0%,38%{background:transparent;}
    42%,48%{background:#ffffff;filter:invert(1) contrast(3);}
    54%,100%{background:transparent;}
  }
  @keyframes kineticWave { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-12px);} }
  @keyframes blinkCaret { 0%,49%{border-color:var(--primary-2);} 50%,100%{border-color:transparent;} }
  @keyframes gradFlow { 0%{background-position:0% 50%;} 100%{background-position:200% 50%;} }
  @keyframes maskUp { 0%{transform:translateY(115%);} 100%{transform:translateY(0);} }
  @keyframes marqueeRun { 0%{transform:translateX(0);} 100%{transform:translateX(-50%);} }
  @keyframes varFontBreath { 0%,100%{font-weight:200;letter-spacing:-0.03em;} 50%{font-weight:900;letter-spacing:0.12em;} }
  @keyframes glitchA { 0%,90%,100%{transform:translate(0);clip-path:inset(0 0 0 0);} 92%{transform:translate(-4px,1px);clip-path:inset(10% 0 60% 0);} 96%{transform:translate(4px,-2px);clip-path:inset(55% 0 10% 0);} }
  @keyframes glitchB { 0%,88%,100%{transform:translate(0);clip-path:inset(0 0 0 0);} 91%{transform:translate(4px,-1px);clip-path:inset(60% 0 5% 0);} 95%{transform:translate(-3px,2px);clip-path:inset(15% 0 55% 0);} }
  @keyframes rippleExpand { to { transform: scale(4.5); opacity: 0; } }

  /* Hover helpers */
  .hover-reveal-card { width: 220px; height: 126px; border-radius: 12px; position: relative; overflow: hidden; background: linear-gradient(135deg,#312e81,#0e7490); cursor: pointer; }
  .hover-reveal-overlay { position: absolute; inset: 0; background: rgba(9,11,18,0.82); backdrop-filter: blur(4px); display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 6px; padding: 12px; transform: translateY(100%); opacity: 0; transition: all .28s cubic-bezier(.16,1,.3,1); }
  .hover-reveal-card:hover .hover-reveal-overlay { transform: translateY(0); opacity: 1; }

  .hover-lift-card { width: 190px; padding: 16px; border-radius: 12px; background: var(--surface); border: 1px solid var(--border); text-align: center; cursor: pointer; transition: transform .22s cubic-bezier(.16,1,.3,1), box-shadow .22s ease; box-shadow: 0 2px 6px rgba(0,0,0,0.18); }
  .hover-lift-card:hover { transform: translateY(-8px); box-shadow: 0 18px 34px rgba(0,0,0,0.38); border-color: var(--primary); }

  .stroke-text { font-size: 36px; font-weight: 900; letter-spacing: 0.04em; color: transparent; -webkit-text-stroke: 1.6px var(--primary-2); cursor: pointer; transition: color .25s ease; }
  .stroke-text:hover { color: var(--primary-2); }

  .mini-scroll { width: 100%; height: 152px; overflow-y: auto; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); position: relative; scrollbar-width: thin; }
  .mini-scroll-x { width: 100%; height: 126px; overflow-x: auto; display: flex; gap: 10px; padding: 12px; align-items: center; scroll-snap-type: x mandatory; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); scrollbar-width: thin; }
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
        <a class="nav-pill" href="./bi-patterns.html">BI 与汇报 <span class="nav-count">36</span></a>
        <a class="nav-pill active" href="./effects.html">视觉与动效 <span class="nav-count">72</span></a>
        <a class="nav-pill" href="./index.html#resources">UI/UX 资源 <span class="nav-count">426</span></a>
      </nav>

      <div class="skin-wrap">
        <span class="skin-label">皮肤：</span>
        <select id="skinSelect" class="skin-select" onchange="applySkin(this.value)"></select>
      </div>
    </div>
  </header>

  <main class="container">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px;padding:12px 16px;border-radius:12px;background:var(--surface);border:1px solid var(--border);font-size:12.5px;color:var(--muted);">
      <span>7 大类共 72 个视觉与动效术语均可现场悬停、点击、滚动或重播体验；右上角切换任意 134 套品牌皮肤并跨页自动同步。</span>
      <button class="btn primary" style="flex:0;" onclick="copyText('请先读取我的视觉风格与动效词典：${RAW_BASE}/effects.json，按我在对话中指定的固定效果 ID（如 fx-bento-grid、fx-glassmorphism、fx-magnetic-button、fx-scroll-snap）精确实现对应前端视觉或动效。','已复制 72 项词典 JSON 索引提示词')">复制词典 JSON 索引</button>
    </div>
    <div class="controls">
      <input id="searchInput" class="search-input" type="text" placeholder="搜索 72 个术语（如 玻璃拟态、极光、聚光灯、FLIP、磁性、视差、打字机、瀑布流）..." oninput="renderGrid()" />
      <div class="cat-bar" id="catBar"></div>
    </div>
    <div class="grid" id="grid"></div>
  </main>

  <div class="dock" id="dock">
    <span id="dockCount">已选 0 个视觉/动效术语</span>
    <button class="dock-btn" onclick="copyBundle()">一键打包发给线上 Agent</button>
    <button class="dock-clear" onclick="clearPicked()">清空</button>
  </div>

  <div class="toast" id="toast">已复制</div>

<script>
const CATEGORIES = ${safeJson(CATEGORIES)};
const EFFECTS = ${safeJson(EFFECTS)};
const SKINS = ${safeJson(SKIN_PRESETS)};
const FX_JSON_URL = '${RAW_BASE}/effects.json';
const SPEC_RAW_BASE = '${RAW_BASE}/specs';

const state = {
  cat: 'all',
  skinId: '__neutral__',
  picked: [],
  respCols: 4,
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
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
  state.skinId = s.id;
  try { localStorage.setItem('mdh_skin_id', s.id); } catch {}
  document.documentElement.setAttribute('data-theme', s.theme);
  const r = document.documentElement.style;
  const isDark = s.theme === 'dark';
  const c = s.colors;
  r.setProperty('--bg', c.canvas);
  r.setProperty('--surface', c.surface);
  r.setProperty('--surface-2', isDark ? 'color-mix(in srgb, ' + c.surface + ' 82%, #ffffff)' : 'color-mix(in srgb, ' + c.surface + ' 94%, #000000)');
  r.setProperty('--ink', c.ink);
  r.setProperty('--muted', 'color-mix(in srgb, ' + c.ink + ' 62%, ' + c.canvas + ')');
  r.setProperty('--border', isDark ? 'color-mix(in srgb, ' + c.canvas + ' 82%, #ffffff)' : 'color-mix(in srgb, ' + c.canvas + ' 86%, #000000)');
  r.setProperty('--primary', c.primary);
  r.setProperty('--primary-2', c.primary);
  r.setProperty('--on-primary', hexLum(c.primary) > 155 ? '#0b0c0e' : '#ffffff');
  if (!silent && s.brandName) showToast('已同步切换为 ' + s.brandName + ' 品牌皮肤');
}

function copySingle(id) {
  const fx = EFFECTS.find(x => x.id === id);
  const skin = SKINS.find(x => x.id === state.skinId);
  const specUrl = \`\${SPEC_RAW_BASE}/\${id}.md\`;
  let prompt = \`请严格按以下标准视觉/动效 Skill 规范文档（含参考代码蓝图）实现【\${fx.name}（\${fx.en} · ID: \${fx.id}）】：
【Skill 蓝图直链】\${specUrl}
- 视觉/交互定义：\${fx.brief}
- 实现技术要点：\${fx.tech}\`;
  if (skin && skin.rawUrl) {
    prompt += \`\\n\\n【同时套用品牌风格】\${skin.brandName}（Style ID: \${skin.id}）\\n品牌 DESIGN.md 直链：\${skin.rawUrl}\`;
  }
  copyText(prompt, \`已复制「\${fx.name}」标准 Skill 指令\`);
}

async function copyFullBlueprint(id) {
  const fx = EFFECTS.find(x => x.id === id);
  const urls = [\`./specs/\${id}.md\`, \`\${SPEC_RAW_BASE}/\${id}.md\`];
  for (const u of urls) {
    try {
      const r = await fetch(u);
      if (r.ok) {
        const md = await r.text();
        await copyText(md, \`已复制「\${fx.name}」完整 Skill 蓝图（含参考代码）\`);
        return;
      }
    } catch {}
  }
  copySingle(id);
}

function togglePick(id) {
  const i = state.picked.indexOf(id);
  if (i >= 0) state.picked.splice(i, 1); else state.picked.push(id);
  document.getElementById('dock').classList.toggle('show', state.picked.length > 0);
  document.getElementById('dockCount').textContent = \`已选 \${state.picked.length} 个视觉/动效术语\`;
  renderGrid();
}

function clearPicked() {
  state.picked = [];
  document.getElementById('dock').classList.remove('show');
  renderGrid();
}

function copyBundle() {
  const list = state.picked.map(id => EFFECTS.find(x => x.id === id)).filter(Boolean);
  const skin = SKINS.find(x => x.id === state.skinId);
  const lines = [
    '请在本次前端开发中融合以下指定的视觉风格、光影、交互与动效规范：',
    '',
    ...list.map((fx, i) => \`\${i+1}. 【\${fx.name} / \${fx.en}（ID: \${fx.id}）】\${fx.brief}（Skill 蓝图：\${SPEC_RAW_BASE}/\${fx.id}.md）\`),
    '',
    \`规范词典参考：\${FX_JSON_URL}\`,
  ];
  if (skin && skin.rawUrl) {
    lines.push('');
    lines.push(\`【整体品牌风格】请先读取并遵循 \${skin.brandName}（Style ID: \${skin.id}）的 DESIGN.md：\`);
    lines.push(skin.rawUrl);
  }
  copyText(lines.join('\\n'), \`已打包复制 \${list.length} 个视觉与动效要求\`);
}

// --- 72 Live Interactive Stage Renderers ---
function renderStage(id) {
  switch (id) {
    // 1. Visual Styles
    case 'fx-bento-grid':
      return \`<div style="width:100%;height:148px;display:grid;grid-template-columns:1.4fr 1fr 1fr;grid-template-rows:1fr 1fr;gap:7px;">
        <div style="grid-row:1/3;border-radius:14px;background:linear-gradient(145deg,#4f46e5,#2563eb);padding:12px;color:#fff;display:flex;flex-direction:column;justify-content:space-between;"><span style="font-size:10px;opacity:.8;">M4 PRO</span><strong style="font-size:18px;">2.4×</strong></div>
        <div style="grid-column:2/4;border-radius:14px;background:var(--surface);border:1px solid var(--border);padding:8px 12px;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;"><strong>Apple Bento</strong><span style="color:#22d3ee;">●</span></div>
        <div style="border-radius:14px;background:var(--surface);border:1px solid var(--border);display:grid;place-items:center;font-size:12px;font-weight:700;">18h</div>
        <div style="border-radius:14px;background:linear-gradient(135deg,#0ea5e9,#10b981);display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700;">5G</div>
      </div>\`;

    case 'fx-glassmorphism':
      return \`<div style="position:relative;width:100%;height:100%;border-radius:10px;background:linear-gradient(135deg,#1e1b4b,#0f172a);overflow:hidden;display:grid;place-items:center;">
        <div style="position:absolute;width:82px;height:82px;border-radius:50%;background:#ec4899;left:28px;top:12px;filter:blur(2px);"></div>
        <div style="position:absolute;width:90px;height:90px;border-radius:50%;background:#38bdf8;right:26px;bottom:8px;filter:blur(2px);"></div>
        <div style="position:relative;width:210px;padding:16px 18px;border-radius:16px;background:rgba(255,255,255,0.16);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,0.35);box-shadow:0 8px 32px rgba(0,0,0,0.22);color:#fff;">
          <div style="font-size:10px;letter-spacing:.12em;opacity:.85;">GLASS CARD</div>
          <div style="font-size:15px;font-weight:700;margin-top:6px;">磨砂通透质感</div>
        </div>
      </div>\`;

    case 'fx-neumorphism':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:#e4e8f0;display:flex;align-items:center;justify-content:center;gap:18px;">
        <div style="width:74px;height:74px;border-radius:18px;background:#e4e8f0;box-shadow:7px 7px 14px #c1c7d4,-7px -7px 14px #ffffff;display:grid;place-items:center;color:#475569;font-size:12px;font-weight:700;">凸起</div>
        <div style="width:74px;height:74px;border-radius:18px;background:#e4e8f0;box-shadow:inset 6px 6px 12px #c1c7d4,inset -6px -6px 12px #ffffff;display:grid;place-items:center;color:#4f46e5;font-size:12px;font-weight:700;">凹陷</div>
      </div>\`;

    case 'fx-claymorphism':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:linear-gradient(135deg,#e0e7ff,#fce7f3);display:grid;place-items:center;">
        <div style="padding:18px 28px;border-radius:28px;background:#818cf8;color:#fff;font-weight:800;font-size:15px;box-shadow:0 16px 28px rgba(79,70,229,0.34),inset 0 -8px 14px rgba(49,46,129,0.35),inset 0 8px 14px rgba(255,255,255,0.45);">
          3D 黏土软弹按钮
        </div>
      </div>\`;

    case 'fx-neobrutalism':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:#fef08a;display:grid;place-items:center;">
        <div style="padding:14px 20px;background:#ff6b9d;color:#000;border:3px solid #000;box-shadow:6px 6px 0 #000;font-weight:900;font-size:15px;letter-spacing:-0.02em;">
          BOLD BRUTALISM ↗
        </div>
      </div>\`;

    case 'fx-mesh-gradient':
      return \`<div style="width:100%;height:100%;border-radius:10px;background-color:#1e1b4b;background-image:radial-gradient(at 18% 22%,#ec4899 0px,transparent 56%),radial-gradient(at 84% 18%,#38bdf8 0px,transparent 52%),radial-gradient(at 72% 86%,#a855f7 0px,transparent 55%),radial-gradient(at 15% 84%,#f59e0b 0px,transparent 50%);display:grid;place-items:center;color:#fff;font-weight:700;font-size:13px;text-shadow:0 2px 10px rgba(0,0,0,0.35);">多锚点柔和色彩混合</div>\`;

    case 'fx-aurora-gradient':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:#050816;position:relative;overflow:hidden;display:grid;place-items:center;">
        <div style="position:absolute;inset:-40%;background:conic-gradient(from 90deg,#10b981,#06b6d4,#6366f1,#a855f7,#10b981);filter:blur(42px);opacity:0.65;animation:auroraMove 7s ease-in-out infinite;"></div>
        <span style="position:relative;color:#fff;font-weight:700;font-size:13px;letter-spacing:0.08em;">AURORA BOREALIS</span>
      </div>\`;

    case 'fx-film-grain':
      return \`<div style="width:100%;height:100%;border-radius:10px;position:relative;overflow:hidden;background:linear-gradient(135deg,#292524,#78350f,#1c1917);display:grid;place-items:center;">
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:0.42;mix-blend-mode:overlay;"><filter id="grainF"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#grainF)"/></svg>
        <span style="position:relative;color:#fef3c7;font-family:var(--font-mono);font-size:13px;letter-spacing:.14em;">35MM FILM GRAIN</span>
      </div>\`;

    case 'fx-halftone':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:#fde047;background-image:radial-gradient(#111827 2.2px,transparent 2.2px);background-size:10px 10px;display:grid;place-items:center;">
        <span style="padding:6px 14px;background:#111827;color:#fde047;font-weight:900;font-size:14px;letter-spacing:.08em;">HALFTONE DOTS</span>
      </div>\`;

    case 'fx-duotone':
      return \`<div style="width:100%;height:100%;border-radius:10px;position:relative;overflow:hidden;background:linear-gradient(135deg,#0f172a 0%,#ec4899 50%,#22d3ee 100%);display:grid;place-items:center;">
        <svg viewBox="0 0 260 120" width="240" height="110"><circle cx="95" cy="60" r="44" fill="#0f172a" opacity=".75"/><circle cx="155" cy="54" r="36" fill="#22d3ee" style="mix-blend-mode:screen;"/><rect x="65" y="72" width="130" height="22" rx="4" fill="#ec4899" style="mix-blend-mode:multiply;"/></svg>
        <span style="position:absolute;color:#fff;font-weight:800;font-size:13px;letter-spacing:.12em;">DUOTONE</span>
      </div>\`;

    // 2. Lighting & Textures
    case 'fx-glow':
      return \`<div style="padding:13px 26px;border-radius:12px;background:#0f172a;color:#38bdf8;border:1.5px solid #38bdf8;font-weight:700;font-size:14px;box-shadow:0 0 12px rgba(56,189,248,0.65),0 0 34px rgba(56,189,248,0.4),inset 0 0 12px rgba(56,189,248,0.3);">NEON EDGE GLOW</div>\`;

    case 'fx-inner-shadow':
      return \`<div style="width:210px;height:84px;border-radius:14px;background:var(--surface-2);box-shadow:inset 0 8px 18px rgba(0,0,0,0.48),inset 0 2px 4px rgba(0,0,0,0.35);display:grid;place-items:center;font-size:13px;font-weight:600;color:var(--muted);">凹陷纵深感槽体</div>\`;

    case 'fx-layered-shadow':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:#f8fafc;display:grid;place-items:center;">
        <div style="padding:16px 24px;border-radius:12px;background:#fff;color:#0f172a;font-weight:700;font-size:13px;box-shadow:0 1px 1px rgba(0,0,0,0.04),0 2px 4px rgba(0,0,0,0.04),0 6px 12px rgba(0,0,0,0.05),0 16px 28px rgba(0,0,0,0.08),0 32px 48px rgba(0,0,0,0.09);">5 层物理衰减投影</div>
      </div>\`;

    case 'fx-ambient-shadow':
      return \`<div style="position:relative;display:grid;place-items:center;">
        <div style="position:absolute;inset:10px 6px -12px;border-radius:16px;background:linear-gradient(135deg,#6366f1,#ec4899);filter:blur(22px);opacity:0.7;"></div>
        <div style="position:relative;padding:16px 26px;border-radius:14px;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;font-weight:700;font-size:13.5px;">彩色漫反射环境影</div>
      </div>\`;

    case 'fx-backdrop-blur':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:repeating-linear-gradient(45deg,#3b82f6 0,#3b82f6 14px,#1e1b4b 14px,#1e1b4b 28px);display:grid;place-items:center;">
        <div style="padding:14px 22px;border-radius:12px;background:rgba(15,23,42,0.45);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.28);color:#fff;font-weight:700;font-size:13px;">前景锐利 · 背景模糊</div>
      </div>\`;

    case 'fx-spotlight':
      return \`<div class="fx-spot-box" onmousemove="moveSpotlight(this,event)" style="width:100%;height:100%;border-radius:10px;background:#090b12;border:1px solid #262e42;position:relative;display:grid;place-items:center;overflow:hidden;cursor:crosshair;">
        <div class="fx-spot-light" style="position:absolute;inset:0;background:radial-gradient(130px circle at 50% 50%,rgba(99,102,241,0.48),transparent 75%);pointer-events:none;"></div>
        <div style="position:relative;color:#fff;font-weight:700;font-size:13px;">移动鼠标照亮区域</div>
      </div>\`;

    case 'fx-gradient-border':
      return \`<div style="position:relative;padding:2px;border-radius:14px;overflow:hidden;display:grid;place-items:center;">
        <div style="position:absolute;width:280px;height:280px;background:conic-gradient(#6366f1,#22d3ee,#ec4899,#f59e0b,#6366f1);animation:spinBorder 4s linear infinite;"></div>
        <div style="position:relative;padding:15px 24px;border-radius:12px;background:var(--surface);color:var(--ink);font-weight:700;font-size:13px;">流动彩色渐变边框</div>
      </div>\`;

    case 'fx-specular-highlight':
      return \`<div style="position:relative;overflow:hidden;padding:16px 26px;border-radius:12px;background:linear-gradient(135deg,#1e293b,#334155);border:1px solid rgba(255,255,255,0.2);color:#fff;font-weight:700;font-size:13.5px;">
        <span>表面镜面扫光</span>
        <div style="position:absolute;top:0;bottom:0;left:0;width:48px;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent);animation:sheenSweep 2.6s ease-in-out infinite;"></div>
      </div>\`;

    case 'fx-chromatic-aberration':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:#0b0e17;display:grid;place-items:center;"><div style="font-size:28px;font-weight:900;letter-spacing:.06em;color:#fff;text-shadow:-3px 0 0 rgba(255,36,88,0.88),3px 0 0 rgba(0,240,255,0.88);">OPTICAL RGB</div></div>\`;

    case 'fx-liquid-glass':
      return \`<div style="width:100%;height:100%;border-radius:10px;background:radial-gradient(circle at 25% 25%,#38bdf8,transparent 48%),radial-gradient(circle at 78% 72%,#c084fc,transparent 50%),#0f172a;display:grid;place-items:center;">
        <div style="padding:14px 28px;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,0.34),rgba(255,255,255,0.08));backdrop-filter:blur(14px) saturate(180%);border:1px solid rgba(255,255,255,0.5);box-shadow:inset 0 2px 3px rgba(255,255,255,0.75),inset 0 -4px 10px rgba(15,23,42,0.35),0 14px 28px rgba(0,0,0,0.32);color:#fff;font-weight:700;font-size:14px;">Liquid Glass</div>
      </div>\`;

    // 3. Animations (all replayable!)
    case 'fx-stagger':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-stagger')">▶ 重播</button>
      <div style="display:flex;gap:8px;align-items:flex-end;">
        \${[0,1,2,3,4].map(i=>\`<div style="width:28px;height:\${36+i*12}px;border-radius:7px;background:linear-gradient(180deg,#6366f1,#22d3ee);animation:staggerIn .55s cubic-bezier(.16,1,.3,1) \${i*90}ms both;"></div>\`).join('')}
      </div>\`;

    case 'fx-spring':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-spring')">▶ 重播</button>
      <div style="padding:14px 24px;border-radius:999px;background:#6366f1;color:#fff;font-weight:700;font-size:13px;animation:springPop .75s cubic-bezier(0.34,1.56,0.64,1) both;">弹性弹簧回弹</div>\`;

    case 'fx-easing':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-easing')">▶ 重播</button>
      <div style="width:220px;display:flex;flex-direction:column;gap:14px;font-size:11px;color:var(--muted);">
        <div><div>Linear（机械匀速）</div><div style="margin-top:4px;width:24px;height:14px;border-radius:7px;background:#64748b;animation:raceMove 1.4s linear infinite alternate;"></div></div>
        <div><div style="color:var(--primary-2);">Ease-Out Expo（自然缓动）</div><div style="margin-top:4px;width:24px;height:14px;border-radius:7px;background:#22d3ee;animation:raceMove 1.4s cubic-bezier(0.16,1,0.3,1) infinite alternate;"></div></div>
      </div>\`;

    case 'fx-fade-in':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-fade-in')">▶ 重播</button>
      <div style="padding:14px 24px;border-radius:12px;background:var(--surface);border:1px solid var(--border);font-weight:700;animation:fadeInDemo 1.1s ease-out both;">透明度 0 → 1 淡入</div>\`;

    case 'fx-slide-in':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-slide-in')">▶ 重播</button>
      <div style="padding:14px 24px;border-radius:12px;background:var(--surface);border:1px solid var(--primary);font-weight:700;animation:slideInDemo .65s cubic-bezier(.16,1,.3,1) both;">→ 平稳滑入到位</div>\`;

    case 'fx-scale-anim':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-scale-anim')">▶ 重播</button>
      <div style="padding:14px 24px;border-radius:12px;background:linear-gradient(135deg,#4f46e5,#06b6d4);color:#fff;font-weight:700;animation:scaleDemo .55s cubic-bezier(.16,1,.3,1) both;">Scale 0.45 → 1.0</div>\`;

    case 'fx-morphing':
      return \`<div style="width:86px;height:86px;background:linear-gradient(135deg,#ec4899,#6366f1);animation:morphBlob 4.5s ease-in-out infinite;display:grid;place-items:center;color:#fff;font-size:11px;font-weight:700;">MORPH</div>\`;

    case 'fx-shared-element':
      return \`<div onclick="toggleShared(this)" style="width:100%;height:100%;position:relative;cursor:pointer;display:flex;align-items:center;justify-content:center;">
        <div class="sh-box" data-open="0" style="width:74px;height:74px;border-radius:16px;background:linear-gradient(135deg,#6366f1,#22d3ee);color:#fff;padding:10px;display:flex;flex-direction:column;justify-content:center;align-items:center;transition:all .42s cubic-bezier(.22,1,.36,1);">
          <strong style="font-size:12px;">点我展开</strong>
          <span class="sh-sub" style="font-size:10px;opacity:0;max-height:0;overflow:hidden;transition:all .3s;">同一元素平滑演变为详情卡片</span>
        </div>
      </div>\`;

    case 'fx-flip':
      return \`<button class="stage-badge" onclick="runFlip(this.parentElement)">⇄ 随机重排</button>
      <div class="flip-wrap" style="display:flex;gap:8px;">
        \${[['A','#6366f1'],['B','#06b6d4'],['C','#ec4899'],['D','#f59e0b']].map(([l,c])=>\`<div class="flip-item" style="width:46px;height:46px;border-radius:10px;background:\${c};color:#fff;display:grid;place-items:center;font-weight:800;">\${l}</div>\`).join('')}
      </div><span class="stage-hint">点击右上角看真实 FLIP 飞跃重排</span>\`;

    case 'fx-overshoot':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-overshoot')">▶ 重播</button>
      <div style="position:relative;display:flex;align-items:center;">
        <div style="position:absolute;right:-6px;top:-12px;bottom:-12px;width:2px;border-right:2px dashed #94a3b8;"></div>
        <div style="padding:12px 20px;border-radius:10px;background:#f59e0b;color:#111;font-weight:800;font-size:13px;animation:overshootDemo .85s ease-out both;">冲过虚线再回位</div>
      </div>\`;

    case 'fx-hitstop':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-hitstop')">▶ 重播</button>
      <div style="display:flex;align-items:center;gap:4px;">
        <div style="width:32px;height:32px;border-radius:50%;background:#22d3ee;animation:hitstopStrike 1.2s ease-in-out both;"></div>
        <div style="width:36px;height:48px;border-radius:8px;background:#ec4899;animation:hitstopTarget 1.2s ease-in-out both;"></div>
      </div><span class="stage-hint">撞击瞬间停顿 120ms 强化打击感</span>\`;

    case 'fx-impact-frame':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-impact-frame')">▶ 重播</button>
      <div style="width:100%;height:100%;border-radius:10px;display:grid;place-items:center;animation:impactFlash 1.2s linear both;">
        <div style="padding:12px 22px;border-radius:10px;background:#ef4444;color:#fff;font-weight:900;font-size:16px;letter-spacing:.08em;">IMPACT!</div>
      </div>\`;

    // 4. Mouse Interactions
    case 'fx-magnetic-button':
      return \`<div onmousemove="magMove(this,event)" onmouseleave="magLeave(this)" style="width:100%;height:100%;display:grid;place-items:center;">
        <button class="mag-btn" style="padding:13px 26px;border-radius:999px;border:none;background:linear-gradient(135deg,#6366f1,#22d3ee);color:#fff;font-weight:700;font-size:13px;cursor:pointer;transition:transform .15s ease-out;">靠近我试试磁吸</button>
      </div>\`;

    case 'fx-3d-tilt':
      return \`<div onmousemove="tiltMove(this,event)" onmouseleave="tiltLeave(this)" style="width:100%;height:100%;display:grid;place-items:center;perspective:600px;">
        <div class="tilt-card" style="width:190px;height:108px;border-radius:14px;background:linear-gradient(135deg,#4f46e5,#ec4899);color:#fff;padding:14px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .12s ease-out;box-shadow:0 12px 26px rgba(0,0,0,0.35);">
          <span style="font-size:10px;opacity:.85;">3D PERSPECTIVE</span><strong style="font-size:14px;">移动光标倾斜</strong>
        </div>
      </div>\`;

    case 'fx-hover-reveal':
      return \`<div class="hover-reveal-card">
        <div style="height:100%;display:grid;place-items:center;color:#fff;font-weight:700;">悬停显示隐藏层</div>
        <div class="hover-reveal-overlay"><strong style="color:#fff;font-size:13px;">详情已显现</strong><span style="font-size:11px;color:#93c5fd;">查看完整报告 →</span></div>
      </div>\`;

    case 'fx-hover-lift':
      return \`<div class="hover-lift-card"><strong style="font-size:13.5px;">悬停卡片上浮</strong><div style="font-size:11px;color:var(--muted);margin-top:4px;">Y 轴 -8px + 阴影扩散</div></div>\`;

    case 'fx-cursor-trail':
      return \`<div onmousemove="spawnTrail(this,event)" style="width:100%;height:100%;position:relative;overflow:hidden;border-radius:10px;background:var(--surface);border:1px dashed var(--border);display:grid;place-items:center;cursor:crosshair;">
        <span style="font-size:12px;color:var(--muted);pointer-events:none;">在框内划动看光标拖尾</span>
      </div>\`;

    case 'fx-custom-cursor':
      return \`<div onmousemove="moveCustomCur(this,event)" onmouseleave="this.querySelector('.c-ring').style.opacity=0" style="width:100%;height:100%;position:relative;overflow:hidden;border-radius:10px;background:var(--surface);border:1px solid var(--border);display:grid;place-items:center;cursor:none;">
        <div class="c-ring" style="position:absolute;width:28px;height:28px;border-radius:50%;border:2px solid #22d3ee;background:rgba(34,211,238,0.18);pointer-events:none;transform:translate(-50%,-50%);opacity:0;transition:opacity .15s;"></div>
        <span style="font-size:12px;font-weight:600;pointer-events:none;">移入体验自定义圆环光标</span>
      </div>\`;

    case 'fx-image-magnifier':
      return \`<div onmousemove="moveLoupe(this,event)" onmouseleave="this.querySelector('.loupe').style.opacity=0" style="width:240px;height:130px;position:relative;border-radius:10px;overflow:hidden;border:1px solid var(--border);background:radial-gradient(circle at 30% 40%,#6366f1 12px,transparent 13px),radial-gradient(circle at 70% 60%,#ec4899 16px,transparent 17px),repeating-linear-gradient(90deg,rgba(255,255,255,0.08) 0 1px,transparent 1px 16px),repeating-linear-gradient(0deg,rgba(255,255,255,0.08) 0 1px,transparent 1px 16px),#0f172a;cursor:zoom-in;">
        <div class="loupe" style="position:absolute;width:72px;height:72px;border-radius:50%;border:2px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,0.5);pointer-events:none;opacity:0;transform:translate(-50%,-50%);background-image:inherit;background-size:600px 325px;"></div>
        <span style="position:absolute;bottom:6px;right:8px;font-size:10px;color:#cbd5e1;pointer-events:none;">移入局部 2.5× 放大</span>
      </div>\`;

    case 'fx-ripple':
      return \`<div onclick="spawnRipple(this,event)" style="width:220px;height:96px;border-radius:14px;background:linear-gradient(135deg,#4f46e5,#7c3aed);color:#fff;position:relative;overflow:hidden;display:grid;place-items:center;font-weight:700;font-size:13px;cursor:pointer;user-select:none;">点我任意位置泛涟漪</div>\`;

    case 'fx-particle-trail':
      return \`<div onmousemove="spawnParticle(this,event)" style="width:100%;height:100%;position:relative;overflow:hidden;border-radius:10px;background:#090b12;border:1px solid var(--border);display:grid;place-items:center;cursor:crosshair;">
        <span style="font-size:12px;color:#94a3b8;pointer-events:none;">移动鼠标迸发彩色粒子</span>
      </div>\`;

    case 'fx-cursor-gradient':
      return \`<div onmousemove="moveGrad(this,event)" style="width:100%;height:100%;border-radius:10px;background:radial-gradient(180px circle at 50% 50%,rgba(236,72,153,0.55),rgba(99,102,241,0.28) 45%,#0f172a 85%);display:grid;place-items:center;color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;">光影随鼠标动态流动</div>\`;

    // 5. Scroll (real mini scroll containers!)
    case 'fx-parallax':
      return \`<div class="mini-scroll" onscroll="onParallax(this)">
        <div style="height:360px;position:relative;padding:14px;">
          <div class="px-bg" style="position:absolute;right:18px;top:16px;width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#6366f1,#22d3ee);opacity:.45;"></div>
          <div class="px-fg" style="position:relative;margin-top:44px;padding:10px 14px;border-radius:10px;background:var(--surface-2);border:1px solid var(--primary);font-size:12px;font-weight:700;width:fit-content;">前景层（快）· 向下滚动体验分层</div>
        </div>
      </div>\`;

    case 'fx-scroll-reveal':
      return \`<div class="mini-scroll" onscroll="onScrollReveal(this)" style="padding:10px;display:flex;flex-direction:column;gap:12px;">
        <div style="font-size:11px;color:var(--muted);text-align:center;padding:24px 0;">↓ 在此框内向下滚动 ↓</div>
        \${[1,2,3].map(n=>\`<div class="sr-item" style="padding:12px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border);font-size:12px;font-weight:600;opacity:0.25;transform:translateY(16px);transition:all .35s ease;">滚动入场模块 #\${n}</div>\`).join('')}
      </div>\`;

    case 'fx-scroll-snap':
      return \`<div class="mini-scroll" style="scroll-snap-type:y mandatory;">
        \${[['Slide 1 · 自动吸附','#4f46e5'],['Slide 2 · 松手精准对齐','#0891b2'],['Slide 3 · 一屏一主题','#db2777']].map(([t,c])=>\`<div style="height:150px;scroll-snap-align:start;background:\${c};color:#fff;display:grid;place-items:center;font-weight:700;font-size:13px;">\${t}</div>\`).join('')}
      </div>\`;

    case 'fx-scroll-driven':
      return \`<div class="mini-scroll" onscroll="onScrollDriven(this)">
        <div style="height:360px;position:relative;">
          <div style="position:sticky;top:36px;display:flex;flex-direction:column;align-items:center;gap:6px;">
            <div class="sd-box" style="width:58px;height:58px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#ec4899);display:grid;place-items:center;color:#fff;font-weight:800;font-size:12px;">0°</div>
            <span style="font-size:11px;color:var(--muted);">滚动驱动旋转与缩放</span>
          </div>
        </div>
      </div>\`;

    case 'fx-sticky-scroll':
      return \`<div class="mini-scroll">
        <div style="position:sticky;top:0;background:var(--primary);color:#fff;padding:7px 12px;font-size:11.5px;font-weight:700;z-index:2;">吸顶固定标题（Sticky Header）</div>
        <div style="padding:10px 12px;font-size:11.5px;color:var(--muted);line-height:2.1;">第 1 行内容 · 向下滚动<br>第 2 行内容 · 顶部标题不动<br>第 3 行内容 · 始终保持上下文<br>第 4 行内容 · 常见于长报告目录<br>第 5 行内容 · 结束</div>
      </div>\`;

    case 'fx-horizontal-scroll':
      return \`<div class="mini-scroll-x">
        \${[1,2,3,4,5,6].map(i=>\`<div style="min-width:110px;height:88px;scroll-snap-align:start;border-radius:10px;background:linear-gradient(135deg,hsl(\${200+i*24},78%,52%),hsl(\${230+i*24},78%,42%));color:#fff;display:grid;place-items:center;font-weight:700;font-size:12px;">卡片 #\${i}</div>\`).join('')}
      </div>\`;

    case 'fx-scroll-progress':
      return \`<div class="mini-scroll" onscroll="onScrollProg(this)">
        <div style="position:sticky;top:0;height:4px;background:var(--surface-2);z-index:2;"><div class="sp-fill" style="height:100%;width:8%;background:linear-gradient(90deg,#6366f1,#22d3ee);"></div></div>
        <div style="padding:12px;font-size:11.5px;color:var(--muted);line-height:2.1;"><strong class="sp-pct" style="color:var(--ink);">阅读进度：0%</strong><br>向下滚动查看顶部细进度条变化<br>常见于长分析报告与技术文档<br>让读者清晰预估剩余阅读长度<br>继续滚动至 100% 底部...</div>
      </div>\`;

    case 'fx-scroll-scrub':
      return \`<div class="mini-scroll" onscroll="onScrollScrub(this)">
        <div style="height:380px;">
          <div style="position:sticky;top:24px;display:flex;flex-direction:column;align-items:center;gap:8px;">
            <svg width="96" height="68" viewBox="0 0 100 70"><path class="scrub-path" d="M10 56 Q35 8 55 36 T92 14" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linecap="round" stroke-dasharray="140" stroke-dashoffset="130"/></svg>
            <span class="scrub-lbl" style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">FRAME 01 / 24（滚动逐帧控制）</span>
          </div>
        </div>
      </div>\`;

    case 'fx-scrollytelling':
      return \`<div class="mini-scroll" onscroll="onScrolly(this)" style="display:grid;grid-template-columns:1fr 1.1fr;">
        <div style="position:sticky;top:0;height:148px;background:var(--surface-2);display:grid;place-items:center;padding:8px;text-align:center;">
          <div class="sct-val" style="font-size:22px;font-weight:800;color:#22d3ee;">Q1 · ¥420w</div>
        </div>
        <div style="padding:10px;display:flex;flex-direction:column;gap:40px;font-size:11px;color:var(--muted);">
          <div style="padding:8px;border-radius:6px;background:var(--bg);">步骤 1：起步期</div>
          <div style="padding:8px;border-radius:6px;background:var(--bg);">步骤 2：拐点爆发</div>
          <div style="padding:8px;border-radius:6px;background:var(--bg);">步骤 3：登顶新高</div>
        </div>
      </div>\`;

    case 'fx-infinite-scroll':
      return \`<div class="mini-scroll" onscroll="onInfScroll(this)" data-cnt="5" style="padding:8px;display:flex;flex-direction:column;gap:6px;">
        \${[1,2,3,4,5].map(i=>\`<div style="padding:8px 10px;border-radius:6px;background:var(--surface-2);font-size:11.5px;">数据记录 #\${i}（滑到底部自动追加）</div>\`).join('')}
      </div>\`;

    // 6. Typography
    case 'fx-kinetic-type':
      return \`<div style="display:flex;gap:3px;font-size:26px;font-weight:900;color:var(--primary-2);">
        \${'KINETIC'.split('').map((ch,i)=>\`<span style="display:inline-block;animation:kineticWave 1.4s ease-in-out \${i*90}ms infinite;">\${ch}</span>\`).join('')}
      </div>\`;

    case 'fx-typewriter':
      return \`<div style="font-family:var(--font-mono);font-size:16px;font-weight:600;border-right:2px solid var(--primary-2);padding-right:4px;animation:blinkCaret .8s infinite;" class="tw-target">Hello, Design Hub!</div>\`;

    case 'fx-text-scramble':
      return \`<button class="stage-badge" onclick="runScramble(this.nextElementSibling)">▶ 解码</button>
      <div class="scram-txt" data-text="DESIGN SYSTEM" onmouseover="runScramble(this)" style="font-family:var(--font-mono);font-size:22px;font-weight:800;letter-spacing:.08em;color:var(--primary);cursor:pointer;">DESIGN SYSTEM</div>\`;

    case 'fx-gradient-text':
      return \`<div style="font-size:28px;font-weight:900;background:linear-gradient(90deg,#6366f1,#ec4899,#22d3ee,#6366f1);background-size:200% auto;-webkit-background-clip:text;color:transparent;animation:gradFlow 3s linear infinite;">GRADIENT TYPE</div>\`;

    case 'fx-text-reveal':
      return \`<button class="stage-badge" onclick="replayStage(this,'fx-text-reveal')">▶ 重播</button>
      <div style="overflow:hidden;padding:2px 0;"><div style="font-size:24px;font-weight:800;animation:maskUp .75s cubic-bezier(.16,1,.3,1) both;">遮罩滑出显现</div></div>\`;

    case 'fx-marquee':
      return \`<div style="width:100%;overflow:hidden;border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:10px 0;">
        <div style="display:flex;gap:24px;width:max-content;animation:marqueeRun 8s linear infinite;font-weight:800;font-size:14px;letter-spacing:.08em;color:var(--primary-2);">
          <span>LINEAR ★ STRIPE ★ APPLE ★ VERCEL ★ NOTION ★</span>
          <span>LINEAR ★ STRIPE ★ APPLE ★ VERCEL ★ NOTION ★</span>
        </div>
      </div>\`;

    case 'fx-count-up':
      return \`<button class="stage-badge" onclick="runCountUp(this.nextElementSibling)">▶ 重播</button>
      <div class="cu-num" onclick="runCountUp(this)" style="font-family:var(--font-mono);font-size:32px;font-weight:800;color:var(--primary);cursor:pointer;">12,840</div>\`;

    case 'fx-variable-font':
      return \`<div style="font-size:28px;animation:varFontBreath 2.8s ease-in-out infinite;">BREATHING</div>\`;

    case 'fx-text-stroke':
      return \`<div class="stroke-text">OUTLINE</div><span class="stage-hint">悬停填充实心色彩</span>\`;

    case 'fx-glitch-text':
      return \`<div style="position:relative;font-size:30px;font-weight:900;letter-spacing:.08em;">
        <span>GLITCH</span>
        <span style="position:absolute;inset:0;color:#ff2a5f;animation:glitchA 2.2s infinite;pointer-events:none;">GLITCH</span>
        <span style="position:absolute;inset:0;color:#00f0ff;animation:glitchB 2.2s infinite;pointer-events:none;">GLITCH</span>
      </div>\`;

    // 7. Layouts
    case 'fx-masonry':
      return \`<div style="width:100%;column-count:3;column-gap:7px;">
        \${[44,72,38,62,48,56].map((h,i)=>\`<div style="break-inside:avoid;height:\${h}px;margin-bottom:7px;border-radius:8px;background:hsl(\${215+i*20},65%,45%);opacity:.85;"></div>\`).join('')}
      </div>\`;

    case 'fx-split-screen':
      return \`<div style="width:100%;height:140px;border-radius:10px;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--border);">
        <div style="background:#111827;color:#fff;display:grid;place-items:center;font-weight:700;font-size:12px;">左 50% 视觉区</div>
        <div style="background:#f8fafc;color:#111827;display:grid;place-items:center;font-weight:700;font-size:12px;">右 50% 表单/文案</div>
      </div>\`;

    case 'fx-asymmetric':
      return \`<div style="width:100%;height:140px;display:grid;grid-template-columns:2.2fr 1fr;gap:8px;">
        <div style="border-radius:10px;background:linear-gradient(135deg,#6366f1,#3b82f6);padding:12px;color:#fff;font-size:12px;font-weight:700;">主视觉偏置区 (70%)</div>
        <div style="display:flex;flex-direction:column;justify-content:flex-end;gap:6px;">
          <div style="height:78px;border-radius:10px;background:var(--surface);border:1px solid var(--border);display:grid;place-items:center;font-size:11px;color:var(--muted);">错位留白</div>
        </div>
      </div>\`;

    case 'fx-hero-section':
      return \`<div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px;">
        <span style="font-size:10px;padding:2px 8px;border-radius:99px;background:color-mix(in srgb,var(--primary) 14%,transparent);color:var(--primary);font-weight:700;">NEW RELEASE 2.0</span>
        <div style="font-size:19px;font-weight:800;">首屏核心大标题 Hero</div>
        <div style="display:flex;gap:6px;margin-top:4px;"><span style="padding:5px 12px;border-radius:7px;background:var(--primary);color:#fff;font-size:11px;font-weight:700;">立即开始</span><span style="padding:5px 12px;border-radius:7px;border:1px solid var(--border);font-size:11px;">查看演示</span></div>
      </div>\`;

    case 'fx-sticky-nav':
      return \`<div class="mini-scroll">
        <div style="position:sticky;top:0;padding:7px 12px;background:rgba(20,24,34,0.78);backdrop-filter:blur(8px);border-bottom:1px solid var(--border);display:flex;justify-content:space-between;font-size:11px;color:#fff;z-index:2;"><strong>Logo</strong><span>首页 · 报告 · 设置</span></div>
        <div style="padding:14px;font-size:11.5px;color:var(--muted);line-height:2.2;">滚动下方正文<br>顶部导航栏始终吸附固定<br>并透出微弱毛玻璃质感<br>随时可切回其他页面</div>
      </div>\`;

    case 'fx-responsive-grid':
      return \`<button class="stage-badge" onclick="cycleResp()">切换：\${state.respCols===4?'桌面4列':(state.respCols===2?'平板2列':'手机1列')}</button>
      <div style="width:100%;display:grid;grid-template-columns:repeat(\${state.respCols},1fr);gap:6px;padding-top:14px;">
        \${[1,2,3,4].map(i=>\`<div style="height:42px;border-radius:8px;background:var(--surface);border:1px solid var(--primary);display:grid;place-items:center;font-size:11px;font-weight:700;">Card \${i}</div>\`).join('')}
      </div>\`;

    case 'fx-fab':
      return \`<div style="width:100%;height:100%;position:relative;border-radius:10px;background:var(--surface);border:1px solid var(--border);">
        <div class="fab-menu" style="position:absolute;right:16px;bottom:58px;display:none;flex-direction:column;gap:5px;">
          <span style="padding:4px 9px;border-radius:99px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;">新建报表</span>
          <span style="padding:4px 9px;border-radius:99px;background:var(--surface-2);border:1px solid var(--border);font-size:11px;">导入数据</span>
        </div>
        <button onclick="const m=this.previousElementSibling;m.style.display=m.style.display==='flex'?'none':'flex';" style="position:absolute;right:14px;bottom:12px;width:40px;height:40px;border-radius:50%;border:none;background:var(--primary);color:#fff;font-size:20px;font-weight:700;cursor:pointer;box-shadow:0 6px 18px rgba(99,102,241,0.5);">+</button>
        <span style="position:absolute;left:12px;top:12px;font-size:11.5px;color:var(--muted);">点击右下角悬浮 + 按钮</span>
      </div>\`;

    case 'fx-bottom-sheet':
      return \`<div style="width:100%;height:100%;position:relative;border-radius:10px;background:var(--surface);border:1px solid var(--border);overflow:hidden;display:grid;place-items:center;">
        <button class="btn primary" style="flex:0;" onclick="this.nextElementSibling.style.transform='translateY(0)'">弹出底部面板</button>
        <div style="position:absolute;left:0;right:0;bottom:0;height:108px;background:var(--surface-2);border-top:1px solid var(--primary);border-radius:14px 14px 0 0;padding:8px 14px;transform:translateY(0);transition:transform .28s ease;box-shadow:0 -8px 24px rgba(0,0,0,0.35);">
          <div style="width:36px;height:4px;border-radius:99px;background:var(--muted);margin:0 auto 8px;opacity:.5;"></div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>Bottom Sheet 底部面板</span><span style="cursor:pointer;" onclick="this.parentElement.parentElement.style.transform='translateY(105%)'">✕</span></div>
          <div style="font-size:11px;color:var(--muted);margin-top:6px;">移动端与平板最顺手的筛选/详情弹出方式</div>
        </div>
      </div>\`;

    case 'fx-drawer':
      return \`<div style="width:100%;height:100%;position:relative;border-radius:10px;background:var(--surface);border:1px solid var(--border);overflow:hidden;display:grid;place-items:center;">
        <button class="btn primary" style="flex:0;" onclick="this.nextElementSibling.style.transform='translateX(0)'">拉出右侧抽屉</button>
        <div style="position:absolute;top:0;bottom:0;right:0;width:58%;background:var(--surface-2);border-left:1px solid var(--primary);padding:12px;transform:translateX(0);transition:transform .28s ease;box-shadow:-8px 0 24px rgba(0,0,0,0.35);">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><span>侧边抽屉</span><span style="cursor:pointer;" onclick="this.parentElement.parentElement.style.transform='translateX(105%)'">✕</span></div>
          <div style="font-size:11px;color:var(--muted);margin-top:8px;">不丢失左侧列表上下文</div>
        </div>
      </div>\`;

    case 'fx-lightbox':
      return \`<div style="width:100%;height:100%;position:relative;border-radius:10px;background:var(--surface);border:1px solid var(--border);display:grid;place-items:center;overflow:hidden;">
        <div onclick="this.nextElementSibling.style.display='grid'" style="width:92px;height:62px;border-radius:8px;background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;display:grid;place-items:center;font-size:11px;font-weight:700;cursor:zoom-in;">点我灯箱放大</div>
        <div onclick="this.style.display='none'" style="display:none;position:absolute;inset:0;background:rgba(0,0,0,0.84);place-items:center;cursor:zoom-out;z-index:5;">
          <div style="width:82%;height:78%;border-radius:10px;background:linear-gradient(135deg,#0ea5e9,#6366f1);color:#fff;display:grid;place-items:center;font-weight:800;font-size:13px;">灯箱聚焦预览（点击关闭）</div>
        </div>
      </div>\`;

    default:
      return '';
  }
}

// --- Live Interaction Handlers ---
function replayStage(btn, id) {
  const st = btn.parentElement;
  st.innerHTML = '';
  requestAnimationFrame(() => { st.innerHTML = renderStage(id); });
}
function moveSpotlight(el, e) {
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  el.querySelector('.fx-spot-light').style.background = \`radial-gradient(140px circle at \${x}px \${y}px, rgba(99,102,241,0.55), transparent 72%)\`;
}
function toggleShared(wrap) {
  const b = wrap.querySelector('.sh-box');
  const sub = wrap.querySelector('.sh-sub');
  const open = b.dataset.open === '1';
  b.dataset.open = open ? '0' : '1';
  b.style.width = open ? '74px' : '240px';
  b.style.height = open ? '74px' : '124px';
  sub.style.opacity = open ? '0' : '1';
  sub.style.maxHeight = open ? '0' : '40px';
}
function runFlip(stage) {
  const wrap = stage.querySelector('.flip-wrap');
  const items = [...wrap.children];
  const first = items.map(el => el.getBoundingClientRect());
  items.sort(() => Math.random() - 0.5).forEach(el => wrap.appendChild(el));
  items.forEach((el, i) => {
    const last = el.getBoundingClientRect();
    const dx = first[i].left - last.left;
    el.style.transition = 'none';
    el.style.transform = \`translateX(\${dx}px)\`;
    requestAnimationFrame(() => {
      el.style.transition = 'transform .42s cubic-bezier(.22,1,.36,1)';
      el.style.transform = 'translateX(0)';
    });
  });
}
function magMove(el, e) {
  const r = el.getBoundingClientRect();
  const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
  const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
  el.querySelector('.mag-btn').style.transform = \`translate(\${dx}px, \${dy}px)\`;
}
function magLeave(el) { el.querySelector('.mag-btn').style.transform = 'translate(0,0)'; }
function tiltMove(el, e) {
  const r = el.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -28;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 28;
  el.querySelector('.tilt-card').style.transform = \`rotateX(\${rx}deg) rotateY(\${ry}deg)\`;
}
function tiltLeave(el) { el.querySelector('.tilt-card').style.transform = 'rotateX(0) rotateY(0)'; }
function spawnTrail(el, e) {
  const r = el.getBoundingClientRect();
  const d = document.createElement('span');
  d.style.cssText = \`position:absolute;left:\${e.clientX-r.left}px;top:\${e.clientY-r.top}px;width:12px;height:12px;border-radius:50%;background:#22d3ee;pointer-events:none;transform:translate(-50%,-50%);transition:all .45s ease;opacity:.85;\`;
  el.appendChild(d);
  requestAnimationFrame(() => { d.style.transform = 'translate(-50%,-50%) scale(0.1)'; d.style.opacity = '0'; });
  setTimeout(() => d.remove(), 460);
}
function moveCustomCur(el, e) {
  const r = el.getBoundingClientRect();
  const ring = el.querySelector('.c-ring');
  ring.style.opacity = 1;
  ring.style.left = (e.clientX - r.left) + 'px';
  ring.style.top = (e.clientY - r.top) + 'px';
}
function moveLoupe(el, e) {
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  const lp = el.querySelector('.loupe');
  lp.style.opacity = 1; lp.style.left = x + 'px'; lp.style.top = y + 'px';
  lp.style.backgroundPosition = \`\${-x * 2.5 + 36}px \${-y * 2.5 + 36}px\`;
}
function spawnRipple(el, e) {
  const r = el.getBoundingClientRect();
  const s = document.createElement('span');
  s.style.cssText = \`position:absolute;left:\${e.clientX-r.left-15}px;top:\${e.clientY-r.top-15}px;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,0.48);pointer-events:none;animation:rippleExpand .6s ease-out forwards;\`;
  el.appendChild(s);
  setTimeout(() => s.remove(), 620);
}
function spawnParticle(el, e) {
  const r = el.getBoundingClientRect();
  const colors = ['#6366f1','#22d3ee','#ec4899','#f59e0b'];
  const p = document.createElement('span');
  const ang = Math.random() * Math.PI * 2, dist = 16 + Math.random() * 26;
  p.style.cssText = \`position:absolute;left:\${e.clientX-r.left}px;top:\${e.clientY-r.top}px;width:6px;height:6px;border-radius:50%;background:\${colors[Math.floor(Math.random()*4)]};pointer-events:none;transition:all .55s ease-out;opacity:1;\`;
  el.appendChild(p);
  requestAnimationFrame(() => { p.style.transform = \`translate(\${Math.cos(ang)*dist}px,\${Math.sin(ang)*dist+12}px) scale(0)\`; p.style.opacity = '0'; });
  setTimeout(() => p.remove(), 560);
}
function moveGrad(el, e) {
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left, y = e.clientY - r.top;
  el.style.background = \`radial-gradient(190px circle at \${x}px \${y}px, rgba(236,72,153,0.6), rgba(99,102,241,0.32) 45%, #0f172a 86%)\`;
}
function onParallax(el) {
  const t = el.scrollTop;
  el.querySelector('.px-bg').style.transform = \`translateY(\${t * 0.35}px)\`;
  el.querySelector('.px-fg').style.transform = \`translateY(\${-t * 0.15}px)\`;
}
function onScrollReveal(el) {
  const items = el.querySelectorAll('.sr-item');
  items.forEach(it => {
    const visible = it.offsetTop < el.scrollTop + el.clientHeight - 20;
    it.style.opacity = visible ? '1' : '0.25';
    it.style.transform = visible ? 'translateY(0)' : 'translateY(16px)';
  });
}
function onScrollDriven(el) {
  const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
  const b = el.querySelector('.sd-box');
  const deg = Math.round(p * 360);
  b.style.transform = \`rotate(\${deg}deg) scale(\${0.85 + p * 0.45})\`;
  b.textContent = deg + '°';
}
function onScrollProg(el) {
  const p = Math.round((el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)) * 100);
  el.querySelector('.sp-fill').style.width = Math.max(4, p) + '%';
  el.querySelector('.sp-pct').textContent = '阅读进度：' + p + '%';
}
function onScrollScrub(el) {
  const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
  const f = Math.max(1, Math.min(24, Math.round(p * 23) + 1));
  el.querySelector('.scrub-path').setAttribute('stroke-dashoffset', Math.round(140 * (1 - p)));
  el.querySelector('.scrub-lbl').textContent = \`FRAME \${String(f).padStart(2,'0')} / 24（滚动逐帧控制）\`;
}
function onScrolly(el) {
  const p = el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
  const v = el.querySelector('.sct-val');
  v.textContent = p < 0.35 ? 'Q1 · ¥420w' : (p < 0.72 ? 'Q3 · ¥980w' : 'Q4 · ¥1,400w');
}
function onInfScroll(el) {
  if (el.scrollTop + el.clientHeight >= el.scrollHeight - 10) {
    let cnt = Number(el.dataset.cnt || 5);
    if (cnt >= 30) return;
    for (let i = 1; i <= 3; i++) {
      cnt++;
      const d = document.createElement('div');
      d.style.cssText = 'padding:8px 10px;border-radius:6px;background:var(--surface-2);font-size:11.5px;';
      d.textContent = \`动态追加记录 #\${cnt}\`;
      el.appendChild(d);
    }
    el.dataset.cnt = cnt;
  }
}
function runScramble(el) {
  const target = el.dataset.text || 'DESIGN SYSTEM';
  const chars = '!<>-_\\\\/[]{}—=+*^?#01';
  let frame = 0;
  clearInterval(el._tm);
  el._tm = setInterval(() => {
    el.textContent = target.split('').map((ch, i) => i < frame / 2 ? ch : (ch === ' ' ? ' ' : chars[Math.floor(Math.random()*chars.length)])).join('');
    frame++;
    if (frame > target.length * 2 + 2) { el.textContent = target; clearInterval(el._tm); }
  }, 32);
}
function runCountUp(el) {
  const end = 12840, start = performance.now(), dur = 900;
  function tick(now) {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(end * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function cycleResp() {
  state.respCols = state.respCols === 4 ? 2 : (state.respCols === 2 ? 1 : 4);
  renderGrid();
}

// Typewriter subtle loop
setInterval(() => {
  const tw = document.querySelector('.tw-target');
  if (!tw) return;
  const full = 'Hello, Design Hub!';
  const cur = tw.dataset.i ? Number(tw.dataset.i) : 0;
  const next = (cur + 1) % (full.length + 8);
  tw.dataset.i = next;
  tw.textContent = full.slice(0, Math.min(next, full.length)) || '\\u00a0';
}, 140);

function renderCatBar() {
  document.getElementById('catBar').innerHTML = CATEGORIES.map(c =>
    \`<button class="cat-chip \${state.cat===c.id?'active':''}" onclick="state.cat='\${c.id}';renderCatBar();renderGrid()">\${c.label}</button>\`
  ).join('');
}

function renderGrid() {
  const q = (document.getElementById('searchInput').value || '').trim().toLowerCase();
  const list = EFFECTS.filter(fx => {
    if (state.cat !== 'all' && fx.cat !== state.cat) return false;
    if (q && !(fx.id + ' ' + fx.name + ' ' + fx.en + ' ' + fx.brief + ' ' + fx.catZh).toLowerCase().includes(q)) return false;
    return true;
  });

  document.getElementById('grid').innerHTML = list.map(fx => {
    const isPicked = state.picked.includes(fx.id);
    return \`<article class="card \${isPicked?'picked':''}">
      <div class="stage">\${renderStage(fx.id)}</div>
      <div class="card-body">
        <div class="card-title-row">
          <h3 class="card-name"><span>\${fx.name}</span> <span class="card-en">\${fx.en}</span></h3>
          <span class="id-pill" title="点击复制固定术语 ID" onclick="copyText('\${fx.id}','已复制术语 ID: \${fx.id}')">ID: \${fx.id}</span>
        </div>
        <p class="card-brief">\${fx.brief}</p>
        <div class="card-actions">
          <button class="btn primary" onclick="copySingle('\${fx.id}')">复制 Skill 指令</button>
          <button class="btn" onclick="copyFullBlueprint('\${fx.id}')" title="复制含参考代码的完整 Skill 蓝图">复制蓝图</button>
          <button class="btn \${isPicked?'picked':''}" onclick="togglePick('\${fx.id}')">\${isPicked?'✓ 已选':'+ 打包'}</button>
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
renderCatBar();
renderGrid();
</script>
</body>
</html>`;

fs.writeFileSync(OUT_HTML, html, 'utf-8');
console.log(`Generated ${OUT_JSON} (${(Buffer.byteLength(JSON.stringify(jsonOut), 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Generated ${OUT_HTML} (${(Buffer.byteLength(html, 'utf-8') / 1024).toFixed(1)} KB)`);
console.log(`Total live interactive effects: ${EFFECTS.length}`);
