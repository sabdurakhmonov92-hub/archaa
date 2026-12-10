import { useEffect, useState } from "react";
import { Check, Download, Layers, Palette, PenLine, Share2, Shuffle, Sparkles, User } from "lucide-react";
import type { WishRole } from "@sa/contracts";
import { FALLBACK_WISHES, LOCAL_TEMPLATES, type LocalTemplate } from "../data/catalog";
import { hapticImpact, shareViaTelegram } from "../lib/telegram";
import { useAppStore } from "../store/useAppStore";

function extractGradientColors(css: string): [string, string] {
  const matches = css.match(/#[0-9A-Fa-f]{6}/g);
  return [matches?.[0] ?? "#062822", matches?.[1] ?? "#0D4A3E"];
}

function buildGreetingHeading(role: WishRole, recipientName: string, lang: "uz" | "ru"): string {
  const clean = recipientName.trim() || "...";
  if (lang === "ru") {
    return `С Новым годом, ${clean}!`;
  }
  return role === "dost" ? `Yangi yiling bilan, ${clean}!` : `Yangi yilingiz bilan, ${clean}!`;
}

function buildSignatureLine(role: WishRole, senderName: string, lang: "uz" | "ru"): string {
  const clean = senderName.trim();
  if (!clean) return "";
  if (role === "ustoz" || role === "rahbar") {
    return lang === "ru" ? `С уважением, ${clean}` : `Hurmat bilan, ${clean}`;
  }
  if (role === "ona" || role === "ota") {
    return lang === "ru" ? `С любовью, ${clean}` : `Mehr bilan, ${clean}`;
  }
  return `— ${clean}`;
}

function drawVectorPine(ctx: CanvasRenderingContext2D, cx: number, topY: number, scale: number, color: string) {
  ctx.save();
  ctx.translate(cx, topY);
  ctx.scale(scale, scale);

  // Subtle gold/accent 5-point star
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 15 : 6.5;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  // 3 geometric evergreen tiers
  const tiers = [
    { y: 18, w: 30, h: 36, alpha: 0.96 },
    { y: 40, w: 46, h: 42, alpha: 0.85 },
    { y: 66, w: 62, h: 46, alpha: 0.74 },
  ];
  for (const t of tiers) {
    ctx.globalAlpha = t.alpha;
    ctx.beginPath();
    ctx.moveTo(0, t.y);
    ctx.lineTo(t.w, t.y + t.h);
    ctx.lineTo(-t.w, t.y + t.h);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 0.6;
  ctx.fillRect(-7, 112, 14, 18);
  ctx.restore();
}

function renderCardPngDataUrl(
  tpl: LocalTemplate,
  role: WishRole,
  recipientName: string,
  senderName: string,
  wishText: string,
  font: "classic" | "modern" | "calligraphy",
  lang: "uz" | "ru",
  botUsername: string,
): string {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const isLight = tpl.slug === "ivory-minimal";
  const [c1, c2] = extractGradientColors(tpl.bgGradient);
  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  // Ambient soft upper halo
  const halo = ctx.createRadialGradient(540, 320, 40, 540, 320, 520);
  halo.addColorStop(0, isLight ? "rgba(6, 95, 70, 0.08)" : "rgba(255, 255, 255, 0.14)");
  halo.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 1080, 1350);

  // Fine drifting snowfall dots
  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.09)" : "rgba(255, 255, 255, 0.24)";
  for (let i = 0; i < 52; i++) {
    const x = ((i * 197 + 61) % 980) + 50;
    const y = ((i * 283 + 89) % 1250) + 50;
    const r = 1.8 + (i % 5) * 1.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rounded double ornamental frame
  ctx.strokeStyle = tpl.accentColor;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(54, 54, 972, 1242, 34);
  ctx.stroke();

  ctx.save();
  ctx.globalAlpha = 0.42;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(74, 74, 932, 1202, 24);
  ctx.stroke();
  ctx.restore();

  // Corner diamonds
  const corners = [
    [98, 98],
    [982, 98],
    [98, 1252],
    [982, 1252],
  ];
  ctx.fillStyle = tpl.accentColor;
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx!, cy! - 9);
    ctx.lineTo(cx! + 9, cy!);
    ctx.lineTo(cx!, cy! + 9);
    ctx.lineTo(cx! - 9, cy!);
    ctx.closePath();
    ctx.fill();
  }

  const fontFamily =
    font === "calligraphy" ? "Georgia, serif" : font === "modern" ? "sans-serif" : "'Times New Roman', serif";
  const fontStyle = font === "calligraphy" ? "italic " : "";

  ctx.textAlign = "center";
  ctx.fillStyle = tpl.accentColor;
  ctx.font = "800 28px sans-serif";
  ctx.fillText("SIRLI ARCHA  •  2027", 540, 168);

  drawVectorPine(ctx, 540, 232, 1.12, tpl.accentColor);

  const heading = buildGreetingHeading(role, recipientName, lang);
  ctx.fillStyle = tpl.accentColor;
  ctx.font = `${fontStyle}800 60px ${fontFamily}`;
  ctx.fillText(heading, 540, 498, 860);

  // Accent divider rule
  ctx.save();
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = tpl.accentColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(390, 546);
  ctx.lineTo(690, 546);
  ctx.stroke();
  ctx.restore();

  // Word-wrapped wish body
  ctx.fillStyle = isLight ? "#0F172A" : "#F8FAFC";
  ctx.font = `${fontStyle}400 42px ${fontFamily}`;
  const words = wishText.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 800 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  const blockHeight = Math.min(9, lines.length) * 62;
  const startY = 785 - blockHeight / 2 + 24;
  lines.slice(0, 9).forEach((ln, i) => {
    ctx.fillText(ln, 540, startY + i * 62, 820);
  });

  // Sender signature
  const signature = buildSignatureLine(role, senderName, lang);
  if (signature) {
    ctx.fillStyle = tpl.accentColor;
    ctx.font = `italic 700 36px Georgia, serif`;
    ctx.fillText(signature, 540, 1086, 800);
  }

  // Clean pill watermark
  ctx.save();
  ctx.globalAlpha = isLight ? 0.12 : 0.16;
  ctx.fillStyle = tpl.accentColor;
  ctx.beginPath();
  ctx.roundRect(380, 1148, 320, 58, 29);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = isLight ? tpl.accentColor : "#F8FAFC";
  ctx.font = "700 26px sans-serif";
  ctx.fillText(`@${botUsername}`, 540, 1186);

  return canvas.toDataURL("image/png");
}

