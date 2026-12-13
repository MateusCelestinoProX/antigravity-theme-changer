const fs = require("fs");
const path = require("path");
const { discoverDevToolsPages, selectPageTargets, injectIntoTargets } = require("./cdp_helper");

const FONTS = {
  jetbrains: {
    name: "JetBrains Mono",
    author: "JetBrains",
    badge: "LIGADURAS",
    importUrl: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300..800;1,300..800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
    uiFont: "'JetBrains Mono', monospace",
    sansFont: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'JetBrains Mono', monospace",
    ligatures: true
  },
  fira: {
    name: "Fira Code",
    author: "Nikita Prokopov",
    badge: "CLÁSSICA",
    importUrl: "https://fonts.googleapis.com/css2?family=Fira+Code:wght@300..700&family=Inter:wght@400;500;600;700&display=swap",
    uiFont: "'Fira Code', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Fira Code', monospace",
    ligatures: true
  },
  cascadia: {
    name: "Cascadia Code",
    author: "Microsoft",
    badge: "MODERNA",
    importUrl: "https://fonts.googleapis.com/css2?family=Cascadia+Code:ital,wght@0,300..700;1,300..700&family=Inter:wght@400;500;600&display=swap",
    uiFont: "'Cascadia Code', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Cascadia Code', monospace",
    ligatures: true
  },
  victor: {
    name: "Victor Mono",
    author: "Ruben L. Blom",
    badge: "CURSIVA & LIGS",
    importUrl: "https://fonts.googleapis.com/css2?family=Victor+Mono:ital,wght@0,400..700;1,400..700&family=Plus+Jakarta+Sans:wght@400;600&display=swap",
    uiFont: "'Victor Mono', monospace",
    sansFont: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Victor Mono', monospace",
    ligatures: true
  },
  source: {
    name: "Source Code Pro",
    author: "Adobe",
    badge: "ALTA CLAREZA",
    importUrl: "https://fonts.googleapis.com/css2?family=Source+Code+Pro:ital,wght@0,300..800;1,300..800&family=Inter:wght@400;600&display=swap",
    uiFont: "'Source Code Pro', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Source Code Pro', monospace",
    ligatures: false
  },
  inconsolata: {
    name: "Inconsolata",
    author: "Raph Levien",
    badge: "CONDENSADA",
    importUrl: "https://fonts.googleapis.com/css2?family=Inconsolata:wght@300..800&family=Inter:wght@400;600&display=swap",
    uiFont: "'Inconsolata', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Inconsolata', monospace",
    ligatures: false
  },
  hack: {
    name: "Hack Font",
    author: "Source Foundry",
    badge: "DEV WORKHORSE",
    importUrl: "https://cdnjs.cloudflare.com/ajax/libs/hack-font/3.3.0/web/hack.min.css",
    uiFont: "'Hack', monospace",
    sansFont: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    codeFont: "'Hack', monospace",
    ligatures: false
  },
  ubuntu: {
    name: "Ubuntu Mono",
    author: "Canonical",
    badge: "LINUX VIBE",
    importUrl: "https://fonts.googleapis.com/css2?family=Ubuntu+Mono:ital,wght@0,400;0,700;1,400;1,700&family=Inter:wght@400;600&display=swap",
    uiFont: "'Ubuntu Mono', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Ubuntu Mono', monospace",
    ligatures: false
  },
  space: {
    name: "Space Mono",
    author: "Colophon / Google",
    badge: "CYBERPUNK",
    importUrl: "https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400;1,700&display=swap",
    uiFont: "'Space Mono', monospace",
    sansFont: "'Space Mono', monospace",
    codeFont: "'Space Mono', monospace",
    ligatures: false
  },
  geist: {
    name: "Geist Mono",
    author: "Vercel",
    badge: "MINIMAL",
    importUrl: "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@300..800&family=Geist:wght@400;600&display=swap",
    uiFont: "'Geist Mono', monospace",
    sansFont: "'Geist', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'Geist Mono', monospace",
    ligatures: true
  },
  ibm: {
    name: "IBM Plex Mono",
    author: "IBM Design",
    badge: "RETRO INDUSTRIAL",
    importUrl: "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Inter:wght@400;600&display=swap",
    uiFont: "'IBM Plex Mono', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'IBM Plex Mono', monospace",
    ligatures: false
  },
  dm: {
    name: "DM Mono",
    author: "Colophon / Google",
    badge: "GEOMÉTRICA",
    importUrl: "https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300..500;1,300..500&family=Inter:wght@400;600&display=swap",
    uiFont: "'DM Mono', monospace",
    sansFont: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    codeFont: "'DM Mono', monospace",
    ligatures: false
  },
  system: {
    name: "System Default (SF Pro / Apple)",
    author: "Apple macOS",
    badge: "NATIVO",
    importUrl: null,
    uiFont: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    sansFont: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    codeFont: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    ligatures: false
  }
};

