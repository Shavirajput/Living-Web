export const GENERATED_ASSETS = {
  heroLandscape: '/src/assets/images/hero_living_landscape_1797481419630.jpg',
  architectureNetwork: '/src/assets/images/architecture_ecosystem_network_1797481419952.jpg',
  renderingStream: '/src/assets/images/rendering_forest_stream_1797481422840.jpg',
  timelineOrigins: '/src/assets/images/timeline_origins_static_1797481421504.jpg',
  eraInteractive: '/src/assets/images/era_interactive_web_1797485468080.jpg',
  eraComponent: '/src/assets/images/era_component_web_1797485467825.jpg',
  eraPerformance: '/src/assets/images/era_performance_web_1797485465753.jpg',
  eraIntelligent: '/src/assets/images/era_intelligent_web_1797485467971.jpg',
  futureHorizon: '/src/assets/images/future_intelligent_horizon_1797481419075.jpg',
  closingCanopy: '/src/assets/images/closing_panoramic_canopy_1797481423326.jpg',
} as const;

export interface PipelineStage {
  id: string;
  step: string;
  name: string;
  thread: string;
  typicalCost: string;
  summary: string;
  optimization: string;
  botanicalAnalogy: string;
}

export const RENDERING_PIPELINE: PipelineStage[] = [
  {
    id: 'html',
    step: '01',
    name: 'HTML',
    thread: 'Network & Parser',
    typicalCost: '12–45 ms',
    summary:
      'Raw UTF-8 byte streams arrive in packets and pass through tokenization before any pixel can be conceived.',
    optimization:
      'Stream semantic HTML early, prioritize above-the-fold landmarks, and avoid blocking script tags in the document head.',
    botanicalAnalogy: 'The seed coat opening to moisture—every structural promise begins with clean syntax.',
  },
  {
    id: 'dom',
    step: '02',
    name: 'DOM',
    thread: 'Main Thread',
    typicalCost: '8–30 ms',
    summary:
      'Tokens assemble into the Document Object Model, forming a living parent-child hierarchy of elements and text nodes.',
    optimization:
      'Keep node depth shallow (< 1,500 total nodes) so traversal, selector matching, and hydration stay effortless.',
    botanicalAnalogy: 'Primary root branching—lean, intentional structure carries nutrients without waste.',
  },
  {
    id: 'cssom',
    step: '03',
    name: 'CSSOM',
    thread: 'Main Thread (Render-Blocking)',
    typicalCost: '10–35 ms',
    summary:
      'Stylesheets cascade into the CSS Object Model. Browsers pause painting until critical rules resolve so content never flashes unstyled.',
    optimization:
      'Inline critical path styles, purge unused selectors, and defer non-critical media queries to prevent render stalls.',
    botanicalAnalogy: 'Vascular architecture—rules determine proportion, tension, and light distribution.',
  },
  {
    id: 'render-tree',
    step: '04',
    name: 'Render Tree',
    thread: 'Main Thread',
    typicalCost: '4–14 ms',
    summary:
      'DOM and CSSOM fuse into only the visible nodes required on screen, omitting hidden elements and non-visual metadata.',
    optimization:
      'Apply content-visibility: auto to off-screen sections so the browser skips styling work until the user scrolls near.',
    botanicalAnalogy: 'Canopy pruning—only living branches reaching sunlight enter the active cycle.',
  },
  {
    id: 'layout',
    step: '05',
    name: 'Layout',
    thread: 'Main Thread (Reflow)',
    typicalCost: '6–28 ms',
    summary:
      'The engine computes exact geometry—widths, baselines, wrapping, and viewport coordinates—for every box in the Render Tree.',
    optimization:
      'Reserve explicit width/height or aspect-ratio attributes on media to eliminate layout shifts and expensive synchronous reflows.',
    botanicalAnalogy: 'Phototropism—every leaf calculates its angle and spacing without crowding its neighbor.',
  },
  {
    id: 'paint',
    step: '06',
    name: 'Paint',
    thread: 'Main Thread & Raster',
    typicalCost: '5–22 ms',
    summary:
      'Vector geometry converts into bitmap paint records: typography glyphs, shadows, borders, gradients, and decoded image surfaces.',
    optimization:
      'Serve AVIF/WebP images at exact display dimensions and isolate complex animated regions onto independent layers.',
    botanicalAnalogy: 'Chlorophyll and texture—surface color, grain, and light absorption come alive.',
  },
  {
    id: 'composite',
    step: '07',
    name: 'Composite',
    thread: 'GPU Compositor Thread',
    typicalCost: '1–3 ms',
    summary:
      'Separate painted layers merge on the GPU in exact stacking order, producing silky 60–120 fps motion without blocking JavaScript.',
    optimization:
      'Animate strictly transform and opacity so motion bypasses Layout and Paint completely on the compositor thread.',
    botanicalAnalogy: 'Atmospheric depth—mist, canopy, and sky resolve effortlessly into one coherent vista.',
  },
];

