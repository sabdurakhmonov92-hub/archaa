import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown, Globe2, LogOut, Phone, ShieldCheck, Sparkles, Trees, User, X } from "lucide-react";
import { COUNTRIES } from "../data/catalog";
import { getTelegramWebApp, hapticImpact } from "../lib/telegram";
import { useAppStore } from "../store/useAppStore";
import { CountryFlag } from "./CountryFlag";

const DIAL_CODES: Record<string, string> = {
  UZ: "+998 ",
  KZ: "+7 ",
  KG: "+996 ",
  TJ: "+992 ",
  OTHER: "+",
};

const PHONE_PLACEHOLDERS: Record<string, string> = {
  UZ: "+998 90 123 45 67",
  KZ: "+7 701 123 45 67",
  KG: "+996 555 123 456",
  TJ: "+992 90 123 45 67",
  OTHER: "+1 234 567 8900",
};

const VIBE_OPTIONS = [
  { wordId: 28, skin: "gold", emoji: "👑", uz: "Yetakchi", ru: "Лидер" },
  { wordId: 7, skin: "classic", emoji: "⚡", uz: "Quvnoq", ru: "Драйв" },
  { wordId: 19, skin: "samarkand", emoji: "🌙", uz: "Sirli", ru: "Загадка" },
  { wordId: 2, skin: "atlas", emoji: "😄", uz: "Hazilkash", ru: "Весёлый" },
  { wordId: 1, skin: "snow", emoji: "✨", uz: "Samimiy", ru: "Искренний" },
] as const;