const THEMES_CSS = {
  // === CATEGORIA 1: FULL MONOCROMÁTICO (CYBERPUNK / HIGH CONTRAST) ===
  green: {
    name: "Matrix Phosphor Green",
    category: "full",
    bg: "#050B05",
    fg: "#00FF41",
    primary: "#00FF41",
    primaryFg: "#000000",
    sidebar: "#081208",
    card: "#0A170A",
    border: "rgba(0, 255, 65, 0.35)",
    tint: "#00FF41"
  },
  red: {
    name: "Glowing Neon Red",
    category: "full",
    bg: "#0A0002",
    fg: "#FF2A55",
    primary: "#FF003C",
    primaryFg: "#FFFFFF",
    sidebar: "#140105",
    card: "#1B0207",
    border: "rgba(255, 0, 60, 0.35)",
    tint: "#FF003C"
  },
  cyan: {
    name: "Full Tron Electric Cyan",
    category: "full",
    bg: "#020B0E",
    fg: "#00F0FF",
    primary: "#00F0FF",
    primaryFg: "#020B0E",
    sidebar: "#04141A",
    card: "#061A22",
    border: "rgba(0, 240, 255, 0.35)",
    tint: "#00F0FF"
  },
  yellow: {
    name: "Full Acid Cyber Yellow",
    category: "full",
    bg: "#0D0C02",
    fg: "#FFE600",
    primary: "#FFE600",
    primaryFg: "#0D0C02",
    sidebar: "#171504",
    card: "#1F1C05",
    border: "rgba(255, 230, 0, 0.35)",
    tint: "#FFE600"
  },
  magenta: {
    name: "Full Synthwave Magenta",
    category: "full",
    bg: "#0F020B",
    fg: "#FF007F",
    primary: "#FF007F",
    primaryFg: "#FFFFFF",
    sidebar: "#190412",
    card: "#220519",
    border: "rgba(255, 0, 127, 0.35)",
    tint: "#FF007F"
  },
  monochrome: {
    name: "Full OLED Pure Mono",
    category: "full",
    bg: "#000000",
    fg: "#FFFFFF",
    primary: "#FFFFFF",
    primaryFg: "#000000",
    sidebar: "#0D0D0D",
    card: "#141414",
    border: "rgba(255, 255, 255, 0.35)",
    tint: "#FFFFFF"
  },
  orange: {
    name: "Full Hyper Plasma Orange",
    category: "full",
    bg: "#0E0500",
    fg: "#FF7A1A",
    primary: "#FF5E00",
    primaryFg: "#000000",
    sidebar: "#180900",
    card: "#210D00",
    border: "rgba(255, 94, 0, 0.35)",
    tint: "#FF5E00"
  },
  violet: {
    name: "Full Quantum Neon Violet",
    category: "full",
    bg: "#080210",
    fg: "#C76BFF",
    primary: "#B026FF",
    primaryFg: "#FFFFFF",
    sidebar: "#110421",
    card: "#18062E",
    border: "rgba(176, 38, 255, 0.35)",
    tint: "#B026FF"
  },
  lime: {
    name: "Full Biohazard Acid Lime",
    category: "full",
    bg: "#060B00",
    fg: "#B4FF00",
    primary: "#B4FF00",
    primaryFg: "#000000",
    sidebar: "#0C1500",
    card: "#122000",
    border: "rgba(180, 255, 0, 0.35)",
    tint: "#B4FF00"
  },

  // === CATEGORIA 2: MODO ESCURO (DARK COM FILTRO TINTED AVELUDADO) ===
  cappuccino: {
    name: "Dark Cappuccino",
    category: "dark",
    bg: "#181311",
    fg: "#EDE0D4",
    primary: "#D4A373",
    primaryFg: "#181311",
    sidebar: "#15100E",
    card: "#221B17",
    border: "rgba(212, 163, 115, 0.32)",
    tint: "#D4A373"
  },
  wine: {
    name: "Dark Avermelhado Velvet",
    category: "dark",
    bg: "#120608",
    fg: "#FCE7EA",
    primary: "#E63946",
    primaryFg: "#FFFFFF",
    sidebar: "#0F0406",
    card: "#1C0A0E",
    border: "rgba(230, 57, 70, 0.32)",
    tint: "#E63946"
  },
  midnight: {
    name: "Midnight Sapphire Blue",
    category: "dark",
    bg: "#090D16",
    fg: "#E0F2FE",
    primary: "#38BDF8",
    primaryFg: "#090D16",
    sidebar: "#070B13",
    card: "#111827",
    border: "rgba(56, 189, 248, 0.32)",
    tint: "#38BDF8"
  },
  dracula: {
    name: "Cyber Amethyst Twilight",
    category: "dark",
    bg: "#120D1C",
    fg: "#F3E8FF",
    primary: "#BD93F9",
    primaryFg: "#120D1C",
    sidebar: "#0E0A16",
    card: "#191227",
    border: "rgba(189, 147, 249, 0.32)",
    tint: "#BD93F9"
  },
  amber: {
    name: "Amber Warm Dusk",
    category: "dark",
    bg: "#14110A",
    fg: "#FEF3C7",
    primary: "#F59E0B",
    primaryFg: "#14110A",
    sidebar: "#100D07",
    card: "#1D190E",
    border: "rgba(245, 158, 11, 0.32)",
    tint: "#F59E0B"
  },
  "dark-emerald": {
    name: "Forest Emerald Night",
    category: "dark",
    bg: "#06120B",
    fg: "#D1FAE5",
    primary: "#10B981",
    primaryFg: "#06120B",
    sidebar: "#040E08",
    card: "#0B1D12",
    border: "rgba(16, 185, 129, 0.32)",
    tint: "#10B981"
  },
  nordic: {
    name: "Nordic Arctic Slate",
    category: "dark",
    bg: "#0B1117",
    fg: "#E2E8F0",
    primary: "#38BDF8",
    primaryFg: "#0B1117",
    sidebar: "#080E13",
    card: "#111A23",
    border: "rgba(56, 189, 248, 0.32)",
    tint: "#38BDF8"
  },
  tokyo: {
    name: "Tokyo Sunset Coral",
    category: "dark",
    bg: "#130D14",
    fg: "#FFE4E6",
    primary: "#FB7185",
    primaryFg: "#130D14",
    sidebar: "#0F0910",
    card: "#1D141F",
    border: "rgba(251, 113, 133, 0.32)",
    tint: "#FB7185"
  },
  "dark-matcha": {
    name: "Dark Matcha Obsidian",
    category: "dark",
    bg: "#0C100B",
    fg: "#F0FDF4",
    primary: "#84CC16",
    primaryFg: "#0C100B",
    sidebar: "#090C08",
    card: "#141B12",
    border: "rgba(132, 204, 22, 0.32)",
    tint: "#84CC16"
  },
  "dark-copper": {
    name: "Dark Basalt Copper",
    category: "dark",
    bg: "#120E0A",
    fg: "#FFF7ED",
    primary: "#FB923C",
    primaryFg: "#120E0A",
    sidebar: "#0E0B07",
    card: "#1D1610",
    border: "rgba(251, 146, 60, 0.32)",
    tint: "#FB923C"
  },
  "dark-ultraviolet": {
    name: "Dark Cosmic Ultraviolet",
    category: "dark",
    bg: "#080616",
    fg: "#EEF2FF",
    primary: "#818CF8",
    primaryFg: "#080616",
    sidebar: "#060411",
    card: "#110D27",
    border: "rgba(129, 140, 248, 0.32)",
    tint: "#818CF8"
  },
  "dark-teal": {
    name: "Deep Abyssal Teal",
    category: "dark",
    bg: "#041114",
    fg: "#D6FFF9",
    primary: "#00E5CC",
    primaryFg: "#041114",
    sidebar: "#030D10",
    card: "#081C21",
    border: "rgba(0, 229, 204, 0.32)",
    tint: "#00E5CC"
  },
  "dark-gold": {
    name: "Obsidian Champagne Gold",
    category: "dark",
    bg: "#0D0C10",
    fg: "#FFF8E1",
    primary: "#FFD166",
    primaryFg: "#0D0C10",
    sidebar: "#0A090D",
    card: "#16141C",
    border: "rgba(255, 209, 102, 0.32)",
    tint: "#FFD166"
  },
  "dark-magenta": {
    name: "Velvet Neon Orchid",
    category: "dark",
    bg: "#140916",
    fg: "#FCE7F3",
    primary: "#F43F9E",
    primaryFg: "#FFFFFF",
    sidebar: "#0F0611",
    card: "#1E0E21",
    border: "rgba(244, 63, 158, 0.32)",
    tint: "#F43F9E"
  },
  "dark-cobalt": {
    name: "Deep Cobalt Electric",
    category: "dark",
    bg: "#060A18",
    fg: "#E6EEFF",
    primary: "#4D8BFF",
    primaryFg: "#060A18",
    sidebar: "#040712",
    card: "#0C132B",
    border: "rgba(77, 139, 255, 0.32)",
    tint: "#4D8BFF"
  },

  // === CATEGORIA 3: MODO CLARO (LIGHT LUMINARY ULTRA-SATURADO & BRILHANTE) ===
  "light-emerald": {
    name: "Light Emerald",
    category: "light",
    bg: "#DAFFEB",
    fg: "#023822",
    primary: "#00D678",
    primaryFg: "#FFFFFF",
    sidebar: "#C9FCE0",
    card: "#FFFFFF",
    border: "rgba(0, 214, 120, 0.38)",
    tint: "#00D678"
  },
  "light-sapphire": {
    name: "Light Sapphire",
    category: "light",
    bg: "#DFF1FF",
    fg: "#06203B",
    primary: "#009EFF",
    primaryFg: "#FFFFFF",
    sidebar: "#CCE7FF",
    card: "#FFFFFF",
    border: "rgba(0, 158, 255, 0.38)",
    tint: "#009EFF"
  },
  "light-ruby": {
    name: "Light Ruby",
    category: "light",
    bg: "#FFE4E8",
    fg: "#2E0610",
    primary: "#FF1748",
    primaryFg: "#FFFFFF",
    sidebar: "#FFD1D9",
    card: "#FFFFFF",
    border: "rgba(255, 23, 72, 0.38)",
    tint: "#FF1748"
  },
  "light-lavender": {
    name: "Light Lavender",
    category: "light",
    bg: "#F1E5FF",
    fg: "#1E094D",
    primary: "#994DFF",
    primaryFg: "#FFFFFF",
    sidebar: "#E5D1FF",
    card: "#FFFFFF",
    border: "rgba(153, 77, 255, 0.38)",
    tint: "#994DFF"
  },
  "light-amber": {
    name: "Light Amber Sunburst",
    category: "light",
    bg: "#FFF3D8",
    fg: "#2B1700",
    primary: "#FF9D00",
    primaryFg: "#1C0F00",
    sidebar: "#FFE8B8",
    card: "#FFFFFF",
    border: "rgba(255, 157, 0, 0.40)",
    tint: "#FF9D00"
  },
  "light-latte": {
    name: "Light Coffee Latte",
    category: "light",
    bg: "#FDEDDE",
    fg: "#2B160A",
    primary: "#F06414",
    primaryFg: "#FFFFFF",
    sidebar: "#F9DEC5",
    card: "#FFFFFF",
    border: "rgba(240, 100, 20, 0.36)",
    tint: "#F06414"
  },
  "light-rose": {
    name: "Light Rosé Wine",
    category: "light",
    bg: "#FFE4EF",
    fg: "#300616",
    primary: "#FF1F75",
    primaryFg: "#FFFFFF",
    sidebar: "#FFD0E3",
    card: "#FFFFFF",
    border: "rgba(255, 31, 117, 0.38)",
    tint: "#FF1F75"
  },
  "light-teal": {
    name: "Light Ocean Teal",
    category: "light",
    bg: "#D9FFFA",
    fg: "#022E2B",
    primary: "#00CFBD",
    primaryFg: "#FFFFFF",
    sidebar: "#C2FCF4",
    card: "#FFFFFF",
    border: "rgba(0, 207, 189, 0.38)",
    tint: "#00CFBD"
  },
  "light-coral": {
    name: "Light Coral Peach",
    category: "light",
    bg: "#FFE9E0",
    fg: "#2E1006",
    primary: "#FF5924",
    primaryFg: "#FFFFFF",
    sidebar: "#FFD8C9",
    card: "#FFFFFF",
    border: "rgba(255, 89, 36, 0.38)",
    tint: "#FF5924"
  },
  "light-indigo": {
    name: "Light Electric Indigo",
    category: "light",
    bg: "#E5E7FF",
    fg: "#0A0F47",
    primary: "#5959FF",
    primaryFg: "#FFFFFF",
    sidebar: "#D4D7FF",
    card: "#FFFFFF",
    border: "rgba(89, 89, 255, 0.38)",
    tint: "#5959FF"
  },
  white: {
    name: "Pure Clean White",
    category: "light",
    bg: "#FFFFFF",
    fg: "#0F172A",
    primary: "#0F172A",
    primaryFg: "#FFFFFF",
    sidebar: "#F8FAFC",
    card: "#FFFFFF",
    border: "rgba(15, 23, 42, 0.22)",
    tint: "#0F172A"
  },
  "light-pistachio": {
    name: "Light Pistachio Gelato",
    category: "light",
    bg: "#EFFFD9",
    fg: "#152E00",
    primary: "#7DE600",
    primaryFg: "#122400",
    sidebar: "#E1FCBD",
    card: "#FFFFFF",
    border: "rgba(125, 230, 0, 0.39)",
    tint: "#7DE600"
  },
  "light-terracotta": {
    name: "Light Tuscan Terracotta",
    category: "light",
    bg: "#FEE9DF",
    fg: "#2E1106",
    primary: "#FF571A",
    primaryFg: "#FFFFFF",
    sidebar: "#FCD8C7",
    card: "#FFFFFF",
    border: "rgba(255, 87, 26, 0.38)",
    tint: "#FF571A"
  },
  "light-azure": {
    name: "Light Alpine Sky Azure",
    category: "light",
    bg: "#DDF4FF",
    fg: "#042842",
    primary: "#00B5FF",
    primaryFg: "#FFFFFF",
    sidebar: "#C7ECFF",
    card: "#FFFFFF",
    border: "rgba(0, 181, 255, 0.38)",
    tint: "#00B5FF"
  },
  "light-cyan": {
    name: "Light Electric Cyan",
    category: "light",
    bg: "#D9FCFF",
    fg: "#032B36",
    primary: "#00DDF9",
    primaryFg: "#021E26",
    sidebar: "#C2F8FF",
    card: "#FFFFFF",
    border: "rgba(0, 221, 249, 0.39)",
    tint: "#00DDF9"
  },
  "light-magenta": {
    name: "Light Neon Fuchsia",
    category: "light",
    bg: "#FFE3F7",
    fg: "#360322",
    primary: "#FF00A2",
    primaryFg: "#FFFFFF",
    sidebar: "#FFCEF0",
    card: "#FFFFFF",
    border: "rgba(255, 0, 162, 0.38)",
    tint: "#FF00A2"
  },
  "light-lime": {
    name: "Light Cyber Citrus Lime",
    category: "light",
    bg: "#E8FFD9",
    fg: "#142E00",
    primary: "#6EEF00",
    primaryFg: "#0E1F00",
    sidebar: "#D7FCBE",
    card: "#FFFFFF",
    border: "rgba(110, 239, 0, 0.39)",
    tint: "#6EEF00"
  },
  "light-gold": {
    name: "Light Solar Gold",
    category: "light",
    bg: "#FFF7D6",
    fg: "#291B00",
    primary: "#FFC800",
    primaryFg: "#1C1200",
    sidebar: "#FFEDB3",
    card: "#FFFFFF",
    border: "rgba(255, 200, 0, 0.40)",
    tint: "#FFC800"
  },
  "light-mint": {
    name: "Light Neon Mint",
    category: "light",
    bg: "#D9FFF1",
    fg: "#022E20",
    primary: "#00EB9F",
    primaryFg: "#012116",
    sidebar: "#C2FCE6",
    card: "#FFFFFF",
    border: "rgba(0, 235, 159, 0.39)",
    tint: "#00EB9F"
  },
  "light-violet": {
    name: "Light Hyper Orchid",
    category: "light",
    bg: "#F8E4FF",
    fg: "#2B043D",
    primary: "#C733FF",
    primaryFg: "#FFFFFF",
    sidebar: "#F1CFFF",
    card: "#FFFFFF",
    border: "rgba(199, 51, 255, 0.38)",
    tint: "#C733FF"
  },
  "light-cobalt": {
    name: "Light Hyper Cobalt",
    category: "light",
    bg: "#E3ECFF",
    fg: "#061847",
    primary: "#2970FF",
    primaryFg: "#FFFFFF",
    sidebar: "#D1DFFF",
    card: "#FFFFFF",
    border: "rgba(41, 112, 255, 0.38)",
    tint: "#2970FF"
  }
};