export interface OptimizationDiscipline {
  id: string;
  index: string;
  title: string;
  lever: string;
  detail: string;
  impactMetric: string;
}

export const OPTIMIZATION_DISCIPLINES: OptimizationDiscipline[] = [
  {
    id: 'html-markup',
    index: '01',
    title: 'HTML Structure & Semantic Markup',
    lever: 'Parser & Accessibility Foundation',
    detail:
      'Clean semantic landmarks (<main>, <article>, <nav>) allow the browser preload scanner to discover critical assets immediately while giving assistive technologies zero-ambiguity navigation.',
    impactMetric: 'Reduces DOM depth by 35–50%',
  },
  {
    id: 'css-rendering',
    index: '02',
    title: 'CSS & Rendering Performance',
    lever: 'Containment & Critical Path',
    detail:
      'Using CSS containment, hardware-friendly transitions, and purged utility layers avoids expensive style recalculations across thousands of nodes.',
    impactMetric: 'Cuts style recalc under 2 ms',
  },
  {
    id: 'js-execution',
    index: '03',
    title: 'JavaScript Execution Discipline',
    lever: 'Main-Thread Stewardship',
    detail:
      'Breaking long tasks (> 50 ms) with scheduler yields, removing unused third-party bundles, and shipping minimal client hydration keeps interactions immediate.',
    impactMetric: 'Eliminates main-thread blocking',
  },
  {
    id: 'image-opt',
    index: '04',
    title: 'Image Optimization & Decoding',
    lever: 'AVIF / WebP & Responsive srcset',
    detail:
      'Modern codecs, intrinsic aspect ratios, fetchpriority="high" on hero media, and async decoding shrink payloads without sacrificing editorial photography richness.',
    impactMetric: '60–75% lighter media payloads',
  },
  {
    id: 'font-opt',
    index: '05',
    title: 'Font Optimization & Subsetting',
    lever: 'WOFF2 & font-display: swap',
    detail:
      'Subsetting glyphs, preloading primary display weights, and calibrating fallback metrics prevent invisible text flashes and layout jolts.',
    impactMetric: 'Near-zero typography CLS',
  },
  {
    id: 'lazy-loading',
    index: '06',
    title: 'Intentional Lazy Loading',
    lever: 'Native loading="lazy" & Intersection',
    detail:
      'Deferring below-the-fold photography, charts, and secondary routes preserves bandwidth and CPU cycles for what sits inside the initial viewport.',
    impactMetric: 'Accelerates initial Paint',
  },
  {
    id: 'code-splitting',
    index: '07',
    title: 'Route & Component Code Splitting',
    lever: 'Dynamic ES Imports',
    detail:
      'Partitioning interactive laboratories, charting libraries, and secondary views into lean chunks ensures visitors download only what the current experience demands.',
    impactMetric: 'Up to 68% smaller entry bundle',
  },
  {
    id: 'browser-rendering',
    index: '08',
    title: 'Browser Rendering Hygiene',
    lever: 'Compositor-Only Motion',
    detail:
      'Avoiding forced synchronous layouts (read-write DOM interleaving) and promoting stable layers maintains consistent 16.6 ms frame budgets.',
    impactMetric: 'Sustained 60–120 fps smoothness',
  },
  {
    id: 'caching-delivery',
    index: '09',
    title: 'Caching & Edge Resource Delivery',
    lever: 'Immutable Assets & Edge PoPs',
    detail:
      'Content-hashed bundles with immutable Cache-Control headers, Brotli compression, and edge-cached HTML bring first bytes within milliseconds of every reader.',
    impactMetric: 'Repeat visits under 120 ms',
  },
];

