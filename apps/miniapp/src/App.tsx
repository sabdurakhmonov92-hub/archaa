import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Gamepad2,
  Globe,
  Mail,
  Palette,
  RefreshCw,
  ShoppingBag,
  Sparkles,
  Trees,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { initTelegramWebApp } from "./lib/telegram";
import { useAppStore } from "./store/useAppStore";
import { SnowfallOverlay } from "./components/SnowfallOverlay";
import { OnboardingGate } from "./components/OnboardingGate";
import { CountryFlag } from "./components/CountryFlag";
import { ArchaTab } from "./components/ArchaTab";
import { IncomingLetterModal, LettersTab } from "./components/LettersTab";
import { QuizTab } from "./components/QuizTab";
import { StudioTab } from "./components/StudioTab";
import { LeaderboardsHub, PlayTogetherHub, ShopHub } from "./components/SecondaryHubs";
import { ArchaModals } from "./components/ArchaModals";

export function App() {
  const {
    lang,
    setLang,
    activeTab,
    setActiveTab,
    activeHub,
    setActiveHub,
    circle,
    toast,
    initApp,
    refreshState,
    backendMode,
    syncing,
    bootstrap,
    countryCode,
    countryLabel,
    reopenOnboarding,
    points,
    streak,
    goldenBoostUntil,
    soundEnabled,
    toggleSound,
  } = useAppStore();
  const isGolden = Boolean(goldenBoostUntil && goldenBoostUntil > Date.now());

  useEffect(() => {
    initTelegramWebApp();
    void initApp();

    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void refreshState(true);
      }
    };
    const onFocus = () => void refreshState(true);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", onFocus);
    const pollId = window.setInterval(() => {
      if (document.visibilityState === "visible" && useAppStore.getState().backendMode === "live") {
        void refreshState(true);
      }
    }, 20_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", onFocus);
      window.clearInterval(pollId);
    };
  }, [initApp, refreshState]);

  return (
    <div className="app-shell">
      <OnboardingGate />
      <IncomingLetterModal />
      <SnowfallOverlay active={circle.progression.snowEnabled} />

      {/* Top Bar */}
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
          position: "relative",
          zIndex: 20,
          gap: 6,
        }}
      >
        <div
          onClick={reopenOnboarding}
          title={`${countryLabel} — ${lang === "ru" ? "Сменить имя / страну" : "Ism va davlatni o'zgartirish"}`}
          style={{ display: "flex", alignItems: "center", gap: 7, minWidth: 0, cursor: "pointer" }}
        >
          <CountryFlag code={countryCode} size={16} />
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontWeight: 800,
                fontSize: 14,
                lineHeight: 1.1,
                whiteSpace: "nowrap",
                display: "flex",
                alignItems: "center",
                gap: 5,
              }}
            >
              <span>Sirli Archa</span>
              <span
                title={
                  backendMode === "live"
                    ? lang === "ru"
                      ? "Подключено к серверу (авторасчёт)"
                      : "Serverga ulangan (avto-hisob faol)"
                    : lang === "ru"
                      ? "Офлайн режим (только устройство)"
                      : "Oflayn rejim (faqat qurilmada)"
                }
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: backendMode === "live" ? "#34D399" : "#F59E0B",
                  boxShadow: backendMode === "live" ? "0 0 8px #34D399" : "none",
                  display: "inline-block",
                  flexShrink: 0,
                }}
              />
            </div>
            <div
              style={{
                fontSize: 10,
                color: "var(--text-muted)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {bootstrap.profile.name} ✎ • ⭐{points} • 🔥{streak}
              {isGolden ? " • 2X" : ""}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
          <button
            className="btn-ghost"
            style={{ padding: "6px 7px", fontSize: 11 }}
            onClick={() => void refreshState(false)}
            title={lang === "ru" ? "Обновить статистику" : "Statistikani yangilash"}
            aria-label="Refresh"
          >
            <RefreshCw
              size={13}
              color={backendMode === "live" ? "#34D399" : "#F59E0B"}
              style={syncing ? { opacity: 0.45 } : undefined}
            />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: "6px 7px", fontSize: 11 }}
            onClick={() => setActiveHub(activeHub === "leaderboards" ? "none" : "leaderboards")}
            title={lang === "ru" ? "Статистика и история" : "Statistika va operatsiyalar"}
          >
            <Trophy size={14} color="#F5C451" />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: "6px 7px", fontSize: 11 }}
            onClick={() => setActiveHub(activeHub === "play" ? "none" : "play")}
            title="Birga o'ynash"
          >
            <Gamepad2 size={14} color="#34D399" />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: "6px 7px", fontSize: 11 }}
            onClick={() => setActiveHub(activeHub === "shop" ? "none" : "shop")}
            title="Do'kon"
          >
            <ShoppingBag size={14} color="#FB7185" />
          </button>
          <button
            className="btn-ghost"
            style={{ padding: "6px 7px", fontSize: 11 }}
            onClick={toggleSound}
            title="Ovoz"
          >
            {soundEnabled ? <Volume2 size={13} color="#38BDF8" /> : <VolumeX size={13} color="#94A3B8" />}
          </button>
          <button
            className="btn-ghost"
            style={{ padding: "6px 7px", fontSize: 11 }}
            onClick={() => setLang(lang === "uz" ? "ru" : "uz")}
          >
            <Globe size={12} />
            {lang.toUpperCase()}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ position: "relative", zIndex: 5 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeHub !== "none" ? `hub-${activeHub}` : activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
          >
            {activeHub === "leaderboards" ? (
              <LeaderboardsHub />
            ) : activeHub === "play" ? (
              <PlayTogetherHub />
            ) : activeHub === "shop" ? (
              <ShopHub />
            ) : activeTab === "archa" ? (
              <ArchaTab />
            ) : activeTab === "letters" ? (
              <LettersTab />
            ) : activeTab === "quiz" ? (
              <QuizTab />
            ) : (
              <StudioTab />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Toast Notification */}
      {toast && (
        <div
          style={{
            position: "fixed",
            top: 16,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#F5C451",
            color: "#041311",
            fontWeight: 700,
            fontSize: 13,
            padding: "9px 16px",
            borderRadius: 999,
            zIndex: 140,
            boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
            maxWidth: "90vw",
            textAlign: "center",
          }}
        >
          {toast}
        </div>
      )}

      <ArchaModals />

      {/* 4 Main Bottom Tabs */}
      <nav className="bottom-nav">
        <button
          className={`nav-item ${activeHub === "none" && activeTab === "archa" ? "active" : ""}`}
          onClick={() => setActiveTab("archa")}
        >
          <Trees size={18} />
          <span>{lang === "ru" ? "Ёлка" : "Archa"}</span>
        </button>
        <button
          className={`nav-item ${activeHub === "none" && activeTab === "letters" ? "active" : ""}`}
          onClick={() => setActiveTab("letters")}
        >
          <Mail size={18} />
          <span>{lang === "ru" ? "Письма" : "Maktub"}</span>
        </button>
        <button
          className={`nav-item ${activeHub === "none" && activeTab === "quiz" ? "active" : ""}`}
          onClick={() => setActiveTab("quiz")}
        >
          <Sparkles size={18} />
          <span>{lang === "ru" ? "Тест" : "Savol"}</span>
        </button>
        <button
          className={`nav-item ${activeHub === "none" && activeTab === "studio" ? "active" : ""}`}
          onClick={() => setActiveTab("studio")}
        >
          <Palette size={18} />
          <span>{lang === "ru" ? "Открытка" : "Tabrik"}</span>
        </button>
      </nav>
    </div>
  );
}
export default App;