async function main() {
  const themeKey = (process.argv[2] || "green").toLowerCase().replace(/^-+/, "");
  const theme = THEMES_CSS[themeKey] || THEMES_CSS.green;

  const discovered = await discoverDevToolsPages();
  if (!discovered) {
    console.log("[i] Antigravity sem porta DevTools/CDP ativa.");
    return;
  }

  const targets = selectPageTargets(discovered.pages);
  if (targets.length === 0) {
    console.log("[i] Nenhuma página ativa encontrada no DevTools.");
    return;
  }

  // Read active font and scope
  const activeFontPath = path.join(process.env.HOME, ".gemini/config/active_font.json");
  let activeFontKey = "cascadia";
  let activeScope = "full";
  if (fs.existsSync(activeFontPath)) {
    try {
      const d = JSON.parse(fs.readFileSync(activeFontPath, "utf-8"));
      if (d.font && FONTS[d.font]) activeFontKey = d.font;
      if (d.scope) activeScope = d.scope;
    } catch(e) {}
  }
  const font = FONTS[activeFontKey] || FONTS.cascadia;
  const ligVal = font.ligatures ? '"liga" 1, "calt" 1' : '"liga" 0, "calt" 0';
  const primaryCodeFont = font.codeFont.split(',')[0].replace(/['"]/g, '').trim();

  const fontCssRules = activeScope === "full" ? `
    :root {
      --font-sans: ${font.uiFont} !important;
      --font-mono: ${font.codeFont} !important;
      --antigravity-font-ui: ${font.uiFont} !important;
      --antigravity-font-code: ${font.codeFont} !important;
    }

    *:not([class*="codicon"]):not([class*="icon"]):not(svg):not(path) {
      font-family: ${font.uiFont} !important;
      font-feature-settings: ${ligVal} !important;
      letter-spacing: 0px !important;
    }
  ` : `
    :root {
      --font-sans: ${font.sansFont} !important;
      --font-mono: ${font.codeFont} !important;
      --antigravity-font-ui: ${font.sansFont} !important;
      --antigravity-font-code: ${font.codeFont} !important;
    }

    body, button, input, select, textarea:not(.font-mono), div:not([class*="xterm"]):not([class*="monaco"]), p, a, h1, h2, h3, h4, h5, h6, [contenteditable="true"] {
      font-family: ${font.sansFont} !important;
    }

    code, pre, .font-mono, .monospace,
    .xterm, .xterm-rows, .xterm-screen, .xterm-viewport, [class*="xterm"], [class*="xterm"] span,
    span.token, [class*="token"], [class*="code-"], .terminal,
    .monaco-editor, .monaco-editor *,
    textarea.font-mono, [class*="font-mono"] {
      font-family: ${font.codeFont} !important;
      font-feature-settings: ${ligVal} !important;
      letter-spacing: 0px !important;
    }
  `;

  const jsCode = `
    (() => {
      const root = document.documentElement;
      const theme = ${JSON.stringify(theme)};
      const isLight = theme.category === "light";
      
      const vars = {
        "--background": theme.bg,
        "--foreground": theme.fg,
        "--primary": theme.primary,
        "--primary-foreground": theme.primaryFg,
        "--secondary": "color-mix(in srgb, " + (theme.tint || "#ffffff") + (isLight ? " 28%, " : " 18%, ") + theme.bg + ")",
        "--secondary-foreground": "color-mix(in srgb, " + theme.fg + " 88%, " + theme.bg + ")",
        "--muted": "color-mix(in srgb, " + (theme.tint || "#ffffff") + (isLight ? " 16%, " : " 9%, ") + theme.bg + ")",
        "--muted-foreground": "color-mix(in srgb, " + theme.fg + " 62%, " + theme.bg + ")",
        "--placeholder": "color-mix(in srgb, " + theme.fg + " 42%, " + theme.bg + ")",
        "--sidebar": theme.sidebar,
        "--sidebar-secondary": "color-mix(in srgb, " + (theme.tint || "#ffffff") + (isLight ? " 26%, " : " 16%, ") + theme.sidebar + ")",
        "--sidebar-muted": "color-mix(in srgb, " + (theme.tint || "#ffffff") + (isLight ? " 14%, " : " 7%, ") + theme.sidebar + ")",
        "--content": theme.bg,
        "--card": theme.card,
        "--card-border": "color-mix(in srgb, " + theme.primary + (isLight ? " 30%, var(--card))" : " 22%, var(--card))"),
        "--ring": theme.primary,
        "--color-primary": theme.primary,
        "--color-background": theme.bg
      };

      for (const [k, v] of Object.entries(vars)) {
        root.style.setProperty(k, v);
      }

      let style = document.getElementById("antigravity-active-theme");
      if (!style) {
        style = document.createElement("style");
        style.id = "antigravity-active-theme";
        document.head.appendChild(style);
      }
      style.textContent = \`
        :root {
          --background: \${theme.bg} !important;
          --foreground: \${theme.fg} !important;
          --primary: \${theme.primary} !important;
          --primary-foreground: \${theme.primaryFg} !important;
          --sidebar: \${theme.sidebar} !important;
          --color-primary: \${theme.primary} !important;
          --color-background: \${theme.bg} !important;
        }
        body {
          background-color: \${theme.bg} !important;
          color: \${theme.fg} !important;
        }
        .bg-background { background-color: \${theme.bg} !important; }
        .text-foreground { color: \${theme.fg} !important; }
        .bg-sidebar { background-color: \${theme.sidebar} !important; }
        .border-border { border-color: \${theme.border} !important; }
        
        a, .text-primary {
          color: \${theme.primary} !important;
        }
        button.bg-primary, .bg-primary {
          background-color: \${theme.primary} !important;
          color: \${theme.primaryFg} !important;
          \${isLight ? "box-shadow: 0 2px 10px color-mix(in srgb, " + theme.primary + " 35%, transparent) !important;" : ""}
        }
        .xterm-rows { color: \${theme.fg} !important; }
        .xterm-cursor-block { background-color: \${theme.primary} !important; }
      \`;

      // Simultaneously preserve active font
      if (${JSON.stringify(font.importUrl)}) {
        let fontLink = document.getElementById("antigravity-custom-fonts-link");
        if (!fontLink) {
          fontLink = document.createElement("link");
          fontLink.id = "antigravity-custom-fonts-link";
          fontLink.rel = "stylesheet";
          document.head.appendChild(fontLink);
        }
        fontLink.href = "${font.importUrl || ""}";
      }

      let fontStyle = document.getElementById("antigravity-custom-fonts-style");
      if (!fontStyle) {
        fontStyle = document.createElement("style");
        fontStyle.id = "antigravity-custom-fonts-style";
        document.head.appendChild(fontStyle);
      }
      fontStyle.textContent = ${JSON.stringify(fontCssRules)};

      if (document.fonts && document.fonts.load) {
        try {
          document.fonts.load("16px " + JSON.stringify(${JSON.stringify(primaryCodeFont)}));
        } catch(e) {}
      }

      try {
        window.dispatchEvent(new Event("resize"));
      } catch(e) {}

      return { applied: true, theme: "${themeKey}", name: "${theme.name}", font: "${activeFontKey}", scope: "${activeScope}" };
    })()
  `;

  const results = await injectIntoTargets(targets, jsCode);
  const applied = results.find(r => r.ok);
  if (applied) {
    console.log("[✓] Tema & Fonte sincronizados ao vivo:", applied.value);
  } else {
    console.error("[!] Erro WebSocket DevTools:", JSON.stringify(results));
  }
}

main().catch(console.error);