export interface LabScenario {
  id: 'editorial' | 'commerce' | 'workspace';
  label: string;
  subtitle: string;
  before: {
    lcp: number;
    inp: number;
    cls: number;
    jsBundleKb: number;
    imagePayloadKb: number;
    blockingMs: number;
    bottlenecks: string[];
    waterfall: { phase: string; start: number; duration: number }[];
  };
  after: {
    lcp: number;
    inp: number;
    cls: number;
    jsBundleKb: number;
    imagePayloadKb: number;
    blockingMs: number;
    improvements: string[];
    waterfall: { phase: string; start: number; duration: number }[];
  };
}

export const LAB_SCENARIOS: LabScenario[] = [
  {
    id: 'editorial',
    label: 'Editorial Publication',
    subtitle: 'Long-form photography & interactive visualizations',
    before: {
      lcp: 4.3,
      inp: 340,
      cls: 0.24,
      jsBundleKb: 890,
      imagePayloadKb: 4200,
      blockingMs: 780,
      bottlenecks: [
        'Uncompressed 4.2 MB PNG hero downloaded before CSSOM resolves',
        '890 KB monolithic JS bundle hydrating every static article paragraph',
        'Web fonts loaded synchronously without metric-matched fallbacks',
      ],
      waterfall: [
        { phase: 'HTML & TTFB', start: 0, duration: 420 },
        { phase: 'Render-Blocking CSS', start: 420, duration: 680 },
        { phase: 'Monolith JS Parse', start: 1100, duration: 1350 },
        { phase: 'Unoptimized Hero Media', start: 1400, duration: 2900 },
      ],
    },
    after: {
      lcp: 1.4,
      inp: 68,
      cls: 0.02,
      jsBundleKb: 165,
      imagePayloadKb: 480,
      blockingMs: 45,
      improvements: [
        'Priority-hinted AVIF hero image streamed alongside inline critical CSS',
        'Route-split interactive islands drop main-thread JS parsing by 81%',
        'Intrinsic image dimensions and font-display: swap eliminate visual shift',
      ],
      waterfall: [
        { phase: 'Edge HTML & TTFB', start: 0, duration: 85 },
        { phase: 'Critical Inline CSS', start: 85, duration: 95 },
        { phase: 'Split JS Islands', start: 180, duration: 240 },
        { phase: 'AVIF Priority Hero', start: 140, duration: 1260 },
      ],
    },
  },
  {
    id: 'commerce',
    label: 'Curated Storefront',
    subtitle: 'High-resolution catalog with real-time filtering',
    before: {
      lcp: 3.9,
      inp: 410,
      cls: 0.31,
      jsBundleKb: 1140,
      imagePayloadKb: 5100,
      blockingMs: 920,
      bottlenecks: [
        'Client-side carousel & third-party analytics stall main-thread clicks',
        'Dynamic promotional banner injects above fold, shifting grid by 0.31',
        'All 48 product thumbnails decode eagerly on initial page load',
      ],
      waterfall: [
        { phase: 'HTML & TTFB', start: 0, duration: 390 },
        { phase: 'Third-Party Scripts', start: 390, duration: 940 },
        { phase: 'Hydration Lock', start: 1330, duration: 1180 },
        { phase: 'Eager Gallery Decode', start: 900, duration: 3000 },
      ],
    },
    after: {
      lcp: 1.7,
      inp: 84,
      cls: 0.03,
      jsBundleKb: 210,
      imagePayloadKb: 640,
      blockingMs: 60,
      improvements: [
        'Server-rendered catalog grid renders immediately before light hydration',
        'Reserved slot heights lock CLS to 0.03 across all viewport breakpoints',
        'Lazy-decoded responsive srcset cuts gallery bandwidth by 87%',
      ],
      waterfall: [
        { phase: 'Edge HTML & TTFB', start: 0, duration: 110 },
        { phase: 'Streaming SSR Shell', start: 110, duration: 160 },
        { phase: 'Selective Hydration', start: 270, duration: 310 },
        { phase: 'Viewport Hero Media', start: 180, duration: 1520 },
      ],
    },
  },
  {
    id: 'workspace',
    label: 'Interactive Workspace',
    subtitle: 'Data visualizations, live state & complex controls',
    before: {
      lcp: 3.4,
      inp: 520,
      cls: 0.16,
      jsBundleKb: 1480,
      imagePayloadKb: 1200,
      blockingMs: 1240,
      bottlenecks: [
        'Heavy synchronous chart recalculations freeze UI on every filter change',
        'Unvirtualized 2,000-row DOM tree triggers full-page Layout thrashing',
        'No code splitting between authentication shell and canvas tools',
      ],
      waterfall: [
        { phase: 'HTML & TTFB', start: 0, duration: 310 },
        { phase: '1.48 MB JS Execution', start: 310, duration: 1820 },
        { phase: 'Synchronous Reflow', start: 2130, duration: 690 },
        { phase: 'Chart Paint', start: 2820, duration: 580 },
      ],
    },
    after: {
      lcp: 1.5,
      inp: 72,
      cls: 0.01,
      jsBundleKb: 295,
      imagePayloadKb: 280,
      blockingMs: 55,
      improvements: [
        'Web Worker / deferred transforms keep typing and clicks under 75 ms',
        'Windowed rendering & CSS containment isolate layout recalculations',
        'Preloaded edge shell + dynamic chunk streaming paint workspace fast',
      ],
      waterfall: [
        { phase: 'Edge Shell TTFB', start: 0, duration: 90 },
        { phase: 'Core App Shell', start: 90, duration: 220 },
        { phase: 'Async Data Chunk', start: 310, duration: 480 },
        { phase: 'Composited Paint', start: 790, duration: 710 },
      ],
    },
  },
];