function CardPineMark({ color }: { color: string }) {
  return (
    <svg width="34" height="40" viewBox="0 0 34 40" fill="none" aria-hidden="true" style={{ margin: "0 auto", display: "block" }}>
      <path
        d="M17 1L18.55 4.25L22.1 4.75L19.55 7.2L20.15 10.7L17 9.05L13.85 10.7L14.45 7.2L11.9 4.75L15.45 4.25L17 1Z"
        fill={color}
      />
      <path d="M17 10L24 19.5H10L17 10Z" fill={color} opacity="0.95" />
      <path d="M17 16L27 27H7L17 16Z" fill={color} opacity="0.82" />
      <path d="M17 22.5L30 34H4L17 22.5Z" fill={color} opacity="0.68" />
      <rect x="14.8" y="34" width="4.4" height="4.8" rx="1" fill={color} opacity="0.58" />
    </svg>
  );
}

const ROLE_LABELS: Array<{ id: WishRole; uz: string; ru: string }> = [
  { id: "dost", uz: "Do'st (sen)", ru: "Друг (ты)" },
  { id: "ona", uz: "Ona (Siz)", ru: "Мама (Вы)" },
  { id: "ota", uz: "Ota (Siz)", ru: "Папа (Вы)" },
  { id: "ustoz", uz: "Ustoz (Siz)", ru: "Учитель (Вы)" },
  { id: "rahbar", uz: "Rahbar (Siz)", ru: "Коллега (Вы)" },
];

