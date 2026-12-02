#!/usr/bin/env node
/**
 * Generates handcrafted Editorial Engineering SVG visual assets (Dark + Light mode):
 *  - assets/hero-dark.svg & assets/hero-light.svg (900x240)
 *  - assets/card-snappystrip-{dark,light}.svg (436x148)
 *  - assets/card-glassfit-{dark,light}.svg (436x148)
 *  - assets/card-aniverse-{dark,light}.svg (436x148)
 *  - assets/card-pupifinder-{dark,light}.svg (436x148)
 */

import fs from "node:fs";
import path from "node:path";

const ASSETS_DIR = path.resolve(process.cwd(), "assets");
fs.mkdirSync(ASSETS_DIR, { recursive: true });

function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const THEMES = {
  dark: {
    canvas: "#0D1117",
    surface: "#131922",
    surface2: "#18202B",
    border: "#232B36",
    borderStrong: "#303B4A",
    grid: "#1A222D",
    ink: "#F1F5F9",
    inkMuted: "#94A3B8",
    inkSubtle: "#64748B",
    cobalt: "#3B82F6",
    cobaltSoft: "#172554",
    cobaltBorder: "#1D4ED8",
    emerald: "#10B981",
    emeraldSoft: "#052E24",
    emeraldBorder: "#047857",
    amber: "#F59E0B",
  },
  light: {
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    surface2: "#F1F5F9",
    border: "#E2E8F0",
    borderStrong: "#CBD5E1",
    grid: "#EEF2F6",
    ink: "#0F172A",
    inkMuted: "#475569",
    inkSubtle: "#64748B",
    cobalt: "#2563EB",
    cobaltSoft: "#EFF6FF",
    cobaltBorder: "#BFDBFE",
    emerald: "#059669",
    emeraldSoft: "#ECFDF5",
    emeraldBorder: "#A7F3D0",
    amber: "#D97706",
  },
};

