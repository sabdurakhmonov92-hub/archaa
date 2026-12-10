import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Flag,
  Lock,
  Mail,
  MailOpen,
  RefreshCw,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Unlock,
  User,
  UserPlus,
  X,
} from "lucide-react";
import { liteApi } from "../lib/api";
import {
  buildSharedLetterUrl,
  clearIncomingSharedLetterFromUrl,
  loadSentLetters,
  readIncomingSharedLetterFromUrl,
  saveSentLetter,
  type SharedSealedLetter,
  type StoredSentLetter,
} from "../lib/letterLink";
import { loadPreloadedBundleLocally, type MidnightKeyManifest } from "../lib/midnightCrypto";
import { playBellChime } from "../lib/sound";
import { hapticImpact, shareViaTelegram } from "../lib/telegram";
import { useAppStore } from "../store/useAppStore";

const QUICK_STARTERS = {
  uz: [
    "2027-yilda barcha ezgu orzularing amalga oshsin, doim sog' va baxtli bo'l! ✨",
    "Bu yil yonimda bo'lganing uchun rahmat — sendek do'st topilishi qiyin 🤍",
    "Yangi yil senga katta omad, unutilmas sayohatlar va quvonchli kunlar olib kelsin! 🎄",
    "Bir sirim bor: seni judayam qadrlayman va 2027-yilda ko'proq ko'rishishni xohlayman 😊",
  ],
  ru: [
    "Пусть в 2027 году сбудутся все твои мечты — счастья, тепла и здоровья! ✨",
    "Спасибо, что был(а) рядом в этом году — таких друзей очень мало 🤍",
    "Желаю ярких побед, незабываемых поездок и больше поводов для улыбки! 🎄",
    "Маленький секрет: я очень тебя ценю и хочу чаще видеться в 2027-м 😊",
  ],
} as const;

const HINT_OPTIONS: Array<{
  id: "anonymous" | "emoji" | "initial" | "named";
  icon: string;
  uz: string;
  ru: string;
}> = [
  { id: "anonymous", icon: "🎭", uz: "To'liq sirli", ru: "Анонимно" },
  { id: "emoji", icon: "✨", uz: "Emoji ishora", ru: "Эмодзи" },
  { id: "initial", icon: "🔤", uz: "Bosh harf", ru: "Первая буква" },
  { id: "named", icon: "👤", uz: "Ismim bilan", ru: "С именем" },
];

const QUICK_EMOJIS = ["🎄☕️", "🌙✨", "🔥👑", "🤍❄️", "🎵🎧", "😊🎁"];

function getCountdownParts(targetIso: string, nowMs: number) {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  const totalSec = Math.floor(diff / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    days: String(Math.floor(totalSec / 86400)).padStart(2, "0"),
    hours: pad(Math.floor((totalSec % 86400) / 3600)),
    mins: pad(Math.floor((totalSec % 3600) / 60)),
    secs: pad(totalSec % 60),
  };
}

function formatSenderTag(
  letter: Pick<SharedSealedLetter, "hintType" | "hintText" | "from">,
  isRu: boolean,
): string {
  if (letter.hintType === "named" && letter.from) return `👤 ${letter.from}`;
  if (letter.hintType === "emoji" && letter.hintText) return `✨ ${letter.hintText}`;
  if (letter.hintType === "initial" && letter.hintText) {
    return `${isRu ? "Буква" : "Bosh harf"}: ${letter.hintText.slice(0, 2).toUpperCase()}`;
  }
  return isRu ? "🎭 Тайный отправитель" : "🎭 Sirli do'st";
}

function getLetterShareMessage(entry: Pick<SharedSealedLetter, "to" | "hintType" | "hintText" | "from">, isRu: boolean) {
  const tag = formatSenderTag(entry, isRu);
  const receiver = entry.to ? `${entry.to}` : isRu ? "Друг" : "Do'stim";
  return isRu
    ? `💌 ${receiver}, тебе запечатанное новогоднее письмо 2027!\n${tag}\n\nОткрой конверт по ссылке 👇`
    : `💌 ${receiver}, senga muhrlangan 2027-yil maktubi keldi!\n${tag}\n\nKonvertni ochish uchun havolaga kir 👇`;
}

