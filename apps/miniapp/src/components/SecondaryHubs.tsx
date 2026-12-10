import { useEffect, useState } from "react";
import { Award, Copy, Gift, Globe, HeartHandshake, History, Share2, ShoppingBag, Star, Trophy, Users } from "lucide-react";
import { LOCAL_TREE_SKINS } from "../data/catalog";
import { liteApi, type LiteGlobalLeaderboardEntry, type LiteSantaGroup } from "../lib/api";
import { computeFriendsSummary, computeStageProgress } from "../lib/stats";
import { hapticImpact, shareViaTelegram } from "../lib/telegram";
import { useAppStore } from "../store/useAppStore";
import { CountryFlag } from "./CountryFlag";

export function LeaderboardsHub() {
  const {
    lang,
    backendMode,
    tgId,
    bootstrap,
    countryCode,
    countryLabel,
    phone,
    referredBy,
    points,
    streak,
    circle,
    friendMetaMap,
    inbox,
    operations,
    questionCount,
  } = useAppStore();
  const [boardType, setBoardType] = useState<"friends" | "global" | "history" | "profile">("friends");
  const [globalRows, setGlobalRows] = useState<LiteGlobalLeaderboardEntry[]>([]);
  const [loadingGlobal, setLoadingGlobal] = useState(false);

  useEffect(() => {
    if (backendMode !== "live" || boardType !== "global") return;
    setLoadingGlobal(true);
    liteApi
      .getLeaderboards()
      .then((res) => setGlobalRows(res.entries))
      .catch(() => setGlobalRows([]))
      .finally(() => setLoadingGlobal(false));
  }, [boardType, backendMode]);

  const summary = computeFriendsSummary(circle.slots, questionCount, friendMetaMap);
  const stageStats = computeStageProgress(circle.progression.friendsCount);
  const netCount = circle.progression.networkFriendsCount;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 800, fontSize: 15, display: "inline-flex", alignItems: "center", gap: 7 }}>
            <CountryFlag code={countryCode} size={15} />
            {lang === "ru" ? "Ваша реальная статистика" : "Sizning real statistikangiz"}
          </span>
          <span className="mono" style={{ color: "var(--gold)", fontWeight: 800, fontSize: 13 }}>
            ⭐ {points.toLocaleString()}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, textAlign: "center" }}>
          {[
            { val: String(circle.progression.friendsCount), lbl: lang === "ru" ? "Всего" : "Jami" },
            { val: summary.answeredCount > 0 ? `${summary.averagePercent}%` : "—", lbl: lang === "ru" ? "Сред. тест" : "O'rt. foiz" },
            { val: String(inbox.totalCount), lbl: lang === "ru" ? "Писем" : "Maktub" },
            { val: `${streak}🔥`, lbl: lang === "ru" ? "Серия" : "Seriya" },
          ].map((c) => (
            <div key={c.lbl} style={{ background: "rgba(4,19,17,0.68)", borderRadius: 12, padding: "8px 4px" }}>
              <div className="mono" style={{ fontWeight: 900, fontSize: 15, color: "var(--gold)" }}>{c.val}</div>
              <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>{c.lbl}</div>
            </div>
          ))}
        </div>

        {netCount > 0 && (
          <div style={{ fontSize: 11.5, color: "#6EE7B7", fontWeight: 700, textAlign: "center" }}>
            👥 {lang === "ru" ? "Лично" : "Bevosita"}: {circle.progression.directFriendsCount} • 🌐{" "}
            {lang === "ru" ? "Через друзей (сеть)" : "Tarmoq (do'stlar orqali)"}: {netCount}
          </div>
        )}

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>
            <span>🎄 {circle.progression.label} ({stageStats.currentCount}/15+)</span>
            <span className="mono">{stageStats.overallPercent}%</span>
          </div>
          <div style={{ height: 8, background: "rgba(255,255,255,0.08)", borderRadius: 999, overflow: "hidden" }}>
            <div style={{ width: `${stageStats.overallPercent}%`, height: "100%", background: "linear-gradient(90deg, #10B981, #F5C451)" }} />
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 5 }}>
        <button
          className={boardType === "friends" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 4px", fontSize: 11 }}
          onClick={() => setBoardType("friends")}
        >
          <Trophy size={12} />
          {lang === "ru" ? "Друзья" : "Do'stlar"}
        </button>
        <button
          className={boardType === "global" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 4px", fontSize: 11 }}
          onClick={() => setBoardType("global")}
        >
          <Globe size={12} />
          Top
        </button>
        <button
          className={boardType === "history" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 4px", fontSize: 11 }}
          onClick={() => setBoardType("history")}
        >
          <History size={12} />
          {lang === "ru" ? "История" : "Tarix"}
        </button>
        <button
          className={boardType === "profile" ? "btn-gold" : "btn-ghost"}
          style={{ padding: "8px 4px", fontSize: 11 }}
          onClick={() => setBoardType("profile")}
        >
          {lang === "ru" ? "Профиль" : "Profil"}
        </button>
      </div>

      {boardType === "friends" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {summary.ranked.length === 0 ? (
            <div style={{ textAlign: "center", padding: "18px 10px", fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.45 }}>
              {lang === "ru"
                ? "Рейтинг начинается с 0. Пригласите друзей по вашей реферальной ссылке — реальные результаты появятся здесь."
                : "Reyting 0 dan boshlanadi. Referal havolangiz orqali do'stlaringizni taklif qiling — real ballar avtomatik shu yerda hisoblanadi."}
            </div>
          ) : (
            summary.ranked.map((r, i) => {
              const subtitleBits = [
                r.answered ? `«${r.wordLabel}»` : lang === "ru" ? "Перешёл по ссылке" : "Havoladan kirdi",
                r.invitedCount > 0 ? `+${r.invitedCount} ${lang === "ru" ? "пригл." : "taklif"}` : "",
                r.phone ? `📞 ${r.phone}` : "",
              ].filter(Boolean);
              return (
                <div
                  key={r.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: 14,
                    background: "rgba(4,19,17,0.65)",
                    gap: 8,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                    <span className="mono" style={{ width: 24, fontWeight: 800, color: i < 3 && r.answered ? "var(--gold)" : "var(--text-muted)" }}>
                      #{i + 1}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, display: "inline-flex", alignItems: "center", gap: 5 }}>
                        {r.countryCode && <CountryFlag code={r.countryCode} size={12} />}
                        <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.name}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{subtitleBits.join(" • ")}</div>
                    </div>
                  </div>
                  <span className="mono" style={{ color: r.answered ? "var(--gold)" : "#94A3B8", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
                    {r.answered ? `${r.score}/${r.maxScore} (${r.percent}%)` : lang === "ru" ? "⏳ Ждём" : "⏳ Kutilmoqda"}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}

      {boardType === "global" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {backendMode !== "live" ? (
            <div style={{ textAlign: "center", padding: "16px 10px", fontSize: 12.5, color: "var(--text-muted)" }}>
              {lang === "ru"
                ? "Общий рейтинг доступен при подключении к серверу."
                : "Umumiy reyting serverga ulangan rejimda ishlaydi."}
            </div>
          ) : loadingGlobal ? (
            <div style={{ textAlign: "center", padding: 14, fontSize: 12.5, color: "var(--text-muted)" }}>
              {lang === "ru" ? "Загрузка..." : "Yuklanmoqda..."}
            </div>
          ) : globalRows.length === 0 ? (
            <div style={{ textAlign: "center", padding: 16, fontSize: 12.5, color: "var(--text-muted)" }}>
              {lang === "ru" ? "Пока нет участников." : "Hozircha ishtirokchilar yo'q."}
            </div>
          ) : (
            globalRows.map((entry, idx) => {
              const isMe = entry.tgId === tgId;
              return (
                <div
                  key={entry.tgId}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: 14,
                    background: isMe ? "rgba(245,196,81,0.16)" : "rgba(4,19,17,0.65)",
                    border: isMe ? "1px solid rgba(245,196,81,0.45)" : "1px solid transparent",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
                    <span className="mono" style={{ width: 24, fontWeight: 800, color: idx < 3 ? "var(--gold)" : "var(--text-muted)" }}>
                      #{idx + 1}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 5 }}>
                        <CountryFlag code={entry.countryCode} size={12} />
                        <span>{entry.name}{isMe ? (lang === "ru" ? " (вы)" : " (siz)") : ""}</span>
                      </div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                        👥 {entry.directCount} {entry.networkCount > 0 ? `+ 🌐 ${entry.networkCount}` : ""} {lang === "ru" ? "др." : "do'st"}
                      </div>
                    </div>
                  </div>
                  <span className="mono" style={{ color: "var(--gold)", fontWeight: 800, fontSize: 12.5 }}>
                    ⭐ {entry.points.toLocaleString()}
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}

      {boardType === "history" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 700 }}>
            🧾 {lang === "ru" ? `Операции и начисления (${operations.length})` : `Avtomatik operatsiyalar tarixi (${operations.length})`}
          </div>
          {operations.length === 0 ? (
            <div style={{ textAlign: "center", padding: "16px 8px", fontSize: 12.5, color: "var(--text-muted)" }}>
              {lang === "ru"
                ? "Пока нет операций. Приглашайте друзей (+50 ⭐), сохраняйте тест (+20 ⭐) и забирайте часовые подарки!"
                : "Hozircha operatsiyalar yo'q. Do'st taklif qiling (+50 ⭐), savolnomangizni saqlang (+20 ⭐) yoki soatlik sovg'a oling!"}
            </div>
          ) : (
            operations.map((op) => {
              const dt = op.createdAt ? op.createdAt.slice(5, 16).replace("T", " ") : "";
              const sign = op.deltaPoints > 0 ? `+${op.deltaPoints}` : String(op.deltaPoints);
              return (
                <div
                  key={op.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 10px",
                    borderRadius: 12,
                    background: "rgba(4,19,17,0.65)",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.3 }}>
                      {lang === "ru" ? op.titleRu : op.titleUz}
                    </div>
                    <div style={{ fontSize: 10.5, color: "var(--text-muted)", marginTop: 2 }}>
                      {dt} • {lang === "ru" ? "Баланс" : "Balans"}: ⭐{op.balanceAfter}
                    </div>
                  </div>
                  <span
                    className="mono"
                    style={{
                      fontWeight: 800,
                      fontSize: 12.5,
                      color: op.deltaPoints > 0 ? "#34D399" : "#94A3B8",
                      flexShrink: 0,
                    }}
                  >
                    {sign} ⭐
                  </span>
                </div>
              );
            })
          )}
        </div>
      )}

      {boardType === "profile" && (
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Имя" : "Ism"}</span>
            <strong>{bootstrap.profile.name}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)" }}>Telegram ID</span>
            <strong className="mono">{tgId > 0 ? tgId : "—"}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Статус связи" : "Aloqa holati"}</span>
            <strong style={{ color: backendMode === "live" ? "#34D399" : "#F59E0B" }}>
              {backendMode === "live"
                ? lang === "ru"
                  ? "Онлайн (авторасчёт)"
                  : "Onlayn (avto-hisob)"
                : lang === "ru"
                  ? "Офлайн (локально)"
                  : "Oflayn (lokal)"}
            </strong>
          </div>
          {referredBy && (
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Пригласил(а)" : "Kim taklif qildi"}</span>
              <strong>{referredBy.name}</strong>
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Страна" : "Davlat"}</span>
            <strong style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <CountryFlag code={countryCode} size={13} />
              {countryLabel}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Телефон" : "Telefon"}</span>
            <strong>{phone || (lang === "ru" ? "Не указан" : "Kiritilmagan")}</strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Друзья (лично / сеть)" : "Do'stlar (bevosita / tarmoq)"}</span>
            <strong className="mono">
              {circle.progression.directFriendsCount} / {circle.progression.networkFriendsCount}
            </strong>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--text-muted)" }}>{lang === "ru" ? "Средний балл друзей" : "O'rtacha ball"}</span>
            <strong className="mono">
              {summary.answeredCount > 0 ? `${summary.averageScore} (${summary.averagePercent}%)` : "—"}
            </strong>
          </div>
        </div>
      )}
    </div>
  );
}

function shuffleDerangement(names: string[]): Array<{ giver: string; receiver: string }> {
  const arr = [...names];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr.map((giver, i) => ({
    giver,
    receiver: arr[(i + 1) % arr.length]!,
  }));
}

export function PlayTogetherHub() {
  const { botUsername, backendMode, startParam, lang, circle, friendMetaMap, questionCount, showToast } = useAppStore();
  const realSummary = computeFriendsSummary(circle.slots, questionCount, friendMetaMap);
  const initialCode = startParam?.startsWith("santa_") ? startParam.slice(6).toUpperCase() : "";

  const [santaTitle, setSantaTitle] = useState("Do'stlar Qor Bobosi");
  const [santaNamesInput, setSantaNamesInput] = useState("");
  const [localPairs, setLocalPairs] = useState<Array<{ giver: string; receiver: string }>>([]);
  const [revealedGiver, setRevealedGiver] = useState<string | null>(null);
  const [inviteCode, setInviteCode] = useState(initialCode);
  const [santaGroup, setSantaGroup] = useState<LiteSantaGroup | null>(null);
  const [qaText, setQaText] = useState("");
  const [duelResult, setDuelResult] = useState<string | null>(null);

  useEffect(() => {
    if (backendMode === "live" && initialCode && !santaGroup) {
      liteApi
        .joinSantaGroup(initialCode)
        .then((res) => setSantaGroup(res.group))
        .catch(() =>
          liteApi
            .getSantaGroup(initialCode)
            .then((res) => setSantaGroup(res.group))
            .catch(() => undefined),
        );
    }
  }, [backendMode, initialCode, santaGroup]);

  const handleCreateSanta = async () => {
    hapticImpact("medium");
    if (backendMode !== "live") {
      const uniqueNames = [
        ...new Set(
          santaNamesInput
            .split(/[\n,]+/)
            .map((s) => s.trim())
            .filter(Boolean),
        ),
      ].slice(0, 30);
      if (uniqueNames.length < 3) {
        showToast(
          lang === "ru"
            ? "Введите минимум 3 разных имени через запятую"
            : "Kamida 3 ta har xil ismni vergul bilan yozing",
        );
        return;
      }
      setLocalPairs(shuffleDerangement(uniqueNames));
      setRevealedGiver(null);
      showToast(
        lang === "ru"
          ? `Жеребьёвка для ${uniqueNames.length} человек готова!`
          : `${uniqueNames.length} kishi uchun qur'a tashlandi!`,
      );
      return;
    }
    try {
      const res = await liteApi.createSantaGroup({ title: santaTitle });
      setSantaGroup(res.group);
      showToast(
        lang === "ru"
          ? `Группа создана! Код: ${res.group.inviteCode}`
          : `Guruh ochildi! Kod: ${res.group.inviteCode}`,
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    }
  };

  const handleJoinSanta = async () => {
    if (!inviteCode.trim()) return;
    hapticImpact("light");
    try {
      const res = await liteApi.joinSantaGroup(inviteCode.trim());
      setSantaGroup(res.group);
      showToast(lang === "ru" ? "Вы присоединились к группе!" : "Guruhga qo'shildingiz!");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    }
  };

  const handleDrawSanta = async () => {
    if (!santaGroup) return;
    hapticImpact("heavy");
    try {
      const res = await liteApi.drawSantaGroup(santaGroup.inviteCode);
      setSantaGroup(res.group);
      showToast(
        lang === "ru"
          ? "Жеребьёвка проведена! Все получили уведомление в боте."
          : "Qur'a tashlandi! Barchaga botdan xabar yuborildi.",
      );
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {/* Secret Santa */}
      <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontWeight: 800, fontSize: 16 }}>
          <Gift size={16} style={{ verticalAlign: "middle", marginRight: 6, color: "#FB7185" }} />
          {lang === "ru" ? "Тайный Санта" : "Maxfiy Qor Bobo"}
        </div>

        {localPairs.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
              {lang === "ru"
                ? "Нажмите на своё имя, чтобы тайно увидеть, кому дарите подарок:"
                : "Har kim o'z ismini bosib, kimga sovg'a berishini yashirincha ko'rsin:"}
            </div>
            {localPairs.map((pair) => {
              const open = revealedGiver === pair.giver;
              return (
                <button
                  key={pair.giver}
                  className="btn-ghost"
                  style={{ justifyContent: "space-between", padding: "10px 12px" }}
                  onClick={() => setRevealedGiver(open ? null : pair.giver)}
                >
                  <strong>{pair.giver}</strong>
                  <span style={{ color: open ? "var(--gold)" : "var(--text-muted)", fontSize: 12.5 }}>
                    {open ? `🎁 ${pair.receiver}` : lang === "ru" ? "👁 Показать" : "👁 Ko'rish"}
                  </span>
                </button>
              );
            })}
            <button
              className="btn-ghost"
              style={{ fontSize: 12 }}
              onClick={() => {
                setLocalPairs([]);
                setRevealedGiver(null);
              }}
            >
              {lang === "ru" ? "Новая жеребьёвка" : "Qaytadan qur'a tashlash"}
            </button>
          </div>
        ) : !santaGroup ? (
          <>
            <input className="input-dark" value={santaTitle} onChange={(e) => setSantaTitle(e.target.value)} />
            {backendMode !== "live" && (
              <textarea
                className="input-dark"
                rows={2}
                placeholder={
                  lang === "ru"
                    ? "Имена участников через запятую (мин. 3)..."
                    : "Ishtirokchilar ismlarini vergul bilan yozing (kamida 3 kishi)..."
                }
                value={santaNamesInput}
                onChange={(e) => setSantaNamesInput(e.target.value)}
              />
            )}
            <button className="btn-gold" onClick={() => void handleCreateSanta()}>
              {backendMode !== "live"
                ? lang === "ru"
                  ? "🎲 Провести жеребьёвку"
                  : "🎲 Qur'a tashlash"
                : lang === "ru"
                  ? "Создать онлайн-группу"
                  : "Onlayn guruh ochish"}
            </button>
            {backendMode === "live" && (
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  className="input-dark"
                  placeholder="Kod (masalan QOR-7X2M)"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
                />
                <button className="btn-ghost" onClick={() => void handleJoinSanta()}>
                  {lang === "ru" ? "Войти" : "Kirish"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
              <strong>{santaGroup.title}</strong>
              <span className="pill mono">{santaGroup.inviteCode}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
              👥 ({santaGroup.members.length}): {santaGroup.members.map((m) => m.name).join(" • ")}
            </div>
            {santaGroup.status === "open" ? (
              <>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 6 }}>
                  <button
                    className="btn-ghost"
                    style={{ fontSize: 12 }}
                    onClick={() =>
                      shareViaTelegram(
                        `https://t.me/${botUsername}?start=santa_${santaGroup.inviteCode}`,
                        `🎅 «${santaGroup.title}» Maxfiy Qor Bobo guruhiga qo'shiling! Kod: ${santaGroup.inviteCode}`,
                      )
                    }
                  >
                    <Share2 size={13} />
                    {lang === "ru" ? "Пригласить друзей" : "Do'stlarni taklif qilish"}
                  </button>
                  <button
                    className="btn-ghost"
                    style={{ padding: "8px 10px" }}
                    onClick={() => {
                      navigator.clipboard?.writeText(santaGroup.inviteCode).catch(() => undefined);
                      showToast(`${santaGroup.inviteCode} nusxalandi!`);
                    }}
                  >
                    <Copy size={13} />
                  </button>
                </div>
                {santaGroup.isOwner && (
                  <button className="btn-gold" onClick={() => void handleDrawSanta()}>
                    🎲 {lang === "ru" ? "Провести жеребьёвку (мин. 3)" : "Qur'a tashlash (kamida 3 kishi)"}
                  </button>
                )}
              </>
            ) : (
              <div style={{ background: "rgba(4,19,17,0.75)", padding: 12, borderRadius: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  {lang === "ru" ? "Вы дарите подарок:" : "Sizning sirli do'stingiz:"}
                </div>
                <div style={{ fontSize: 17, fontWeight: 800, color: "var(--gold)" }}>
                  🎁 {santaGroup.myAssignedRecipient?.name ?? "—"}
                </div>
                {santaGroup.qa.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 110, overflowY: "auto" }}>
                    {santaGroup.qa.map((q) => (
                      <div key={q.id} style={{ fontSize: 11.5, color: q.incoming ? "#FDE68A" : "#CBD5E1" }}>
                        {q.incoming ? "📩 " : "📤 "}
                        {q.text}
                      </div>
                    ))}
                  </div>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    className="input-dark"
                    placeholder={lang === "ru" ? "Анонимный вопрос..." : "Sirli savol yozish..."}
                    value={qaText}
                    onChange={(e) => setQaText(e.target.value)}
                  />
                  <button
                    className="btn-ghost"
                    onClick={async () => {
                      if (!qaText.trim()) return;
                      try {
                        const res = await liteApi.postSantaQa(santaGroup.inviteCode, qaText.trim(), "recipient");
                        setSantaGroup(res.group);
                        setQaText("");
                        showToast(lang === "ru" ? "Сообщение отправлено!" : "Sirli xabar yuborildi!");
                      } catch (err) {
                        showToast(err instanceof Error ? err.message : "Error");
                      }
                    }}
                  >
                    {lang === "ru" ? "Ок" : "Yuborish"}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Duel Comparison */}
      <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontWeight: 800, fontSize: 16 }}>
          <HeartHandshake size={16} style={{ verticalAlign: "middle", marginRight: 6, color: "var(--gold)" }} />
          {lang === "ru" ? "Сравнение с другом" : "Do'st natijasini ko'rish"}
        </div>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          {realSummary.ranked.length === 0
            ? lang === "ru"
              ? "Пригласите друзей по реферальной ссылке, чтобы увидеть результаты!"
              : "Bellashuv uchun referal havolangiz orqali do'stlaringizni taklif qiling!"
            : lang === "ru"
              ? "Выберите друга:"
              : "Do'stingizni tanlang:"}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {realSummary.ranked.slice(0, 8).map((friend) => (
            <button
              key={friend.id}
              className="btn-ghost"
              onClick={() => {
                setDuelResult(
                  friend.answered
                    ? lang === "ru"
                      ? `${friend.name}: ${friend.score}/${friend.maxScore} (${friend.percent}%) • «${friend.wordLabel}»`
                      : `${friend.name}: ${friend.score}/${friend.maxScore} (${friend.percent}%) to'g'ri javob • «${friend.wordLabel}»`
                    : lang === "ru"
                      ? `${friend.name} перешёл(ла) по ссылке, но тест ещё не пройден`
                      : `${friend.name} havoladan kirgan, lekin testni hali yechmagan`,
                );
              }}
            >
              {friend.name}
            </button>
          ))}
        </div>
        {duelResult && (
          <div style={{ fontSize: 13, fontWeight: 800, color: "var(--gold)" }}>🏆 {duelResult}</div>
        )}
      </div>

      {/* Group Invite */}
      <div className="glass-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontWeight: 800, fontSize: 16 }}>
          <Users size={16} style={{ verticalAlign: "middle", marginRight: 6, color: "#34D399" }} />
          {lang === "ru" ? "Добавить в Telegram-группу" : "Telegram guruhda o'ynash"}
        </div>
        <button
          className="btn-ghost"
          onClick={() =>
            shareViaTelegram(
              `https://t.me/${botUsername}?startgroup=play`,
              lang === "ru"
                ? `🎄 Добавим @${botUsername} в группу!`
                : `🎄 @${botUsername} botini guruhimizga qo'shaylik!`,
            )
          }
        >
          {lang === "ru" ? `Поделиться @${botUsername} в группе` : `@${botUsername} ni guruhga ulashish`}
        </button>
      </div>

      {/* Year Summary Preview */}
      <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 15 }}>
            <Award size={15} style={{ verticalAlign: "middle", marginRight: 5, color: "var(--gold)" }} />
            {lang === "ru" ? "Итоги 2026 года" : "2026-yil xulosasi"}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
            {lang === "ru" ? "Обновляется автоматически" : "Avtomatik yangilanadi"}
          </div>
        </div>
        <button
          className="btn-ghost"
          onClick={() => {
            showToast(
              realSummary.topFriend
                ? `2026-yil xulosasi: Eng yaqin do'st — ${realSummary.topFriend.name} (${realSummary.topFriend.score}/${realSummary.topFriend.maxScore}), jami ${circle.progression.friendsCount} do'st!`
                : lang === "ru"
                  ? "Пока нет пройденных тестов — пригласите друзей!"
                  : "Hali yechilgan test yo'q — do'stlaringizni taklif qiling!",
            );
          }}
        >
          <Trophy size={14} />
          {lang === "ru" ? "Открыть" : "Ko'rish"}
        </button>
      </div>
    </div>
  );
}

export function ShopHub() {
  const { lang, bootstrap, selectTreeSkin } = useAppStore();

  const handleSelectSkin = async (slug: string) => {
    hapticImpact("medium");
    await selectTreeSkin(slug);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div className="glass-card" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 17 }}>
            <ShoppingBag size={16} style={{ verticalAlign: "middle", marginRight: 6, color: "var(--gold)" }} />
            {lang === "ru" ? "Магазин ёлок" : "Archa Do'koni"}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
            {lang === "ru" ? "8 праздничных тем" : "8 ta bayramona archa ko'rinishi"}
          </div>
        </div>
        <span className="pill">
          <Star size={12} color="#F5C451" />8 tema
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {LOCAL_TREE_SKINS.map((tree) => {
          const active = bootstrap.profile.activeTree === tree.slug;
          return (
            <div
              key={tree.slug}
              className="glass-card"
              style={{
                padding: 14,
                borderColor: active ? tree.accentColor : undefined,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <div>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: tree.accentColor, marginBottom: 8 }} />
                <div style={{ fontWeight: 800, fontSize: 14 }}>
                  {lang === "ru" ? tree.nameRu : tree.nameUz}
                </div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>
                  {lang === "ru" ? tree.subtitleRu : tree.subtitleUz}
                </div>
              </div>
              <button
                className={active ? "btn-ghost" : "btn-gold"}
                style={{ width: "100%", padding: "8px", fontSize: 12 }}
                onClick={() => void handleSelectSkin(tree.slug)}
              >
                {active
                  ? lang === "ru"
                    ? "Выбрано ✓"
                    : "Tanlangan ✓"
                  : lang === "ru"
                    ? "Выбрать"
                    : "Tanlash"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