function renderHero(mode) {
  const t = THEMES[mode];
  // Subtle blueprint coordinate grid on right panel (x: 590..899)
  const vLines = [];
  for (let x = 600; x <= 880; x += 28) {
    vLines.push(`<line x1="${x}" y1="1" x2="${x}" y2="239" stroke="${t.grid}" stroke-width="1" />`);
  }
  const hLines = [];
  for (let y = 28; y <= 220; y += 28) {
    hLines.push(`<line x1="590" y1="${y}" x2="899" y2="${y}" stroke="${t.grid}" stroke-width="1" />`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="240" viewBox="0 0 900 240" role="img" aria-label="Reynard John Rabanal — Full-Stack Software Engineer and AI Product Engineer">
  <defs>
    <clipPath id="heroClip-${mode}">
      <rect x="0.5" y="0.5" width="899" height="239" rx="12" />
    </clipPath>
  </defs>
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }
    .dot-pulse { animation: pulse 2.6s ease-in-out infinite; }
  </style>

  <g clip-path="url(#heroClip-${mode})">
    <!-- Base card -->
    <rect x="0" y="0" width="900" height="240" fill="${t.surface}" />

    <!-- Right-side architectural blueprint panel -->
    <rect x="590" y="0" width="310" height="240" fill="${t.canvas}" />
    ${vLines.join("\n    ")}
    ${hLines.join("\n    ")}
    <line x1="590" y1="0" x2="590" y2="240" stroke="${t.border}" stroke-width="1" />

    <!-- Left column: Editorial Identity -->
    <!-- Availability status pill -->
    <rect x="36" y="28" width="234" height="26" rx="13" fill="${t.emeraldSoft}" stroke="${t.emeraldBorder}" stroke-width="1" />
    <circle cx="51" cy="41" r="3.8" fill="${t.emerald}" class="dot-pulse" />
    <text x="63" y="45" class="mono" font-size="10.8" font-weight="600" fill="${t.emerald}">AVAILABLE · REMOTE &amp; FREELANCE</text>

    <!-- Name -->
    <text x="36" y="100" class="sans" font-size="34" font-weight="700" fill="${t.ink}" letter-spacing="-0.03em">Reynard John Rabanal</text>

    <!-- Primary role -->
    <text x="36" y="129" class="sans" font-size="16" font-weight="600" fill="${t.cobalt}" letter-spacing="-0.01em">Full-Stack Software Engineer · AI Product Engineer</text>

    <!-- Crisp 2-line human summary -->
    <text x="36" y="162" class="sans" font-size="13.5" fill="${t.inkMuted}">Building production web apps, Gemini/CV pipelines, and desktop tools.</text>
    <text x="36" y="182" class="sans" font-size="13.5" fill="${t.inkMuted}">Manila (UTC+8) · BSIT @ PUP · Frontend Contributor @ GDG-PUP</text>

    <!-- Bottom metadata bar -->
    <text x="36" y="214" class="mono" font-size="11" fill="${t.inkSubtle}">reynard-dev.vercel.app  ·  snappystrip.app  ·  reynard.john.rabanal@gmail.com</text>

    <!-- Right panel: Verified Engineering Telemetry Card -->
    <rect x="614" y="22" width="262" height="196" rx="10" fill="${t.surface}" stroke="${t.border}" stroke-width="1" />

    <!-- Card header -->
    <text x="632" y="46" class="mono" font-size="10.5" font-weight="600" fill="${t.inkSubtle}">SHIPPED SIGNALS</text>
    <circle cx="858" cy="42" r="3" fill="${t.cobalt}" />
    <line x1="632" y1="58" x2="860" y2="58" stroke="${t.border}" stroke-width="1" />

    <!-- Row 1: SnappyStrip organic search -->
    <text x="632" y="84" class="sans" font-size="12" font-weight="600" fill="${t.ink}">SnappyStrip (Prod)</text>
    <text x="860" y="84" text-anchor="end" class="mono" font-size="12" font-weight="700" fill="${t.emerald}">368 clicks</text>
    <text x="632" y="100" class="mono" font-size="10.5" fill="${t.inkMuted}">468 Google impressions · week 1 SEO</text>

    <line x1="632" y1="113" x2="860" y2="113" stroke="${t.border}" stroke-width="1" />

    <!-- Row 2: GitHub output -->
    <text x="632" y="137" class="sans" font-size="12" font-weight="600" fill="${t.ink}">GitHub Velocity</text>
    <text x="860" y="137" text-anchor="end" class="mono" font-size="12" font-weight="700" fill="${t.cobalt}">928 / yr</text>
    <text x="632" y="153" class="mono" font-size="10.5" fill="${t.inkMuted}">161 active days · Next.js / TS / Python</text>

    <line x1="632" y1="166" x2="860" y2="166" stroke="${t.border}" stroke-width="1" />

    <!-- Row 3: Academic -->
    <text x="632" y="189" class="sans" font-size="12" font-weight="600" fill="${t.ink}">PUP Manila · BSIT</text>
    <text x="860" y="189" text-anchor="end" class="mono" font-size="12" font-weight="700" fill="${t.ink}">1.18 GWA</text>
    <text x="632" y="205" class="mono" font-size="10.5" fill="${t.inkMuted}">President's Lister · 2023–2026</text>
  </g>

  <!-- Crisp outer border -->
  <rect x="0.5" y="0.5" width="899" height="239" rx="12" fill="none" stroke="${t.border}" stroke-width="1" />
</svg>
`;
}

/**
 * Generates clean 436x140 geometric schematic card banners for the 2x2 Featured Work showcase.
 * Each card displays a crisp live/status badge, title, and a bespoke architectural flow diagram
 * (honest geometry, zero amateur clip-art).
 */
function renderProjectCard(mode, cfg) {
  const t = THEMES[mode];
  const badgeBg = cfg.statusTone === "emerald" ? t.emeraldSoft : t.cobaltSoft;
  const badgeBorder = cfg.statusTone === "emerald" ? t.emeraldBorder : t.cobaltBorder;
  const badgeInk = cfg.statusTone === "emerald" ? t.emerald : t.cobalt;

  // Build 3-stage pipeline schematic (Input -> Core -> Output)
  const nodes = cfg.pipeline;
  const boxW = 114;
  const boxH = 38;
  const y = 78;
  const xs = [20, 161, 302];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="436" height="140" viewBox="0 0 436 140" role="img" aria-label="${esc(cfg.title)} — ${esc(cfg.subtitle)}">
  <style>
    .sans { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; }
  </style>

  <!-- Outer card -->
  <rect x="0.5" y="0.5" width="435" height="139" rx="10" fill="${t.surface}" stroke="${t.border}" />

  <!-- Top header row -->
  <text x="20" y="34" class="sans" font-size="16" font-weight="700" fill="${t.ink}" letter-spacing="-0.02em">${esc(cfg.title)}</text>
  <text x="20" y="53" class="sans" font-size="12" fill="${t.inkMuted}">${esc(cfg.subtitle)}</text>

  <!-- Status pill (top-right) -->
  <rect x="${416 - cfg.badgeW}" y="18" width="${cfg.badgeW}" height="22" rx="11" fill="${badgeBg}" stroke="${badgeBorder}" stroke-width="1" />
  <circle cx="${416 - cfg.badgeW + 12}" cy="29" r="3" fill="${badgeInk}" />
  <text x="${416 - cfg.badgeW + 21}" y="32.5" class="mono" font-size="10" font-weight="600" fill="${badgeInk}">${esc(cfg.status)}</text>

  <!-- Connecting flow arrows -->
  <line x1="${xs[0] + boxW}" y1="${y + boxH / 2}" x2="${xs[1] - 4}" y2="${y + boxH / 2}" stroke="${t.borderStrong}" stroke-width="1.5" />
  <polygon points="${xs[1] - 1},${y + boxH / 2} ${xs[1] - 7},${y + boxH / 2 - 3.5} ${xs[1] - 7},${y + boxH / 2 + 3.5}" fill="${t.cobalt}" />

  <line x1="${xs[1] + boxW}" y1="${y + boxH / 2}" x2="${xs[2] - 4}" y2="${y + boxH / 2}" stroke="${t.borderStrong}" stroke-width="1.5" />
  <polygon points="${xs[2] - 1},${y + boxH / 2} ${xs[2] - 7},${y + boxH / 2 - 3.5} ${xs[2] - 7},${y + boxH / 2 + 3.5}" fill="${t.cobalt}" />

  <!-- Pipeline nodes -->
  ${nodes
    .map((n, i) => {
      const isCenter = i === 1;
      const fill = isCenter ? t.cobaltSoft : t.canvas;
      const stroke = isCenter ? t.cobaltBorder : t.border;
      const titleColor = isCenter ? t.cobalt : t.ink;
      return `
  <rect x="${xs[i]}" y="${y}" width="${boxW}" height="${boxH}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1" />
  <text x="${xs[i] + boxW / 2}" y="${y + 16}" text-anchor="middle" class="sans" font-size="11" font-weight="600" fill="${titleColor}">${esc(n.top)}</text>
  <text x="${xs[i] + boxW / 2}" y="${y + 30}" text-anchor="middle" class="mono" font-size="9.5" fill="${t.inkMuted}">${esc(n.sub)}</text>`;
    })
    .join("")}
</svg>
`;
}

const CARDS = [
  {
    file: "card-snappystrip",
    title: "SnappyStrip",
    subtitle: "Web & Offline Venue Photobooth Platform",
    status: "LIVE IN PROD",
    statusTone: "emerald",
    badgeW: 102,
    pipeline: [
      { top: "Web / Electron", sub: "Next.js · Camera" },
      { top: "Supabase RLS", sub: "Auth · Strip API" },
      { top: "Cloudflare R2", sub: "QR · Email · DMG" },
    ],
  },
  {
    file: "card-glassfit",
    title: "GlassFit",
    subtitle: "AI Room Compositing & CV Visualizer",
    status: "ACTIVE BUILD",
    statusTone: "cobalt",
    badgeW: 104,
    pipeline: [
      { top: "FastAPI CV", sub: "OpenCV · YOLOv8" },
      { top: "Light & Mask", sub: "Ambient Relight" },
      { top: "Three.js UI", sub: "Next.js · Export" },
    ],
  },
  {
    file: "card-aniverse",
    title: "Aniverse Nexus",
    subtitle: "Web3 Trading Card Game & Battle Engine",
    status: "TEAM LEAD",
    statusTone: "cobalt",
    badgeW: 88,
    pipeline: [
      { top: "Solidity EVM", sub: "Polkadot AssetHub" },
      { top: "Gacha & Deck", sub: "48 Cards · ERC" },
      { top: "Battle Engine", sub: "Next.js · ethers" },
    ],
  },
  {
    file: "card-pupifinder",
    title: "PUP-iFinder",
    subtitle: "AI Document Extraction & Campus Matching",
    status: "BACKEND LEAD",
    statusTone: "cobalt",
    badgeW: 106,
    pipeline: [
      { top: "COR PDF Upload", sub: "pdfjs · Irregulars" },
      { top: "Gemini JSON", sub: "Strict Schema" },
      { top: "MySQL ERD", sub: "Validated Upsert" },
    ],
  },
];

for (const mode of ["dark", "light"]) {
  fs.writeFileSync(path.join(ASSETS_DIR, `hero-${mode}.svg`), renderHero(mode), "utf8");
  for (const card of CARDS) {
    fs.writeFileSync(
      path.join(ASSETS_DIR, `${card.file}-${mode}.svg`),
      renderProjectCard(mode, card),
      "utf8"
    );
  }
}

console.log("Generated Editorial Engineering hero & 4 project cards (dark + light).");