export type NetworkProfile = 'fiber' | '4g' | '3g';

export const NETWORK_MULTIPLIERS: Record<
  NetworkProfile,
  { label: string; latencyFactor: number; bandwidthNote: string }
> = {
  fiber: { label: 'Fiber · 100 Mbps', latencyFactor: 0.85, bandwidthNote: '12 ms RTT' },
  '4g': { label: 'Fast 4G · 12 Mbps', latencyFactor: 1.0, bandwidthNote: '60 ms RTT' },
  '3g': { label: 'Constrained 3G · 1.6 Mbps', latencyFactor: 1.55, bandwidthNote: '240 ms RTT' },
};

export interface EcosystemNode {
  id: string;
  name: string;
  layer: 'interface' | 'build' | 'runtime';
  layerLabel: string;
  role: string;
  performanceLeverage: string;
  connections: string[];
  x: number;
  y: number;
}

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'react',
    name: 'React',
    layer: 'interface',
    layerLabel: 'Interface & Composition',
    role: 'Declarative component tree orchestrating concurrent rendering, transitions, and server-client boundaries.',
    performanceLeverage: 'Concurrent transitions keep UI responsive during heavy updates without dropping input frames.',
    connections: ['nextjs', 'typescript', 'vite', 'tailwind'],
    x: 22,
    y: 26,
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    layer: 'interface',
    layerLabel: 'Interface & Composition',
    role: 'Full-stack React architecture unifying Server Components, streaming SSR, static generation, and automatic code splitting.',
    performanceLeverage: 'Eliminates redundant client JS by rendering static/data shells on the server or edge.',
    connections: ['react', 'edge', 'lighthouse', 'typescript'],
    x: 42,
    y: 18,
  },
  {
    id: 'vue',
    name: 'Vue',
    layer: 'interface',
    layerLabel: 'Interface & Composition',
    role: 'Progressive reactivity engine with fine-grained dependency tracking and compiler-informed template optimizations.',
    performanceLeverage: 'Compiler-hoisted static trees minimize runtime diffing overhead.',
    connections: ['vite', 'typescript', 'tailwind'],
    x: 16,
    y: 52,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    layer: 'interface',
    layerLabel: 'Interface & Composition',
    role: 'Static structural type system catching contract mismatches and null hazards before code ever reaches a browser.',
    performanceLeverage: 'Enables confident refactoring, tree-shakeable ESM modules, and zero-runtime overhead.',
    connections: ['react', 'nextjs', 'vue', 'vite'],
    x: 34,
    y: 44,
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    layer: 'interface',
    layerLabel: 'Interface & Composition',
    role: 'Design-token utility compiler generating strictly the atomic CSS rules actually referenced in markup.',
    performanceLeverage: 'Caps stylesheet growth at a tiny plateau (~8–15 KB gzipped) regardless of app scale.',
    connections: ['react', 'vue', 'vite'],
    x: 24,
    y: 74,
  },
  {
    id: 'vite',
    name: 'Vite',
    layer: 'build',
    layerLabel: 'Build & Verification',
    role: 'Native ESM development server and Rollup/Rolldown production bundler engineered for instant feedback and optimal chunks.',
    performanceLeverage: 'Produces granular tree-shaken bundles, CSS code splitting, and preloaded module graphs.',
    connections: ['react', 'vue', 'typescript', 'tailwind', 'wasm'],
    x: 50,
    y: 48,
  },
  {
    id: 'lighthouse',
    name: 'Lighthouse',
    layer: 'build',
    layerLabel: 'Build & Verification',
    role: 'Automated auditing engine benchmarking Core Web Vitals, accessibility semantics, and best-practice hygiene.',
    performanceLeverage: 'Surfaces render-blocking assets, oversized images, and missing ARIA landmarks in CI pipelines.',
    connections: ['nextjs', 'devtools', 'webpagetest'],
    x: 64,
    y: 22,
  },
  {
    id: 'devtools',
    name: 'Chrome DevTools',
    layer: 'build',
    layerLabel: 'Build & Verification',
    role: 'Frame-by-frame main-thread flame charts, memory heap snapshots, coverage inspectors, and live INP attribution.',
    performanceLeverage: 'Pinpoints exact long tasks, layout thrashing triggers, and unused bytes down to the millisecond.',
    connections: ['lighthouse', 'webpagetest', 'wasm'],
    x: 58,
    y: 72,
  },
  {
    id: 'webpagetest',
    name: 'WebPageTest',
    layer: 'build',
    layerLabel: 'Build & Verification',
    role: 'Real-device synthetic testing across global geographies, packet-loss conditions, and filmstrip visual progress.',
    performanceLeverage: 'Reveals true TTFB, DNS/TLS handshakes, and visual completeness on constrained hardware.',
    connections: ['lighthouse', 'devtools', 'edge'],
    x: 78,
    y: 36,
  },
  {
    id: 'wasm',
    name: 'WebAssembly',
    layer: 'runtime',
    layerLabel: 'Runtime & Delivery',
    role: 'Portable binary instruction format executing Rust, C++, or Go workloads inside the browser at near-native speed.',
    performanceLeverage: 'Unlocks client-side media codecs, CAD geometry, audio synthesis, and local AI inference.',
    connections: ['vite', 'devtools', 'service-workers'],
    x: 70,
    y: 84,
  },
  {
    id: 'service-workers',
    name: 'Service Workers',
    layer: 'runtime',
    layerLabel: 'Runtime & Delivery',
    role: 'Programmable background network proxy intercepting requests for stale-while-revalidate caching and offline resilience.',
    performanceLeverage: 'Turns repeat navigations instantaneous even across intermittent mobile connections.',
    connections: ['edge', 'wasm', 'devtools'],
    x: 86,
    y: 74,
  },
  {
    id: 'edge',
    name: 'Edge Computing',
    layer: 'runtime',
    layerLabel: 'Runtime & Delivery',
    role: 'Globally distributed compute executing routing, personalization, and HTML streaming within kilometers of the user.',
    performanceLeverage: 'Collapses geographic RTT latency and serves personalized pages with static-like speed.',
    connections: ['nextjs', 'webpagetest', 'service-workers'],
    x: 86,
    y: 52,
  },
];

