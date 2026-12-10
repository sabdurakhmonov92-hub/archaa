import { useEffect, useState } from "react";
import { motion, AnimatePresence, type MotionStyle } from "framer-motion";
import { hapticImpact, shareViaTelegram } from "../lib/telegram";
import { useAppStore } from "../store/useAppStore";

function getCountdownParts(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    mins: String(mins).padStart(2, "0"),
  };
}

export function downloadStoryPosterPng(ownerName: string, countryLabel: string, friendsCount: number, lang: "uz" | "ru") {
  try {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1920;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const sky = ctx.createLinearGradient(0, 0, 0, 1920);
    sky.addColorStop(0, "#040E21");
    sky.addColorStop(0.55, "#0D2B52");
    sky.addColorStop(0.84, "#1C4F82");
    sky.addColorStop(1, "#E8F4FD");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1080, 1920);

    // Stars
    for (let i = 0; i < 64; i++) {
      const x = ((i * 173 + 47) % 1020) + 30;
      const y = ((i * 251 + 83) % 1300) + 40;
      const r = 2 + (i % 4) * 1.5;
      ctx.fillStyle = `rgba(255,255,255,${(0.3 + (i % 5) * 0.14).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Glowing golden moon
    const mh = ctx.createRadialGradient(210, 290, 20, 210, 290, 160);
    mh.addColorStop(0, "rgba(254,249,195,0.48)");
    mh.addColorStop(1, "rgba(254,249,195,0)");
    ctx.fillStyle = mh;
    ctx.beginPath();
    ctx.arc(210, 290, 160, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FEF9C3";
    ctx.beginPath();
    ctx.arc(210, 290, 58, 0.42 * Math.PI, 1.58 * Math.PI, false);
    ctx.quadraticCurveTo(170, 290, 210 + Math.cos(0.42 * Math.PI) * 58, 290 + Math.sin(0.42 * Math.PI) * 58);
    ctx.closePath();
    ctx.fill();

    // Snowy hill
    ctx.fillStyle = "#F0F7FE";
    ctx.beginPath();
    ctx.ellipse(540, 1790, 760, 310, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Stylized festive layered pine tree
    ctx.fillStyle = "#5C3114";
    ctx.fillRect(500, 1380, 80, 150);
    const tiers = [
      { y: 690, w: 180, h: 220 },
      { y: 840, w: 280, h: 240 },
      { y: 1000, w: 370, h: 260 },
      { y: 1170, w: 460, h: 270 },
    ];
    tiers.forEach((t, idx) => {
      const g = ctx.createLinearGradient(540 - t.w, t.y, 540 + t.w, t.y + t.h);
      g.addColorStop(0, "#0F5E34");
      g.addColorStop(0.5, "#1E9654");
      g.addColorStop(1, "#0B4224");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(540, t.y);
      ctx.lineTo(540 + t.w, t.y + t.h);
      ctx.lineTo(540 - t.w, t.y + t.h);
      ctx.closePath();
      ctx.fill();
      if (idx >= 0) {
        const colors = ["#FDE047", "#FB7185", "#38BDF8", "#F59E0B", "#FFFFFF"];
        for (let b = -idx - 1; b <= idx + 1; b++) {
          ctx.fillStyle = colors[Math.abs(b + idx * 3) % colors.length]!;
          ctx.beginPath();
          ctx.arc(540 + b * 68, t.y + t.h - 46 + (Math.abs(b) % 2) * 18, 15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    // Top star
    ctx.font = "120px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("⭐", 540, 695);

    // Header badge & title
    ctx.fillStyle = "#FDE047";
    ctx.font = "800 38px sans-serif";
    ctx.fillText("✨  SIRLI ARCHA • 2027  ✨", 540, 210);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 72px sans-serif";
    const headline = lang === "ru" ? `Ёлка — ${ownerName}` : `${ownerName}ning archasi`;
    ctx.fillText(headline, 540, 420, 920);

    ctx.fillStyle = "#BAE6FD";
    ctx.font = "700 38px sans-serif";
    const sub =
      lang === "ru"
        ? `${countryLabel} • Друзей: ${friendsCount} / 15+`
        : `${countryLabel} • Do'stlar: ${friendsCount} / 15+`;
    ctx.fillText(sub, 540, 495, 900);

    // Bottom CTA pill on snow
    ctx.fillStyle = "#0F294A";
    ctx.beginPath();
    ctx.roundRect(110, 1555, 860, 190, 36);
    ctx.fill();
    ctx.strokeStyle = "#F5C451";
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = "#FEF08A";
    ctx.font = "800 42px sans-serif";
    ctx.fillText(
      lang === "ru" ? "Ответь на 8 вопросов обо мне 🎅" : "Men haqimdagi 8 savolga javob ber 🎅",
      540,
      1638,
      790,
    );
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 36px sans-serif";
    ctx.fillText("@archaa_ai", 540, 1705);

    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `sirli-archa-story-${ownerName.toLowerCase().replace(/\s+/g, "_")}.png`;
    a.click();
  } catch {
    // Fallback silently to link copy only
  }
}

