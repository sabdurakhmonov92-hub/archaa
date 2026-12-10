import { SEED_TEMPLATES } from "@sa/db";
import type { Language, WishRole } from "@sa/contracts";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapText(text: string, maxCharsPerLine = 30, maxLines = 6): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length <= maxCharsPerLine) {
      current = (current + " " + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export function extractGradientColors(cssGradient: string): [string, string] {
  const matches = cssGradient.match(/#[0-9a-fA-F]{6}/g);
  if (matches && matches.length >= 2) {
    return [matches[0]!, matches[1]!];
  }
  return ["#7F1D1D", "#DC2626"];
}

function getFontFamily(font: "classic" | "modern" | "calligraphy"): {
  family: string;
  style: string;
} {
  switch (font) {
    case "calligraphy":
      return { family: "Georgia, 'Times New Roman', serif", style: "italic" };
    case "modern":
      return { family: "Arial, Helvetica, sans-serif", style: "normal" };
    default:
      return { family: "'Times New Roman', Georgia, serif", style: "normal" };
  }
}

export interface CardRenderInput {
  templateSlug: string;
  recipientName: string;
  role: WishRole;
  wishText: string;
  font: "classic" | "modern" | "calligraphy";
  lang: Language;
}

export function buildGreetingCardSvg(input: CardRenderInput): string {
  const tpl = SEED_TEMPLATES.find((t) => t.slug === input.templateSlug) ?? SEED_TEMPLATES[0]!;
  const [c1, c2] = extractGradientColors(tpl.bgGradient);
  const isLightBg = tpl.slug === "ivory-minimal";
  const textColor = isLightBg ? "#0F172A" : "#FFFFFF";
  const accent = tpl.accentColor;
  const { family, style } = getFontFamily(input.font);

  const headingTop = input.lang === "ru" ? "С Новым годом," : "Yangi yil muborak,";
  const nameLine = `${input.recipientName}!`;

  const lines = wrapText(input.wishText, 28, 6);
  const wishSvg = lines
    .map(
      (line, idx) =>
        `<text x="540" y="${640 + idx * 58}" text-anchor="middle" fill="${textColor}" font-family="Arial, sans-serif" font-size="38" font-weight="700">${escapeXml(line)}</text>`,
    )
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c1}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
  </defs>

  <rect width="1080" height="1350" fill="url(#bg)" />

  <!-- Subtle bokeh circles -->
  <circle cx="230" cy="430" r="90" fill="#FFFFFF" opacity="0.05" />
  <circle cx="840" cy="790" r="110" fill="#FFFFFF" opacity="0.05" />
  <circle cx="290" cy="960" r="65" fill="#FFFFFF" opacity="0.06" />

  <!-- Top hanging ornaments -->
  <line x1="210" y1="0" x2="210" y2="180" stroke="#F8FAFC" stroke-width="3" opacity="0.7" />
  <circle cx="210" cy="200" r="32" fill="#E2E8F0" />
  <line x1="430" y1="0" x2="430" y2="260" stroke="#F8FAFC" stroke-width="3" opacity="0.7" />
  <circle cx="430" cy="280" r="24" fill="#065F46" stroke="${accent}" stroke-width="3" />
  <line x1="650" y1="0" x2="650" y2="165" stroke="#F8FAFC" stroke-width="3" opacity="0.7" />
  <circle cx="650" cy="185" r="28" fill="${accent}" />
  <line x1="870" y1="0" x2="870" y2="290" stroke="#F8FAFC" stroke-width="3" opacity="0.7" />
  <circle cx="870" cy="315" r="38" fill="#F8FAFC" />

  <!-- Heading + Stylized Name -->
  <text x="540" y="425" text-anchor="middle" fill="${accent}" font-family="${family}" font-style="italic" font-size="40" font-weight="700">${escapeXml(headingTop)}</text>
  <text x="540" y="535" text-anchor="middle" fill="${textColor}" font-family="${family}" font-style="${style}" font-size="96" font-weight="800">${escapeXml(nameLine)}</text>

  <!-- Wish Body -->
  ${wishSvg}

  <!-- Snow bank & gift boxes at bottom -->
  <path d="M0 1190 Q540 1140 1080 1190 L1080 1350 L0 1350 Z" fill="#F8FAFC" />
  <rect x="85" y="1140" width="110" height="90" rx="8" fill="#065F46" />
  <rect x="132" y="1140" width="16" height="90" fill="${accent}" />
  <rect x="220" y="1165" width="85" height="65" rx="8" fill="#DC2626" />
  <rect x="256" y="1165" width="13" height="65" fill="#FDE047" />
  <rect x="750" y="1150" width="95" height="80" rx="8" fill="#FDE047" />
  <rect x="790" y="1150" width="15" height="80" fill="#DC2626" />
  <rect x="870" y="1130" width="125" height="100" rx="8" fill="#047857" />
  <rect x="924" y="1130" width="17" height="100" fill="#F5C451" />

  <text x="540" y="1302" text-anchor="middle" fill="#64748B" font-family="Arial, sans-serif" font-size="24" font-weight="700">@archa_ai</text>
</svg>`;
}

/**
 * Generates the 12-template numbered grid (3 rows x 4 cols) matching Screenshot 7:
 * Items 1..3 free, items 4..12 stamped with PREMIUM gold pill.
 */
export function buildTemplateGridSvg(lang: Language = "uz"): string {
  const templates = SEED_TEMPLATES.slice(0, 12);
  const cols = 4;
  const cardW = 240;
  const cardH = 380;
  const gap = 24;
  const padX = 24;
  const padY = 24;
  const totalW = padX * 2 + cols * cardW + (cols - 1) * gap;
  const totalH = padY * 2 + 3 * cardH + 2 * gap;

  const cardsSvg = templates
    .map((tpl, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = padX + col * (cardW + gap);
      const y = padY + row * (cardH + gap);
      const [c1, c2] = extractGradientColors(tpl.bgGradient);
      const num = idx + 1;
      const isPrem = num >= 4;
      const cx = x + cardW / 2;
      const cy = y + cardH / 2 - 12;

      return `
      <defs>
        <linearGradient id="g${idx}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}" />
          <stop offset="100%" stop-color="${c2}" />
        </linearGradient>
      </defs>
      <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="20" fill="url(#g${idx})" stroke="${tpl.accentColor}" stroke-opacity="0.55" stroke-width="2" />
      <circle cx="${cx}" cy="${cy}" r="42" fill="#0F172A" stroke="#F5C451" stroke-width="5" />
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#F5C451" font-family="Arial, sans-serif" font-size="40" font-weight="800">${num}</text>
      <text x="${cx}" y="${y + cardH - 54}" text-anchor="middle" fill="${tpl.slug === "ivory-minimal" ? "#0F172A" : "#FFFFFF"}" font-family="Arial, sans-serif" font-size="16" font-weight="700">${escapeXml(lang === "ru" ? tpl.titleRu : tpl.titleUz)}</text>
      ${
        isPrem
          ? `<rect x="${x + 34}" y="${y + cardH - 36}" width="${cardW - 68}" height="24" rx="12" fill="#F5C451" />
             <text x="${cx}" y="${y + cardH - 19}" text-anchor="middle" fill="#0F172A" font-family="Arial, sans-serif" font-size="13" font-weight="800">PREMIUM</text>`
          : `<rect x="${x + 54}" y="${y + cardH - 36}" width="${cardW - 108}" height="24" rx="12" fill="rgba(16,185,129,0.28)" />
             <text x="${cx}" y="${y + cardH - 19}" text-anchor="middle" fill="#A7F3D0" font-family="Arial, sans-serif" font-size="12" font-weight="700">${lang === "ru" ? "БЕСПЛАТНО" : "BEPUL"}</text>`
      }`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">
  <rect width="${totalW}" height="${totalH}" fill="#071526" />
  ${cardsSvg}
</svg>`;
}

/**
 * Generates the 3-font side-by-side strip (1 • Klassik, 2 • Qo'lyozma, 3 • Oddiy) matching Screenshot 8.
 */
export function buildFontStripSvg(input: Omit<CardRenderInput, "font">): string {
  const tpl = SEED_TEMPLATES.find((t) => t.slug === input.templateSlug) ?? SEED_TEMPLATES[0]!;
  const [c1, c2] = extractGradientColors(tpl.bgGradient);
  const fonts: Array<{ key: CardRenderInput["font"]; label: string }> = [
    { key: "classic", label: "1 • Klassik" },
    { key: "calligraphy", label: "2 • Qo'lyozma" },
    { key: "modern", label: "3 • Oddiy" },
  ];

  const cardW = 340;
  const cardH = 540;
  const gap = 12;
  const footerH = 62;
  const totalW = cardW * 3 + gap * 2;
  const totalH = cardH + footerH;

  const cols = fonts
    .map((f, idx) => {
      const x = idx * (cardW + gap);
      const cx = x + cardW / 2;
      const { family, style } = getFontFamily(f.key);
      const lines = wrapText(input.wishText, 24, 4);

      return `
      <rect x="${x}" y="0" width="${cardW}" height="${cardH}" rx="12" fill="url(#stripBg)" />
      <circle cx="${x + 70}" cy="30" r="14" fill="#F8FAFC" />
      <circle cx="${x + 170}" cy="44" r="12" fill="${tpl.accentColor}" />
      <circle cx="${x + 270}" cy="34" r="15" fill="#065F46" />
      <text x="${cx}" y="155" text-anchor="middle" fill="${tpl.accentColor}" font-family="${family}" font-style="italic" font-size="16" font-weight="700">${escapeXml(input.lang === "ru" ? "С Новым годом," : "Yangi yil muborak,")}</text>
      <text x="${cx}" y="205" text-anchor="middle" fill="#FFFFFF" font-family="${family}" font-style="${style}" font-size="38" font-weight="800">${escapeXml(input.recipientName)}!</text>
      ${lines
        .map(
          (l, li) =>
            `<text x="${cx}" y="${255 + li * 26}" text-anchor="middle" fill="#F8FAFC" font-family="Arial, sans-serif" font-size="15" font-weight="600">${escapeXml(l)}</text>`,
        )
        .join("")}
      <path d="M${x} ${cardH - 58} Q${cx} ${cardH - 74} ${x + cardW} ${cardH - 58} L${x + cardW} ${cardH} L${x} ${cardH} Z" fill="#F8FAFC" />
      <rect x="${x + 28}" y="${cardH - 72}" width="36" height="32" rx="4" fill="#065F46" />
      <rect x="${x + 264}" y="${cardH - 76}" width="40" height="36" rx="4" fill="#047857" />
      <text x="${cx}" y="${cardH + 40}" text-anchor="middle" fill="#F5C451" font-family="Arial, sans-serif" font-size="22" font-weight="800">${escapeXml(f.label)}</text>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${totalH}" viewBox="0 0 ${totalW} ${totalH}">
  <defs>
    <linearGradient id="stripBg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${c1}" />
      <stop offset="100%" stop-color="${c2}" />
    </linearGradient>
  </defs>
  <rect width="${totalW}" height="${totalH}" fill="#0B192C" />
  ${cols}
</svg>`;
}