export interface WebEra {
  id: string;
  eraNumber: string;
  title: string;
  years: string;
  tagline: string;
  architecture: string;
  description: string;
  milestone: string;
  imageSrc: string;
  imageAlt: string;
}

export const WEB_ERAS: WebEra[] = [
  {
    id: 'static',
    eraNumber: 'Era 01',
    title: 'Static Web',
    years: '1991 — 2002',
    tagline: 'Hyperlinked documents on warm digital paper.',
    architecture: 'HTML · Basic CSS · Server Files',
    description:
      'Every interaction triggered a complete server round-trip. Pages were tranquil academic documents linked by anchor tags—predictable, fast to parse, yet rigid in presentation.',
    milestone: 'Semantic documents & the CSS box model established universal reach.',
    imageSrc: GENERATED_ASSETS.timelineOrigins,
    imageAlt: 'Sunlit botanical conservatory with warm limestone arches and glass framing',
  },
  {
    id: 'interactive',
    eraNumber: 'Era 02',
    title: 'Interactive Web',
    years: '2003 — 2012',
    tagline: 'Asynchronous data and fluid viewports.',
    architecture: 'JavaScript · AJAX · Responsive Media Queries',
    description:
      'XMLHttpRequest allowed interfaces to update silently without full reloads, while Ethan Marcotte’s responsive grids adapted typography and imagery from desktop monitors to pocket phones.',
    milestone: 'Webpages transformed into dynamic, multi-screen applications.',
    imageSrc: GENERATED_ASSETS.eraInteractive,
    imageAlt: 'Concentric sunlight ripples across spring water inside a tranquil fern conservatory',
  },
  {
    id: 'component',
    eraNumber: 'Era 03',
    title: 'Component Web',
    years: '2013 — 2019',
    tagline: 'Declarative state and modular design systems.',
    architecture: 'React · Vue · Virtual DOM · Design Tokens',
    description:
      'UI became composable functions of state. Teams scaled design systems across thousands of screens—though heavy client-side JS bundles revealed new performance costs.',
    milestone: 'Reusable component trees unified engineering and visual craft.',
    imageSrc: GENERATED_ASSETS.eraComponent,
    imageAlt: 'Pressed botanical leaves arranged inside modular travertine and glass herbarium frames',
  },
  {
    id: 'performance',
    eraNumber: 'Era 04',
    title: 'Performance-First Web',
    years: '2020 — 2024',
    tagline: 'Zero-waste hydration and global edge delivery.',
    architecture: 'SSR · SSG · Streaming · Edge · Core Web Vitals',
    description:
      'Recognizing that every kilobyte carries human attention cost, modern architectures returned rendering to the server and edge—streaming HTML early and hydrating selectively.',
    milestone: 'User-centric metrics (LCP, INP, CLS) became core architectural constraints.',
    imageSrc: GENERATED_ASSETS.eraPerformance,
    imageAlt: 'Fast alpine stream flowing smoothly across dark mossy slate stones in an evergreen forest',
  },
  {
    id: 'intelligent',
    eraNumber: 'Era 05',
    title: 'Intelligent Web',
    years: '2025 — Beyond',
    tagline: 'Adaptive interfaces shaped by context and intent.',
    architecture: 'WebGPU · Local Wasm AI · Multimodal · Adaptive UI',
    description:
      'The browser evolves from a passive document canvas into an intelligent runtime—synthesizing voice, spatial graphics, and intent-aware layouts tailored to each human moment.',
    milestone: 'Interfaces think, adapt, and respect cognitive accessibility by default.',
    imageSrc: GENERATED_ASSETS.eraIntelligent,
    imageAlt: 'Misty evergreen mountain ridges with pale sky blue morning fog and warm horizon light',
  },
];