export function downloadMatchStoryPng(
  myName: string,
  subjectName: string,
  score: number,
  max: number,
  percent: number,
  rankTitle: string,
  lang: "uz" | "ru",
) {
  try {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1920;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const bg = ctx.createLinearGradient(0, 0, 0, 1920);
    bg.addColorStop(0, "#03110F");
    bg.addColorStop(0.5, "#072A23");
    bg.addColorStop(1, "#020B09");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    const glow = ctx.createRadialGradient(540, 860, 60, 540, 860, 480);
    glow.addColorStop(0, "rgba(245, 196, 81, 0.28)");
    glow.addColorStop(0.55, "rgba(16, 185, 129, 0.14)");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 1080, 1920);

    ctx.textAlign = "center";
    ctx.fillStyle = "#FDE68A";
    ctx.font = "800 36px sans-serif";
    ctx.fillText("✨  SIRLI ARCHA • 2027  ✨", 540, 250);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 66px sans-serif";
    ctx.fillText(`${myName} × ${subjectName}`, 540, 430, 920);

    // Progress arc
    const cx = 540;
    const cy = 860;
    const r = 250;
    ctx.lineWidth = 34;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    const arcGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    arcGrad.addColorStop(0, "#34D399");
    arcGrad.addColorStop(1, "#F5C451");
    ctx.strokeStyle = arcGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * Math.max(2, percent)) / 100);
    ctx.stroke();

    ctx.fillStyle = "#FEF9C3";
    ctx.font = "900 132px sans-serif";
    ctx.fillText(`${percent}%`, cx, cy + 36);
    ctx.fillStyle = "#A7F3D0";
    ctx.font = "700 44px sans-serif";
    ctx.fillText(`${score} / ${max}`, cx, cy + 114);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 58px sans-serif";
    ctx.fillText(rankTitle, 540, 1280, 920);

    ctx.fillStyle = "rgba(245,196,81,0.16)";
    ctx.beginPath();
    ctx.roundRect(130, 1460, 820, 175, 36);
    ctx.fill();
    ctx.strokeStyle = "#F5C451";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = "#FEF08A";
    ctx.font = "800 40px sans-serif";
    ctx.fillText(
      lang === "ru" ? "Проверь, насколько знаешь меня 👇" : "Meni nechchi % bilishingni tekshir 👇",
      540,
      1538,
      760,
    );
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 36px sans-serif";
    ctx.fillText("@archaa_ai", 540, 1602);

    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = `sirli-archa-moslik-${percent}.png`;
    a.click();
  } catch {
    // Ignore export fallback errors
  }
}