function ArchaEmblem() {
  return (
    <div
      aria-hidden="true"
      style={{
        width: 44,
        height: 44,
        margin: "0 auto",
        borderRadius: 14,
        background: "linear-gradient(145deg, rgba(16, 185, 129, 0.24) 0%, rgba(245, 196, 81, 0.14) 100%)",
        border: "1px solid rgba(245, 196, 81, 0.38)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 10px 26px rgba(0, 0, 0, 0.34), 0 0 28px rgba(245, 196, 81, 0.14)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
        <defs>
          <linearGradient id="saPineTop" x1="20" y1="8" x2="20" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#34D399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="saPineMid" x1="20" y1="15" x2="20" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#10B981" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="saPineBot" x1="20" y1="21" x2="20" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#059669" />
            <stop offset="1" stopColor="#064E3B" />
          </linearGradient>
          <linearGradient id="saStar" x1="20" y1="2.5" x2="20" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FEF08A" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <circle cx="7.5" cy="11.5" r="1.1" fill="#FDE68A" opacity="0.85" />
        <circle cx="33" cy="14" r="0.9" fill="#BAE6FD" opacity="0.8" />
        <rect x="17.2" y="31.5" width="5.6" height="5.2" rx="1.6" fill="#92400E" />
        <path
          d="M20 19.5L32.2 31.4C32.9 32.1 32.4 33.2 31.4 33.2H8.6C7.6 33.2 7.1 32.1 7.8 31.4L20 19.5Z"
          fill="url(#saPineBot)"
        />
        <path
          d="M20 13.8L29.6 25.2C30.2 25.9 29.7 27 28.8 27H11.2C10.3 27 9.8 25.9 10.4 25.2L20 13.8Z"
          fill="url(#saPineMid)"
        />
        <path
          d="M20 8.5L26.8 18.8C27.3 19.5 26.8 20.5 25.9 20.5H14.1C13.2 20.5 12.7 19.5 13.2 18.8L20 8.5Z"
          fill="url(#saPineTop)"
        />
        <circle cx="17.8" cy="16.8" r="1.25" fill="#FDE047" />
        <circle cx="22.8" cy="18.1" r="1.15" fill="#FB7185" />
        <circle cx="15.8" cy="24" r="1.3" fill="#38BDF8" />
        <circle cx="20.4" cy="23.2" r="1.25" fill="#FDE047" />
        <circle cx="25" cy="24.5" r="1.2" fill="#FBBF24" />
        <circle cx="14.2" cy="30.2" r="1.35" fill="#FB7185" />
        <circle cx="19.6" cy="29.6" r="1.3" fill="#FEF08A" />
        <circle cx="25.6" cy="30.3" r="1.35" fill="#34D399" />
        <path
          d="M20 2.6L21.35 5.45L24.45 5.88L22.2 8.05L22.75 11.12L20 9.64L17.25 11.12L17.8 8.05L15.55 5.88L18.65 5.45L20 2.6Z"
          fill="url(#saStar)"
        />
      </svg>
    </div>
  );
}

export function OnboardingGate() {
  const {
    lang,
    setLang,
    onboarded,
    startParam,
    referralContext,
    referralFriendName,
    bootstrap,
    countryCode: savedCountryCode,
    countryLabel: savedCountryLabel,
    phone: savedPhone,
    selfWordId,
    setSelfWordId,
    selectTreeSkin,
    questionCount,
    operations,
    realFriends,
    points,
    completeOnboarding,
    resetProfile,
    showToast,
  } = useAppStore();

  const tgFirst = getTelegramWebApp()?.initDataUnsafe?.user?.first_name ?? "";
  const existingName =
    bootstrap.profile.name && bootstrap.profile.name !== "Mehmon"
      ? bootstrap.profile.name
      : tgFirst;

  const [name, setName] = useState(existingName);
  const [countryCode, setCountryCode] = useState(savedCountryCode || "UZ");
  const [customCountry, setCustomCountry] = useState(savedCountryCode === "OTHER" ? savedCountryLabel : "");
  const [phone, setPhone] = useState(savedPhone || DIAL_CODES[savedCountryCode || "UZ"] || "+998 ");
  const [showPhone, setShowPhone] = useState(Boolean(savedPhone));
  const [pickedVibeId, setPickedVibeId] = useState<number>(selfWordId || 7);

  useEffect(() => {
    if (!onboarded) {
      setName(existingName);
      setCountryCode(savedCountryCode || "UZ");
      setCustomCountry(savedCountryCode === "OTHER" ? savedCountryLabel : "");
      setPhone(savedPhone || DIAL_CODES[savedCountryCode || "UZ"] || "+998 ");
      setShowPhone(Boolean(savedPhone));
      setPickedVibeId(selfWordId || 7);
    }
  }, [onboarded]); // eslint-disable-line react-hooks/exhaustive-deps

  if (onboarded) return null;

  const isRu = lang === "ru";
  const isReferral = Boolean(
    referralContext ||
      startParam?.startsWith("r_") ||
      startParam?.startsWith("ref_") ||
      startParam?.startsWith("quiz_"),
  );
  const chosenCountry = COUNTRIES.find((c) => c.code === countryCode) ?? COUNTRIES[0]!;
  const hasSavedQuiz = operations.some((o) => o.type === "quiz_saved");
  const isReturning = hasSavedQuiz || realFriends.length > 0;
  const hasExistingAccount = Boolean(existingName) || realFriends.length > 0 || points > 0;
  const phonePlaceholder = PHONE_PLACEHOLDERS[countryCode] ?? "+1 234 567 8900";
  const defaultEntry: "archa" | "quiz_create" = isReferral || isReturning ? "archa" : "quiz_create";

  const handleSelectCountry = (code: string) => {
    hapticImpact("light");
    const prevPrefix = (DIAL_CODES[countryCode] ?? "").trim();
    const trimmedPhone = phone.trim();
    setCountryCode(code);
    if (
      !trimmedPhone ||
      trimmedPhone === prevPrefix ||
      Object.values(DIAL_CODES).some((p) => p.trim() === trimmedPhone)
    ) {
      setPhone(DIAL_CODES[code] ?? "+");
    }
  };

  const handlePickVibe = (wordId: number) => {
    hapticImpact("light");
    setPickedVibeId(wordId);
  };

  const handleSwitchLang = (next: "uz" | "ru") => {
    if (next === lang) return;
    hapticImpact("light");
    setLang(next);
  };

  const handleSubmit = (startIn: "archa" | "quiz_create") => {
    if (name.trim().length < 2) {
      showToast(isRu ? "Введите ваше имя (минимум 2 буквы)" : "Ismingizni kiriting (kamida 2 ta harf)");
      return;
    }
    if (countryCode === "OTHER" && customCountry.trim().length < 2) {
      showToast(isRu ? "Укажите вашу страну" : "Davlatingiz nomini yozing");
      return;
    }
    const dialOnly = (DIAL_CODES[countryCode] ?? "").replace(/\D/g, "");
    const digits = phone.replace(/\D/g, "");
    const hasEnteredPhone = showPhone && digits.length > dialOnly.length;
    if (hasEnteredPhone && digits.length < 7) {
      showToast(
        isRu
          ? "Введите корректный номер телефона (минимум 7 цифр)"
          : "Telefon raqamni to'g'ri kiriting (kamida 7 ta raqam)",
      );
      return;
    }

    hapticImpact("medium");
    if (!isReferral) {
      const vibe = VIBE_OPTIONS.find((v) => v.wordId === pickedVibeId);
      setSelfWordId(pickedVibeId);
      if (vibe && !isReturning) {
        void selectTreeSkin(vibe.skin);
      }
    }
    const label =
      countryCode === "OTHER"
        ? customCountry.trim()
        : isRu
          ? chosenCountry.nameRu
          : chosenCountry.nameUz;
    completeOnboarding(name, countryCode, label, chosenCountry.flag, hasEnteredPhone ? phone.trim() : "", startIn);
  };

  return (
    <div className="onboard-backdrop no-scrollbar">
      <motion.form
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(defaultEntry);
        }}
        className="onboard-card"
        noValidate
      >
        {/* Brand tag + UZ/RU language toggle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
            position: "relative",
            zIndex: 1,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 10px",
              borderRadius: 999,
              background: "rgba(245, 196, 81, 0.1)",
              border: "1px solid rgba(245, 196, 81, 0.24)",
              color: "#FDE68A",
              fontSize: 10.5,
              fontWeight: 800,
              letterSpacing: "0.08em",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#34D399",
                boxShadow: "0 0 8px #34D399",
              }}
            />
            SIRLI ARCHA • 2027
          </span>

          <div className="lang-switch" role="group" aria-label={isRu ? "Выбор языка" : "Tilni tanlash"}>
            <button
              type="button"
              className={`lang-switch-btn ${lang === "uz" ? "active" : ""}`}
              onClick={() => handleSwitchLang("uz")}
            >
              UZ
            </button>
            <button
              type="button"
              className={`lang-switch-btn ${lang === "ru" ? "active" : ""}`}
              onClick={() => handleSwitchLang("ru")}
            >
              RU
            </button>
          </div>
        </div>

        {/* Hero emblem & punchy challenge headline */}
        <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
          <ArchaEmblem />
          <h1
            style={{
              margin: "7px 0 3px",
              fontSize: 19.5,
              fontWeight: 800,
              letterSpacing: "-0.025em",
              lineHeight: 1.18,
              color: "#F8FAFC",
            }}
          >
            {isReferral
              ? isRu
                ? `${referralFriendName} бросает вызов!`
                : `${referralFriendName} seni sinamoqchi!`
              : isReturning
                ? isRu
                  ? "С возвращением!"
                  : "Xush kelibsiz!"
                : isRu
                  ? "Кто знает тебя на 100%?"
                  : "Seni kim 100% biladi?"}
          </h1>
          <p
            style={{
              margin: "0 auto",
              maxWidth: 312,
              fontSize: 12.5,
              color: "var(--text-muted)",
              lineHeight: 1.45,
              fontWeight: 500,
            }}
          >
            {isReferral
              ? isRu
                ? "Угадай ответы друга, узнай ваш процент близости и вырасти свою ёлку."
                : "Do'stingning javoblarini top, yaqinlik foizingni bil va o'z sinovingni yubor."
              : isRu
                ? `Выбери ответы на ${questionCount} вопросов за 30 секунд — друзья проверят себя и зажгут твою ёлку.`
                : `30 soniyada ${questionCount} ta savolni belgilab do'stlarga yubor — kim seni zo'r bilishini ko'r.`}
          </p>
        </div>

        {/* 1. Name Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5, position: "relative", zIndex: 1 }}>
          <label
            htmlFor="onboard-name-input"
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
          >
            <span className="onboard-step-badge">1</span>
            <span>{isRu ? "Ваше имя" : "Ismingiz"}</span>
            <span style={{ color: "var(--gold)", marginLeft: -3 }}>*</span>
          </label>
          <div className="onboard-field">
            <User size={16} color="#8FA6A1" style={{ flexShrink: 0 }} />
            <input
              id="onboard-name-input"
              className="onboard-input"
              value={name}
              maxLength={24}
              autoComplete="given-name"
              onChange={(e) => setName(e.target.value)}
              placeholder={isRu ? "Например: Сардор" : "Masalan: Sardor"}
            />
            {name.length > 0 && (
              <button
                type="button"
                aria-label={isRu ? "Очистить имя" : "Ismni tozalash"}
                onClick={() => setName("")}
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  border: 0,
                  background: "rgba(255, 255, 255, 0.08)",
                  color: "#A7BDB8",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* 2. Country Selection */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5, position: "relative", zIndex: 1 }}>
          <label
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--text-secondary)",
              display: "flex",
              alignItems: "center",
              gap: 7,
            }}
          >
            <span className="onboard-step-badge">2</span>
            <span>{isRu ? "Страна" : "Davlatingiz"}</span>
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {COUNTRIES.map((c) => {
              const active = countryCode === c.code;
              const isOther = c.code === "OTHER";
              const dialTag = (DIAL_CODES[c.code] ?? "").trim();
              return (
                <button
                  key={c.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectCountry(c.code)}
                  className={`country-tile ${active ? "active" : ""} ${isOther ? "full" : ""}`}
                  style={{ minHeight: isOther ? 34 : 36, padding: "5px 9px" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                    <CountryFlag code={c.code} size={14} />
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 12 }}>
                      {isRu ? c.nameRu : c.nameUz}
                    </span>
                  </span>
                  {!isOther && (
                    <span
                      className="tabular"
                      style={{ fontSize: 10.5, fontWeight: 700, color: active ? "#FDE68A" : "#6F8782", flexShrink: 0 }}
                    >
                      {active ? <Check size={13} strokeWidth={2.8} color="#FDE282" /> : dialTag}
                    </span>
                  )}
                  {isOther && active && <Check size={13} strokeWidth={2.8} color="#FDE282" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence initial={false}>
            {countryCode === "OTHER" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: "hidden" }}
              >
                <div className="onboard-field" style={{ height: 41, marginTop: 2 }}>
                  <Globe2 size={15} color="#F5C451" style={{ flexShrink: 0 }} />
                  <input
                    className="onboard-input"
                    style={{ fontSize: 13.5 }}
                    value={customCountry}
                    maxLength={32}
                    onChange={(e) => setCustomCountry(e.target.value)}
                    placeholder={isRu ? "Напишите вашу страну..." : "Davlatingiz nomini yozing..."}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. Personality Vibe Picker (instant ownership hook for non-referrals) */}
        {!isReferral && (
          <div style={{ display: "flex", flexDirection: "column", gap: 6, position: "relative", zIndex: 1 }}>
            <label
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                gap: 7,
              }}
            >
              <span className="onboard-step-badge">3</span>
              <span>{isRu ? "Какой ты по характеру?" : "O'zingizga mos uslub"}</span>
            </label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {VIBE_OPTIONS.map((v) => {
                const active = pickedVibeId === v.wordId;
                return (
                  <button
                    key={v.wordId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handlePickVibe(v.wordId)}
                    className={`vibe-chip ${active ? "active" : ""}`}
                  >
                    <span>{v.emoji}</span>
                    <span>{isRu ? v.ru : v.uz}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Collapsible Optional Phone */}
        <div style={{ position: "relative", zIndex: 1 }}>
          <button
            type="button"
            onClick={() => setShowPhone((v) => !v)}
            style={{
              width: "100%",
              background: "transparent",
              border: 0,
              padding: "2px 2px",
              color: "#8FA6A1",
              fontSize: 11.5,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Phone size={12} color="#F5C451" />
              {isRu ? "Добавить телефон (по желанию)" : "Telefon raqam qo'shish (ixtiyoriy)"}
            </span>
            <ChevronDown
              size={14}
              style={{ transform: showPhone ? "rotate(180deg)" : "none", transition: "transform 0.16s ease" }}
            />
          </button>

          <AnimatePresence initial={false}>
            {showPhone && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: "hidden" }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 5, paddingTop: 6 }}>
                  <div className="onboard-field" style={{ height: 42 }}>
                    <Phone size={14} color="#8FA6A1" style={{ flexShrink: 0 }} />
                    <input
                      id="onboard-phone-input"
                      type="tel"
                      inputMode="tel"
                      className="onboard-input tabular"
                      style={{ fontSize: 13.5 }}
                      value={phone}
                      maxLength={20}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={phonePlaceholder}
                    />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10.5, color: "#7F9993" }}>
                    <ShieldCheck size={12} color="#34D399" style={{ flexShrink: 0 }} />
                    <span>
                      {isRu
                        ? "Виден другу только когда вы сами отправляете результат."
                        : "Faqat natijani o'zingiz do'stga yuborganingizda ko'rinadi."}
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 1, position: "relative", zIndex: 1 }}>
          <button type="submit" className="btn-gold" style={{ width: "100%", height: 44, fontSize: 14 }}>
            <Sparkles size={16} />
            <span>
              {isReferral
                ? isRu
                  ? `Угадать ответы ${referralFriendName}`
                  : `${referralFriendName} savollarini yechish`
                : isReturning
                  ? isRu
                    ? "Открыть мою ёлку"
                    : "Archamni ochish"
                  : isRu
                    ? "Создать мой тест (30 сек)"
                    : "Testimni tuzish (30 soniya)"}
            </span>
            <ArrowRight size={16} />
          </button>

          {!isReferral && (
            <button
              type="button"
              className="btn-ghost"
              onClick={() => handleSubmit(isReturning ? "quiz_create" : "archa")}
              style={{ width: "100%", height: 37, fontSize: 12 }}
            >
              <Trees size={14} color="#34D399" />
              <span>
                {isReturning
                  ? isRu
                    ? "Обновить мои вопросы"
                    : "Savollarimni yangilash"
                  : isRu
                    ? "Сразу открыть ёлку"
                    : "Hozircha archamni ko'rish"}
              </span>
            </button>
          )}
        </div>

        {hasExistingAccount && (
          <button
            type="button"
            className="reset-link-btn"
            onClick={() => {
              hapticImpact("light");
              resetProfile();
              setName("");
              setCountryCode("UZ");
              setCustomCountry("");
              setPhone("+998 ");
              setShowPhone(false);
              showToast(
                isRu
                  ? "Вы вышли из профиля — всё сброшено на 0"
                  : "Profildan chiqildi — barcha hisob 0 ga tushirildi",
              );
            }}
          >
            <LogOut size={13} />
            <span>{isRu ? "Выйти / Новый профиль (с 0)" : "Chiqish / Yangi profil (0 dan)"}</span>
          </button>
        )}
      </motion.form>
    </div>
  );
}