export interface FutureTopic {
  id: string;
  title: string;
  status: 'existing' | 'prediction';
  statusLabel: string;
  domain: string;
  summary: string;
  evidence: string;
}

export const FUTURE_TOPICS: FutureTopic[] = [
  {
    id: 'wasm-native',
    title: 'WebAssembly Compute',
    status: 'existing',
    statusLabel: 'Established Capability',
    domain: 'Browser Runtime',
    summary:
      'Near-native execution inside the sandbox brings video editing, 3D geometry, and local vector search directly to client devices.',
    evidence: 'Production design tools, audio workstations, and SQL engines already run natively in Wasm.',
  },
  {
    id: 'edge-compute',
    title: 'Edge Computing & Streaming',
    status: 'existing',
    statusLabel: 'Established Capability',
    domain: 'Global Delivery',
    summary:
      'Middleware and server components execute in hundreds of regional points of presence, merging dynamic personalization with sub-50 ms TTFB.',
    evidence: 'Distributed edge runtimes power global storefronts and multi-region editorial networks today.',
  },
  {
    id: 'a11y-first',
    title: 'Accessibility-First Engineering',
    status: 'existing',
    statusLabel: 'Established Capability',
    domain: 'Universal Access',
    summary:
      'Automated contrast verification, reduced-motion tokens, semantic ARIA primitives, and keyboard-first flows treat inclusion as baseline craft.',
    evidence: 'Modern component primitives bake focus management and screen-reader fidelity into core APIs.',
  },
  {
    id: 'realtime-collab',
    title: 'Real-Time Interaction Fabric',
    status: 'existing',
    statusLabel: 'Established Capability',
    domain: 'Synchronized State',
    summary:
      'CRDTs, WebSockets, and optimistic UI reconcile multi-user edits seamlessly across unstable connections.',
    evidence: 'Multiplayer canvases and collaborative documents synchronize globally with local-first latency.',
  },
  {
    id: 'adv-rendering',
    title: 'Fine-Grained & Resumable Rendering',
    status: 'existing',
    statusLabel: 'Established Capability',
    domain: 'Rendering Architecture',
    summary:
      'Signals, islands, and partial hydration eliminate redundant boot work so only interactive leaves execute JavaScript.',
    evidence: 'Resumable frameworks and React Server Components measurably slash main-thread startup cost.',
  },
  {
    id: 'ai-dev',
    title: 'AI-Assisted Frontend Engineering',
    status: 'prediction',
    statusLabel: 'Emerging Horizon',
    domain: 'Workflow Evolution',
    summary:
      'Engineers shift from writing repetitive boilerplate to orchestrating system invariants, accessibility audits, and architectural intent.',
    evidence: 'Expect spec-driven synthesis where engineers curate edge cases, performance budgets, and taste.',
  },
  {
    id: 'adaptive-ui',
    title: 'Adaptive Interfaces',
    status: 'prediction',
    statusLabel: 'Emerging Horizon',
    domain: 'Living Layouts',
    summary:
      'Interfaces dynamically simplify density, typography scale, and control hierarchy based on device battery, ambient light, and user intent.',
    evidence: 'Future stylesheets will negotiate user context as fluidly as responsive media queries handle width.',
  },
  {
    id: 'personalization',
    title: 'Intelligent Personalization',
    status: 'prediction',
    statusLabel: 'Emerging Horizon',
    domain: 'On-Device Context',
    summary:
      'Privacy-preserving local inference adapts navigation paths and summaries on-device without shipping behavioral profiles to remote trackers.',
    evidence: 'WebGPU and quantized browser models enable zero-latency private adaptation.',
  },
  {
    id: 'multimodal',
    title: 'Voice & Multimodal Interfaces',
    status: 'prediction',
    statusLabel: 'Emerging Horizon',
    domain: 'Post-Screen Interaction',
    summary:
      'Spoken dialogue, gesture, and visual canvas work in concert—allowing users to speak a query while directly manipulating visual elements.',
    evidence: 'Low-latency audio streams and browser speech APIs converge into unified conversational surfaces.',
  },
  {
    id: 'design-to-code',
    title: 'Design-to-Code Convergence',
    status: 'prediction',
    statusLabel: 'Emerging Horizon',
    domain: 'Design Systems',
    summary:
      'Token graphs, motion physics, and production components share a single living source of truth, ending handoff translation loss.',
    evidence: 'Design tools and production repositories converge into bidirectional semantic component trees.',
  },
];