export function ArchaModals() {
  const {
    lang,
    activeModal,
    setActiveModal,
    setActiveTab,
    bootstrap,
    countryLabel,
    circle,
    inbox,
    questionCount,
    setQuestionCount,
    randomizeMyQuiz,
    setPreferredQuizSubMode,
    showToast,
    botUsername,
    getMyReferralUrl,
    getMyLetterUrl,
  } = useAppStore();

  const myRefUrl = getMyReferralUrl();
  const myLetterUrl = getMyLetterUrl();

  const [customCount, setCustomCount] = useState("15");
  const [moreMethodsOpen, setMoreMethodsOpen] = useState(false);
  const [countdown, setCountdown] = useState(() => getCountdownParts(bootstrap.campaign.opensAt));

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(getCountdownParts(bootstrap.campaign.opensAt));
    }, 15_000);
    return () => clearInterval(id);
  }, [bootstrap.campaign.opensAt]);

  if (activeModal === "none") return null;

  const shareText =
    lang === "ru"
      ? `🎄 Ответь на вопросы обо мне и укрась мою ёлку в @${botUsername}!`
      : `🎄 Mening Sirli Archamni bezat va savollarimga javob top! @${botUsername}`;

  const copyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      showToast(lang === "ru" ? "Ссылка скопирована!" : "Havola nusxalandi!");
    } catch {
      showToast(url);
    }
  };
  const copyInvite = () => copyUrl(myRefUrl);

  const creamSheetStyle: MotionStyle = {
    background: "linear-gradient(180deg, #FDFBF7 0%, #F4EEE2 100%)",
    color: "#1E293B",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: "18px 18px max(26px, env(safe-area-inset-bottom))",
    width: "min(480px, 100%)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), 0 -14px 44px rgba(0,0,0,0.52)",
    textAlign: "center",
  };

  return (
    <AnimatePresence>
      <div
        onClick={() => setActiveModal("none")}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(4, 15, 30, 0.65)",
          backdropFilter: "blur(4px)",
          zIndex: 80,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        <motion.div
          initial={{ y: 180, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 180, opacity: 0 }}
          transition={{ type: "spring", damping: 24, stiffness: 280 }}
          style={creamSheetStyle}
          onClick={(e) => e.stopPropagation()}
        >
          <div style={{ width: 42, height: 4, borderRadius: 99, background: "#D6C6AA", margin: "0 auto 14px" }} />

          {/* Modal 1: Yangi savollar (Screenshot 4) */}
          {activeModal === "swap_questions" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <h2 style={{ margin: 0, fontSize: 21, fontWeight: 800, color: "#1C1917" }}>
                {lang === "ru" ? "Новые вопросы" : "Yangi savollar"}
              </h2>
              <p style={{ margin: 0, fontSize: 13, color: "#78716C", lineHeight: 1.45 }}>
                {lang === "ru"
                  ? "Никто ещё не играл, поэтому можно свободно менять вопросы. Ссылка останется прежней."
                  : "Hali hech kim o'ynamadi, shuning uchun savollarni bemalol almashtirsa bo'ladi. Havola o'sha-o'sha."}
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {[
                  { n: 10, subUz: "Tez, 1 daqiqa", subRu: "Быстро, 1 мин" },
                  { n: 15, subUz: "O'rtacha", subRu: "Средне" },
                  { n: 20, subUz: "Kim seni rostdan biladi", subRu: "Для лучших друзей" },
                ].map((opt) => (
                  <button
                    key={opt.n}
                    onClick={() => {
                      hapticImpact("medium");
                      setQuestionCount(opt.n);
                      randomizeMyQuiz();
                      setPreferredQuizSubMode("create");
                      setActiveModal("none");
                      setActiveTab("quiz");
                      showToast(
                        lang === "ru"
                          ? `Выбрано ${opt.n} вопросов`
                          : `${opt.n} ta savol tanlandi`,
                      );
                    }}
                    style={{
                      background: "#FFFFFF",
                      border: questionCount === opt.n ? "2px solid #F59E0B" : "1px solid #E7E0D2",
                      borderRadius: 16,
                      padding: "14px 8px",
                      cursor: "pointer",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                    }}
                  >
                    <div style={{ fontSize: 28, fontWeight: 800, color: "#DC2626" }}>{opt.n}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "#44403C", marginTop: 4 }}>
                      {lang === "ru" ? opt.subRu : opt.subUz}
                    </div>
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="number"
                  min={10}
                  max={30}
                  value={customCount}
                  onChange={(e) => setCustomCount(e.target.value)}
                  placeholder={lang === "ru" ? "Другое число: 10–30" : "Boshqa son: 10–30"}
                  style={{
                    flex: 1,
                    background: "#FFFFFF",
                    border: "1px solid #E7E0D2",
                    borderRadius: 14,
                    padding: "12px 14px",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#1C1917",
                  }}
                />
                <button
                  onClick={() => {
                    const num = Math.max(8, Math.min(30, Number(customCount) || 15));
                    setQuestionCount(num);
                    randomizeMyQuiz();
                    setPreferredQuizSubMode("create");
                    setActiveModal("none");
                    setActiveTab("quiz");
                    showToast(lang === "ru" ? `Готово: ${num} вопросов!` : `${num} ta savol tayyor!`);
                  }}
                  style={{
                    background: "#FBBF24",
                    color: "#1C1917",
                    border: 0,
                    borderRadius: 14,
                    width: 56,
                    fontSize: 20,
                    fontWeight: 800,
                    cursor: "pointer",
                  }}
                >
                  →
                </button>
              </div>
            </div>
          )}

          {/* Modal 2: Archang tayyor (Screenshots 11 & 12) */}
          {activeModal === "share" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ fontSize: 40 }}>🎄</div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#1C1917" }}>
                {lang === "ru" ? "Твоя ёлка готова 🎄" : "Archang tayyor 🎄"}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: "#57534E", lineHeight: 1.45 }}>
                {lang === "ru"
                  ? "Если сыграют 3 друга — ёлка вырастет, появятся 2 подарка и огни! Кто знает тебя лучше всех? ;)"
                  : "3 ta do'sting o'ynasa — archang o'sadi, 2 ta sovg'a va chiroqlar yonadi! Kim seni yaxshiroq bilarkan? ;)"}
              </p>

              <div style={{ display: "flex", justifyContent: "center", gap: 10, margin: "4px 0" }}>
                {[1, 2, 3].map((step) => {
                  const done = circle.progression.friendsCount >= step;
                  return (
                    <span
                      key={step}
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        background: done ? "#F59E0B" : "#EFE3CC",
                        color: done ? "#FFFFFF" : "#78716C",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 800,
                        fontSize: 13,
                      }}
                    >
                      {step}
                    </span>
                  );
                })}
              </div>

              <button
                onClick={() => shareViaTelegram(myRefUrl, shareText)}
                style={{
                  background: "linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)",
                  color: "#1C1917",
                  border: 0,
                  borderRadius: 16,
                  padding: "14px",
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: "pointer",
                  boxShadow: "0 6px 16px rgba(245, 158, 11, 0.35)",
                }}
              >
                📤 {lang === "ru" ? "Отправить 3 друзьям" : "3 ta do'stga yuborish"}
              </button>

              <button
                onClick={() => {
                  downloadStoryPosterPng(bootstrap.profile.name, countryLabel, circle.progression.friendsCount, lang);
                  navigator.clipboard?.writeText(myRefUrl).catch(() => undefined);
                  showToast(
                    lang === "ru"
                      ? "Story-постер (9:16) скачан, ссылка скопирована!"
                      : "Story rasmi (9:16) yuklandi va havola nusxalandi!",
                  );
                }}
                style={{
                  background: "linear-gradient(135deg, #F59E0B 0%, #EC4899 60%, #A855F7 100%)",
                  color: "#FFFFFF",
                  border: 0,
                  borderRadius: 16,
                  padding: "14px",
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                📸 {lang === "ru" ? "Скачать Story (9:16) + ссылка" : "Story rasmi (9:16) + havola"}
              </button>

              <button
                onClick={() => setMoreMethodsOpen((v) => !v)}
                style={{
                  background: "transparent",
                  border: 0,
                  color: "#57534E",
                  fontWeight: 700,
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: 13,
                }}
              >
                {lang === "ru" ? "Другие способы" : "Boshqa usullar"} {moreMethodsOpen ? "▴" : "▾"}
              </button>

              {moreMethodsOpen && (
                <div style={{ display: "flex", justifyContent: "center", gap: 18, fontSize: 13, fontWeight: 700, color: "#44403C" }}>
                  <button
                    onClick={() => shareViaTelegram(myRefUrl, shareText)}
                    style={{ background: "none", border: 0, textDecoration: "underline", cursor: "pointer", fontWeight: 700 }}
                  >
                    Telegram story
                  </button>
                  <button
                    onClick={copyInvite}
                    style={{ background: "none", border: 0, textDecoration: "underline", cursor: "pointer", fontWeight: 700 }}
                  >
                    {lang === "ru" ? "Скопировать" : "Havolani nusxalash"}
                  </button>
                  <button
                    onClick={() => setActiveModal("channel")}
                    style={{ background: "none", border: 0, textDecoration: "underline", cursor: "pointer", fontWeight: 700 }}
                  >
                    📢 {lang === "ru" ? "В канал" : "Kanalga"}
                  </button>
                </div>
              )}

              <button
                onClick={() => setActiveModal("none")}
                style={{ background: "none", border: 0, color: "#78716C", textDecoration: "underline", cursor: "pointer", fontSize: 13 }}
              >
                {lang === "ru" ? "Позже" : "Keyinroq"}
              </button>
            </div>
          )}

          {/* Modal 3: Yangi yil qutisi 2027 (Screenshot 13) */}
          {activeModal === "mailbox" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div
                style={{
                  margin: "0 auto",
                  background: "#DC2626",
                  color: "#FFFFFF",
                  borderRadius: 12,
                  padding: "10px 22px",
                  fontWeight: 800,
                  fontSize: 18,
                  boxShadow: "0 6px 14px rgba(220,38,38,0.3)",
                }}
              >
                2027
              </div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#1C1917" }}>
                {lang === "ru" ? "Новогодний ящик" : "Yangi yil qutisi"}
              </h2>
              <p style={{ margin: 0, fontSize: 13, color: "#57534E", lineHeight: 1.45 }}>
                {lang === "ru"
                  ? "Друзья пишут тебе письма. Они откроются 1 января в 00:00 (Ташкент), до этого — только подсказки 👀"
                  : "Do'stlaring senga maktub yozadi. 1-yanvar 00:00 da (Toshkent vaqti) ochiladi, ungacha faqat ishoralar 👀"}
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, maxWidth: 260, margin: "4px auto" }}>
                {[
                  { val: countdown.days, lbl: lang === "ru" ? "Дней" : "Kun" },
                  { val: countdown.hours, lbl: lang === "ru" ? "Часов" : "Soat" },
                  { val: countdown.mins, lbl: lang === "ru" ? "Минут" : "Daqiqa" },
                ].map((tile) => (
                  <div
                    key={tile.lbl}
                    style={{
                      background: "#13294B",
                      color: "#FFFFFF",
                      borderRadius: 14,
                      padding: "10px 12px",
                    }}
                  >
                    <div className="mono" style={{ fontSize: 22, fontWeight: 800 }}>{tile.val}</div>
                    <div style={{ fontSize: 10, color: "#CBD5E1" }}>{tile.lbl}</div>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 13, color: "#78716C" }}>
                {inbox.totalCount === 0
                  ? (lang === "ru" ? "Писем пока нет. Отправь ссылку друзьям 💌" : "Hali maktub yo'q. Havolangni yubor, do'stlaring yozsin 💌")
                  : lang === "ru"
                    ? `В ящике ждут ${inbox.totalCount} тайных писем 💌`
                    : `${inbox.totalCount} ta sirli maktub qutida kutmoqda 💌`}
              </div>

              <button
                onClick={() =>
                  shareViaTelegram(
                    myLetterUrl,
                    lang === "ru"
                      ? `💌 Напиши мне тайное новогоднее письмо до 1 января 00:00! @${botUsername}`
                      : `💌 Menga 1-yanvar 00:00 gacha sirli Yangi yil maktubi yoz! @${botUsername}`,
                  )
                }
                style={{
                  background: "linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)",
                  color: "#1C1917",
                  border: 0,
                  borderRadius: 16,
                  padding: "13px",
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                📤 {lang === "ru" ? "Отправить ссылку для писем" : "Maktub havolamni yuborish"}
              </button>

              <button
                onClick={() => copyUrl(myLetterUrl)}
                style={{
                  background: "linear-gradient(135deg, #F59E0B 0%, #EC4899 60%, #A855F7 100%)",
                  color: "#FFFFFF",
                  border: 0,
                  borderRadius: 16,
                  padding: "13px",
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                📋 {lang === "ru" ? "Скопировать ссылку для Story" : "Story uchun havolani nusxalash"}
              </button>

              <button
                onClick={() => {
                  setActiveModal("none");
                  setActiveTab("letters");
                }}
                style={{
                  background: "#FFFFFF",
                  color: "#1C1917",
                  border: "1px solid #E7E0D2",
                  borderRadius: 16,
                  padding: "13px",
                  fontWeight: 800,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                ✍️ {lang === "ru" ? "Написать письмо себе / открыть ящик" : "O'zimga maktub yozish / Qutini ochish"}
              </button>
            </div>
          )}

          {/* Modal 4: Kanalingga joyla (Screenshot 14) */}
          {activeModal === "channel" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ fontSize: 42 }}>📢</div>
              <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#1C1917" }}>
                {lang === "ru" ? "Размести в канале" : "Kanalingga joyla"}
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: "#57534E", lineHeight: 1.5 }}>
                {lang === "ru"
                  ? "Отправьте готовый праздничный пост с вашей личной ссылкой в канал или группу — подписчики пройдут тест и вырастят вашу ёлку!"
                  : "Shaxsiy havolangiz bilan tayyor bayram postini kanal yoki guruhingizga ulashing — obunachilar savol yechib archangizni o'stiradi!"}
              </p>

              <button
                onClick={() => {
                  shareViaTelegram(
                    myRefUrl,
                    lang === "ru"
                      ? `🎄 Проверь, насколько хорошо ты знаешь ${bootstrap.profile.name}!\n🎅 8 новогодних вопросов + моя ёлка.\nПройди по ссылке и попадёшь в мой хоровод 👇`
                      : `🎄 ${bootstrap.profile.name}ni qanchalik yaxshi bilasan?\n🎅 8 ta qishki savol + mening archam.\nHavoladan kirib javob ber va archam xorovodiga qo'shil 👇`,
                  );
                }}
                style={{
                  background: "linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)",
                  color: "#1C1917",
                  border: 0,
                  borderRadius: 16,
                  padding: "14px",
                  fontWeight: 800,
                  fontSize: 15,
                  cursor: "pointer",
                }}
              >
                📤 {lang === "ru" ? "Опубликовать пост в канал" : "Kanalga tayyor post yuborish"}
              </button>

              <button
                onClick={copyInvite}
                style={{
                  background: "#FFFFFF",
                  color: "#1C1917",
                  border: "1px solid #E7E0D2",
                  borderRadius: 14,
                  padding: "11px",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                📋 {lang === "ru" ? "Скопировать ссылку для поста" : "Post uchun havolani nusxalash"}
              </button>

              <button
                onClick={() => setActiveModal("none")}
                style={{ background: "none", border: 0, color: "#57534E", textDecoration: "underline", cursor: "pointer", fontSize: 13 }}
              >
                {lang === "ru" ? "Позже" : "Keyinroq"}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