export function StudioTab() {
  const { lang, botUsername, bootstrap, trackCardCreated, showToast } = useAppStore();
  const isRu = lang === "ru";
  const defaultSender =
    bootstrap.profile.name && bootstrap.profile.name !== "Mehmon" ? bootstrap.profile.name : "";

  const [role, setRole] = useState<WishRole>("dost");
  const [templateSlug, setTemplateSlug] = useState(LOCAL_TEMPLATES[0]!.slug);
  const [font, setFont] = useState<"classic" | "modern" | "calligraphy">("classic");
  const [recipientName, setRecipientName] = useState("Madina");
  const [senderName, setSenderName] = useState(defaultSender);
  const [wishIdx, setWishIdx] = useState(0);
  const [wishText, setWishText] = useState(FALLBACK_WISHES.dost.uz[0]!);
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkNamesInput, setBulkNamesInput] = useState("Madina, Sardor, Nilufar");
  const [renderedUrl, setRenderedUrl] = useState<string | null>(null);
  const [bulkResults, setBulkResults] = useState<Array<{ recipientName: string; imageUrl: string }>>([]);

  const wishesPool = FALLBACK_WISHES[role][lang];

  useEffect(() => {
    setWishIdx(0);
    setWishText(FALLBACK_WISHES[role][lang][0] ?? "");
  }, [role, lang]);

  // Clear stale exported banner if the user tweaks card content
  useEffect(() => {
    setRenderedUrl(null);
  }, [role, templateSlug, font, recipientName, senderName, wishText, lang, bulkMode]);

  const activeTpl = LOCAL_TEMPLATES.find((t) => t.slug === templateSlug) ?? LOCAL_TEMPLATES[0]!;
  const isLight = activeTpl.slug === "ivory-minimal";
  const heading = buildGreetingHeading(role, bulkMode ? bulkNamesInput.split(",")[0] ?? "" : recipientName, lang);
  const signature = buildSignatureLine(role, senderName, lang);

  const cycleWish = () => {
    hapticImpact("light");
    const nextIdx = (wishIdx + 1) % Math.max(1, wishesPool.length);
    setWishIdx(nextIdx);
    setWishText(wishesPool[nextIdx] ?? wishText);
  };

  const handleRender = () => {
    hapticImpact("medium");
    if (bulkMode) {
      const names = bulkNamesInput
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 10);
      if (names.length === 0) {
        showToast(isRu ? "Введите хотя бы одно имя" : "Kamida bitta ism kiriting");
        return;
      }
      setBulkResults(
        names.map((n) => ({
          recipientName: n,
          imageUrl: renderCardPngDataUrl(activeTpl, role, n, senderName, wishText, font, lang, botUsername),
        })),
      );
      trackCardCreated(names[0]!, names.length);
      showToast(
        isRu ? `Создано ${names.length} HD PNG открыток!` : `${names.length} ta HD PNG tabriknoma tayyor!`,
      );
      return;
    }

    const pngUrl = renderCardPngDataUrl(activeTpl, role, recipientName, senderName, wishText, font, lang, botUsername);
    setRenderedUrl(pngUrl);
    trackCardCreated(recipientName || "Do'stim", 1);
    showToast(isRu ? "HD PNG открытка готова!" : "HD PNG tabriknoma tayyor!");
  };

  const handleDownloadPng = () => {
    const url =
      renderedUrl ||
      renderCardPngDataUrl(activeTpl, role, recipientName, senderName, wishText, font, lang, botUsername);
    if (!renderedUrl) setRenderedUrl(url);
    hapticImpact("medium");
    trackCardCreated(recipientName || "Do'stim", 1);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tabrik-${(recipientName || "2027").toLowerCase().replace(/\s+/g, "_")}.png`;
    a.click();
  };

  const handleNativeShareImage = async () => {
    const url =
      renderedUrl ||
      renderCardPngDataUrl(activeTpl, role, recipientName, senderName, wishText, font, lang, botUsername);
    if (!renderedUrl) setRenderedUrl(url);
    const caption = `🎄 ${heading}\n\n${wishText}${signature ? `\n\n${signature}` : ""}\n\n@${botUsername}`;
    hapticImpact("medium");
    try {
      const blob = await (await fetch(url)).blob();
      const file = new File([blob], `tabrik-2027.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: caption, title: heading });
        return;
      }
    } catch {
      // Fall through to Telegram link share if user cancelled or unsupported
    }
    shareViaTelegram(`https://t.me/${botUsername}?start=studio`, caption);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Live Ornamental Greeting Card Preview */}
      <div
        style={{
          position: "relative",
          borderRadius: 24,
          background: activeTpl.bgGradient,
          padding: 10,
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.48)",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: isLight
              ? "radial-gradient(circle at 50% 20%, rgba(6, 95, 70, 0.08), transparent 62%)"
              : "radial-gradient(circle at 50% 18%, rgba(255, 255, 255, 0.16), transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "relative",
            borderRadius: 17,
            border: `1.5px solid ${activeTpl.accentColor}`,
            padding: "18px 18px 15px",
            minHeight: 248,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            textAlign: "center",
            gap: 10,
            color: isLight ? "#0F172A" : "#F8FAFC",
            fontFamily:
              font === "calligraphy"
                ? "Georgia, serif"
                : font === "modern"
                  ? "var(--font-sans)"
                  : "'Times New Roman', serif",
            fontStyle: font === "calligraphy" ? "italic" : "normal",
            boxShadow: `inset 0 0 0 4px transparent, inset 0 0 0 5px ${activeTpl.accentColor}44`,
          }}
        >
          <div
            style={{
              fontFamily: "var(--font-sans)",
              fontStyle: "normal",
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: activeTpl.accentColor,
              opacity: 0.92,
            }}
          >
            SIRLI ARCHA · 2027
          </div>

          <CardPineMark color={activeTpl.accentColor} />

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "100%" }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                lineHeight: 1.2,
                color: activeTpl.accentColor,
                wordBreak: "break-word",
              }}
            >
              {heading}
            </div>
            <div style={{ width: 64, height: 1.5, background: activeTpl.accentColor, opacity: 0.5, borderRadius: 99 }} />
            <div style={{ fontSize: 13.5, lineHeight: 1.55, maxWidth: 320, wordBreak: "break-word" }}>
              {wishText}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, width: "100%", marginTop: 2 }}>
            {signature && (
              <div style={{ fontSize: 12.5, fontWeight: 700, fontStyle: "italic", color: activeTpl.accentColor }}>
                {signature}
              </div>
            )}
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontStyle: "normal",
                fontSize: 10,
                fontWeight: 700,
                padding: "3px 10px",
                borderRadius: 999,
                background: isLight ? `${activeTpl.accentColor}18` : "rgba(255,255,255,0.12)",
                color: isLight ? activeTpl.accentColor : "#F8FAFC",
                letterSpacing: "0.02em",
              }}
            >
              @{botUsername}
            </span>
          </div>
        </div>
      </div>

      {/* Controls Card */}
      <div className="dash-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <span style={{ fontWeight: 800, fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Palette size={15} color="#F5C451" />
            <span>{isRu ? "Дизайн открытки" : "Tabriknoma dizayni"}</span>
          </span>
          <button
            type="button"
            className={`vibe-chip ${bulkMode ? "active" : ""}`}
            style={{ flex: "0 0 auto", padding: "5px 10px", fontSize: 11 }}
            onClick={() => {
              hapticImpact("light");
              setBulkMode((b) => !b);
            }}
          >
            <Layers size={12} />
            <span>{isRu ? "До 10 имён" : "10 tagacha ism"}</span>
          </button>
        </div>

        {/* Clean Scrollbar-Free Role Pills */}
        <div className="no-scrollbar" style={{ display: "flex", gap: 6, overflowX: "auto" }}>
          {ROLE_LABELS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                hapticImpact("light");
                setRole(r.id);
              }}
              className={`vibe-chip ${role === r.id ? "active" : ""}`}
              style={{ flex: "0 0 auto", borderRadius: 999, padding: "6px 12px" }}
            >
              {isRu ? r.ru : r.uz}
            </button>
          ))}
        </div>

        {/* Recipient & Sender Inputs */}
        {bulkMode ? (
          <div className="onboard-field" style={{ height: 42 }}>
            <Layers size={14} color="#8FA6A1" style={{ flexShrink: 0 }} />
            <input
              className="onboard-input"
              style={{ fontSize: 13 }}
              placeholder={isRu ? "Имена через запятую (до 10)" : "Ismlar vergul bilan (10 tagacha)"}
              value={bulkNamesInput}
              onChange={(e) => setBulkNamesInput(e.target.value)}
            />
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <div className="onboard-field" style={{ height: 41, padding: "0 10px" }}>
              <User size={13} color="#F5C451" style={{ flexShrink: 0 }} />
              <input
                className="onboard-input"
                style={{ fontSize: 13 }}
                maxLength={26}
                placeholder={isRu ? "Кому" : "Kimga"}
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
              />
            </div>
            <div className="onboard-field" style={{ height: 41, padding: "0 10px" }}>
              <PenLine size={13} color="#8FA6A1" style={{ flexShrink: 0 }} />
              <input
                className="onboard-input"
                style={{ fontSize: 13 }}
                maxLength={24}
                placeholder={isRu ? "От кого" : "Kimdan"}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
            </div>
          </div>
        )}

        {/* Wish Editor + Separate Randomizer Header (never overlaps text) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-secondary)" }}>
              {isRu ? "Текст поздравления" : "Tabrik matni"}
            </span>
            <button
              type="button"
              onClick={cycleWish}
              style={{
                background: "rgba(245, 196, 81, 0.14)",
                border: "1px solid rgba(245, 196, 81, 0.34)",
                color: "#FDE68A",
                borderRadius: 999,
                padding: "3px 10px",
                fontSize: 11,
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              <Shuffle size={11} />
              <span>{isRu ? "Другой текст" : "Boshqa tilak"}</span>
            </button>
          </div>
          <textarea
            className="input-dark"
            rows={3}
            maxLength={240}
            style={{ resize: "none", fontSize: 13, lineHeight: 1.45 }}
            value={wishText}
            onChange={(e) => setWishText(e.target.value)}
          />
        </div>

        {/* Font Selector */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
          {(["classic", "modern", "calligraphy"] as const).map((f) => (
            <button
              key={f}
              type="button"
              className={`vibe-chip ${font === f ? "active" : ""}`}
              style={{
                padding: "7px 4px",
                fontFamily:
                  f === "calligraphy" ? "Georgia, serif" : f === "modern" ? "var(--font-sans)" : "'Times New Roman', serif",
                fontStyle: f === "calligraphy" ? "italic" : "normal",
              }}
              onClick={() => {
                hapticImpact("light");
                setFont(f);
              }}
            >
              {f === "classic"
                ? isRu
                  ? "Классика"
                  : "Klassik"
                : f === "modern"
                  ? isRu
                    ? "Модерн"
                    : "Modern"
                  : isRu
                    ? "Каллиграфия"
                    : "Xattotlik"}
            </button>
          ))}
        </div>

        {/* 18 Templates Picker (clean scrollbar-free) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11.5, fontWeight: 700 }}>
            <span style={{ color: "var(--text-secondary)" }}>
              {isRu ? "Шаблоны (18)" : "Shablonlar (18)"}
            </span>
            <span style={{ color: "#FDE68A" }}>{isRu ? activeTpl.titleRu : activeTpl.titleUz}</span>
          </div>
          <div className="no-scrollbar" style={{ display: "flex", gap: 7, overflowX: "auto", padding: "2px 0" }}>
            {LOCAL_TEMPLATES.map((tpl) => {
              const selected = templateSlug === tpl.slug;
              return (
                <button
                  key={tpl.slug}
                  type="button"
                  onClick={() => {
                    hapticImpact("light");
                    setTemplateSlug(tpl.slug);
                  }}
                  style={{
                    flex: "0 0 auto",
                    width: 82,
                    height: 50,
                    borderRadius: 12,
                    background: tpl.bgGradient,
                    border: selected ? `2px solid ${tpl.accentColor}` : "1px solid rgba(255,255,255,0.14)",
                    boxShadow: selected ? `0 0 0 2px ${tpl.accentColor}40` : "none",
                    color: tpl.slug === "ivory-minimal" ? "#0F172A" : "#fff",
                    fontSize: 9.8,
                    fontWeight: 800,
                    padding: 4,
                    cursor: "pointer",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    lineHeight: 1.15,
                  }}
                >
                  {selected && (
                    <span
                      style={{
                        position: "absolute",
                        top: 3,
                        right: 3,
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: tpl.accentColor,
                        color: "#041512",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Check size={9} strokeWidth={3.2} />
                    </span>
                  )}
                  <span>{isRu ? tpl.titleRu : tpl.titleUz}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Export & Share Actions */}
        {bulkMode ? (
          <>
            <button type="button" className="btn-gold" style={{ height: 46 }} onClick={handleRender}>
              <Sparkles size={16} />
              <span>{isRu ? "Создать пакет HD PNG" : "Bir nechta HD PNG yaratish"}</span>
            </button>
            {bulkResults.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {bulkResults.map((b) => (
                  <div
                    key={b.recipientName}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: 12.5,
                      fontWeight: 700,
                      background: "rgba(2, 13, 11, 0.7)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      padding: "8px 11px",
                      borderRadius: 11,
                    }}
                  >
                    <span>🎄 {b.recipientName}</span>
                    <a
                      href={b.imageUrl}
                      download={`tabrik-${b.recipientName.toLowerCase().replace(/\s+/g, "_")}.png`}
                      style={{ color: "#FDE68A", fontWeight: 800, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4 }}
                    >
                      <Download size={13} />
                      PNG
                    </a>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button type="button" className="btn-gold" style={{ height: 46, fontSize: 14 }} onClick={handleRender}>
              <Sparkles size={16} />
              <span>{renderedUrl ? (isRu ? "HD PNG готов ✓" : "HD PNG tayyor ✓") : isRu ? "Создать HD открытку" : "HD tabriknoma yaratish"}</span>
            </button>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button
                type="button"
                className="btn-ghost"
                style={{ height: 40, fontSize: 12 }}
                onClick={() => void handleNativeShareImage()}
              >
                <Share2 size={14} color="#34D399" />
                <span>{isRu ? "Отправить другу" : "Do'stga yuborish"}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="btn-ghost"
                style={{ height: 40, fontSize: 12 }}
              >
                <Download size={14} color="#FDE68A" />
                <span>{isRu ? "Скачать PNG" : "PNG yuklash"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
