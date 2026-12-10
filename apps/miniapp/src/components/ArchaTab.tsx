import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Camera,
  Check,
  ChevronDown,
  Copy,
  Gift,
  Minus,
  Music,
  Palette,
  Plus,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { LOCAL_TREE_SKINS } from "../data/catalog";
import { playBellChime, startHolidaySong, stopHolidaySong } from "../lib/sound";
import { computeFriendsSummary, computeStageProgress } from "../lib/stats";
import { hapticImpact, shareViaTelegram } from "../lib/telegram";
import {
  buildPreviewSlots,
  computeProgression,
  getProgressionLabel,
  HOURLY_COOLDOWN_MS,
  STYLE_PRESETS,
  useAppStore,
  type RevealedClue,
} from "../store/useAppStore";
import { CountryFlag } from "./CountryFlag";
import { ArchaScene } from "./ArchaScene";
import { downloadStoryPosterPng } from "./ArchaModals";
import { SoulScannerModal } from "./SoulScannerModal";
import { generateViralDeck } from "../data/questionBank";

function formatCountdown(ms: number): string {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

const MILESTONES = [
  { count: 0, label: "0", x: 24 },
  { count: 3, label: "3", x: 102 },
  { count: 5, label: "5", x: 180 },
  { count: 10, label: "10", x: 258 },
  { count: 15, label: "15+", x: 336 },
] as const;

function computeTrackRatio(friendsCount: number): number {
  const c = Math.max(0, friendsCount);
  if (c >= 15) return 1;
  const stops = [0, 3, 5, 10, 15];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i]!;
    const b = stops[i + 1]!;
    if (c <= b) {
      return (i + (c - a) / (b - a)) / (stops.length - 1);
    }
  }
  return 1;
}

