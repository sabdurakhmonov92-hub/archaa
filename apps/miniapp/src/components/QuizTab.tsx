import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Dices,
  Eye,
  Flame,
  List,
  MessageCircleHeart,
  Send,
  Share2,
  Sparkles,
  Trees,
  UserCheck,
  X,
  Zap,
} from "lucide-react";
import { LOCAL_WORDS } from "../data/catalog";
import { buildFriendDisplayOptions } from "../data/questionBank";
import { liteApi } from "../lib/api";
import { buildResultReportParam, selectDeckQuestions } from "../lib/referralCodec";
import { playBellChime } from "../lib/sound";
import { computeFriendsSummary, computeWordDistribution } from "../lib/stats";
import { getTelegramWebApp, hapticImpact, shareViaTelegram } from "../lib/telegram";
import { useAppStore, type ReferralGuessSubmitResult } from "../store/useAppStore";
import { CountryFlag } from "./CountryFlag";
import { downloadMatchStoryPng, downloadStoryPosterPng } from "./ArchaModals";

const LETTERS = ["A", "B", "C", "D"] as const;

function getClosenessRank(percent: number, lang: "uz" | "ru"): { title: string; subtitle: string; color: string } {
  if (percent >= 88) {
    return {
      title: lang === "ru" ? "🕵️ Личный агент ФБР!" : "🕵️ Shaxsiy FBI Agenti!",
      subtitle:
        lang === "ru"
          ? "Пугающая точность — ты случайно не читаешь чужие мысли?"
          : "Qo'rqinchli aniqlik — uning telefon parolini ham bilasanmi?!",
      color: "#F5C451",
    };
  }
  if (percent >= 65) {
    return {
      title: lang === "ru" ? "🧠 Телепат-союзник!" : "🧠 Telepat Jigar!",
      subtitle:
        lang === "ru"
          ? "Знаешь почти все тайные привычки и ночные заскоки!"
          : "Deyarli barcha yashirin odatlari va tungi sirlarini bilasan!",
      color: "#10B981",
    };
  }
  if (percent >= 40) {
    return {
      title: lang === "ru" ? "🎭 Подозрительный знакомый" : "🎭 Shubhali Tanish",
      subtitle:
        lang === "ru"
          ? "Половину угадал, а остальное явно нажал наугад 👀"
          : "Yarmini topding, qolganini tavakkal bosganing sezildi 👀",
      color: "#38BDF8",
    };
  }
  return {
    title: lang === "ru" ? "👽 Гость с Марса!" : "👽 Marsdan Kelgan Mehmon!",
    subtitle:
      lang === "ru"
        ? "Маски сброшены — вы точно знакомы в этой вселенной?!"
        : "Niqoblar tushdi — sizlar rostdan bitta sayyorada yashaysizmi?!",
    color: "#F472B6",
  };
}

const CORRECT_ROASTS_UZ = [
  "👁️ Voooy! Telefoni parolini ham bilasanmi?!",
  "🔥 Aniq nishonga! Bu endi haqiqiy telepatiya!",
  "🕵️ Shaxsiy josusmisan? 100% to'g'ri topding!",
  "⚡ Qoyil! Yashirin odatini bittada fosh qilding!",
  "🎯 Xuddi o'zi! Miyasini skaner qilib qo'ygansan!",
  "👑 Daho! Buni faqat eng yaqin odami bilardi!",
  "🧠 Qo'rqinchli darajada to'g'ri topding!",
  "✨ Bingo! Birga choy ichib sirlashganing aniq!",
];

const CORRECT_ROASTS_RU = [
  "👁️ Ого! Ты и пароль от его телефона знаешь?!",
  "🔥 Прямо в яблочко! Это уже чистая телепатия!",
  "🕵️ Ты тайный агент? Слишком точное попадание!",
  "⚡ Браво! Тайная привычка вскрыта за секунду!",
  "🎯 Точно в цель! Читаешь мысли как открытую книгу!",
  "👑 Гениально! Такое знают только самые свои!",
  "🧠 Пугающе точный ответ, респект!",
  "✨ Бинго! Сразу видно настоящего инсайдера!",
];

const WRONG_ROASTS_UZ = [
  "💀 Xato! Uning asl yuzi umuman boshqacha ekan!",
  "🎭 Niqob tushdi — bu safar qopqonga tushding!",
  "😅 Chalg'iding! U sendan ko'ra ayyorroq chiqdi!",
  "👀 O'xshamadi! Yashirin siri boshqa javobda edi!",
  "🧊 Muzdek xato! Keyingisida diqqatni yig'!",
  "🦊 Ayyorona tuzoq edi — bittada ilinding!",
  "🚨 Signal! Sen uni hali to'liq bilmas ekansan!",
  "🌚 Adashding! Tungi 03:00 dagi haqiqat boshqacha!",
];

const WRONG_ROASTS_RU = [
  "💀 Мимо! Настоящее лицо оказалось совсем другим!",
  "🎭 Маска сорвана — ты попался прямо в ловушку!",
  "😅 Промах! Тут хитрость оказалась уровнем выше!",
  "👀 Не угадал! Тайная правда пряталась рядом!",
  "🧊 Холодно! Собери интуицию на следующий вопрос!",
  "🦊 Хитрый капкан сработал безотказно!",
  "🚨 Тревога! Кажется, ты знаешь не все секреты!",
  "🌚 Осечка! Ночная правда оказалась куда смешнее!",
];

function renderQuestionWithName(raw: string, subjectName: string, tone: "light" | "dark") {
  const cleanName = subjectName.trim() || "Do'st";
  const badgeStyle =
    tone === "light"
      ? {
          display: "inline-block",
          background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
          color: "#B91C1C",
          border: "1.5px solid #F59E0B",
          borderRadius: 9,
          padding: "0px 8px 1px",
          margin: "0 2px",
          fontWeight: 900,
          boxShadow: "0 2px 6px rgba(245, 158, 11, 0.22)",
          lineHeight: 1.25,
        }
      : {
          display: "inline-block",
          background: "rgba(245, 196, 81, 0.2)",
          color: "#FEF08A",
          border: "1px solid rgba(245, 196, 81, 0.58)",
          borderRadius: 8,
          padding: "0px 7px 1px",
          margin: "0 2px",
          fontWeight: 800,
          lineHeight: 1.25,
        };

  if (!raw.includes("{name}")) {
    return (
      <>
        <span style={badgeStyle}>{cleanName}</span>{" "}
        {raw}
      </>
    );
  }
  const parts = raw.split("{name}");
  return (
    <>
      {parts.map((part, idx) => (
        <span key={idx}>
          {part}
          {idx < parts.length - 1 && <span style={badgeStyle}>{cleanName}</span>}
        </span>
      ))}
    </>
  );
}

function ScoreRingGauge({ percent, score, max, color }: { percent: number; score: number; max: number; color: string }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * Math.max(0, Math.min(100, percent))) / 100;
  return (
    <div style={{ position: "relative", width: 128, height: 128, margin: "0 auto" }}>
      <svg viewBox="0 0 128 128" width="128" height="128" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
        <motion.circle
          cx="64"
          cy="64"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span className="tabular" style={{ fontSize: 30, fontWeight: 900, lineHeight: 1, color: "#F8FAFC" }}>
          {percent}%
        </span>
        <span className="tabular" style={{ fontSize: 12.5, fontWeight: 700, color, marginTop: 4 }}>
          {score} / {max}
        </span>
      </div>
    </div>
  );
}