export interface SkillDomain {
  id: string;
  title: string;
  pillar: string;
  summary: string;
  coreSkills: { name: string; focus: string }[];
  craftBenchmark: string;
}

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'foundation',
    title: 'Foundation',
    pillar: '01 · Language & Browser Mechanics',
    summary:
      'Deep fluency in how browsers parse documents, style cascades, event loops, and type contracts—the bedrock that outlasts every framework cycle.',
    coreSkills: [
      { name: 'Semantic HTML5', focus: 'Landmark hierarchy, forms, progressive enhancement' },
      { name: 'Modern CSS Architecture', focus: 'Grid, subgrid, container queries, cascade layers' },
      { name: 'JavaScript Runtime', focus: 'Event loop, microtasks, closures, Web APIs' },
      { name: 'TypeScript', focus: 'Discriminated unions, generics, strict API contracts' },
    ],
    craftBenchmark: 'Can build resilient, accessible experiences cleanly even before adding a framework.',
  },
  {
    id: 'engineering',
    title: 'Engineering',
    pillar: '02 · Systems & Composition',
    summary:
      'Structuring scalable component architectures, predictable state boundaries, and server-client rendering topologies.',
    coreSkills: [
      { name: 'React & Server Components', focus: 'Concurrent UI, streaming boundaries, composition' },
      { name: 'Next.js & Meta-Frameworks', focus: 'Hybrid SSR/SSG routing, caching semantics' },
      { name: 'State Architecture', focus: 'Server cache separation, URL state, finite state machines' },
      { name: 'Testing & Modularity', focus: 'Component contracts, integration flows, CI verification' },
    ],
    craftBenchmark: 'Designs systems where features stay fast and maintainable across years of iteration.',
  },
  {
    id: 'performance',
    title: 'Performance',
    pillar: '03 · Latency & Rendering Stewardship',
    summary:
      'Treating responsiveness and loading speed as primary user experience metrics measured against real hardware constraints.',
    coreSkills: [
      { name: 'Core Web Vitals', focus: 'LCP, INP, and CLS diagnosis and budget governance' },
      { name: 'Flame-Chart Profiling', focus: 'Long-task decomposition, heap allocation audits' },
      { name: 'Rendering Pipeline', focus: 'Reflow avoidance, compositor layers, CSS containment' },
      { name: 'Asset & Network Strategy', focus: 'Code splitting, preloading, edge cache headers' },
    ],
    craftBenchmark: 'Sustains sub-200 ms interaction latency even on mid-tier mobile devices.',
  },
  {
    id: 'emerging',
    title: 'Emerging',
    pillar: '04 · Next-Horizon Runtimes',
    summary:
      'Expanding what the browser can compute locally and globally through distributed edge execution, binary modules, and intelligent orchestration.',
    coreSkills: [
      { name: 'AI Workflow Integration', focus: 'Streaming UI, structured tool outputs, latency masking' },
      { name: 'WebAssembly & Workers', focus: 'Off-main-thread compute, Rust/C++ browser modules' },
      { name: 'Edge Computing', focus: 'Geo-distributed personalization, streaming middleware' },
      { name: 'Local-First & WebGPU', focus: 'IndexedDB sync engines, hardware-accelerated shaders' },
    ],
    craftBenchmark: 'Bridges browser standards with edge compute and intelligent adaptive surfaces.',
  },
  {
    id: 'design',
    title: 'Design',
    pillar: '05 · Human Craft & Inclusion',
    summary:
      'Translating visual intention, typographic rhythm, and tactile motion into interfaces that feel serene and usable for everyone.',
    coreSkills: [
      { name: 'Accessibility (WCAG AA/AAA)', focus: 'Keyboard choreography, screen-reader semantics, contrast' },
      { name: 'Interaction & Motion Design', focus: 'Spring physics, reduced-motion fallbacks, spatial cues' },
      { name: 'Typographic Systems', focus: 'Fluid scales, reading measure, optical hierarchy' },
      { name: 'Design Systems', focus: 'Token architecture, accessible component primitives' },
    ],
    craftBenchmark: 'Crafts interfaces where engineering rigor and editorial beauty are indistinguishable.',
  },
];