function GrowthJourneyGraph({ friendsCount }: { friendsCount: number }) {
  const ratio = computeTrackRatio(friendsCount);
  const startX = MILESTONES[0].x;
  const endX = MILESTONES[4].x;
  const fillX = startX + (endX - startX) * ratio;

  return (
    <svg
      viewBox="0 0 360 52"
      width="100%"
      height="52"
      role="img"
      aria-label={`${friendsCount} / 15+`}
      style={{ display: "block", overflow: "visible" }}
    >
      <defs>
        <linearGradient id="saTrackGrad" x1="24" y1="0" x2="336" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="55%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#F5C451" />
        </linearGradient>
        <radialGradient id="saBeaconGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(253, 226, 130, 0.72)" />
          <stop offset="100%" stopColor="rgba(253, 226, 130, 0)" />
        </radialGradient>
      </defs>

      {/* Base rail */}
      <line
        x1={startX}
        y1={20}
        x2={endX}
        y2={20}
        stroke="rgba(255, 255, 255, 0.1)"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Filled luminous horizontal rail */}
      <motion.rect
        x={startX}
        y={17}
        height={6}
        rx={3}
        initial={false}
        animate={{ width: Math.max(0, fillX - startX) }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        fill="url(#saTrackGrad)"
      />

      {/* Ambient glow halo on current progress edge */}
      <motion.circle
        cy={20}
        r={14}
        initial={false}
        animate={{ cx: fillX }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        fill="url(#saBeaconGlow)"
      />

      {/* Milestone landmark nodes */}
      {MILESTONES.map((m, idx) => {
        const reached = friendsCount >= m.count;
        const isNext = !reached && (idx === 0 || friendsCount >= MILESTONES[idx - 1]!.count);
        return (
          <g key={m.count}>
            <circle
              cx={m.x}
              cy={20}
              r={reached ? 9 : isNext ? 8.5 : 7}
              fill={reached ? (idx >= 3 ? "#F5C451" : "#10B981") : "#07221D"}
              stroke={reached ? "#FEF9C3" : isNext ? "#F5C451" : "rgba(255,255,255,0.22)"}
              strokeWidth={reached || isNext ? 2 : 1.5}
              strokeDasharray={isNext ? "2.5 2" : undefined}
            />
            {reached && (
              <path
                d={`M${m.x - 3.3} 20.1 L${m.x - 1} 22.4 L${m.x + 3.5} 17.8`}
                fill="none"
                stroke="#041512"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <text
              x={m.x}
              y={44}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight={reached || isNext ? "800" : "600"}
              fill={reached ? "#FDE68A" : isNext ? "#F8FAFC" : "#7B948E"}
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ArchaTab() {
  const {
    lang,
    bootstrap,
    countryCode,
    countryLabel,
    circle,
    friendMetaMap,
    previewFriendsCount,
    inbox,
    operations,
    deckSeed,
    questionCount,
    soundEnabled,
    setActiveTab,
    setPreferredQuizSubMode,
    setActiveModal,
    selectTreeSkin,
    lastHourlyClaimAt,
    goldenBoostUntil,
    placedOrnaments,
    activePresetId,
    applyStylePreset,
    getMyReferralUrl,
    setPreviewFriendsCount,
    claimHourlyGift,
    triggerTreeSpark,
    showToast,
  } = useAppStore();

  const [zoom, setZoom] = useState(1);
  const [burstKey, setBurstKey] = useState(0);
  const [now, setNow] = useState(() => Date.now());
  const [latestClue, setLatestClue] = useState<RevealedClue | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [soulScannerOpen, setSoulScannerOpen] = useState(false);
  const [showDemoStrip, setShowDemoStrip] = useState(false);
  const [expandRanking, setExpandRanking] = useState(false);

  const isRu = lang === "ru";
  const isPreview = previewFriendsCount !== null;
  const realFriendsCount = circle.progression.friendsCount;
  const friendsCount = isPreview ? previewFriendsCount : realFriendsCount;
  const displayProgression = isPreview ? computeProgression(previewFriendsCount) : circle.progression;
  const previewBuilt = isPreview ? buildPreviewSlots(previewFriendsCount) : null;
  const displaySlots = previewBuilt ? previewBuilt.slots : circle.slots;
  const displayMetaMap = previewBuilt ? previewBuilt.metaMap : friendMetaMap;

  const stageStats = computeStageProgress(friendsCount);
  const friendsSummary = computeFriendsSummary(displaySlots, questionCount, displayMetaMap);
  const hasSavedQuiz = operations.some((o) => o.type === "quiz_saved");
  const prevStageRef = useRef(displayProgression.stage);

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (displayProgression.stage > prevStageRef.current) {
      setBurstKey((k) => k + 1);
      playBellChime(soundEnabled, "grow");
      hapticImpact("heavy");
    }
    prevStageRef.current = displayProgression.stage;
  }, [displayProgression.stage, soundEnabled]);

  useEffect(() => {
    if (friendsCount >= 15 && soundEnabled) {
      startHolidaySong(true);
    } else {
      stopHolidaySong();
    }
    return () => stopHolidaySong();
  }, [friendsCount, soundEnabled]);

  const activeSkin = LOCAL_TREE_SKINS.find((t) => t.slug === circle.archType) ?? LOCAL_TREE_SKINS[0]!;
  const rankedFriends = [...displaySlots.filter((s) => s.filled)].sort((a, b) => (b.score ?? 0) - (a.score ?? 0));

  const cooldownLeftMs = lastHourlyClaimAt ? Math.max(0, HOURLY_COOLDOWN_MS - (now - lastHourlyClaimAt)) : 0;
  const hourlyReady = cooldownLeftMs === 0;
  const isGolden = Boolean(goldenBoostUntil && goldenBoostUntil > now);
  const refUrl = getMyReferralUrl();

  const firstQuestionTeaser = (() => {
    const q0 = generateViralDeck(deckSeed, questionCount)[0];
    if (!q0) return "";
    const raw = isRu ? q0.textRu : q0.textUz;
    return raw.replace(/\{name\}/g, bootstrap.profile.name);
  })();

  const shareText = firstQuestionTeaser
    ? isRu
      ? `🤫 «${firstQuestionTeaser}» — угадаешь про меня? Ответь на ${questionCount} секретных вопросов и зажги мою ёлку 👇`
      : `🤫 «${firstQuestionTeaser}» — topa olasanmi? Men haqimdagi ${questionCount} ta sirli savolni yech va archamni o'stir 👇`
    : isRu
      ? `🎄 Проверь, насколько % ты знаешь ${bootstrap.profile.name}! Ответь на ${questionCount} вопросов и зажги ёлку 👇`
      : `🎄 ${bootstrap.profile.name}ni nechchi % bilishingni tekshir! ${questionCount} ta savolga javob ber va archasini o'stir 👇`;

  const handleShare = () => {
    hapticImpact("medium");
    shareViaTelegram(refUrl, shareText);
  };

  const handleCopyLink = async () => {
    hapticImpact("light");
    try {
      await navigator.clipboard.writeText(refUrl);
      showToast(isRu ? "Ссылка скопирована!" : "Havola nusxalandi!");
    } catch {
      showToast(refUrl);
    }
  };

  const handleDownloadStory = () => {
    hapticImpact("medium");
    downloadStoryPosterPng(bootstrap.profile.name, countryLabel, realFriendsCount, lang);
    navigator.clipboard?.writeText(refUrl).catch(() => undefined);
    showToast(
      isRu ? "Story (9:16) скачан, ссылка скопирована!" : "Story (9:16) yuklandi va havola nusxalandi!",
    );
  };

  const openQuizBuilder = () => {
    hapticImpact("medium");
    setPreferredQuizSubMode("create");
    setActiveTab("quiz");
  };

  const handleClaimHourly = async () => {
    const res = await claimHourlyGift();
    if (!res.ok) {
      hapticImpact("light");
      showToast(
        isRu
          ? `Следующий подарок через ${formatCountdown(cooldownLeftMs)}`
          : `Keyingi sovg'a ${formatCountdown(cooldownLeftMs)} dan keyin`,
      );
      return;
    }
    hapticImpact("heavy");
    playBellChime(soundEnabled, "gift");
    setBurstKey((k) => k + 1);
    if (res.unlockedClue) setLatestClue(res.unlockedClue);
    showToast(
      res.unlockedClue
        ? isRu
          ? `🎁 +${res.pointsEarned} баллов и новая подсказка о письме!`
          : `🎁 +${res.pointsEarned} ball va sirli maktubdan yangi ishora!`
        : isRu
          ? `🎁 +${res.pointsEarned} баллов начислено!`
          : `🎁 +${res.pointsEarned} ball qo'shildi!`,
    );
  };

  const handleSparkShake = async () => {
    hapticImpact("medium");
    playBellChime(soundEnabled, "spark");
    setBurstKey((k) => k + 1);
    const { pointsEarned } = await triggerTreeSpark();
    if (pointsEarned > 0) {
      showToast(
        isRu
          ? `✨ +${pointsEarned} баллов за звёздное сияние!`
          : `✨ +${pointsEarned} ball! Archa uchqunlari yoqildi!`,
      );
    }
  };

  const nextRewardLine = stageStats.isMaxStage
    ? isRu
      ? `🎉 Максимальный этап! ${friendsCount} друзей в праздничном хороводе.`
      : `🎉 Eng yuqori bosqich! ${friendsCount} ta do'st bayram xorovodida.`
    : friendsCount < 3
      ? isRu
        ? `Ещё ${3 - friendsCount} друг(а) — ёлка вырастет, появятся огни и подарки`
        : `Yana ${3 - friendsCount} ta do'st — archa o'sadi, chiroqlar va sovg'alar yonadi`
      : friendsCount < 5
        ? isRu
          ? `Ещё ${5 - friendsCount} друг(а) — откроются сладости и новые игрушки`
          : `Yana ${5 - friendsCount} ta do'st — shirinliklar va yangi bezaklar ochiladi`
        : friendsCount < 10
          ? isRu
            ? `Ещё ${10 - friendsCount} друзей — золотая корона и максимум сияния`
            : `Yana ${10 - friendsCount} ta do'st — oltin toj va barcha chiroqlar`
          : isRu
            ? `Ещё ${15 - friendsCount} друзей — большой хоровод с музыкой!`
            : `Yana ${15 - friendsCount} ta do'st — qo'shiqli katta xorovod!`;

  const visibleRanking = expandRanking ? friendsSummary.ranked : friendsSummary.ranked.slice(0, 3);
  const rankAccents = ["#F5C451", "#CBD5E1", "#FB923C"];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0, margin: "-4px -14px 0" }}>
      {/* Clean Snowy Forest Hero Stage */}
      <div
        style={{
          position: "relative",
          height: 368,
          background: "linear-gradient(180deg, #041311 0%, #0B2A4A 54%, #DCECFB 100%)",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          overflow: "hidden",
        }}
      >
        {/* Minimal Owner Pill */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 14,
            right: 98,
            zIndex: 11,
            display: "flex",
            alignItems: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              background: "rgba(5, 25, 21, 0.78)",
              border: "1px solid rgba(245, 196, 81, 0.4)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              color: "#F8FAFC",
              fontWeight: 800,
              fontSize: 12.5,
              letterSpacing: "-0.01em",
              padding: "6px 12px",
              borderRadius: 999,
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.3)",
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              maxWidth: "100%",
              pointerEvents: "auto",
            }}
          >
            <CountryFlag code={countryCode} size={13} />
            <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {isRu ? `Ёлка — ${bootstrap.profile.name}` : `${bootstrap.profile.name}ning archasi`}
            </span>
            {friendsCount >= 15 && <Music size={13} color="#FDE047" style={{ flexShrink: 0 }} />}
          </div>
        </div>

        {/* Only 2 uncluttered circular overlay buttons */}
        <div style={{ position: "absolute", top: 10, right: 12, display: "flex", gap: 7, zIndex: 13 }}>
          <button
            type="button"
            className="scene-fab gold"
            onClick={() => void handleSparkShake()}
            aria-label={isRu ? "Зажечь искры" : "Uchqun yoqish"}
            title={isRu ? "Зажечь искры" : "Uchqun yoqish"}
          >
            <Sparkles size={16} />
          </button>
          <button
            type="button"
            className="scene-fab"
            onClick={() => {
              hapticImpact("light");
              setDrawerOpen(true);
            }}
            aria-label={isRu ? "Украсить ёлку" : "Archani bezatish"}
            title={isRu ? "Украсить ёлку" : "Archani bezatish"}
          >
            <SlidersHorizontal size={15} />
          </button>
        </div>

        {/* Left compact 2027 Mailbox chip planted above wave */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.93 }}
          onClick={() => {
            hapticImpact("medium");
            setActiveModal("mailbox");
          }}
          style={{
            position: "absolute",
            bottom: 30,
            left: 12,
            zIndex: 13,
            background: "linear-gradient(135deg, #DC2626 0%, #991B1B 100%)",
            border: "1.5px solid rgba(254, 243, 199, 0.72)",
            borderRadius: 14,
            padding: "6px 10px",
            color: "#FFFFFF",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            boxShadow: "0 8px 18px rgba(0, 0, 0, 0.28)",
          }}
        >
          <span style={{ fontSize: 13 }}>💌</span>
          <span className="tabular" style={{ fontSize: 11.5, fontWeight: 800, lineHeight: 1 }}>
            2027 · {inbox.totalCount}
          </span>
        </motion.button>

        {/* Right compact Hourly Bonus pill */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.93 }}
          animate={hourlyReady ? { y: [0, -3, 0] } : undefined}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          onClick={() => void handleClaimHourly()}
          style={{
            position: "absolute",
            bottom: 30,
            right: 12,
            zIndex: 13,
            background: hourlyReady
              ? "linear-gradient(135deg, #FDE282 0%, #F59E0B 100%)"
              : "rgba(5, 24, 21, 0.8)",
            color: hourlyReady ? "#041512" : "#E2E8F0",
            border: hourlyReady ? "1.5px solid #FEF9C3" : "1px solid rgba(255, 255, 255, 0.24)",
            backdropFilter: "blur(10px)",
            borderRadius: 14,
            padding: "6px 11px",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 5,
            boxShadow: hourlyReady ? "0 8px 20px rgba(245, 158, 11, 0.38)" : "0 6px 14px rgba(0, 0, 0, 0.26)",
          }}
        >
          <Gift size={14} />
          <span className="tabular" style={{ fontSize: 11.5, fontWeight: 800, lineHeight: 1, whiteSpace: "nowrap" }}>
            {hourlyReady ? (isRu ? "Бонус!" : "Sovg'a!") : formatCountdown(cooldownLeftMs)}
          </span>
        </motion.button>

        {/* Interactive Canvas Tree */}
        <div style={{ position: "relative", zIndex: 8, marginTop: -8 }}>
          <ArchaScene
            skinSlug={activeSkin.slug}
            friendsCount={friendsCount}
            friends={rankedFriends}
            placedOrnaments={placedOrnaments}
            zoom={zoom}
            snowEnabled={circle.progression.snowEnabled}
            goldenBoost={isGolden}
            burstKey={burstKey}
          />
        </div>
      </div>

      {/* Sculptural curved transition crest from snow into midnight-pine dashboard */}
      <svg
        viewBox="0 0 480 28"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          display: "block",
          width: "100%",
          height: 28,
          marginTop: -24,
          position: "relative",
          zIndex: 15,
          pointerEvents: "none",
        }}
      >
        <defs>
          <linearGradient id="saGoldCrest" x1="0" y1="0" x2="480" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(245, 196, 81, 0.04)" />
            <stop offset="50%" stopColor="rgba(245, 196, 81, 0.55)" />
            <stop offset="100%" stopColor="rgba(245, 196, 81, 0.04)" />
          </linearGradient>
        </defs>
        <path d="M0 24 Q240 -2 480 24 L480 28 L0 28 Z" fill="#06201B" />
        <path d="M0 24 Q240 -2 480 24" fill="none" stroke="url(#saGoldCrest)" strokeWidth="1.6" />
      </svg>

      {/* Focused 3-Block Midnight-Pine Lower Dashboard */}
      <div className="dash-surface">
        {/* 1. Primary Dynamic Mission / Viral Conversion Card */}
        <div className="mission-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {!hasSavedQuiz && friendsSummary.totalFriends === 0 ? (
            <>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                <span
                  style={{
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: "#FDE68A",
                    background: "rgba(245, 196, 81, 0.14)",
                    border: "1px solid rgba(245, 196, 81, 0.32)",
                    borderRadius: 999,
                    padding: "3px 9px",
                  }}
                >
                  {isRu ? "ШАГ 1 · 30 СЕКУНД" : "1-QADAM · 30 SONIYA"}
                </span>
                <span style={{ fontSize: 11, fontWeight: 800, color: "#34D399" }}>+20 ⭐</span>
              </div>

              <div>
                <h2
                  style={{
                    margin: "0 0 4px",
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.25,
                    color: "#F8FAFC",
                  }}
                >
                  {isRu
                    ? `Выбери ответы на ${questionCount} вопросов о себе`
                    : `O'zing haqingda ${questionCount} ta savolni belgilab boshla`}
                </h2>
                <p style={{ margin: 0, fontSize: 12.5, color: "#A7C0BA", lineHeight: 1.45 }}>
                  {isRu
                    ? "Отправь ссылку друзьям — узнай, кто знает тебя на 100%, и вырасти свою ёлку."
                    : "Keyin havolani do'stlarga tashla — kim seni 100% bilishini ko'r va har bir do'stdan +50 ⭐ ol."}
                </p>
              </div>

              <button
                type="button"
                className="btn-gold"
                onClick={openQuizBuilder}
                style={{ width: "100%", height: 48, fontSize: 14.5 }}
              >
                <Target size={17} />
                <span>{isRu ? "Начать и собрать тест" : "Savollarni belgilash"}</span>
                <ArrowRight size={16} />
              </button>
            </>
          ) : friendsSummary.totalFriends < 3 ? (
            <>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 16.5, fontWeight: 800, letterSpacing: "-0.015em", color: "#F8FAFC" }}>
                  {friendsSummary.totalFriends === 0
                    ? isRu
                      ? "Тест готов! Пригласи первых 3 друзей"
                      : "Sinoving tayyor! Ilk 3 ta do'stni chaqir"
                    : isRu
                      ? `Отличный старт! Осталось ${3 - friendsSummary.totalFriends}`
                      : `Zo'r boshlanish! Yana ${3 - friendsSummary.totalFriends} ta qoldi`}
                </div>
                <div style={{ fontSize: 12, color: "#9FB8B2", marginTop: 3 }}>
                  {isRu
                    ? "После 3 друзей ёлка вырастет и зажгутся подарки"
                    : "3 ta do'st yechishi bilan archa kattalashib chiroqlar yonadi"}
                </div>
              </div>

              {/* Interactive 3-Slot Invite Ring Visual */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  margin: "2px 0",
                }}
              >
                {[0, 1, 2].map((idx) => {
                  const friend = friendsSummary.ranked[idx];
                  return (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <button
                        type="button"
                        onClick={friend ? () => setActiveTab("quiz") : handleShare}
                        className={friend ? undefined : "invite-slot-pulse"}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          border: friend
                            ? "2px solid #34D399"
                            : "1.5px dashed rgba(245, 196, 81, 0.72)",
                          background: friend
                            ? "linear-gradient(135deg, rgba(16, 185, 129, 0.28), rgba(6, 78, 59, 0.7))"
                            : "rgba(245, 196, 81, 0.08)",
                          color: friend ? "#FFFFFF" : "#FDE68A",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          cursor: "pointer",
                          gap: 1,
                        }}
                      >
                        {friend ? (
                          <>
                            <span style={{ fontSize: 16, fontWeight: 800, lineHeight: 1 }}>
                              {friend.name.slice(0, 1).toUpperCase()}
                            </span>
                            <span className="tabular" style={{ fontSize: 10, fontWeight: 800, color: "#A7F3D0" }}>
                              {friend.answered ? `${friend.percent}%` : "✓"}
                            </span>
                          </>
                        ) : (
                          <>
                            <Plus size={19} strokeWidth={2.5} />
                            <span style={{ fontSize: 9.5, fontWeight: 700, opacity: 0.85 }}>+50⭐</span>
                          </>
                        )}
                      </button>
                      {idx < 2 && (
                        <div
                          style={{
                            width: 24,
                            height: 2,
                            borderTop: friend
                              ? "2px solid rgba(52, 211, 153, 0.7)"
                              : "2px dashed rgba(245, 196, 81, 0.28)",
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn-gold"
                onClick={handleShare}
                style={{ width: "100%", height: 47, fontSize: 14.5 }}
              >
                <Share2 size={16} />
                <span>{isRu ? "Отправить друзьям в Telegram" : "Do'stlarga yuborish"}</span>
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleDownloadStory}
                  style={{ height: 39, fontSize: 12, padding: "0 10px" }}
                >
                  <Camera size={14} color="#F472B6" />
                  <span>Story (9:16)</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => void handleCopyLink()}
                  style={{ height: 39, fontSize: 12, padding: "0 10px" }}
                >
                  <Copy size={14} color="#FDE68A" />
                  <span>{isRu ? "Скопировать" : "Nusxalash"}</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 14, fontWeight: 800, color: "#F8FAFC" }}>
                  🏆 {isRu ? "Ближайшие друзья" : "Seni eng yaxshi biladiganlar"}
                </span>
                {friendsSummary.ranked.length > 3 && (
                  <button
                    type="button"
                    onClick={() => setExpandRanking((v) => !v)}
                    style={{
                      background: "transparent",
                      border: 0,
                      color: "#FDE68A",
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 3,
                    }}
                  >
                    <span>
                      {expandRanking
                        ? isRu
                          ? "Свернуть"
                          : "Yopish"
                        : `${isRu ? "Все" : "Barchasi"} (${friendsSummary.totalFriends})`}
                    </span>
                    <ChevronDown
                      size={13}
                      style={{ transform: expandRanking ? "rotate(180deg)" : "none", transition: "transform 0.16s" }}
                    />
                  </button>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                  maxHeight: expandRanking ? 220 : undefined,
                  overflowY: expandRanking ? "auto" : undefined,
                }}
              >
                {visibleRanking.map((row, idx) => {
                  const barColor = rankAccents[idx] ?? "#34D399";
                  return (
                    <div key={row.id} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          fontSize: 12.5,
                          gap: 8,
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, minWidth: 0, fontWeight: 700 }}>
                          <span className="tabular" style={{ color: barColor, fontWeight: 800, width: 20 }}>
                            #{idx + 1}
                          </span>
                          {row.countryCode && <CountryFlag code={row.countryCode} size={11} />}
                          <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {row.name}
                          </span>
                        </span>
                        <span className="tabular" style={{ fontSize: 12, fontWeight: 800, color: barColor, flexShrink: 0 }}>
                          {row.answered ? `${row.percent}%` : "⏳"}
                        </span>
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          background: "rgba(255, 255, 255, 0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${row.answered ? Math.max(8, row.percent) : 8}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: `linear-gradient(90deg, #10B981, ${barColor})`,
                            transition: "width 0.4s ease",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 2 }}>
                <button
                  type="button"
                  className="btn-gold"
                  onClick={handleShare}
                  style={{ flex: 1, height: 44, fontSize: 13.5 }}
                >
                  <Share2 size={15} />
                  <span>{isRu ? "Позвать ещё друзей" : "Yana do'st chaqirish"}</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={handleDownloadStory}
                  aria-label="Story PNG"
                  style={{ width: 44, height: 44, padding: 0 }}
                >
                  <Camera size={16} color="#F472B6" />
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => void handleCopyLink()}
                  aria-label={isRu ? "Скопировать ссылку" : "Havolani nusxalash"}
                  style={{ width: 44, height: 44, padding: 0 }}
                >
                  <Copy size={15} color="#FDE68A" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* 1b. Interactive Retention Spotlight: Soul Scanner & Moral Blitz (playable solo anytime!) */}
        <motion.div
          whileTap={{ scale: 0.985 }}
          onClick={() => {
            hapticImpact("medium");
            setSoulScannerOpen(true);
          }}
          className="dash-card"
          style={{
            cursor: "pointer",
            background:
              "linear-gradient(135deg, rgba(245, 196, 81, 0.14) 0%, rgba(16, 185, 129, 0.14) 55%, rgba(6, 36, 30, 0.92) 100%)",
            border: "1px solid rgba(245, 196, 81, 0.42)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 11,
            padding: "12px 13px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 14,
                background: "radial-gradient(circle, rgba(245,196,81,0.32), rgba(4,21,18,0.88))",
                border: "1px solid rgba(253, 230, 138, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 23,
                flexShrink: 0,
              }}
            >
              🔮
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13.5, fontWeight: 900, color: "#FEF3C7" }}>
                  {isRu ? "Сканер ауры и Блиц 99%" : "Asl Yuz Skaneri va Vijdon Blitsi"}
                </span>
                <span
                  style={{
                    fontSize: 9.5,
                    fontWeight: 900,
                    background: "linear-gradient(90deg, #F59E0B, #E11D48)",
                    color: "#FFFFFF",
                    borderRadius: 999,
                    padding: "1.5px 7px",
                  }}
                >
                  NEW
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: "#B7CFC9", fontWeight: 600, marginTop: 2, lineHeight: 1.3 }}>
                {isRu
                  ? "Зажми палец на 1.5 сек — открой тайное досье 2027 и проверь интуицию!"
                  : "Barmog'ingni 1.5 soniya bosib tur — maxfiy 2027 dosyeng va provokatsiya o'yini!"}
              </div>
            </div>
          </div>
          <ArrowRight size={17} color="#FDE68A" style={{ flexShrink: 0 }} />
        </motion.div>

        {/* 2. Sleek Visual SVG Growth Graph + 3 Compact Live Metrics */}
        <div className="dash-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 7, minWidth: 0 }}>
              <span style={{ fontSize: 13.5, fontWeight: 800, color: "#F8FAFC" }}>
                {getProgressionLabel(displayProgression.stage, lang)}
              </span>
              {isPreview && (
                <button
                  type="button"
                  onClick={() => setPreviewFriendsCount(null)}
                  style={{
                    fontSize: 9.5,
                    fontWeight: 800,
                    background: "rgba(225, 29, 72, 0.24)",
                    color: "#FDA4AF",
                    border: "1px solid rgba(251, 113, 133, 0.45)",
                    borderRadius: 999,
                    padding: "2px 7px",
                    cursor: "pointer",
                  }}
                >
                  DEMO ✕
                </button>
              )}
            </div>
            <span className="tabular" style={{ fontSize: 12.5, fontWeight: 800, color: "#FDE68A" }}>
              {friendsCount}/15+ · {stageStats.overallPercent}%
            </span>
          </div>

          <GrowthJourneyGraph friendsCount={friendsCount} />

          <div style={{ fontSize: 11.5, color: "#93ACA6", textAlign: "center", marginTop: -2 }}>
            {nextRewardLine}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 8,
              paddingTop: 10,
              marginTop: 2,
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              textAlign: "center",
            }}
          >
            <div>
              <div className="tabular" style={{ fontSize: 16, fontWeight: 800, color: "#F8FAFC" }}>
                {friendsCount}
              </div>
              <div style={{ fontSize: 10.5, color: "#7F9993", marginTop: 1 }}>
                {isRu ? "Друзей" : "Do'stlar"}
              </div>
            </div>
            <div>
              <div className="tabular" style={{ fontSize: 16, fontWeight: 800, color: "#34D399" }}>
                {friendsSummary.averagePercent}%
              </div>
              <div style={{ fontSize: 10.5, color: "#7F9993", marginTop: 1 }}>
                {isRu ? "Точность" : "O'rtacha"}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("letters")}
              style={{ background: "transparent", border: 0, padding: 0, cursor: "pointer", color: "inherit" }}
            >
              <div className="tabular" style={{ fontSize: 16, fontWeight: 800, color: "#FDE68A" }}>
                {inbox.totalCount}
              </div>
              <div style={{ fontSize: 10.5, color: "#7F9993", marginTop: 1 }}>
                {isRu ? "Писем" : "Maktub"}
              </div>
            </button>
          </div>
        </div>

        {/* Unlocked hourly clue toast pill */}
        {latestClue && (
          <button
            type="button"
            onClick={() => setActiveTab("letters")}
            style={{
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(52, 211, 153, 0.35)",
              color: "#D1FAE5",
              borderRadius: 15,
              padding: "10px 13px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
              textAlign: "left",
            }}
          >
            <span>🔍 {isRu ? latestClue.textRu : latestClue.textUz}</span>
            <ArrowRight size={14} style={{ flexShrink: 0, color: "#6EE7B7" }} />
          </button>
        )}

        {/* 3. Minimal 2-Action Footer Row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 }}>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              hapticImpact("light");
              setDrawerOpen(true);
            }}
            style={{ height: 43, fontSize: 12.5, borderRadius: 15 }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: activeSkin.accentColor,
                boxShadow: `0 0 8px ${activeSkin.accentColor}`,
              }}
            />
            <span>{isRu ? "Украсить" : "Bezatish"}</span>
          </button>

          <button
            type="button"
            className="btn-ghost"
            onClick={hasSavedQuiz ? openQuizBuilder : () => setActiveModal("share")}
            style={{ height: 43, fontSize: 12.5, borderRadius: 15 }}
          >
            {hasSavedQuiz ? (
              <>
                <Target size={14} color="#FDE68A" />
                <span>{isRu ? "Мои вопросы" : "Savollarim"}</span>
              </>
            ) : (
              <>
                <Share2 size={14} color="#34D399" />
                <span>{isRu ? "Поделиться" : "Ulashish"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Clean Slide-Up Customize Drawer portaled to body so it always renders above bottom-nav */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {drawerOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 130,
                  background: "rgba(2, 11, 9, 0.74)",
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                }}
              >
                <motion.div
                  initial={{ y: 260 }}
                  animate={{ y: 0 }}
                  exit={{ y: 260 }}
                  transition={{ type: "spring", damping: 28, stiffness: 320 }}
                  onClick={(e) => e.stopPropagation()}
                  className="no-scrollbar"
                  style={{
                    width: "min(480px, 100%)",
                    maxHeight: "86dvh",
                    overflowY: "auto",
                    background: "linear-gradient(180deg, #0A2C25 0%, #041512 100%)",
                    borderTopLeftRadius: 26,
                    borderTopRightRadius: 26,
                    borderTop: "1px solid rgba(245, 196, 81, 0.3)",
                    padding: "14px 18px max(26px, env(safe-area-inset-bottom))",
                    display: "flex",
                    flexDirection: "column",
                    gap: 15,
                    boxShadow: "0 -18px 48px rgba(0, 0, 0, 0.6)",
                  }}
                >
              <div style={{ width: 40, height: 4, borderRadius: 99, background: "rgba(255,255,255,0.18)", margin: "0 auto" }} />

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16 }}>
                  <Palette size={17} color="#F5C451" />
                  <span>{isRu ? "Оформление ёлки" : "Archani bezatish"}</span>
                </div>
                <button
                  type="button"
                  aria-label={isRu ? "Закрыть" : "Yopish"}
                  onClick={() => setDrawerOpen(false)}
                  className="btn-ghost icon-btn"
                >
                  <X size={16} />
                </button>
              </div>

              {/* 8 Tree Skins */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700 }}>
                  <span style={{ color: "var(--text-secondary)" }}>{isRu ? "Цвет" : "Rangi"}</span>
                  <span style={{ color: "#FDE68A" }}>{isRu ? activeSkin.nameRu : activeSkin.nameUz}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 8 }}>
                  {LOCAL_TREE_SKINS.map((sk) => {
                    const selected = activeSkin.slug === sk.slug;
                    return (
                      <button
                        key={sk.slug}
                        type="button"
                        aria-label={isRu ? sk.nameRu : sk.nameUz}
                        onClick={() => {
                          hapticImpact("light");
                          void selectTreeSkin(sk.slug);
                          playBellChime(soundEnabled, "tap");
                        }}
                        style={{
                          aspectRatio: "1 / 1",
                          width: "100%",
                          borderRadius: "50%",
                          background: sk.accentColor,
                          border: selected ? "2.5px solid #FFFFFF" : "1.5px solid rgba(255,255,255,0.22)",
                          boxShadow: selected ? `0 0 0 3px ${sk.accentColor}55` : "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {selected && <Check size={13} strokeWidth={3} color="#041512" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5 Style Presets */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)" }}>
                  {isRu ? "Набор украшений" : "Bezak to'plami"}
                </span>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {STYLE_PRESETS.map((preset) => {
                    const locked = friendsCount < preset.minFriends;
                    const active = activePresetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          hapticImpact("light");
                          if (locked) {
                            showToast(
                              isRu
                                ? `Откроется при ${preset.minFriends} друзьях!`
                                : `${preset.minFriends} ta do'stda ochiladi!`,
                            );
                            return;
                          }
                          applyStylePreset(preset.id);
                          playBellChime(soundEnabled, "tap");
                        }}
                        className={`vibe-chip ${active ? "active" : ""}`}
                        style={{ flex: "0 0 auto", opacity: locked ? 0.55 : 1 }}
                      >
                        <span>{preset.emoji}</span>
                        <span>{isRu ? preset.nameRu : preset.nameUz}</span>
                        {locked && <span style={{ fontSize: 10.5, color: "#FDA4AF" }}>🔒{preset.minFriends}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Zoom control */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)" }}>
                  {isRu ? "Масштаб" : "Yaqinlashtirish"}
                </span>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                  <button
                    type="button"
                    className="btn-ghost icon-btn"
                    onClick={() => setZoom((z) => Math.max(0.78, Number((z - 0.08).toFixed(2))))}
                    aria-label="Zoom out"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="tabular" style={{ fontSize: 12, fontWeight: 800, minWidth: 42, textAlign: "center" }}>
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    className="btn-ghost icon-btn"
                    onClick={() => setZoom((z) => Math.min(1.18, Number((z + 0.08).toFixed(2))))}
                    aria-label="Zoom in"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* Discreet growth preview toggle inside drawer */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 10 }}>
                <button
                  type="button"
                  onClick={() => setShowDemoStrip((v) => !v)}
                  style={{
                    background: "transparent",
                    border: 0,
                    padding: 0,
                    color: "#7F9993",
                    fontSize: 11.5,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {isRu ? "Посмотреть этапы роста" : "O'sish bosqichlarini ko'rish"} {showDemoStrip ? "▴" : "▾"}
                </button>
                {showDemoStrip && (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 6, marginTop: 8 }}>
                    {([null, 3, 5, 10, 15, 17] as const).map((cnt) => {
                      const active = previewFriendsCount === cnt;
                      return (
                        <button
                          key={cnt === null ? "real" : cnt}
                          type="button"
                          onClick={() => {
                            hapticImpact("light");
                            setPreviewFriendsCount(cnt);
                          }}
                          style={{
                            padding: "7px 2px",
                            borderRadius: 10,
                            border: active ? "1.5px solid #F5C451" : "1px solid rgba(255,255,255,0.12)",
                            background: active ? "rgba(245,196,81,0.2)" : "rgba(255,255,255,0.04)",
                            color: "#F8FAFC",
                            fontSize: 10.5,
                            fontWeight: 800,
                            cursor: "pointer",
                          }}
                        >
                          {cnt === null ? `${realFriendsCount}` : cnt === 17 ? "15+" : `${cnt}`}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}

      <SoulScannerModal
        open={soulScannerOpen}
        onClose={() => setSoulScannerOpen(false)}
        userName={bootstrap.profile.name}
        lang={lang}
        soundEnabled={soundEnabled}
        referralUrl={refUrl}
        onCelebrateSpark={() => {
          setBurstKey((k) => k + 1);
          void triggerTreeSpark();
        }}
        onShowToast={showToast}
      />
    </div>
  );
}