export function QuizTab() {
  const {
    botUsername,
    backendMode,
    lang,
    bootstrap,
    countryCode,
    countryLabel,
    phone,
    circle,
    friendMetaMap,
    eyes,
    selfWordId,
    setSelfWordId,
    questionCount,
    setQuestionCount,
    preferredQuizSubMode,
    setPreferredQuizSubMode,
    startParam,
    deckSeed,
    myAnswers,
    customOptions,
    referralContext,
    remoteReferralQuiz,
    referralFriendName,
    soundEnabled,
    setMyAnswer,
    setCustomOption,
    randomizeMyQuiz,
    saveMyQuiz,
    submitReferralGuess,
    clearReferralContext,
    getMyReferralUrl,
    showToast,
    recordRealFriendLocal,
    setActiveTab,
  } = useAppStore();

  const refOwnerTgId = remoteReferralQuiz?.ownerTgId ?? referralContext?.tgId ?? 0;
  const hasReferralTarget = Boolean(
    (remoteReferralQuiz || referralContext) && (refOwnerTgId === 0 || refOwnerTgId !== bootstrap.profile.tgId),
  );
  const referralKey = hasReferralTarget
    ? `${refOwnerTgId}:${remoteReferralQuiz?.deckSeed ?? referralContext?.deckSeed ?? 0}`
    : null;
  const handledReferralRef = useRef<string | null>(null);

  const [subMode, setSubMode] = useState<"eyes" | "create" | "friend">(
    hasReferralTarget ? "friend" : preferredQuizSubMode,
  );
  const [guestNameInput, setGuestNameInput] = useState("");
  const [savedLocally, setSavedLocally] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savingQuiz, setSavingQuiz] = useState(false);
  const [submitResult, setSubmitResult] = useState<ReferralGuessSubmitResult | null>(null);
  const [createStep, setCreateStep] = useState(0);
  const [createView, setCreateView] = useState<"cards" | "list">("cards");
  const [pickedSteps, setPickedSteps] = useState<Record<number, boolean>>({});
  const [justSaved, setJustSaved] = useState(false);
  const [combo, setCombo] = useState(0);
  const [boomerangText, setBoomerangText] = useState("");
  const [boomerangSent, setBoomerangSent] = useState(false);
  const [sendingBoomerang, setSendingBoomerang] = useState(false);
  const [customDraft, setCustomDraft] = useState(() => customOptions["0"] ?? "");
  const advanceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setCustomDraft(customOptions[String(createStep)] ?? "");
  }, [createStep, deckSeed]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    setCreateStep((s) => Math.min(s, Math.max(0, questionCount - 1)));
  }, [questionCount]);

  // Switch to "friend" mode ONLY once when a new referral quiz arrives — never lock users out of other tabs!
  useEffect(() => {
    if (referralKey && handledReferralRef.current !== referralKey) {
      handledReferralRef.current = referralKey;
      setSubMode("friend");
      setPreferredQuizSubMode("friend");
      setFriendStep(0);
      setFriendAnswers({});
      setGuessResult(null);
      setSubmitResult(null);
      setCombo(0);
      setBoomerangText("");
      setBoomerangSent(false);
    }
  }, [referralKey, setPreferredQuizSubMode]);

  useEffect(() => {
    setSubMode(preferredQuizSubMode);
  }, [preferredQuizSubMode]);

  // Festive Santa Paper Quiz state
  const [friendStep, setFriendStep] = useState<number>(0);
  const [friendAnswers, setFriendAnswers] = useState<Record<number, number>>({});
  const [friendWordId, setFriendWordId] = useState<number>(2);
  const [revealState, setRevealState] = useState<{ chosenIdx: number; isCorrect: boolean } | null>(null);
  const [santaTurning, setSantaTurning] = useState(false);
  const [guessResult, setGuessResult] = useState<{ score: number; max: number; percent: number } | null>(null);

  // Use inviter's live/encoded deck & answers when opened via referral, otherwise owner's deck & answers
  const activeSeed = hasReferralTarget
    ? (remoteReferralQuiz?.deckSeed ?? referralContext?.deckSeed ?? deckSeed)
    : deckSeed;
  const activeCount = hasReferralTarget
    ? (remoteReferralQuiz?.questionCount ?? referralContext?.answers.length ?? 8)
    : questionCount;
  const targetAnswers = hasReferralTarget
    ? (remoteReferralQuiz?.answers ?? referralContext?.answers ?? myAnswers)
    : myAnswers;
  const targetCustomOptions: Record<string, string> = hasReferralTarget
    ? (remoteReferralQuiz?.customOptions ?? referralContext?.customOptions ?? {})
    : customOptions;
  const activeQuestions = selectDeckQuestions(activeSeed, activeCount);
  const myOwnQuestions = selectDeckQuestions(deckSeed, questionCount);

  const handleSaveQuiz = async () => {
    hapticImpact("medium");
    setSavingQuiz(true);
    const ok = await saveMyQuiz();
    setSavingQuiz(false);
    if (ok) {
      playBellChime(soundEnabled, "grow");
      setJustSaved(true);
    }
  };

  const handlePickCreatorOption = (idx: number, optIdx: number) => {
    hapticImpact("light");
    playBellChime(soundEnabled, "tap");
    setMyAnswer(idx, optIdx);
    setPickedSteps((prev) => ({ ...prev, [idx]: true }));
    if (createView === "cards" && idx + 1 < myOwnQuestions.length) {
      if (advanceTimerRef.current) window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = window.setTimeout(() => {
        setCreateStep((cur) => (cur === idx ? idx + 1 : cur));
      }, 220);
    }
  };

  const handleSendBoomerang = async () => {
    const clean = boomerangText.trim();
    if (clean.length < 3 || !refOwnerTgId) return;
    hapticImpact("medium");
    if (backendMode === "live") {
      setSendingBoomerang(true);
      try {
        await liteApi.createLetter({
          toTgId: refOwnerTgId,
          text: clean,
          hintType: "anonymous",
          isSelfNote: false,
        });
        setBoomerangSent(true);
        setBoomerangText("");
        showToast(lang === "ru" ? "💌 Тайный вопрос отправлен!" : "💌 Sirli xabaringiz yuborildi!");
      } catch (err) {
        showToast(err instanceof Error ? err.message : "Xatolik");
      } finally {
        setSendingBoomerang(false);
      }
      return;
    }
    const letterLink = `https://t.me/${botUsername}?start=letter_${refOwnerTgId}`;
    const tg = getTelegramWebApp();
    if (tg?.openTelegramLink) {
      tg.openTelegramLink(letterLink);
    } else {
      window.open(letterLink, "_blank", "noopener,noreferrer");
    }
  };

  const handleSubmitFriendGuess = async (finalAnswersMap?: Record<number, number>) => {
    const mapToUse = finalAnswersMap ?? friendAnswers;
    let score = 0;
    const answersByIndex = activeQuestions.map((q, idx) => {
      const chosen = mapToUse[q.id] ?? 0;
      if (chosen === (targetAnswers[idx] ?? 0)) score += 1;
      return chosen;
    });
    const max = activeQuestions.length;
    const percent = Math.round((score / Math.max(1, max)) * 100);

    hapticImpact("heavy");
    playBellChime(soundEnabled, "grow");

    if (hasReferralTarget && refOwnerTgId > 0) {
      setSubmitting(true);
      const res = await submitReferralGuess(answersByIndex, friendWordId, score, max);
      setSubmitting(false);
      setSubmitResult(res);
      setGuessResult({ score: res.score, max: res.max, percent: res.percent });
      if (res.mode === "live") {
        showToast(
          lang === "ru"
            ? `✅ Результат автоматически отправлен ${subjectName}!`
            : `✅ Natijangiz ${subjectName}ga avtomatik yuborildi!`,
        );
      }
      return;
    }

    setSubmitResult(null);
    setGuessResult({ score, max, percent });
    setSavedLocally(false);
  };

  const handleAnswerOnPaper = (qId: number, stepIdx: number, optIdx: number, total: number) => {
    if (revealState || santaTurning) return;
    const correctIdx = targetAnswers[stepIdx] ?? 0;
    const isCorrect = optIdx === correctIdx;

    const updatedMap = { ...friendAnswers, [qId]: optIdx };
    setFriendAnswers(updatedMap);
    setRevealState({ chosenIdx: optIdx, isCorrect });

    if (isCorrect) {
      setCombo((c) => c + 1);
      hapticImpact("medium");
      playBellChime(soundEnabled, "correct");
    } else {
      setCombo(0);
      hapticImpact("heavy");
      playBellChime(soundEnabled, "wrong");
    }

    setTimeout(() => {
      if (friendStep + 1 < total) {
        setSantaTurning(true);
        setTimeout(() => {
          setRevealState(null);
          setFriendStep((s) => s + 1);
          setSantaTurning(false);
        }, 230);
      } else {
        setRevealState(null);
      }
    }, 620);
  };

  const shareQuizLink = () => {
    const link = getMyReferralUrl();
    const q0 = myOwnQuestions[0];
    const teaser = q0
      ? (lang === "ru" ? q0.textRu : q0.textUz).replace(/\{name\}/g, bootstrap.profile.name)
      : "";
    shareViaTelegram(
      link,
      teaser
        ? lang === "ru"
          ? `🤫 «${teaser}» — угадаешь про меня? Пройди ${myOwnQuestions.length} секретных вопросов и зажги ёлку 👇`
          : `🤫 «${teaser}» — topa olasanmi? Men haqimdagi ${myOwnQuestions.length} ta sirli savolni yech va archamni o'stir 👇`
        : lang === "ru"
          ? `👀 Проверь, насколько хорошо ты знаешь ${bootstrap.profile.name}, и помоги ёлке вырасти!`
          : `👀 ${bootstrap.profile.name} haqidagi savollarni yech va archasini o'stirishga yordam ber!`,
    );
  };

  const subjectName = hasReferralTarget
    ? (remoteReferralQuiz?.ownerName ?? referralContext?.name ?? referralFriendName)
    : startParam?.startsWith("ref_") || startParam?.startsWith("quiz_")
      ? referralFriendName
      : bootstrap.profile.name;
  const selfWordObj = LOCAL_WORDS.find((w) => w.id === selfWordId) ?? LOCAL_WORDS[0]!;
  const realWordStats = computeWordDistribution(circle.slots, friendMetaMap);
  const realSummary = computeFriendsSummary(circle.slots, questionCount, friendMetaMap);
  const displayBars =
    backendMode === "live"
      ? eyes.distribution.map((d) => ({ label: d.label, count: d.count, percentage: d.percentage }))
      : realWordStats.bars;
  const displayTopWord = backendMode === "live" ? (eyes.topFriendWord?.label ?? null) : realWordStats.topWord;
  const displayCount = backendMode === "live" ? eyes.currentFriends : realSummary.answeredCount;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {/* Sub-navigation */}
      <div className="glass-card" style={{ padding: 6, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
        <button
          className={subMode === "eyes" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 6px", fontSize: 12 }}
          onClick={() => {
            setSubMode("eyes");
            setPreferredQuizSubMode("eyes");
          }}
        >
          <Eye size={14} />
          {lang === "ru" ? "Глазами" : "Do'stlar ko'zi"}
        </button>
        <button
          className={subMode === "create" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 6px", fontSize: 12 }}
          onClick={() => {
            setSubMode("create");
            setPreferredQuizSubMode("create");
          }}
        >
          <Sparkles size={14} />
          {lang === "ru" ? "Мой тест" : "Savollarim"}
        </button>
        <button
          className={subMode === "friend" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 6px", fontSize: 12 }}
          onClick={() => {
            setSubMode("friend");
            setPreferredQuizSubMode("friend");
          }}
        >
          <UserCheck size={14} />
          {lang === "ru" ? "Пройти" : "Savol yechish"}
        </button>
      </div>

      {/* Mode 1: Do'stlar Ko'zi (100% zero-based real stats) */}
      {subMode === "eyes" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ margin: 0, fontSize: 17 }}>
              👀 {lang === "ru" ? "Глазами друзей" : "Do'stlar nigohida"}
            </h3>
            <span className="pill">
              {displayCount} {lang === "ru" ? "ответов" : "ta javob"}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ background: "rgba(4,19,17,0.7)", padding: 12, borderRadius: 14 }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                {lang === "ru" ? "Как вы себя видите" : "O'zingiz tanlagan"}
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: "var(--gold)", marginTop: 4 }}>
                {lang === "ru" ? selfWordObj.labelRu : selfWordObj.labelUz}
              </div>
            </div>
            <div style={{ background: "rgba(4,19,17,0.7)", padding: 12, borderRadius: 14 }}>
              <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                {lang === "ru" ? "Выбор друзей" : "Do'stlar fikri"}
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, color: displayTopWord ? "#34D399" : "#94A3B8", marginTop: 4 }}>
                {displayTopWord ?? (lang === "ru" ? "Пока нет" : "Hali yo'q")}
              </div>
            </div>
          </div>

          {displayBars.length === 0 ? (
            <div
              style={{
                background: "rgba(4,19,17,0.55)",
                border: "1px dashed rgba(255,255,255,0.16)",
                borderRadius: 14,
                padding: "16px 12px",
                textAlign: "center",
                fontSize: 12.5,
                color: "var(--text-muted)",
                lineHeight: 1.45,
              }}
            >
              {lang === "ru"
                ? "Пока 0 друзей прошли ваш тест. Поделитесь ссылкой, чтобы здесь появилась реальная статистика!"
                : "Hozircha 0 ta do'stingiz savollaringizga javob berdi. Havolani ulashing — real natijalar va foizlar shu yerda hisoblanadi!"}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {displayBars.map((item) => (
                <div key={item.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600 }}>
                      {item.label} <span style={{ fontSize: 11, color: "var(--text-muted)" }}>({item.count})</span>
                    </span>
                    <span className="mono" style={{ color: "var(--gold)" }}>{item.percentage}%</span>
                  </div>
                  <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 999, overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${item.percentage}%`,
                        height: "100%",
                        background: "linear-gradient(90deg, #10B981, #F5C451)",
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {realSummary.ranked.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 2 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: "var(--gold)" }}>
                🏆 {lang === "ru" ? "Кто знает вас лучше всех" : "Seni eng yaxshi biladiganlar"} ({lang === "ru" ? "сред." : "o'rt."} {realSummary.averagePercent}%)
              </div>
              {realSummary.ranked.slice(0, 8).map((row, i) => (
                <div
                  key={row.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px 10px",
                    borderRadius: 12,
                    background: "rgba(4,19,17,0.68)",
                    fontSize: 12.5,
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700 }}>
                    <span className="mono" style={{ color: "var(--gold)" }}>#{i + 1}</span>
                    {row.countryCode && <CountryFlag code={row.countryCode} size={11} />}
                    <span>{row.name}</span>
                  </span>
                  <span className="mono" style={{ fontWeight: 800, color: row.answered ? "#34D399" : "#94A3B8" }}>
                    {row.answered
                      ? `${row.score}/${row.maxScore} (${row.percent}%)`
                      : lang === "ru"
                        ? "⏳ Ожидается"
                        : "⏳ Kutilmoqda"}
                  </span>
                </div>
              ))}
            </div>
          )}

          <button className="btn-gold" onClick={shareQuizLink}>
            <Share2 size={16} />
            {lang === "ru" ? "Поделиться личным тестом" : "Shaxsiy savolnomani ulashish"}
          </button>
        </div>
      )}

      {/* Mode 2: Interactive Card-by-Card Personal Quiz Builder + Viral Share Launch */}
      {subMode === "create" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {justSaved ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mission-card"
              style={{
                padding: "22px 16px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 13,
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #34D399, #059669)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 28px rgba(16, 185, 129, 0.42)",
                }}
              >
                <Check size={30} strokeWidth={3} color="#041512" />
              </div>

              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: 21, fontWeight: 800, letterSpacing: "-0.02em" }}>
                  {lang === "ru" ? "Твой тест готов! 🎯" : "Sinoving tayyor! 🎯"}
                </h3>
                <p style={{ margin: 0, fontSize: 12.5, color: "#A7C0BA", lineHeight: 1.45 }}>
                  {lang === "ru"
                    ? `${bootstrap.profile.name} · ${selfWordObj.labelRu} · ${questionCount} вопросов. Отправь 3 друзьям и узнай, кто знает тебя лучше всех!`
                    : `${bootstrap.profile.name} · ${selfWordObj.labelUz} · ${questionCount} ta savol. Kamida 3 ta do'stga tashla — kim seni 100% bilishini ko'r!`}
                </p>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className="invite-slot-pulse"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      border: "1.5px dashed rgba(245, 196, 81, 0.8)",
                      background: "rgba(245, 196, 81, 0.1)",
                      color: "#FDE68A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    {step}
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn-gold"
                onClick={shareQuizLink}
                style={{ width: "100%", height: 49, fontSize: 14.5 }}
              >
                <Share2 size={17} />
                <span>{lang === "ru" ? "Отправить друзьям в Telegram" : "Telegramda do'stlarga yuborish"}</span>
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, width: "100%" }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    hapticImpact("medium");
                    downloadStoryPosterPng(bootstrap.profile.name, countryLabel, circle.progression.friendsCount, lang);
                    navigator.clipboard?.writeText(getMyReferralUrl()).catch(() => undefined);
                    showToast(
                      lang === "ru"
                        ? "Story (9:16) скачан, ссылка скопирована!"
                        : "Story (9:16) yuklandi va havola nusxalandi!",
                    );
                  }}
                  style={{ height: 40, fontSize: 12 }}
                >
                  <Camera size={14} color="#F472B6" />
                  <span>Story (9:16)</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={async () => {
                    hapticImpact("light");
                    const link = getMyReferralUrl();
                    try {
                      await navigator.clipboard.writeText(link);
                      showToast(lang === "ru" ? "Ссылка скопирована!" : "Havola nusxalandi!");
                    } catch {
                      showToast(link);
                    }
                  }}
                  style={{ height: 40, fontSize: 12 }}
                >
                  <Copy size={14} color="#FDE68A" />
                  <span>{lang === "ru" ? "Скопировать" : "Nusxalash"}</span>
                </button>
              </div>

              <div style={{ display: "flex", gap: 16, marginTop: 2 }}>
                <button
                  type="button"
                  onClick={() => setJustSaved(false)}
                  style={{ background: "transparent", border: 0, color: "#9FB8B2", fontSize: 12, fontWeight: 700, cursor: "pointer" }}
                >
                  {lang === "ru" ? "Изменить ответы" : "Javoblarni tahrirlash"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setJustSaved(false);
                    setActiveTab("archa");
                  }}
                  style={{ background: "transparent", border: 0, color: "#FDE68A", fontSize: 12, fontWeight: 800, cursor: "pointer" }}
                >
                  {lang === "ru" ? "К моей ёлке →" : "Archamga o'tish →"}
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              {/* Compact Builder Controls */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {[5, 8, 12, 15, 20].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => {
                        hapticImpact("light");
                        setQuestionCount(cnt);
                      }}
                      style={{
                        padding: "5px 9px",
                        borderRadius: 999,
                        border: questionCount === cnt ? "1.5px solid #F5C451" : "1px solid rgba(255,255,255,0.12)",
                        background: questionCount === cnt ? "rgba(245,196,81,0.2)" : "rgba(255,255,255,0.04)",
                        color: questionCount === cnt ? "#FEF3C7" : "#9FB8B2",
                        fontSize: 11,
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      {cnt}
                    </button>
                  ))}
                </div>

                <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ height: 30, padding: "0 10px", fontSize: 11, borderRadius: 999 }}
                    onClick={() => {
                      hapticImpact("medium");
                      randomizeMyQuiz();
                      setPickedSteps({});
                      setCreateStep(0);
                      showToast(lang === "ru" ? "Новые вопросы готовы!" : "Yangi savollar to'plami tanlandi!");
                    }}
                  >
                    <Dices size={13} color="#FDE68A" />
                    <span>{lang === "ru" ? "Другие" : "Almashtirish"}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ height: 30, padding: "0 9px", fontSize: 11, borderRadius: 999 }}
                    onClick={() => setCreateView((v) => (v === "cards" ? "list" : "cards"))}
                  >
                    <List size={13} />
                    <span>{createView === "cards" ? (lang === "ru" ? "Список" : "Ro'yxat") : (lang === "ru" ? "Карта" : "Karta")}</span>
                  </button>
                </div>
              </div>

              {createView === "cards" ? (() => {
                const q = myOwnQuestions[createStep] ?? myOwnQuestions[0]!;
                const opts = lang === "ru" ? q.optionsRu : q.optionsUz;
                const currentAnswer = myAnswers[createStep] ?? 0;
                const confirmed = Boolean(pickedSteps[createStep]);
                const confirmedCount = Object.keys(pickedSteps).length;
                const isLast = createStep + 1 >= myOwnQuestions.length;

                return (
                  <>
                    {/* Lit holiday-bulb step bar */}
                    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                      {myOwnQuestions.map((item, i) => {
                        const isCur = i === createStep;
                        const isDone = Boolean(pickedSteps[i]);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            aria-label={`${i + 1}`}
                            onClick={() => setCreateStep(i)}
                            style={{
                              flex: 1,
                              height: isCur ? 7 : 5,
                              borderRadius: 999,
                              border: 0,
                              padding: 0,
                              cursor: "pointer",
                              background: isCur
                                ? "linear-gradient(90deg, #FDE282, #F59E0B)"
                                : isDone
                                  ? "#10B981"
                                  : "rgba(255,255,255,0.14)",
                              boxShadow: isCur ? "0 0 10px rgba(245, 196, 81, 0.7)" : "none",
                              transition: "all 0.2s ease",
                            }}
                          />
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${deckSeed}-${q.id}-${createStep}`}
                        initial={{ opacity: 0, x: 26, scale: 0.98 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -26, scale: 0.98 }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                        className="mission-card"
                        style={{ display: "flex", flexDirection: "column", gap: 10, padding: "14px 14px" }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span className="pill tabular" style={{ fontSize: 11, padding: "3px 9px" }}>
                            {createStep + 1} / {myOwnQuestions.length}
                          </span>
                          <span style={{ fontSize: 10.5, fontWeight: 700, color: confirmed ? "#34D399" : "#8FA6A1" }}>
                            {confirmed
                              ? lang === "ru"
                                ? "✓ Выбран правильный"
                                : "✓ To'g'ri javob belgilandi"
                              : lang === "ru"
                                ? "Нажми свой правильный ответ"
                                : "O'zingga mos to'g'ri javobni bos"}
                          </span>
                        </div>

                        <div style={{ fontSize: 16.5, fontWeight: 800, lineHeight: 1.4, letterSpacing: "-0.015em", color: "#F8FAFC" }}>
                          {renderQuestionWithName(lang === "ru" ? q.textRu : q.textUz, bootstrap.profile.name, "dark")}
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 6.5 }}>
                          {opts.map((opt, optIdx) => {
                            const selected = currentAnswer === optIdx;
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                className={`quiz-option-btn ${selected ? "selected" : ""}`}
                                onClick={() => handlePickCreatorOption(createStep, optIdx)}
                              >
                                <span
                                  style={{
                                    width: 26,
                                    height: 26,
                                    borderRadius: 8,
                                    background: selected ? "#F5C451" : "rgba(255,255,255,0.08)",
                                    color: selected ? "#041512" : "#9FB8B2",
                                    fontSize: 12,
                                    fontWeight: 800,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                  }}
                                >
                                  {selected && confirmed ? <Check size={14} strokeWidth={3} /> : LETTERS[optIdx]}
                                </span>
                                <span style={{ flex: 1 }}>{opt}</span>
                              </button>
                            );
                          })}

                          {/* 5th Custom Option (E) — user types their own answer */}
                          {(() => {
                            const selectedFifth = currentAnswer === 4 && customDraft.trim().length > 0;
                            const hasDraft = customDraft.trim().length > 0;
                            const confirmFifth = () => {
                              const clean = customDraft.trim().slice(0, 48);
                              if (!clean) return;
                              setCustomOption(createStep, clean);
                              handlePickCreatorOption(createStep, 4);
                            };
                            return (
                              <div
                                className={`quiz-option-btn ${selectedFifth ? "selected" : ""}`}
                                style={{
                                  borderStyle: hasDraft ? "solid" : "dashed",
                                  borderColor: selectedFifth
                                    ? "#F5C451"
                                    : hasDraft
                                      ? "rgba(245, 196, 81, 0.45)"
                                      : "rgba(255, 255, 255, 0.2)",
                                  padding: "7px 9px 7px 12px",
                                  cursor: "text",
                                }}
                              >
                                <button
                                  type="button"
                                  disabled={!hasDraft}
                                  onClick={confirmFifth}
                                  aria-label="E"
                                  style={{
                                    width: 26,
                                    height: 26,
                                    borderRadius: 8,
                                    border: 0,
                                    padding: 0,
                                    background: selectedFifth ? "#F5C451" : "rgba(255,255,255,0.08)",
                                    color: selectedFifth ? "#041512" : "#FDE68A",
                                    fontSize: 12,
                                    fontWeight: 800,
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                    cursor: hasDraft ? "pointer" : "default",
                                  }}
                                >
                                  {selectedFifth ? <Check size={14} strokeWidth={3} /> : "E"}
                                </button>
                                <input
                                  className="onboard-input"
                                  style={{ fontSize: 12.5, fontWeight: 700 }}
                                  maxLength={48}
                                  value={customDraft}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setCustomDraft(val);
                                    setCustomOption(createStep, val);
                                    if (val.trim().length > 0) {
                                      setMyAnswer(createStep, 4);
                                      setPickedSteps((prev) => ({ ...prev, [createStep]: true }));
                                    }
                                  }}
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                      e.preventDefault();
                                      confirmFifth();
                                    }
                                  }}
                                  placeholder={
                                    lang === "ru"
                                      ? "5-й вариант (напишите свой)..."
                                      : "5-variant (o'zingiz yozing)..."
                                  }
                                />
                                {hasDraft && (
                                  <div style={{ display: "inline-flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
                                    <button
                                      type="button"
                                      onClick={confirmFifth}
                                      aria-label={lang === "ru" ? "Подтвердить вариант" : "Variantni tasdiqlash"}
                                      style={{
                                        width: 26,
                                        height: 26,
                                        borderRadius: 8,
                                        border: 0,
                                        background: "linear-gradient(135deg, #FDE282, #F59E0B)",
                                        color: "#041512",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                      }}
                                    >
                                      <Check size={14} strokeWidth={3} />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCustomDraft("");
                                        setCustomOption(createStep, "");
                                      }}
                                      aria-label={lang === "ru" ? "Очистить вариант" : "Tozalash"}
                                      style={{
                                        width: 24,
                                        height: 24,
                                        borderRadius: 7,
                                        border: 0,
                                        background: "rgba(255,255,255,0.08)",
                                        color: "#9FB8B2",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                      }}
                                    >
                                      <X size={12} />
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>

                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, paddingTop: 2 }}>
                          <button
                            type="button"
                            className="btn-ghost"
                            disabled={createStep === 0}
                            onClick={() => setCreateStep((s) => Math.max(0, s - 1))}
                            style={{ height: 38, padding: "0 12px", fontSize: 12, opacity: createStep === 0 ? 0.4 : 1 }}
                          >
                            <ArrowLeft size={14} />
                            <span>{lang === "ru" ? "Назад" : "Oldingi"}</span>
                          </button>

                          {!isLast ? (
                            <button
                              type="button"
                              className="btn-ghost"
                              onClick={() => setCreateStep((s) => Math.min(myOwnQuestions.length - 1, s + 1))}
                              style={{ height: 38, padding: "0 12px", fontSize: 12, color: "#FDE68A" }}
                            >
                              <span>{lang === "ru" ? "Далее" : "Keyingi"}</span>
                              <ArrowRight size={14} />
                            </button>
                          ) : (
                            <span className="tabular" style={{ fontSize: 11.5, fontWeight: 700, color: "#34D399" }}>
                              {confirmedCount}/{myOwnQuestions.length} ✓
                            </span>
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <button
                      type="button"
                      className="btn-gold"
                      style={{ width: "100%", height: 44, fontSize: 14 }}
                      disabled={savingQuiz}
                      onClick={() => void handleSaveQuiz()}
                    >
                      <Share2 size={16} />
                      <span>
                        {savingQuiz
                          ? lang === "ru"
                            ? "Сохраняем..."
                            : "Saqlanmoqda..."
                          : isLast || confirmedCount >= myOwnQuestions.length
                            ? lang === "ru"
                              ? "Готово — получить ссылку (+20 ⭐)"
                              : "Tayyor — havolani olish (+20 ⭐)"
                            : lang === "ru"
                              ? "Сохранить сейчас (+20 ⭐)"
                              : "Hozir saqlash va ulashish (+20 ⭐)"}
                      </span>
                    </button>
                  </>
                );
              })() : (
                <>
                  <div className="glass-card" style={{ padding: 13 }}>
                    <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 12.5, color: "var(--text-secondary)" }}>
                      {lang === "ru" ? "Слово о себе:" : "O'zingizga mos so'z:"}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxHeight: 88, overflowY: "auto" }}>
                      {LOCAL_WORDS.slice(0, 16).map((w) => (
                        <button
                          key={w.id}
                          type="button"
                          onClick={() => setSelfWordId(w.id)}
                          style={{
                            padding: "5px 10px",
                            borderRadius: 999,
                            border: selfWordId === w.id ? "1.5px solid #F5C451" : "1px solid rgba(255,255,255,0.12)",
                            background: selfWordId === w.id ? "rgba(245,196,81,0.2)" : "rgba(255,255,255,0.04)",
                            color: "#fff",
                            fontSize: 11,
                            cursor: "pointer",
                          }}
                        >
                          {lang === "ru" ? w.labelRu : w.labelUz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {myOwnQuestions.map((q, idx) => {
                    const opts = lang === "ru" ? q.optionsRu : q.optionsUz;
                    return (
                      <div key={q.id} className="glass-card" style={{ padding: 13 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.45 }}>
                          {idx + 1}. {renderQuestionWithName(lang === "ru" ? q.textRu : q.textUz, bootstrap.profile.name, "dark")}
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7, marginTop: 9 }}>
                          {opts.map((opt, optIdx) => {
                            const selected = (myAnswers[idx] ?? 0) === optIdx;
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() => handlePickCreatorOption(idx, optIdx)}
                                style={{
                                  padding: "8px 10px",
                                  borderRadius: 11,
                                  textAlign: "left",
                                  fontSize: 12,
                                  fontWeight: 600,
                                  border: selected ? "1.5px solid #F5C451" : "1px solid rgba(255,255,255,0.1)",
                                  background: selected ? "rgba(245,196,81,0.2)" : "rgba(255,255,255,0.03)",
                                  color: "#fff",
                                  cursor: "pointer",
                                }}
                              >
                                {opt}
                              </button>
                            );
                          })}
                          {/* 5th Custom Option (E) in list mode */}
                          {(() => {
                            const val = customOptions[String(idx)] ?? "";
                            const selected = (myAnswers[idx] ?? 0) === 4 && val.trim().length > 0;
                            return (
                              <div
                                style={{
                                  gridColumn: "1 / -1",
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 7,
                                  padding: "6px 9px",
                                  borderRadius: 11,
                                  border: selected
                                    ? "1.5px solid #F5C451"
                                    : "1px dashed rgba(255,255,255,0.2)",
                                  background: selected ? "rgba(245,196,81,0.2)" : "rgba(255,255,255,0.03)",
                                }}
                              >
                                <button
                                  type="button"
                                  disabled={!val.trim()}
                                  onClick={() => handlePickCreatorOption(idx, 4)}
                                  style={{
                                    width: 22,
                                    height: 22,
                                    borderRadius: 6,
                                    border: 0,
                                    background: selected ? "#F5C451" : "rgba(255,255,255,0.1)",
                                    color: selected ? "#041512" : "#FDE68A",
                                    fontSize: 11,
                                    fontWeight: 800,
                                    cursor: val.trim() ? "pointer" : "default",
                                    flexShrink: 0,
                                  }}
                                >
                                  E
                                </button>
                                <input
                                  className="onboard-input"
                                  style={{ fontSize: 12, fontWeight: 600 }}
                                  maxLength={48}
                                  value={val}
                                  onChange={(e) => {
                                    const nextVal = e.target.value;
                                    setCustomOption(idx, nextVal);
                                    if (nextVal.trim().length > 0) setMyAnswer(idx, 4);
                                  }}
                                  placeholder={
                                    lang === "ru"
                                      ? "5-й вариант (свой ответ)..."
                                      : "5-variant (o'z javobingiz)..."
                                  }
                                />
                                {val.length > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => setCustomOption(idx, "")}
                                    aria-label={lang === "ru" ? "Очистить" : "Tozalash"}
                                    style={{
                                      background: "transparent",
                                      border: 0,
                                      color: "#9FB8B2",
                                      cursor: "pointer",
                                      padding: 2,
                                      display: "inline-flex",
                                    }}
                                  >
                                    <X size={13} />
                                  </button>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      </div>
                    );
                  })}

                  <button
                    type="button"
                    className="btn-gold"
                    style={{ width: "100%", height: 47 }}
                    disabled={savingQuiz}
                    onClick={() => void handleSaveQuiz()}
                  >
                    <Check size={16} />
                    <span>
                      {savingQuiz
                        ? lang === "ru"
                          ? "Сохраняем..."
                          : "Saqlanmoqda..."
                        : lang === "ru"
                          ? "Сохранить и поделиться (+20 ⭐)"
                          : "Saqlash va ulashish (+20 ⭐)"}
                    </span>
                  </button>
                </>
              )}
            </>
          )}
        </div>
      )}

      {/* Mode 3: Festive Winter Paper Card with 3 Santas, Candles, Snow & Page-Flip! */}
      {subMode === "friend" && (
        <div style={{ position: "relative", perspective: 1100, display: "flex", flexDirection: "column", gap: 10 }}>
          {hasReferralTarget && (
            <div
              className="glass-card"
              style={{
                padding: "8px 12px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 8,
                fontSize: 12,
              }}
            >
              <span style={{ fontWeight: 700 }}>
                🎄 {subjectName} ({activeQuestions.length} {lang === "ru" ? "вопр." : "savol"})
              </span>
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: "4px 9px", fontSize: 11 }}
                onClick={() => {
                  clearReferralContext();
                  setGuessResult(null);
                  setSubmitResult(null);
                  setFriendStep(0);
                  setFriendAnswers({});
                  setSubMode("create");
                }}
              >
                <ArrowLeft size={12} />
                {lang === "ru" ? "Мой тест" : "O'z savolim"}
              </button>
            </div>
          )}
          {guessResult ? (() => {
            const rank = getClosenessRank(guessResult.percent, lang);
            return (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mission-card"
              style={{
                padding: "22px 16px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span className="pill" style={{ fontSize: 11 }}>
                {bootstrap.profile.name} × {subjectName}
              </span>

              <ScoreRingGauge
                percent={guessResult.percent}
                score={guessResult.score}
                max={guessResult.max}
                color={rank.color}
              />

              <div style={{ fontWeight: 900, fontSize: 20, color: "#F8FAFC", letterSpacing: "-0.02em" }}>
                {rank.title}
              </div>

              <div style={{ fontSize: 12.5, fontWeight: 700, color: "#FDE68A", marginTop: -6, maxWidth: 310, lineHeight: 1.35 }}>
                {rank.subtitle}
              </div>

              <p style={{ color: "#A7C0BA", fontSize: 12.5, margin: "-4px 0 0", lineHeight: 1.45, maxWidth: 300 }}>
                {lang === "ru"
                  ? `Теперь брось обратный вызов — узнай, насколько % ${subjectName} знает тебя!`
                  : `Endi navbat senga — ${subjectName} seni nechchi % bilishini tekshirib ko'r!`}
              </p>

              {hasReferralTarget && refOwnerTgId > 0 && submitResult?.mode === "live" && (
                <div
                  style={{
                    width: "100%",
                    background: "#DCFCE7",
                    border: "1.5px solid #22C55E",
                    color: "#14532D",
                    borderRadius: 15,
                    padding: "12px 14px",
                    fontSize: 13,
                    fontWeight: 800,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <CheckCircle2 size={17} color="#16A34A" />
                    {lang === "ru"
                      ? `Результат автоматически отправлен ${subjectName}!`
                      : `Natija ${subjectName}ga avtomatik yuborildi va hisoblandi!`}
                  </span>
                  {submitResult.friendPointsAwarded > 0 && (
                    <span style={{ fontSize: 12, color: "#15803D" }}>
                      ⭐ +{submitResult.friendPointsAwarded} {lang === "ru" ? "баллов начислено вам!" : "ball sizga ham qo'shildi!"}
                    </span>
                  )}
                </div>
              )}

              {hasReferralTarget && refOwnerTgId > 0 && submitResult?.mode !== "live" && (() => {
                const reportUrl = `https://t.me/${botUsername}?start=${buildResultReportParam(
                  refOwnerTgId,
                  guessResult.score,
                  guessResult.max,
                  countryCode,
                  phone,
                  friendWordId,
                )}`;
                return (
                  <a
                    href={reportUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      const tg = getTelegramWebApp();
                      if (tg?.openTelegramLink) {
                        e.preventDefault();
                        tg.openTelegramLink(reportUrl);
                      }
                    }}
                    style={{
                      width: "100%",
                      background: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                      color: "#FFFFFF",
                      borderRadius: 15,
                      padding: "13px 16px",
                      fontWeight: 800,
                      fontSize: 14,
                      textDecoration: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      boxShadow: "0 6px 16px rgba(16, 185, 129, 0.35)",
                    }}
                  >
                    <Send size={16} />
                    {lang === "ru"
                      ? `Отправить результат ${subjectName} через бота`
                      : `Natijamni ${subjectName}ga bot orqali yuborish`}
                  </a>
                );
              })()}

              {!hasReferralTarget && !savedLocally && (
                <div
                  style={{
                    width: "100%",
                    background: "#FEF3C7",
                    border: "1px solid #FDE68A",
                    borderRadius: 14,
                    padding: "10px 11px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                  }}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 800, color: "#92400E" }}>
                    {lang === "ru"
                      ? "Если тест прошёл друг с вашего телефона — сохраните его результат:"
                      : "Agar savollarni yoningizdagi do'stingiz yechgan bo'lsa, ismini yozib saqlang:"}
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <input
                      value={guestNameInput}
                      onChange={(e) => setGuestNameInput(e.target.value)}
                      placeholder={lang === "ru" ? "Имя друга..." : "Do'stingiz ismi..."}
                      style={{
                        flex: 1,
                        padding: "8px 10px",
                        borderRadius: 10,
                        border: "1px solid #D97706",
                        background: "#FFFFFF",
                        color: "#1C1917",
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (guestNameInput.trim().length < 2) {
                          showToast(lang === "ru" ? "Введите имя друга" : "Do'stingiz ismini kiriting");
                          return;
                        }
                        const word = LOCAL_WORDS.find((w) => w.id === friendWordId);
                        recordRealFriendLocal({
                          name: guestNameInput.trim(),
                          wordLabel: lang === "ru" ? (word?.labelRu ?? "Друг") : (word?.labelUz ?? "Do'st"),
                          score: guessResult.score,
                          maxScore: guessResult.max,
                          countryCode,
                        });
                        setSavedLocally(true);
                        setGuestNameInput("");
                        showToast(lang === "ru" ? "Результат добавлен в статистику!" : "Natija real statistikaga qo'shildi!");
                      }}
                      style={{
                        background: "#059669",
                        color: "#FFFFFF",
                        border: 0,
                        borderRadius: 10,
                        padding: "8px 12px",
                        fontSize: 12,
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      {lang === "ru" ? "Сохранить" : "Saqlash"}
                    </button>
                  </div>
                </div>
              )}

              {/* Quick Boomerang anonymous question / wish to inviter */}
              {hasReferralTarget && refOwnerTgId > 0 && !boomerangSent && (
                <div
                  style={{
                    width: "100%",
                    background: "rgba(3, 16, 14, 0.7)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 15,
                    padding: "10px 11px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                    textAlign: "left",
                  }}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: "#FDE68A", display: "inline-flex", alignItems: "center", gap: 5 }}>
                    <MessageCircleHeart size={13} />
                    <span>
                      {lang === "ru"
                        ? `Оставь тайный вопрос или пожелание для ${subjectName}:`
                        : `${subjectName}ga 1 qator sirli savol yoki tilak qoldir:`}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <input
                      className="input-dark"
                      style={{ padding: "8px 10px", fontSize: 12.5 }}
                      maxLength={180}
                      value={boomerangText}
                      onChange={(e) => setBoomerangText(e.target.value)}
                      placeholder={lang === "ru" ? "Напиши анонимно..." : "Sirli qilib yozing..."}
                    />
                    <button
                      type="button"
                      disabled={sendingBoomerang || boomerangText.trim().length < 3}
                      onClick={() => void handleSendBoomerang()}
                      className="btn-gold"
                      style={{ padding: "0 12px", borderRadius: 12, fontSize: 12 }}
                    >
                      <Send size={13} />
                    </button>
                  </div>
                </div>
              )}

              {boomerangSent && (
                <div style={{ fontSize: 12, fontWeight: 700, color: "#34D399" }}>
                  ✓ {lang === "ru" ? "Тайное послание запечатано до 1 января!" : "Sirli xabaringiz muhrlandi!"}
                </div>
              )}

              {/* Primary viral loop CTA: challenge back immediately */}
              <button
                type="button"
                className="btn-gold"
                style={{ width: "100%", height: 48, fontSize: 14 }}
                onClick={() => {
                  hapticImpact("medium");
                  clearReferralContext();
                  setGuessResult(null);
                  setSubmitResult(null);
                  setCombo(0);
                  setCreateStep(0);
                  setJustSaved(false);
                  setSubMode("create");
                  setPreferredQuizSubMode("create");
                }}
              >
                <Zap size={16} />
                <span>
                  {hasReferralTarget
                    ? lang === "ru"
                      ? `Теперь проверь ${subjectName}! (30 сек)`
                      : `Endi ${subjectName}ni sinab ko'r! (30 s)`
                    : lang === "ru"
                      ? "Настроить мой тест (30 сек)"
                      : "O'z sinovimni tuzish (30 s)"}
                </span>
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, width: "100%" }}>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ height: 40, fontSize: 12 }}
                  onClick={() => {
                    hapticImpact("light");
                    downloadMatchStoryPng(
                      bootstrap.profile.name,
                      subjectName,
                      guessResult.score,
                      guessResult.max,
                      guessResult.percent,
                      rank.title,
                      lang,
                    );
                    showToast(lang === "ru" ? "Карточка совместимости (9:16) скачана!" : "Moslik rasmi (9:16) yuklandi!");
                  }}
                >
                  <Camera size={14} color="#F472B6" />
                  <span>Story (9:16)</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ height: 40, fontSize: 12 }}
                  onClick={() => {
                    hapticImpact("medium");
                    clearReferralContext();
                    setActiveTab("archa");
                  }}
                >
                  <Trees size={14} color="#34D399" />
                  <span>{lang === "ru" ? "Моя ёлка" : "Archamga"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setGuessResult(null);
                  setFriendStep(0);
                  setFriendAnswers({});
                  setCombo(0);
                }}
                style={{ background: "none", border: 0, color: "#8FA6A1", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
              >
                {lang === "ru" ? "Пройти ещё раз" : "Qayta yechib ko'rish"}
              </button>
            </motion.div>
            );
          })() : (() => {
            const total = activeQuestions.length;
            const currentQ = activeQuestions[friendStep] ?? activeQuestions[0]!;
            const baseOpts = lang === "ru" ? currentQ.optionsRu : currentQ.optionsUz;
            const customFifth = targetCustomOptions[String(friendStep)]?.trim();
            const correctIdx = targetAnswers[friendStep] ?? 0;
            const displayOpts = buildFriendDisplayOptions(baseOpts, customFifth, correctIdx, activeSeed, friendStep);
            const hasAnsweredCurrent = friendAnswers[currentQ.id] !== undefined;

            return (
              <AnimatePresence mode="wait">
                <motion.div
                  key={friendStep}
                  initial={{ rotateY: -22, x: 90, opacity: 0 }}
                  animate={
                    santaTurning
                      ? { rotateY: 28, rotateZ: -6, x: -240, y: -24, opacity: 0 }
                      : { rotateY: 0, rotateZ: 0, x: 0, y: 0, opacity: 1 }
                  }
                  transition={{ duration: 0.44, ease: "easeOut" }}
                  style={{
                    position: "relative",
                    background: "linear-gradient(180deg, #FFFDF5 0%, #FFF5DE 100%)",
                    color: "#1C1917",
                    borderRadius: 24,
                    padding: "16px 14px 18px",
                    border: "2px solid #EBD7B2",
                    boxShadow: "0 16px 34px rgba(0,0,0,0.42)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ position: "absolute", top: 10, left: 12, fontSize: 18 }}>🕯️</span>
                  <span style={{ position: "absolute", top: 10, right: 12, fontSize: 18 }}>🕯️</span>
                  <span style={{ position: "absolute", bottom: 8, left: 12, fontSize: 15, opacity: 0.85 }}>❄️</span>
                  <span style={{ position: "absolute", bottom: 8, right: 12, fontSize: 15, opacity: 0.85 }}>❄️</span>

                  {/* Progress bar (inset past corner candles) + live combo pill */}
                  <div style={{ width: "calc(100% - 56px)", height: 5, marginTop: 5, borderRadius: 99, background: "#EBDDC3", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${((friendStep + 1) / Math.max(1, total)) * 100}%`,
                        height: "100%",
                        background: "linear-gradient(90deg, #10B981, #F59E0B)",
                        transition: "width 0.3s ease",
                      }}
                    />
                  </div>
                  {combo >= 2 && (
                    <motion.div
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        background: "linear-gradient(135deg, #F97316, #E11D48)",
                        color: "#FFFFFF",
                        borderRadius: 999,
                        padding: "3px 10px",
                        fontSize: 11,
                        fontWeight: 800,
                        boxShadow: "0 4px 12px rgba(225, 29, 72, 0.32)",
                      }}
                    >
                      <Flame size={12} />
                      <span>{combo}x {lang === "ru" ? "серия!" : "seriya!"}</span>
                    </motion.div>
                  )}

                  {/* 3 Animated Santa Clauses */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 2 }}>
                    {[0, 1, 2].map((sIdx) => (
                      <motion.div
                        key={sIdx}
                        animate={
                          revealState?.isCorrect
                            ? { y: [0, -10, 0], rotate: [0, 8, -8, 0] }
                            : revealState && !revealState.isCorrect
                              ? { x: [-4, 4, -4, 4, 0] }
                              : { y: [0, -3, 0] }
                        }
                        transition={{
                          repeat: revealState ? 1 : Infinity,
                          duration: revealState ? 0.35 : 1.6,
                          delay: sIdx * 0.15,
                        }}
                        style={{ fontSize: 28, lineHeight: 1 }}
                      >
                        🎅
                      </motion.div>
                    ))}
                  </div>

                  {/* Santa Speech Bubble */}
                  <div
                    style={{
                      background: revealState
                        ? revealState.isCorrect
                          ? "#DCFCE7"
                          : "#FEE2E2"
                        : "#FEF3C7",
                      color: revealState
                        ? revealState.isCorrect
                          ? "#166534"
                          : "#991B1B"
                        : "#92400E",
                      border: `1px solid ${revealState ? (revealState.isCorrect ? "#86EFAC" : "#FCA5A5") : "#FDE68A"}`,
                      borderRadius: 999,
                      padding: "4px 12px",
                      fontSize: 11,
                      fontWeight: 800,
                    }}
                  >
                    {santaTurning
                      ? lang === "ru"
                        ? "⚡ Открываю следующий секрет..."
                        : "⚡ Keyingi sir ochilmoqda..."
                      : revealState
                        ? revealState.isCorrect
                          ? (lang === "ru" ? CORRECT_ROASTS_RU : CORRECT_ROASTS_UZ)[
                              (currentQ.id + friendStep) % CORRECT_ROASTS_UZ.length
                            ]
                          : (lang === "ru" ? WRONG_ROASTS_RU : WRONG_ROASTS_UZ)[
                              (currentQ.id + friendStep) % WRONG_ROASTS_UZ.length
                            ]
                        : `${friendStep + 1} / ${total} • 🎄 ${subjectName}`}
                  </div>

                  {/* Personalized Question Text with highlighted inline name/nickname */}
                  <div style={{ textAlign: "center", padding: "2px 6px" }}>
                    <div
                      style={{
                        fontSize: 10.5,
                        fontWeight: 800,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "#B45309",
                        marginBottom: 6,
                      }}
                    >
                      {lang === "ru" ? "Тайный вопрос о друге" : "Do'sting haqida sirli savol"}
                    </div>
                    <div style={{ fontSize: 16.5, fontWeight: 900, lineHeight: 1.42, color: "#1C1917" }}>
                      {renderQuestionWithName(lang === "ru" ? currentQ.textRu : currentQ.textUz, subjectName, "light")}
                    </div>
                  </div>

                  {/* Answer Options: Full-width 1-column cards for effortless instant reading */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "100%" }}>
                    {displayOpts.map(({ label: opt, originalIdx: optIdx }, dispIdx) => {
                      const isChosen = revealState?.chosenIdx === optIdx || friendAnswers[currentQ.id] === optIdx;
                      const showGreen =
                        revealState &&
                        ((revealState.isCorrect && revealState.chosenIdx === optIdx) ||
                          (!revealState.isCorrect && correctIdx === optIdx));
                      const showRed = revealState && !revealState.isCorrect && revealState.chosenIdx === optIdx;

                      return (
                        <motion.button
                          key={optIdx}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => handleAnswerOnPaper(currentQ.id, friendStep, optIdx, total)}
                          style={{
                            background: showGreen
                              ? "#10B981"
                              : showRed
                                ? "#E11D48"
                                : isChosen
                                  ? "#FEF3C7"
                                  : "#FFFFFF",
                            color: showGreen || showRed ? "#FFFFFF" : "#1C1917",
                            border: showGreen
                              ? "2px solid #059669"
                              : showRed
                                ? "2px solid #BE123C"
                                : isChosen
                                  ? "2px solid #F59E0B"
                                  : "1.5px solid #E5D5B5",
                            borderRadius: 14,
                            padding: "11px 12px",
                            fontSize: 13.5,
                            fontWeight: 800,
                            lineHeight: 1.35,
                            textAlign: "left",
                            cursor: "pointer",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            width: "100%",
                          }}
                        >
                          <span
                            style={{
                              width: 25,
                              height: 25,
                              borderRadius: 8,
                              background:
                                showGreen || showRed
                                  ? "rgba(255,255,255,0.22)"
                                  : isChosen
                                    ? "#F59E0B"
                                    : "#F5EFE2",
                              color: showGreen || showRed || isChosen ? "#FFFFFF" : "#92400E",
                              fontSize: 11.5,
                              fontWeight: 900,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {LETTERS[dispIdx] ?? "•"}
                          </span>
                          <span style={{ flex: 1 }}>{opt}</span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {santaTurning && (
                    <motion.div
                      initial={{ x: 60, y: 20, opacity: 0 }}
                      animate={{ x: -120, y: -10, opacity: 1 }}
                      style={{
                        position: "absolute",
                        bottom: 16,
                        right: 18,
                        fontSize: 30,
                        pointerEvents: "none",
                      }}
                    >
                      🎅✋📄
                    </motion.div>
                  )}

                  {friendStep + 1 >= total && hasAnsweredCurrent && !revealState && (
                    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
                      <div style={{ fontSize: 12, fontWeight: 800, textAlign: "center", color: "#44403C" }}>
                        {lang === "ru" ? `1 слово о ${subjectName}:` : `${subjectName} haqida 1 ta so'z tanlang:`}
                      </div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
                        {LOCAL_WORDS.slice(0, 8).map((w) => (
                          <button
                            key={w.id}
                            onClick={() => setFriendWordId(w.id)}
                            style={{
                              padding: "5px 10px",
                              borderRadius: 999,
                              fontSize: 11,
                              border: friendWordId === w.id ? "2px solid #DC2626" : "1px solid #D6C6AA",
                              background: friendWordId === w.id ? "#FEE2E2" : "#FFFFFF",
                              color: "#1C1917",
                              fontWeight: 700,
                              cursor: "pointer",
                            }}
                          >
                            {lang === "ru" ? w.labelRu : w.labelUz}
                          </button>
                        ))}
                      </div>
                      <button
                        className="btn-gold"
                        style={{ width: "100%" }}
                        disabled={submitting}
                        onClick={() => void handleSubmitFriendGuess(friendAnswers)}
                      >
                        {submitting
                          ? lang === "ru"
                            ? "Отправляем и считаем..."
                            : "Hisoblanmoqda va yuborilmoqda..."
                          : lang === "ru"
                            ? "Посчитать и открыть результат 🎄"
                            : "Natijani hisoblash va ko'rish 🎄"}
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            );
          })()}
        </div>
      )}
    </div>
  );
}