/** Interactive full-screen wax-sealed envelope shown immediately when opening a `/?m=...` friend letter link. */
export function IncomingLetterModal() {
  const { lang, soundEnabled, setActiveTab } = useAppStore();
  const [letter, setLetter] = useState<SharedSealedLetter | null>(() => readIncomingSharedLetterFromUrl());
  const [opened, setOpened] = useState(false);

  if (!letter || typeof document === "undefined") return null;
  const isRu = lang === "ru" || letter.lang === "ru";

  const close = () => {
    clearIncomingSharedLetterFromUrl();
    setLetter(null);
    setOpened(false);
  };

  const handleReplyBack = () => {
    hapticImpact("medium");
    if (letter.from) {
      try {
        window.sessionStorage.setItem("sa_reply_friend_name", letter.from);
      } catch {
        // Ignore storage error
      }
    }
    close();
    setActiveTab("letters");
  };

  return createPortal(
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 180,
        background: "radial-gradient(circle at 50% 20%, rgba(16, 76, 61, 0.94) 0%, rgba(3, 14, 12, 0.98) 72%)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 18,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="mission-card"
        style={{
          width: "min(392px, 100%)",
          padding: "22px 18px 20px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          position: "relative",
        }}
      >
        <button
          type="button"
          onClick={close}
          aria-label={isRu ? "Закрыть" : "Yopish"}
          className="btn-ghost icon-btn"
          style={{ position: "absolute", top: 12, right: 12 }}
        >
          <X size={15} />
        </button>

        <span className="pill" style={{ fontSize: 11 }}>
          SIRLI MAKTUB · 2027
        </span>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06, rotateX: 25 }}
              style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}
            >
              {/* Stylized wax-sealed envelope */}
              <div
                onClick={() => {
                  hapticImpact("heavy");
                  playBellChime(soundEnabled, "gift");
                  setOpened(true);
                }}
                style={{
                  width: "100%",
                  maxWidth: 280,
                  height: 168,
                  borderRadius: 20,
                  background: "linear-gradient(155deg, #FFFDF7 0%, #F3E7CE 100%)",
                  border: "2px solid #F5C451",
                  boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  viewBox="0 0 280 168"
                  width="100%"
                  height="100%"
                  style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
                >
                  <path d="M0 0 L140 94 L280 0" fill="rgba(217, 119, 6, 0.1)" stroke="#E5CCA0" strokeWidth="2" />
                  <path d="M0 168 L108 88 M280 168 L172 88" stroke="#E5CCA0" strokeWidth="1.5" opacity="0.7" />
                </svg>
                <motion.div
                  animate={{ scale: [1, 1.07, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  style={{
                    width: 62,
                    height: 62,
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 30%, #FB7185 0%, #DC2626 55%, #881337 100%)",
                    border: "2.5px solid #FDE68A",
                    boxShadow: "0 8px 22px rgba(220, 38, 38, 0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FEF3C7",
                    fontSize: 14,
                    fontWeight: 900,
                    zIndex: 2,
                  }}
                >
                  2027
                </motion.div>
              </div>

              <div>
                <h2 style={{ margin: "0 0 4px", fontSize: 20, fontWeight: 800 }}>
                  {letter.to
                    ? isRu
                      ? `Для ${letter.to} 💌`
                      : `${letter.to} uchun maktub 💌`
                    : isRu
                      ? "Вам тайное письмо 💌"
                      : "Sizga sirli maktub keldi 💌"}
                </h2>
                <div style={{ fontSize: 12.5, color: "#FDE68A", fontWeight: 700 }}>
                  {formatSenderTag(letter, isRu)}
                </div>
              </div>

              <button
                type="button"
                className="btn-gold"
                style={{ width: "100%", height: 48, fontSize: 14.5 }}
                onClick={() => {
                  hapticImpact("heavy");
                  playBellChime(soundEnabled, "gift");
                  setOpened(true);
                }}
              >
                <MailOpen size={17} />
                <span>{isRu ? "Сорвать печать и прочитать" : "Muhrni ochib o'qish"}</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              style={{ width: "100%", display: "flex", flexDirection: "column", gap: 13 }}
            >
              <div
                style={{
                  background: "linear-gradient(170deg, #FFFDF7 0%, #F7EFE0 100%)",
                  color: "#1C1917",
                  borderRadius: 20,
                  padding: "20px 16px",
                  border: "1.5px solid #F5C451",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: "#B91C1C" }}>
                    {letter.to
                      ? isRu
                        ? `Дорогой(ая) ${letter.to},`
                        : `Aziz ${letter.to},`
                      : isRu
                        ? "С Новым 2027 годом!"
                        : "Yangi 2027-yil muborak!"}
                  </span>
                  <span style={{ fontSize: 11, color: "#B45309", fontWeight: 800 }}>✨ 2027</span>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    color: "#292524",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    fontWeight: 500,
                  }}
                >
                  {letter.body}
                </p>
                <div
                  style={{
                    borderTop: "1px dashed #DECBA7",
                    paddingTop: 8,
                    fontSize: 12,
                    fontWeight: 800,
                    color: "#78716C",
                    textAlign: "right",
                  }}
                >
                  {formatSenderTag(letter, isRu)}
                </div>
              </div>

              <button
                type="button"
                className="btn-gold"
                style={{ width: "100%", height: 46, fontSize: 14 }}
                onClick={handleReplyBack}
              >
                <Send size={15} />
                <span>
                  {letter.from
                    ? isRu
                      ? `Написать ответ ${letter.from}`
                      : `${letter.from}ga javob maktub yozish`
                    : isRu
                      ? "Написать письмо другу"
                      : "Do'stimga maktub yozish"}
                </span>
              </button>
              <button
                type="button"
                onClick={close}
                style={{ background: "transparent", border: 0, color: "#9FB8B2", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
              >
                {isRu ? "Перейти к ёлке" : "Archaga qaytish"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>,
    document.body,
  );
}

export function LettersTab() {
  const {
    botUsername,
    backendMode,
    bootstrap,
    tgId,
    lang,
    inbox,
    letterTarget,
    clearLetterTarget,
    showToast,
    refreshState,
    applyLiteState,
    sendLetter,
    guessWhoLetter,
    replyLetter,
    setDemoMidnightUnlocked,
    getMyLetterUrl,
    soundEnabled,
    circle,
    revealedClues,
  } = useAppStore();

  const isRu = lang === "ru";
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const [composeMode, setComposeMode] = useState<"friend" | "self">("friend");
  const [composeOpen, setComposeOpen] = useState(() => Boolean(letterTarget));
  const [selectedFriendTgId, setSelectedFriendTgId] = useState<number | null>(
    () => (letterTarget?.tgId ? letterTarget.tgId : null),
  );
  const [recipientName, setRecipientName] = useState(() => letterTarget?.name ?? "");
  const [text, setText] = useState("");
  const [hintType, setHintType] = useState<"anonymous" | "emoji" | "initial" | "named">("emoji");
  const [hintText, setHintText] = useState("🎄☕️");
  const [sending, setSending] = useState(false);
  const [readySent, setReadySent] = useState<StoredSentLetter | null>(null);
  const [listTab, setListTab] = useState<"inbox" | "sent">("inbox");
  const [sentLetters, setSentLetters] = useState<StoredSentLetter[]>(() => loadSentLetters());
  const [guessModalId, setGuessModalId] = useState<string | null>(null);
  const [replyTextMap, setReplyTextMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (letterTarget) {
      setComposeMode("friend");
      setComposeOpen(true);
      setSelectedFriendTgId(letterTarget.tgId);
      setRecipientName(letterTarget.name ?? "");
      setReadySent(null);
    }
  }, [letterTarget]);

  useEffect(() => {
    try {
      const pendingReply = window.sessionStorage.getItem("sa_reply_friend_name");
      if (pendingReply) {
        window.sessionStorage.removeItem("sa_reply_friend_name");
        setComposeMode("friend");
        setRecipientName(pendingReply);
        setSelectedFriendTgId(null);
        setComposeOpen(true);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const preloadedCount = Math.max(loadPreloadedBundleLocally().length, inbox.items.length);
  const myLetterUrl = getMyLetterUrl();
  const cd = getCountdownParts(inbox.opensAt, nowMs);
  const friendsList = circle.slots.filter((s) => s.filled && s.userId && s.name);
  const senderDisplayName =
    bootstrap.profile.name && bootstrap.profile.name !== "Mehmon" ? bootstrap.profile.name : "";

  const effectiveHintText =
    hintType === "emoji"
      ? hintText.trim() || "🎄"
      : hintType === "initial"
        ? (hintText.trim() || senderDisplayName.slice(0, 1) || "A").slice(0, 2).toUpperCase()
        : "";

  const canDeliverDirect =
    composeMode === "friend" &&
    backendMode === "live" &&
    selectedFriendTgId !== null &&
    Number.isFinite(selectedFriendTgId) &&
    selectedFriendTgId > 0 &&
    selectedFriendTgId !== tgId;

  const copyText = async (val: string, msg: string) => {
    hapticImpact("light");
    try {
      await navigator.clipboard.writeText(val);
      showToast(msg);
    } catch {
      showToast(val);
    }
  };

  const handleSubmit = async () => {
    const cleanBody = text.trim();
    if (cleanBody.length < 3) {
      showToast(isRu ? "Напишите хотя бы 3 символа" : "Kamida 3 ta belgi yozing");
      return;
    }

    // 1. Sealed letter to self (2027 capsule)
    if (composeMode === "self") {
      hapticImpact("medium");
      setSending(true);
      const res = await sendLetter({
        text: cleanBody,
        hintType,
        hintText: effectiveHintText || undefined,
        isSelfNote: true,
      });
      setSending(false);
      if (!res.ok) return;
      playBellChime(soundEnabled, "gift");
      setText("");
      setComposeOpen(false);
      const bonus = res.pointsEarned > 0 ? ` (+${res.pointsEarned} ⭐)` : "";
      showToast(
        isRu
          ? `Письмо себе запечатано до 00:00!${bonus}`
          : `O'zingizga maktub 00:00 gacha muhrlandi!${bonus}`,
      );
      return;
    }

    // 2. Letter to a friend
    const cleanRecipient = recipientName.trim().slice(0, 28);
    if (!canDeliverDirect && cleanRecipient.length < 2) {
      showToast(isRu ? "Введите имя друга (минимум 2 буквы)" : "Do'stingiz ismini kiriting (kamida 2 ta harf)");
      return;
    }

    const payload: SharedSealedLetter = {
      to: cleanRecipient || letterTarget?.name || (isRu ? "Друг" : "Do'stim"),
      body: cleanBody.slice(0, 280),
      hintType,
      hintText: effectiveHintText,
      from: hintType === "named" ? senderDisplayName : "",
      lang,
    };
    const shareUrl = buildSharedLetterUrl(payload);

    // 2a. Direct live delivery straight to friend's bot inbox when connected to live backend
    if (canDeliverDirect && selectedFriendTgId) {
      hapticImpact("medium");
      setSending(true);
      try {
        const res = await liteApi.createLetter({
          toTgId: selectedFriendTgId,
          text: payload.body,
          hintType: payload.hintType,
          hintText: payload.hintText || undefined,
          isSelfNote: false,
        });
        applyLiteState(res.state);
        if (letterTarget?.tgId === selectedFriendTgId) clearLetterTarget();
        const entry: StoredSentLetter = {
          ...payload,
          id: res.capsuleId || String(Date.now()),
          mode: "direct",
          shareUrl,
          createdAt: new Date().toISOString(),
        };
        setSentLetters(saveSentLetter(entry));
        setReadySent(entry);
        setText("");
        playBellChime(soundEnabled, "gift");
        const bonus = res.senderPointsAwarded > 0 ? ` (+${res.senderPointsAwarded} ⭐)` : "";
        showToast(
          isRu
            ? `Тайное письмо доставлено ${payload.to}!${bonus}`
            : `Sirli maktub ${payload.to}ga yetkazildi!${bonus}`,
        );
      } catch (err) {
        showToast(err instanceof Error ? err.message : "Xatolik");
      } finally {
        setSending(false);
      }
      return;
    }

    // 2b. Universal shareable wax-sealed envelope link (works for ANY Telegram friend!)
    hapticImpact("heavy");
    playBellChime(soundEnabled, "gift");
    const entry: StoredSentLetter = {
      ...payload,
      id: String(Date.now()).slice(-7),
      mode: "link",
      shareUrl,
      createdAt: new Date().toISOString(),
    };
    setSentLetters(saveSentLetter(entry));
    setReadySent(entry);
    setText("");
    showToast(
      isRu
        ? `Конверт для ${payload.to} запечатан — отправьте в Telegram!`
        : `${payload.to} uchun konvert muhrlandi — Telegramda yuboring!`,
    );
  };

  const handleShareSent = (entry: StoredSentLetter) => {
    hapticImpact("medium");
    shareViaTelegram(entry.shareUrl, getLetterShareMessage(entry, isRu));
  };

  const handleGuessCandidate = async (capsuleId: string, candidateId: string, candidateName: string) => {
    hapticImpact("light");
    setGuessModalId(null);
    await guessWhoLetter(capsuleId, candidateId, candidateName);
  };

  const handleReply = async (capsuleId: string) => {
    const reply = replyTextMap[capsuleId]?.trim();
    if (!reply) return;
    await replyLetter(capsuleId, reply);
    setReplyTextMap((m) => ({ ...m, [capsuleId]: "" }));
  };

  const handleMidnightCheck = async () => {
    hapticImpact("heavy");
    if (backendMode === "offline") {
      const demoManifest: MidnightKeyManifest = {
        campaignId: 2027,
        crkHex: "a".repeat(64),
        releasedAt: new Date().toISOString(),
        revokedCapsuleIds: [],
      };
      setDemoMidnightUnlocked(demoManifest);
      showToast(isRu ? "🎆 Открыто в режиме предпросмотра!" : "🎆 Maktublar sinov rejimida ochildi!");
      return;
    }
    await refreshState(false);
  };

  const starters = isRu ? QUICK_STARTERS.ru : QUICK_STARTERS.uz;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {/* Hero Header + 4-Tile New Year Countdown */}
      <div className="mission-card" style={{ display: "flex", flexDirection: "column", gap: 12, padding: "15px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <div>
            <div style={{ fontSize: 17.5, fontWeight: 800, letterSpacing: "-0.015em", display: "flex", alignItems: "center", gap: 7 }}>
              <Mail size={17} color="#F5C451" />
              <span>{isRu ? "Тайные письма 2027" : "Sirli Maktublar 2027"}</span>
            </div>
            <div style={{ fontSize: 11.5, color: "#8FA6A1", marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
              <ShieldCheck size={12} color="#34D399" />
              <span>
                {backendMode === "live"
                  ? isRu
                    ? `Синхронно · получено ${inbox.totalCount}`
                    : `Sinxron · ${inbox.totalCount} ta qabul qilingan`
                  : isRu
                    ? `Доступно · ${preloadedCount} в ящике`
                    : `Qutida ${preloadedCount} ta · ${sentLetters.length} ta yuborilgan`}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn-ghost icon-btn"
            aria-label={isRu ? "Скопировать ссылку для писем" : "Maktub havolamni nusxalash"}
            onClick={() =>
              void copyText(myLetterUrl, isRu ? "Ссылка для писем скопирована!" : "Maktub havolangiz nusxalandi!")
            }
          >
            <Copy size={14} color="#FDE68A" />
          </button>
        </div>

        {/* 4 Glass Countdown Tiles */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7, textAlign: "center" }}>
          {[
            { v: cd.days, l: isRu ? "Дней" : "Kun" },
            { v: cd.hours, l: isRu ? "Часов" : "Soat" },
            { v: cd.mins, l: isRu ? "Минут" : "Daqiqa" },
            { v: cd.secs, l: isRu ? "Секунд" : "Soniya" },
          ].map((tile) => (
            <div
              key={tile.l}
              style={{
                background: "rgba(2, 13, 11, 0.72)",
                border: "1px solid rgba(245, 196, 81, 0.2)",
                borderRadius: 13,
                padding: "8px 4px",
              }}
            >
              <div className="mono tabular" style={{ fontSize: 18, fontWeight: 800, color: "#FDE68A", lineHeight: 1.1 }}>
                {tile.v}
              </div>
              <div style={{ fontSize: 9.8, color: "#7F9993", marginTop: 2, fontWeight: 700 }}>{tile.l}</div>
            </div>
          ))}
        </div>

        {/* Primary dual action row */}
        <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 8 }}>
          <button
            type="button"
            className="btn-gold"
            style={{ height: 43, fontSize: 13, padding: "0 12px" }}
            onClick={() => {
              hapticImpact("light");
              setComposeMode("friend");
              setReadySent(null);
              setComposeOpen((o) => (composeMode === "friend" ? !o : true));
            }}
          >
            <Send size={14} />
            <span>{isRu ? "Написать другу" : "Do'stga yozish"}</span>
          </button>
          <button
            type="button"
            className="btn-ghost"
            style={{ height: 43, fontSize: 12.5, padding: "0 10px" }}
            onClick={() => {
              hapticImpact("light");
              shareViaTelegram(
                myLetterUrl,
                isRu
                  ? `💌 Напиши мне тайное новогоднее письмо до 1 января 00:00! @${botUsername}`
                  : `💌 Menga 1-yanvar 00:00 gacha sirli Yangi yil maktubi yoz! @${botUsername}`,
              );
            }}
          >
            <Share2 size={14} color="#34D399" />
            <span>{isRu ? "Собрать письма" : "Maktub yig'ish"}</span>
          </button>
        </div>
      </div>

      {/* Expandable Friend / Self Letter Composer */}
      <AnimatePresence initial={false}>
        {composeOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="dash-card"
            style={{ display: "flex", flexDirection: "column", gap: 11 }}
          >
            {readySent ? (
              <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 11, padding: "6px 2px" }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 30%, #FB7185, #DC2626 60%, #881337)",
                    border: "2px solid #FDE68A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#FEF3C7",
                    boxShadow: "0 8px 22px rgba(220, 38, 38, 0.38)",
                  }}
                >
                  <Check size={24} strokeWidth={3} />
                </div>
                <div>
                  <div style={{ fontSize: 16.5, fontWeight: 800 }}>
                    {readySent.mode === "direct"
                      ? isRu
                        ? `Письмо отправлено ${readySent.to}!`
                        : `${readySent.to}ga maktub yetkazildi!`
                      : isRu
                        ? `Конверт для ${readySent.to} запечатан!`
                        : `${readySent.to} uchun konvert muhrlandi!`}
                  </div>
                  <div style={{ fontSize: 12, color: "#9FB8B2", marginTop: 3 }}>
                    {readySent.mode === "direct"
                      ? isRu
                        ? "Вы также можете переслать красивый интерактивный конверт в Telegram."
                        : "Xohlasangiz, chiroyli ochiladigan konvert havolasini chatiga ham yuborishingiz mumkin."
                      : isRu
                        ? "Отправьте ссылку другу в Telegram — он сможет сорвать печать 2027 и ответить!"
                        : "Havolani do'stingizga yuboring — u 2027 muhrini ochib o'qiydi va sizga javob yozishi mumkin!"}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-gold"
                  style={{ width: "100%", height: 45, fontSize: 13.5 }}
                  onClick={() => handleShareSent(readySent)}
                >
                  <Share2 size={15} />
                  <span>{isRu ? `Отправить ${readySent.to} в Telegram` : `${readySent.to}ga Telegramda yuborish`}</span>
                </button>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, width: "100%" }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ height: 38, fontSize: 12 }}
                    onClick={() =>
                      void copyText(
                        readySent.shareUrl,
                        isRu ? "Ссылка конверта скопирована!" : "Konvert havolasi nusxalandi!",
                      )
                    }
                  >
                    <Copy size={13} color="#FDE68A" />
                    <span>{isRu ? "Копировать" : "Nusxalash"}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ height: 38, fontSize: 12 }}
                    onClick={() => {
                      setReadySent(null);
                      setRecipientName("");
                      setSelectedFriendTgId(null);
                    }}
                  >
                    <UserPlus size={13} color="#34D399" />
                    <span>{isRu ? "Ещё другу" : "Yana yozish"}</span>
                  </button>
                </div>

                {selectedFriendTgId && readySent.mode === "link" && (
                  <button
                    type="button"
                    onClick={() =>
                      shareViaTelegram(
                        `https://t.me/${botUsername}?start=letter_${selectedFriendTgId}`,
                        isRu ? "💌 Тайное письмо через бота" : "💌 Bot orqali sirli maktub",
                      )
                    }
                    style={{ background: "transparent", border: 0, color: "#9FB8B2", fontSize: 11.5, fontWeight: 700, cursor: "pointer" }}
                  >
                    {isRu ? "Или отправить через бота →" : "Yoki bot orqali muhrlash →"}
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Friend vs Self toggle */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <div
                    style={{
                      flex: 1,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 4,
                      background: "rgba(2, 13, 11, 0.72)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: 12,
                      padding: 3,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setComposeMode("friend")}
                      style={{
                        border: 0,
                        borderRadius: 9,
                        padding: "7px 8px",
                        fontSize: 12,
                        fontWeight: 800,
                        cursor: "pointer",
                        background: composeMode === "friend" ? "rgba(245, 196, 81, 0.22)" : "transparent",
                        color: composeMode === "friend" ? "#FEF3C7" : "#8FA6A1",
                      }}
                    >
                      💌 {isRu ? "Другу" : "Do'stga"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setComposeMode("self")}
                      style={{
                        border: 0,
                        borderRadius: 9,
                        padding: "7px 8px",
                        fontSize: 12,
                        fontWeight: 800,
                        cursor: "pointer",
                        background: composeMode === "self" ? "rgba(245, 196, 81, 0.22)" : "transparent",
                        color: composeMode === "self" ? "#FEF3C7" : "#8FA6A1",
                      }}
                    >
                      🔒 {isRu ? "Себе (2027)" : "O'zimga"}
                    </button>
                  </div>
                  <button
                    type="button"
                    aria-label={isRu ? "Закрыть" : "Yopish"}
                    className="btn-ghost icon-btn"
                    onClick={() => {
                      setComposeOpen(false);
                      if (letterTarget) clearLetterTarget();
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Friend Recipient Picker */}
                {composeMode === "friend" && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {friendsList.length > 0 && (
                      <div className="no-scrollbar" style={{ display: "flex", gap: 6, overflowX: "auto" }}>
                        {friendsList.slice(0, 12).map((f) => {
                          const numericId = Number(String(f.userId).replace(/\D/g, ""));
                          const active =
                            (selectedFriendTgId !== null && selectedFriendTgId === numericId) ||
                            (selectedFriendTgId === null && recipientName === f.name);
                          return (
                            <button
                              key={f.userId}
                              type="button"
                              onClick={() => {
                                hapticImpact("light");
                                setRecipientName(f.name || "");
                                setSelectedFriendTgId(numericId > 1000 ? numericId : null);
                              }}
                              className={`vibe-chip ${active ? "active" : ""}`}
                              style={{ flex: "0 0 auto", padding: "5px 10px" }}
                            >
                              <span>{f.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    <div className="onboard-field" style={{ height: 42 }}>
                      <User size={15} color="#F5C451" style={{ flexShrink: 0 }} />
                      <input
                        className="onboard-input"
                        style={{ fontSize: 13.5 }}
                        maxLength={28}
                        value={recipientName}
                        onChange={(e) => {
                          setRecipientName(e.target.value);
                          setSelectedFriendTgId(null);
                        }}
                        placeholder={isRu ? "Кому? Например: Мадина или Сардор" : "Kimga? Masalan: Madina yoki Sardor"}
                      />
                      {canDeliverDirect && (
                        <span
                          style={{
                            fontSize: 10,
                            fontWeight: 800,
                            color: "#6EE7B7",
                            background: "rgba(16, 185, 129, 0.18)",
                            border: "1px solid rgba(52, 211, 153, 0.4)",
                            borderRadius: 999,
                            padding: "2px 7px",
                            flexShrink: 0,
                          }}
                        >
                          {isRu ? "В бот" : "Botga"}
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Message textarea + counter */}
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                  <textarea
                    className="input-dark"
                    rows={3}
                    maxLength={280}
                    style={{ resize: "none", lineHeight: 1.45, fontSize: 13.5 }}
                    placeholder={
                      composeMode === "friend"
                        ? isRu
                          ? "Напишите тёплое поздравление или маленький секрет..."
                          : "Samimiy tilagingizni yoki yashirin gapingizni yozing..."
                        : isRu
                          ? "Обещание или пожелание себе в 2027 год..."
                          : "O'zingizga 2027-yil uchun tilak yoki maqsad yozing..."
                    }
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div className="no-scrollbar" style={{ display: "flex", gap: 5, overflowX: "auto", paddingRight: 8 }}>
                      {starters.map((s, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            hapticImpact("light");
                            setText(s);
                          }}
                          style={{
                            flex: "0 0 auto",
                            background: "rgba(255,255,255,0.05)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "#A7C0BA",
                            borderRadius: 999,
                            padding: "3px 9px",
                            fontSize: 10.5,
                            fontWeight: 600,
                            cursor: "pointer",
                          }}
                        >
                          ✨ {isRu ? `Идея ${idx + 1}` : `Tayyor ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                    <span className="tabular" style={{ fontSize: 10.5, color: "#6F8782", flexShrink: 0 }}>
                      {text.length}/280
                    </span>
                  </div>
                </div>

                {/* Tactile 4-button signature/hint selector */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--text-secondary)" }}>
                    {isRu ? "Как подписать конверт?" : "Konvert qanday imzolansin?"}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                    {HINT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          hapticImpact("light");
                          setHintType(opt.id);
                          if (opt.id === "initial" && senderDisplayName) {
                            setHintText(senderDisplayName.slice(0, 1).toUpperCase());
                          } else if (opt.id === "emoji" && !hintText.trim()) {
                            setHintText("🎄☕️");
                          }
                        }}
                        className={`vibe-chip ${hintType === opt.id ? "active" : ""}`}
                        style={{ justifyContent: "flex-start", padding: "7px 10px" }}
                      >
                        <span>{opt.icon}</span>
                        <span>{isRu ? opt.ru : opt.uz}</span>
                      </button>
                    ))}
                  </div>

                  {hintType === "emoji" && (
                    <div className="no-scrollbar" style={{ display: "flex", gap: 6, overflowX: "auto", alignItems: "center" }}>
                      {QUICK_EMOJIS.map((em) => (
                        <button
                          key={em}
                          type="button"
                          onClick={() => setHintText(em)}
                          style={{
                            flex: "0 0 auto",
                            padding: "5px 9px",
                            borderRadius: 10,
                            border: hintText === em ? "1.5px solid #F5C451" : "1px solid rgba(255,255,255,0.1)",
                            background: hintText === em ? "rgba(245,196,81,0.18)" : "rgba(255,255,255,0.04)",
                            fontSize: 13,
                            cursor: "pointer",
                          }}
                        >
                          {em}
                        </button>
                      ))}
                    </div>
                  )}

                  {hintType === "initial" && (
                    <input
                      className="input-dark"
                      maxLength={2}
                      style={{ padding: "8px 12px", fontSize: 13 }}
                      placeholder={isRu ? "Первая буква имени (напр. Л)" : "Bosh harfingiz (masalan L)"}
                      value={hintText}
                      onChange={(e) => setHintText(e.target.value)}
                    />
                  )}
                </div>

                <button
                  type="button"
                  className="btn-gold"
                  style={{ width: "100%", height: 45, fontSize: 13.5 }}
                  disabled={sending}
                  onClick={() => void handleSubmit()}
                >
                  <Lock size={15} />
                  <span>
                    {sending
                      ? isRu
                        ? "Запечатываем..."
                        : "Muhrlanmoqda..."
                      : composeMode === "self"
                        ? isRu
                          ? "Запечатать себе до 2027 (+10 ⭐)"
                          : "O'zimga muhrlash (+10 ⭐)"
                        : canDeliverDirect
                          ? isRu
                            ? `Отправить ${recipientName} (+10 ⭐)`
                            : `${recipientName}ga to'g'ridan-to'g'ri yuborish (+10 ⭐)`
                          : isRu
                            ? "Запечатать конверт для друга"
                            : "Do'st uchun konvertni muhrlash"}
                  </span>
                </button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inbox / Sent Switcher */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 6,
          background: "rgba(5, 22, 19, 0.82)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 14,
          padding: 4,
        }}
      >
        <button
          type="button"
          onClick={() => setListTab("inbox")}
          style={{
            border: 0,
            borderRadius: 10,
            padding: "8px",
            fontSize: 12,
            fontWeight: 800,
            cursor: "pointer",
            background: listTab === "inbox" ? "rgba(245, 196, 81, 0.2)" : "transparent",
            color: listTab === "inbox" ? "#FEF3C7" : "#8FA6A1",
          }}
        >
          📥 {isRu ? `Входящие (${inbox.totalCount})` : `Kelganlar (${inbox.totalCount})`}
        </button>
        <button
          type="button"
          onClick={() => setListTab("sent")}
          style={{
            border: 0,
            borderRadius: 10,
            padding: "8px",
            fontSize: 12,
            fontWeight: 800,
            cursor: "pointer",
            background: listTab === "sent" ? "rgba(245, 196, 81, 0.2)" : "transparent",
            color: listTab === "sent" ? "#FEF3C7" : "#8FA6A1",
          }}
        >
          📤 {isRu ? `Отправленные (${sentLetters.length})` : `Yuborilganlar (${sentLetters.length})`}
        </button>
      </div>

      {/* INBOX TAB */}
      {listTab === "inbox" && (
        <>
          {!inbox.isMidnightUnlocked && inbox.items.length > 0 && (
            <div
              className="dash-card"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "11px 13px",
                borderColor: "rgba(251, 113, 133, 0.35)",
              }}
            >
              <div style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 6 }}>
                <Lock size={13} color="#FB7185" />
                <span>{isRu ? "Откроются 1 января в 00:00" : "1-yanvar 00:00 da ochiladi"}</span>
              </div>
              <button
                type="button"
                className="btn-ghost"
                style={{ fontSize: 11, padding: "6px 10px" }}
                onClick={() => void handleMidnightCheck()}
              >
                {backendMode === "offline" ? <Unlock size={12} /> : <RefreshCw size={12} />}
                <span>{backendMode === "offline" ? (isRu ? "Тест 00:00" : "Sinov") : isRu ? "Обновить" : "Yangilash"}</span>
              </button>
            </div>
          )}

          {inbox.items.length === 0 ? (
            <div
              className="dash-card"
              style={{
                textAlign: "center",
                padding: "24px 16px",
                display: "flex",
                flexDirection: "column",
                gap: 8,
                alignItems: "center",
              }}
            >
              <div style={{ fontSize: 32 }}>💌</div>
              <div style={{ fontWeight: 800, fontSize: 14.5 }}>
                {isRu ? "Ящик пока пуст" : "Hozircha kelgan maktub yo'q"}
              </div>
              <div style={{ fontSize: 12, color: "#8FA6A1", lineHeight: 1.45, maxWidth: 270 }}>
                {isRu
                  ? "Напишите запечатанный конверт другу или отправьте свою ссылку — тайные письма появятся здесь."
                  : "Do'stingizga sirli konvert yozib yuboring yoki o'z havolangizni ulashing — javoblar shu yerda yig'iladi."}
              </div>
            </div>
          ) : (
            inbox.items.map((item) => {
              const plainText = item.text;
              const isUnlocked = Boolean(plainText);
              const itemClues = revealedClues.filter((c) => c.capsuleId === item.capsuleId);
              const hintLabel =
                item.hintType === "emoji"
                  ? isRu
                    ? "Эмодзи"
                    : "Emoji"
                  : item.hintType === "initial"
                    ? isRu
                      ? "Буква"
                      : "Bosh harf"
                    : isRu
                      ? "Подсказка"
                      : "Ishora";

              return (
                <div key={item.capsuleId} className="dash-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="pill">
                      {isUnlocked ? <MailOpen size={13} /> : <Lock size={13} />}
                      {item.senderDisplay
                        ? item.senderDisplay
                        : item.hintText
                          ? `${hintLabel}: ${item.hintText}`
                          : isRu
                            ? "Тайный отправитель"
                            : "Sirli muallif"}
                    </span>
                    <span className="mono" style={{ fontSize: 11, color: "#6F8782" }}>
                      #{item.capsuleId.slice(-4)}
                    </span>
                  </div>

                  {isUnlocked ? (
                    <div
                      style={{
                        fontSize: 14,
                        lineHeight: 1.55,
                        background: "rgba(2, 13, 11, 0.72)",
                        padding: 12,
                        borderRadius: 13,
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {plainText}
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div
                        style={{
                          fontSize: 13,
                          color: "#E2E8F0",
                          background: "rgba(2, 13, 11, 0.6)",
                          padding: "10px 12px",
                          borderRadius: 13,
                        }}
                      >
                        <span>{isRu ? "🔒 Запечатано:" : "🔒 Muhrlangan:"}</span>{" "}
                        <span style={{ filter: "blur(4px)", userSelect: "none", opacity: 0.6 }}>
                          {isRu
                            ? "пусть в новом году всегда сопутствуют радость и удача"
                            : "yangi yilda doim kulib yur va omading kelsin"}
                        </span>
                      </div>
                      {itemClues.map((clue) => (
                        <div
                          key={clue.id}
                          style={{
                            fontSize: 12,
                            color: "#FDE68A",
                            background: "rgba(245, 196, 81, 0.12)",
                            border: "1px solid rgba(245, 196, 81, 0.28)",
                            borderRadius: 10,
                            padding: "6px 10px",
                          }}
                        >
                          🔍 {isRu ? clue.textRu : clue.textUz}
                        </div>
                      ))}
                    </div>
                  )}

                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    {!item.guessedCorrectly && item.guessAttemptsLeft > 0 && friendsList.length > 0 && (
                      <button
                        type="button"
                        className="btn-ghost"
                        style={{ fontSize: 11.5, padding: "6px 11px" }}
                        onClick={() => setGuessModalId(guessModalId === item.capsuleId ? null : item.capsuleId)}
                      >
                        <Sparkles size={12} color="#F5C451" />
                        {isRu ? `Кто написал? (${item.guessAttemptsLeft})` : `Kim yozgan? (${item.guessAttemptsLeft})`}
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn-ghost"
                      style={{ fontSize: 11.5, padding: "6px 10px", color: "#FDA4AF" }}
                      onClick={() => showToast(isRu ? "Жалоба отправлена" : "Shikoyat yuborildi")}
                    >
                      <Flag size={11} />
                      {isRu ? "Пожаловаться" : "Shikoyat"}
                    </button>
                  </div>

                  {guessModalId === item.capsuleId && (
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {friendsList.map((f) => (
                        <button
                          key={f.userId}
                          type="button"
                          className="vibe-chip"
                          style={{ flex: "0 0 auto" }}
                          onClick={() => void handleGuessCandidate(item.capsuleId, f.userId!, f.name!)}
                        >
                          {f.name}
                        </button>
                      ))}
                    </div>
                  )}

                  {isUnlocked && !item.replyText && (
                    <div style={{ display: "flex", gap: 7 }}>
                      <input
                        className="input-dark"
                        style={{ padding: "8px 11px", fontSize: 13 }}
                        placeholder={isRu ? "Ответить поздравлением..." : "Javob tabrigi yozish..."}
                        value={replyTextMap[item.capsuleId] ?? ""}
                        onChange={(e) => setReplyTextMap((m) => ({ ...m, [item.capsuleId]: e.target.value }))}
                      />
                      <button type="button" className="btn-gold" style={{ padding: "0 13px" }} onClick={() => void handleReply(item.capsuleId)}>
                        <Send size={14} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </>
      )}

      {/* SENT LETTERS TAB */}
      {listTab === "sent" && (
        sentLetters.length === 0 ? (
          <div
            className="dash-card"
            style={{
              textAlign: "center",
              padding: "24px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              alignItems: "center",
            }}
          >
            <div style={{ fontSize: 30 }}>✉️</div>
            <div style={{ fontWeight: 800, fontSize: 14.5 }}>
              {isRu ? "Вы ещё не отправляли писем" : "Hali do'stlarga maktub yubormagansiz"}
            </div>
            <button
              type="button"
              className="btn-gold"
              style={{ marginTop: 4, height: 40, fontSize: 12.5 }}
              onClick={() => {
                setComposeMode("friend");
                setReadySent(null);
                setComposeOpen(true);
              }}
            >
              <Send size={13} />
              <span>{isRu ? "Написать первое письмо" : "Birinchi maktubni yozish"}</span>
            </button>
          </div>
        ) : (
          sentLetters.map((entry) => (
            <div key={entry.id} className="dash-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 800, fontSize: 13.5, color: "#F8FAFC" }}>
                  💌 {entry.to}
                </span>
                <span className="pill" style={{ fontSize: 10, padding: "2px 8px" }}>
                  {formatSenderTag(entry, isRu)}
                </span>
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  color: "#B9CDC8",
                  lineHeight: 1.45,
                  background: "rgba(2, 13, 11, 0.56)",
                  borderRadius: 11,
                  padding: "8px 10px",
                }}
              >
                {entry.body}
              </div>
              <div style={{ display: "flex", gap: 7 }}>
                <button
                  type="button"
                  className="btn-gold"
                  style={{ flex: 1, height: 35, fontSize: 11.5, borderRadius: 11 }}
                  onClick={() => handleShareSent(entry)}
                >
                  <Share2 size={12} />
                  <span>{isRu ? "Переслать" : "Telegramda yuborish"}</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ height: 35, padding: "0 11px", fontSize: 11.5, borderRadius: 11 }}
                  onClick={() =>
                    void copyText(entry.shareUrl, isRu ? "Ссылка скопирована!" : "Havola nusxalandi!")
                  }
                >
                  <Copy size={12} color="#FDE68A" />
                </button>
              </div>
            </div>
          ))
        )
      )}
    </div>
  );
}
