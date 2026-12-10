import { Bot, InlineKeyboard, InlineQueryResultBuilder, InputFile, type Context } from "grammy";
import type { BaseEnv } from "@sa/config";
import { SEED_TEMPLATES, WISHES_UZ } from "@sa/db";
import {
  NEW_YEAR_UNLOCK_MS,
  decodeMiniReferral,
  encodeMiniReferral,
  encodeSyncStartApp,
  getBotLetters,
  getReferralFriends,
  getUserFullSnapshot,
  getUserOperations,
  getUserProfile,
  recordCardCreatedForUser,
  recordReferralVisit,
  saveBotLetter,
  touchTelegramUser,
  type AncestorCredit,
} from "./referralStore.js";

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

const letterSessions = new Map<number, number>();

export interface CardWizardSession {
  step: "awaiting_name" | "awaiting_template" | "awaiting_font" | "done";
  recipientName: string;
  templateIndex: number;
  font: "classic" | "calligraphy" | "modern";
  wishIndex: number;
}

const wizardSessions = new Map<number, CardWizardSession>();

/**
 * Telegram servers cannot reach localhost, so for local renderer URLs we
 * download the image ourselves and upload it as a file.
 */
async function toPhoto(url: string): Promise<string | InputFile> {
  if (!/^https?:\/\/(localhost|127\.0\.0\.1)/i.test(url)) return url;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Renderer responded ${res.status} for ${url}`);
  return new InputFile(new Uint8Array(await res.arrayBuffer()), "card.png");
}

export function buildMiniAppUrl(env: BaseEnv, startParam?: string): string {
  const baseUrl = env.MINIAPP_URL;
  if (!startParam) return baseUrl;
  return `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}startapp=${encodeURIComponent(startParam)}`;
}

export function addMiniAppButton(
  kb: InlineKeyboard,
  label: string,
  env: BaseEnv,
  startParam?: string,
  isPrivateChat = true,
): InlineKeyboard {
  const botUsername = env.BOT_USERNAME.replace(/^@/, "");
  const isTme = /^https?:\/\/t\.me\//i.test(env.MINIAPP_URL);
  const isHttps = /^https:\/\//i.test(env.MINIAPP_URL);
  if (isPrivateChat && isHttps && !isTme) {
    return kb.webApp(label, buildMiniAppUrl(env, startParam));
  }
  // In group/supergroup chats Telegram rejects inline web_app buttons (BUTTON_TYPE_INVALID).
  const safeParam = startParam && startParam.length <= 64 ? startParam : undefined;
  const fallbackUrl = isTme
    ? buildMiniAppUrl(env, safeParam)
    : `https://t.me/${botUsername}${safeParam ? `?start=${encodeURIComponent(safeParam)}` : ""}`;
  return kb.url(label, fallbackUrl);
}

export async function syncBotMenuButton(bot: Bot, env: BaseEnv): Promise<void> {
  if (!/^https:\/\//i.test(env.MINIAPP_URL) || /^https?:\/\/t\.me\//i.test(env.MINIAPP_URL)) {
    return;
  }
  await bot.api.setChatMenuButton({
    menu_button: {
      type: "web_app",
      text: "🎄 Archa",
      web_app: { url: env.MINIAPP_URL },
    },
  });
}

export function buildStartWelcomeText(): string {
  return (
    "🎄 <b>Sirli Archa 2027</b>\n\n" +
    "Kim seni yaxshiroq bilsa, o'sha reyting tepasiga chiqadi ;)\n\n" +
    "1️⃣ 30 soniyada o'zing haqingda <b>8 ta savol</b> belgilaysan\n" +
    "2️⃣ Havolani do'stlaringga tashlaysan\n" +
    "3️⃣ Har bir do'st foizini ko'rasan — archang esa yonib kattalashadi ✨\n\n" +
    "👇 Boshlash uchun pastdagi tugmani bos:"
  );
}

export function buildStartMenuKeyboard(
  env: BaseEnv,
  startParam?: string,
  isPrivateChat = true,
): InlineKeyboard {
  let kb = new InlineKeyboard();
  kb = addMiniAppButton(kb, "🎯 Sinovni boshlash • Archa", env, startParam, isPrivateChat).row();
  kb = addMiniAppButton(kb, "💌 Sirli 2027 maktublari", env, "letters", isPrivateChat).row();
  kb = addMiniAppButton(kb, "🎅 Do'stlar bilan o'ynash", env, "play", isPrivateChat).row();
  return kb.text("🎁 Tabriknoma yasash", "card:start");
}

export function buildTemplateGridKeyboard(): InlineKeyboard {
  const kb = new InlineKeyboard();
  for (let i = 1; i <= 12; i++) {
    const label = String(i);
    kb.text(label, `card:tpl:${i}`);
    if (i % 4 === 0 && i < 12) kb.row();
  }
  return kb;
}

export function buildFontSelectKeyboard(): InlineKeyboard {
  return new InlineKeyboard()
    .text("1 • Klassik", "card:font:classic")
    .text("2 • Qo'lyozma", "card:font:calligraphy")
    .text("3 • Oddiy", "card:font:modern");
}

export function buildFinalCardKeyboard(recipientName: string, env?: BaseEnv): InlineKeyboard {
  const botUsername = (env?.BOT_USERNAME ?? "archaa_ai").replace(/^@/, "");
  const shareUrl = `https://t.me/share/url?url=${encodeURIComponent(`https://t.me/${botUsername}`)}&text=${encodeURIComponent(`🎄 ${recipientName}, Yangi 2027-yilingiz muborak! Tabriknomani @${botUsername} da yaratdim`)}`;
  return new InlineKeyboard()
    .url("📩 Telegramda ulashish", shareUrl)
    .row()
    .text("🔄 Boshqa tilak", "card:wish")
    .text("✏️ O'zgartirish", "card:edit")
    .row()
    .text("🎁 Yangi tabrik", "card:start");
}

export function buildInlineGreetingResults(rawQuery: string, env: BaseEnv) {
  const botUsername = env.BOT_USERNAME.replace(/^@/, "");
  const recipientName = rawQuery.trim().slice(0, 48) || "Do'stim";
  const base = env.RENDERER_URL.replace(/\/$/, "");
  const wishes = WISHES_UZ.dost;

  const presets = [
    { id: "ruby", tpl: "ruby-post", title: `🎁 ${recipientName} — Yoqut Pochta`, wishIdx: 0 },
    { id: "emerald", tpl: "emerald-gold", title: `🎄 ${recipientName} — Zumrad va Oltin`, wishIdx: 1 },
    { id: "samarkand", tpl: "samarkand-tile", title: `💠 ${recipientName} — Samarqand Firuzasi`, wishIdx: 2 },
  ];

  return presets.map((p) => {
    const wishText = wishes[p.wishIdx] ?? "Yangi 2027-yil muborak!";
    const url = `${base}/cards/preview?tpl=${encodeURIComponent(p.tpl)}&name=${encodeURIComponent(recipientName)}&wish=${encodeURIComponent(wishText)}&font=calligraphy&lang=uz`;
    return InlineQueryResultBuilder.photo(p.id, url, {
      caption: `🎄 Yangi yil tabrigi\n\n🎁 @${escHtml(botUsername)} orqali <b>${escHtml(recipientName)}</b> uchun yaratildi`,
      parse_mode: "HTML",
      reply_markup: new InlineKeyboard().url(
        "🎁 Siz ham tabriknoma yasang",
        `https://t.me/${botUsername}?start=studio`,
      ),
    });
  });
}

export function extractDeepLinkParam(rawText: string): string {
  const trimmed = rawText.trim();
  const match = trimmed.match(/(?:https?:\/\/)?t\.me\/[A-Za-z0-9_]+(?:\/[A-Za-z0-9_]+)?\?(?:start|startapp)=([A-Za-z0-9_-]+)/i);
  if (match?.[1]) return match[1].slice(0, 256);
  return trimmed;
}

async function notifyAncestors(
  ctx: Context,
  env: BaseEnv,
  friendName: string,
  ancestors: AncestorCredit[],
): Promise<void> {
  for (const anc of ancestors) {
    const friends = getReferralFriends(anc.ancestorTgId);
    const syncParam = friends.length > 0 ? encodeSyncStartApp(friends) : undefined;
    const kb = addMiniAppButton(new InlineKeyboard(), "🎄 Archamni ko'rish", env, syncParam, true);
    await ctx.api
      .sendMessage(
        anc.ancestorTgId,
        `🌐 <b>Tarmog'ingiz kengaydi (${anc.depth}-daraja)!</b>\n\n` +
          `Do'stingiz orqali <b>${escHtml(friendName)}</b> qo'shildi (+${anc.pointsAwarded} ⭐)!\n` +
          `🎄 Jami archangizda: <b>${anc.totalFriendsCount} ta</b>`,
        { parse_mode: "HTML", reply_markup: kb },
      )
      .catch(() => undefined);
  }
}

async function handleStartPayload(ctx: Context, env: BaseEnv, rawParam: string): Promise<boolean> {
  const param = rawParam.trim();
  const isPrivate = ctx.chat?.type === "private";
  if (!param) return false;

  // 0. Friend opened anonymous letter link: letter_<ownerTgId>
  if (param.startsWith("letter_")) {
    const ownerTgId = Number(param.slice("letter_".length).replace(/\D/g, ""));
    if (ownerTgId > 0 && ctx.from && ctx.from.id !== ownerTgId) {
      if (isPrivate) {
        letterSessions.set(ctx.from.id, ownerTgId);
      }
      const owner = getUserProfile(ownerTgId);
      const ownerLabel = owner.name !== "Mehmon" ? `<b>${escHtml(owner.name)}</b>` : "do'stingiz";
      const kb = addMiniAppButton(new InlineKeyboard(), "💌 Mini App orqali yozish", env, `letter_${ownerTgId}`, isPrivate);
      await ctx.reply(
        `💌 <b>Sirli Yangi yil maktubi!</b>\n\n${ownerLabel} uchun samimiy tilagingizni shu yerga yozib yuboring (yoki tugma orqali emoji ishora bilan muhrlang).\n🔐 Maktub <b>1-yanvar 00:00</b> da egasiga ochiladi!`,
        { parse_mode: "HTML", reply_markup: kb },
      );
      return true;
    }
    if (ownerTgId > 0 && ctx.from && ctx.from.id === ownerTgId) {
      await ctx.reply(
        "💌 Bu sizning shaxsiy maktub havolangiz! Uni do'stlaringizga yuboring — ular yozgan sirli maktublar <code>/maktublar</code> va Mini App qutingizda yig'iladi.",
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, "letters", isPrivate) },
      );
      return true;
    }
  }

  // 1. Friend opened a referral link: r_<BASE64URL> or ref_<tgId>
  if (param.startsWith("r_") || param.startsWith("ref_")) {
    const info = param.startsWith("r_") ? decodeMiniReferral(param) : null;
    const inviterTgId = info?.tgId ?? Number(param.slice(4).replace(/\D/g, ""));
    const inviterProfile = inviterTgId > 0 ? getUserProfile(inviterTgId) : null;
    const inviterName =
      info?.name ??
      (inviterProfile && inviterProfile.name !== "Mehmon" ? inviterProfile.name : "Do'stingiz");

    if (inviterTgId > 0 && ctx.from && ctx.from.id === inviterTgId) {
      const snap = getUserFullSnapshot(ctx.from.id);
      const syncParam = snap.friends.length > 0 ? encodeSyncStartApp(snap.friends) : undefined;
      await ctx.reply(
        `🔗 Bu sizning o'z referal havolangiz! Uni do'stlaringizga yuboring — har bir do'st uchun <b>+50 ⭐</b>, do'stingizning do'sti uchun esa <b>+25 ⭐</b> avtomatik yoziladi.\n\n` +
          `🎄 Hozirgi archangiz: <b>${snap.progression.friendsCount} ta</b> do'st (⭐ ${snap.profile.points})`,
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, syncParam, isPrivate) },
      );
      return true;
    }

    if (inviterTgId > 0 && ctx.from && ctx.from.id !== inviterTgId) {
      const friendName = ctx.from.first_name || "Do'stingiz";
      const res = recordReferralVisit(inviterTgId, ctx.from.id, friendName, 0, 8, undefined, undefined, undefined, {
        answered: false,
        friendUsername: ctx.from.username,
        inviterNameHint: inviterName,
      });
      if (res.isNew) {
        const syncParam = encodeSyncStartApp(res.friends);
        const ownerKb = addMiniAppButton(new InlineKeyboard(), "🎄 Archamni ko'rish", env, syncParam, true);
        await ctx.api
          .sendMessage(
            inviterTgId,
            `🎉 <b>Yangi do'st!</b> ${escHtml(friendName)} sening referal havolang orqali kirdi (+50 ⭐)!\n\n` +
              `👥 To'g'ridan-to'g'ri: <b>${res.directCount} ta</b>` +
              (res.networkCount > 0 ? ` • 🌐 Tarmoq: <b>${res.networkCount} ta</b>` : "") +
              `\n🎄 Jami archangda: <b>${res.count} ta</b>`,
            { parse_mode: "HTML", reply_markup: ownerKb },
          )
          .catch(() => undefined);
        await notifyAncestors(ctx, env, friendName, res.ancestorCredits);
      }
    }

    const kb = addMiniAppButton(
      new InlineKeyboard(),
      `🎅 ${inviterName} savollarini yechish`,
      env,
      param,
      isPrivate,
    )
      .row();
    const kb2 = inviterTgId > 0
      ? addMiniAppButton(kb, `💌 ${inviterName}ga sirli maktub`, env, `letter_${inviterTgId}`, isPrivate)
      : kb;
    await ctx.reply(
      `🎄 <b>${escHtml(inviterName)}</b> sizni o'z Sirli Archasiga taklif qildi!\n\n🎅 Qishki savollarga javob bering — natijangiz avtomatik hisoblanib do'stingizga yetkaziladi va siz ham o'z Archangizni ochishingiz mumkin 👇`,
      { parse_mode: "HTML", reply_markup: kb2 },
    );
    return true;
  }

  // 2. Friend sent back quiz completion score (offline fallback deep link):
  //    d_<inviterTgId>_<score>_<total>[_<cc>][_w<wordId>][_<phoneDigits>]
  if (param.startsWith("d_")) {
    const parts = param.split("_");
    const inviterTgId = Number(parts[1] ?? 0);
    const score = Number(parts[2] ?? 0);
    const total = Math.max(1, Number(parts[3] ?? 8));
    let countryCode: string | undefined;
    let wordId: number | undefined;
    let phoneDigits: string | undefined;
    for (const token of parts.slice(4)) {
      if (/^w\d{1,2}$/i.test(token)) {
        wordId = Number(token.slice(1));
      } else if (/^\d{7,15}$/.test(token)) {
        phoneDigits = token;
      } else if (/^[A-Za-z]{2,5}$/.test(token) && !countryCode) {
        countryCode = token.toUpperCase();
      }
    }
    if (inviterTgId > 0 && ctx.from && ctx.from.id !== inviterTgId) {
      const friendName = ctx.from.first_name || "Do'stingiz";
      const res = recordReferralVisit(
        inviterTgId,
        ctx.from.id,
        friendName,
        score,
        total,
        countryCode,
        phoneDigits,
        wordId,
        { answered: true, friendUsername: ctx.from.username },
      );
      const pct = Math.round((Math.min(total, Math.max(0, score)) / total) * 100);
      const metaBits = [
        countryCode ? `🌍 ${escHtml(countryCode)}` : "",
        phoneDigits ? `📞 +${escHtml(phoneDigits)}` : "",
      ]
        .filter(Boolean)
        .join(" • ");
      if (res.isNew || res.newlyAnswered || res.scoreImproved) {
        const syncParam = encodeSyncStartApp(res.friends);
        const ownerKb = addMiniAppButton(new InlineKeyboard(), "🎄 Archamni ochish", env, syncParam, true);
        const bonusBit = res.inviterPointsAwarded > 0 ? ` (+${res.inviterPointsAwarded} ⭐)` : "";
        await ctx.api
          .sendMessage(
            inviterTgId,
            `🔥 <b>${escHtml(friendName)}</b> sening savollaringdan <b>${score}/${total} (${pct}%)</b> to'g'ri topdi!${bonusBit}${metaBits ? `\n${metaBits}` : ""}\n\n` +
              `👥 To'g'ridan-to'g'ri: <b>${res.directCount} ta</b>` +
              (res.networkCount > 0 ? ` • 🌐 Tarmoq: <b>${res.networkCount} ta</b>` : "") +
              `\n🎄 Endi archangda <b>${res.count} ta</b> do'st bor 👇`,
            { parse_mode: "HTML", reply_markup: ownerKb },
          )
          .catch(() => undefined);
        await notifyAncestors(ctx, env, friendName, res.ancestorCredits);
      }
    }

    await ctx.reply(
      `✅ Natijangiz <b>${score}/${total}</b> do'stingizga yuborildi va hisoblandi!\n\nEndi o'z Archangizni ochib do'stlaringizni taklif qiling 👇`,
      {
        parse_mode: "HTML",
        reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate),
      },
    );
    return true;
  }

  // 3. Secret Santa deep link: santa_<CODE>
  if (param.startsWith("santa_")) {
    const code = param.slice("santa_".length).toUpperCase().replace(/[^A-Z0-9-]/g, "");
    const kb = addMiniAppButton(new InlineKeyboard(), `🎅 ${code} guruhiga kirish`, env, `santa_${code}`, isPrivate);
    await ctx.reply(
      `🎅 <b>Maxfiy Qor Bobo guruhiga taklif!</b>\n\nGuruh kodi: <code>${escHtml(code)}</code>\nQo'shilish uchun tugmani bosing 👇`,
      { parse_mode: "HTML", reply_markup: kb },
    );
    return true;
  }

  // 4. Direct tab shortcuts
  if (param === "letters" || param === "studio" || param === "play") {
    await ctx.reply(buildStartWelcomeText(), {
      parse_mode: "HTML",
      reply_markup: buildStartMenuKeyboard(env, param, isPrivate),
    });
    return true;
  }

  return false;
}

export function createGrammyBot(env: BaseEnv): Bot {
  const bot = new Bot(env.BOT_TOKEN);
  const rendererBase = env.RENDERER_URL.replace(/\/$/, "");
  const botUsername = env.BOT_USERNAME.replace(/^@/, "");

  // Keep user profile synchronized on every incoming update
  bot.use(async (ctx, next) => {
    if (ctx.from && !ctx.from.is_bot) {
      const fullName = [ctx.from.first_name, ctx.from.last_name].filter(Boolean).join(" ").trim();
      const lang: "uz" | "ru" = ctx.from.language_code?.startsWith("ru") ? "ru" : "uz";
      touchTelegramUser(ctx.from.id, {
        name: fullName,
        username: ctx.from.username,
        lang,
      });
    }
    await next();
  });

  bot.command("help", async (ctx) => {
    const isPrivate = ctx.chat?.type === "private";
    await ctx.reply(
      `🎄 <b>@${escHtml(botUsername)} buyruqlari:</b>\n\n` +
        `/start — Asosiy menyu va Archangiz\n` +
        `/havola — Shaxsiy referal va sirli maktub havolalaringiz\n` +
        `/stat — Real statistika (do'stlar, tarmoq, foiz va ball)\n` +
        `/operatsiyalar — Ball va operatsiyalar tarixi\n` +
        `/maktublar — Muhrlangan 2027 maktublaringiz\n\n` +
        `💡 <b>Avtomatik bonuslar:</b>\n` +
        `• Profil yaratish: <b>+25 ⭐</b>\n` +
        `• Savolnoma saqlash: <b>+20 ⭐</b>\n` +
        `• To'g'ridan-to'g'ri do'st: <b>+50 ⭐</b>\n` +
        `• Do'st orqali (2-daraja tarmoq): <b>+25 ⭐</b>\n` +
        `• 3+ daraja tarmoq: <b>+10 ⭐</b>\n` +
        `• Har bir to'g'ri topilgan savol: <b>+5 ⭐</b>\n` +
        `• Sirli maktub qabul qilish: <b>+15 ⭐</b>`,
      { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate) },
    );
  });

  bot.command(["havola", "ref", "link"], async (ctx) => {
    if (!ctx.from) return;
    const isPrivate = ctx.chat?.type === "private";
    const profile = getUserProfile(ctx.from.id, { name: ctx.from.first_name, username: ctx.from.username });
    const displayName = profile.name !== "Mehmon" ? profile.name : (ctx.from.first_name || "Do'st");
    const refCode = encodeMiniReferral({
      tgId: ctx.from.id,
      name: displayName,
      countryCode: profile.countryCode,
      deckSeed: profile.deckSeed,
      answers: profile.myAnswers,
    });
    const refUrl = `https://t.me/${botUsername}?start=${refCode}`;
    const letterUrl = `https://t.me/${botUsername}?start=letter_${ctx.from.id}`;
    const shareRef = `https://t.me/share/url?url=${encodeURIComponent(refUrl)}&text=${encodeURIComponent(`🎄 ${displayName}ning Sirli Archasi va shaxsiy savollariga javob ber!`)}`;
    const shareLetter = `https://t.me/share/url?url=${encodeURIComponent(letterUrl)}&text=${encodeURIComponent(`💌 ${displayName}ga 1-yanvar 00:00 gacha sirli Yangi yil maktubi yoz!`)}`;

    const kb = addMiniAppButton(
      new InlineKeyboard()
        .url("📤 Referal havolani ulashish", shareRef)
        .row()
        .url("💌 Maktub havolani ulashish", shareLetter)
        .row(),
      "🎄 Archamni ochish",
      env,
      undefined,
      isPrivate,
    );
    await ctx.reply(
      `🔗 <b>Shaxsiy havolalaringiz:</b>\n\n` +
        `🎄 <b>Archa va savollar havolasi:</b>\n<code>${escHtml(refUrl)}</code>\n\n` +
        `💌 <b>Sirli 2027 maktub havolasi:</b>\n<code>${escHtml(letterUrl)}</code>\n\n` +
        `✨ Do'stingiz kirishi bilan ball (+50 ⭐) va archa bosqichi avtomatik yangilanadi!`,
      { parse_mode: "HTML", reply_markup: kb },
    );
  });

  bot.command(["operatsiyalar", "tarix", "ops"], async (ctx) => {
    if (!ctx.from) return;
    const isPrivate = ctx.chat?.type === "private";
    const snap = getUserFullSnapshot(ctx.from.id);
    const ops = getUserOperations(ctx.from.id, 12);
    const header =
      `🧾 <b>Ballar va operatsiyalar tarixi</b>\n\n` +
      `⭐ Jami balans: <b>${snap.profile.points} ball</b>\n` +
      `🔥 Seriya: <b>${snap.profile.streak}</b>\n` +
      `👥 Do'stlar: <b>${snap.progression.friendsCount} ta</b> ` +
      `(bevosita: ${snap.progression.directFriendsCount}, tarmoq: ${snap.progression.networkFriendsCount})`;

    if (ops.length === 0) {
      await ctx.reply(
        `${header}\n\nHali operatsiyalar yo'q. Mini Appni ochib profilingizni to'ldiring (+25 ⭐) yoki <code>/havola</code> orqali do'st taklif qiling (+50 ⭐)!`,
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate) },
      );
      return;
    }

    const lines = ops.map((op) => {
      const sign = op.deltaPoints > 0 ? `+${op.deltaPoints}` : String(op.deltaPoints);
      const dt = op.createdAt.slice(5, 16).replace("T", " ");
      return `• <b>${sign} ⭐</b> — ${escHtml(op.titleUz)} <i>(${dt})</i>`;
    });
    await ctx.reply(`${header}\n\n${lines.join("\n")}`, {
      parse_mode: "HTML",
      reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate),
    });
  });

  bot.command("stat", async (ctx) => {
    if (!ctx.from) return;
    const isPrivate = ctx.chat?.type === "private";
    const snap = getUserFullSnapshot(ctx.from.id);
    const { progression, friends, letters, profile } = snap;
    const overallPct = Math.min(100, Math.round((progression.friendsCount / 15) * 100));
    const syncParam = friends.length > 0 ? encodeSyncStartApp(friends) : undefined;

    if (friends.length === 0 && letters.length === 0 && progression.networkFriendsCount === 0) {
      await ctx.reply(
        `📊 <b>Sizning real statistikangiz:</b>\n\n` +
          `🎄 Bosqich: <b>${escHtml(progression.labelUz)}</b> (0/15 • 0%)\n` +
          `👥 Do'stlar: <b>0 ta</b>\n` +
          `⭐ Ballar: <b>${profile.points}</b>\n` +
          `💌 Sirli maktublar: <b>0 ta</b>\n\n` +
          `<code>/havola</code> buyrug'i bilan shaxsiy havolangizni oling va do'stlarga ulashing 👇`,
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate) },
      );
      return;
    }

    const topLines = [...friends]
      .sort((a, b) => {
        if (Boolean(a.answered) !== Boolean(b.answered)) return a.answered ? -1 : 1;
        return b.score / Math.max(1, b.total) - a.score / Math.max(1, a.total);
      })
      .slice(0, 10)
      .map((f, i) => {
        const scorePart = f.answered
          ? `${f.score}/${f.total || 8} (${Math.round((Math.min(f.total || 8, f.score) / Math.max(1, f.total || 8)) * 100)}%)`
          : "⏳ savol kutilmoqda";
        const invitedBit = f.invitedCount > 0 ? ` • +${f.invitedCount} taklif` : "";
        const extra = [f.countryCode, f.phone].filter(Boolean).join(" • ");
        return `${i + 1}. <b>${escHtml(f.name)}</b> — ${scorePart}${invitedBit}${extra ? ` <i>[${escHtml(extra)}]</i>` : ""}`;
      })
      .join("\n");

    const avgLine =
      progression.answeredCount > 0
        ? `🎯 O'rtacha natija (${progression.answeredCount} ta test): <b>${progression.averageScore} (${progression.averagePercent}%)</b>\n`
        : `🎯 Yechilgan testlar: <b>0 ta</b> (do'stlar kirgan, test kutilmoqda)\n`;

    await ctx.reply(
      `📊 <b>Sizning real statistikangiz:</b>\n\n` +
        `🎄 Bosqich: <b>${escHtml(progression.labelUz)}</b> (${progression.friendsCount}/15+ • ${overallPct}%)\n` +
        `👥 Bevosita do'stlar: <b>${progression.directFriendsCount} ta</b>\n` +
        `🌐 Tarmoq (do'stlar orqali): <b>${progression.networkFriendsCount} ta</b>\n` +
        avgLine +
        `⭐ Jami ballar: <b>${profile.points}</b> (🔥 ${profile.streak})\n` +
        `💌 Sirli maktublar: <b>${letters.length} ta</b>` +
        `${topLines ? `\n\n🏆 <b>Reyting:</b>\n${topLines}` : ""}`,
      { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, syncParam, isPrivate) },
    );
  });

  bot.command("maktublar", async (ctx) => {
    if (!ctx.from) return;
    const isPrivate = ctx.chat?.type === "private";
    const letters = getBotLetters(ctx.from.id);
    if (letters.length === 0) {
      await ctx.reply(
        "💌 Hozircha sizga sirli maktub kelmagan.\n\n<code>/havola</code> orqali maktub havolangizni olib do'stlaringizga yuboring!",
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, "letters", isPrivate) },
      );
      return;
    }
    if (Date.now() < NEW_YEAR_UNLOCK_MS) {
      await ctx.reply(
        `🔐 Sizda <b>${letters.length} ta</b> muhrlangan sirli maktub bor!\n\nBarcha maktublar <b>2027-yil 1-yanvar soat 00:00</b> (Toshkent vaqti) da Mini App va <code>/maktublar</code> orqali ochiladi 🎄`,
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, "letters", isPrivate) },
      );
      return;
    }
    const body = letters
      .slice(0, 15)
      .map((l, i) => `💌 <b>#${i + 1}</b> (${escHtml(l.fromName)}):\n${escHtml(l.text)}`)
      .join("\n\n");
    await ctx.reply(`🎆 <b>Yangi 2027-yil maktublaringiz (${letters.length} ta):</b>\n\n${body}`, {
      parse_mode: "HTML",
    });
  });

  bot.command("start", async (ctx) => {
    const param = typeof ctx.match === "string" ? ctx.match.trim() : "";
    const isPrivate = ctx.chat?.type === "private";
    if (param && (await handleStartPayload(ctx, env, param))) {
      return;
    }

    let effectiveParam = param || undefined;
    if (!effectiveParam && ctx.from) {
      const friends = getReferralFriends(ctx.from.id);
      if (friends.length > 0) {
        effectiveParam = encodeSyncStartApp(friends);
      }
    }

    await ctx.reply(buildStartWelcomeText(), {
      parse_mode: "HTML",
      reply_markup: buildStartMenuKeyboard(env, effectiveParam, isPrivate),
    });
  });

  async function replyCardPhotoSafe(ctx: Context, url: string, caption: string, replyMarkup: InlineKeyboard) {
    try {
      await ctx.replyWithPhoto(await toPhoto(url), { caption, reply_markup: replyMarkup });
    } catch {
      const isPrivate = ctx.chat?.type === "private";
      const kb = addMiniAppButton(new InlineKeyboard(), "🎨 Mini App tabrik studiyasini ochish", env, "studio", isPrivate);
      await ctx.reply(
        "⚠️ Hozir rasm generatsiya xizmati vaqtincha band. Tabriknomani Mini App ichidagi <b>Tabrik</b> bo'limida darhol yasashingiz mumkin 👇",
        { parse_mode: "HTML", reply_markup: kb },
      );
    }
  }

  bot.callbackQuery("card:start", async (ctx) => {
    await ctx.answerCallbackQuery();
    const uid = ctx.from.id;
    wizardSessions.set(uid, {
      step: "awaiting_name",
      recipientName: "Madina",
      templateIndex: 1,
      font: "classic",
      wishIndex: 0,
    });
    await ctx.reply(
      "✍️ Tabriknoma kimga? Tabriklamoqchi bo'lgan odamning ismini yozing, masalan: <i>Madina</i>",
      { parse_mode: "HTML" },
    );
  });

  bot.callbackQuery(/^card:tpl:(\d+)$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const idx = Number(ctx.match?.[1] ?? 1);
    const uid = ctx.from.id;
    const sess = wizardSessions.get(uid) ?? {
      step: "awaiting_font",
      recipientName: "Sardor",
      templateIndex: idx,
      font: "classic",
      wishIndex: 0,
    };
    sess.templateIndex = idx;
    sess.step = "awaiting_font";
    wizardSessions.set(uid, sess);

    const tpl = SEED_TEMPLATES[idx - 1] ?? SEED_TEMPLATES[5]!;
    const wish = WISHES_UZ.dost[sess.wishIndex % WISHES_UZ.dost.length]!;
    const stripUrl = `${rendererBase}/cards/fonts.png?tpl=${encodeURIComponent(tpl.slug)}&name=${encodeURIComponent(sess.recipientName)}&wish=${encodeURIComponent(wish)}&lang=uz`;
    await replyCardPhotoSafe(ctx, stripUrl, "Yozuv shriftini tanlang 👇", buildFontSelectKeyboard());
  });

  bot.callbackQuery(/^card:font:(classic|calligraphy|modern)$/, async (ctx) => {
    await ctx.answerCallbackQuery();
    const font = (ctx.match?.[1] ?? "calligraphy") as "classic" | "calligraphy" | "modern";
    const uid = ctx.from.id;
    const sess = wizardSessions.get(uid) ?? {
      step: "done",
      recipientName: "Sardor",
      templateIndex: 6,
      font,
      wishIndex: 0,
    };
    sess.font = font;
    sess.step = "done";
    wizardSessions.set(uid, sess);

    const tpl = SEED_TEMPLATES[sess.templateIndex - 1] ?? SEED_TEMPLATES[5]!;
    const wish = WISHES_UZ.dost[sess.wishIndex % WISHES_UZ.dost.length]!;
    const finalUrl = `${rendererBase}/cards/preview?tpl=${encodeURIComponent(tpl.slug)}&name=${encodeURIComponent(sess.recipientName)}&wish=${encodeURIComponent(wish)}&font=${font}&lang=uz`;
    const reward = recordCardCreatedForUser(uid, sess.recipientName, 1);
    const bonusNote = reward.pointsEarned > 0 ? ` (+${reward.pointsEarned} ⭐)` : "";
    await replyCardPhotoSafe(
      ctx,
      finalUrl,
      `🎄 Yangi yil tabrigi${bonusNote}\n\n🎁 @${botUsername} orqali yaratildi`,
      buildFinalCardKeyboard(sess.recipientName, env),
    );
  });

  bot.callbackQuery("card:wish", async (ctx) => {
    await ctx.answerCallbackQuery();
    const uid = ctx.from.id;
    const sess = wizardSessions.get(uid);
    if (!sess) {
      await ctx.reply("Yangi tabriknoma yaratish uchun tugmani bosing 👇", {
        reply_markup: new InlineKeyboard().text("🎁 Tabriknoma yasash", "card:start"),
      });
      return;
    }
    sess.wishIndex = (sess.wishIndex + 1) % WISHES_UZ.dost.length;
    const tpl = SEED_TEMPLATES[sess.templateIndex - 1] ?? SEED_TEMPLATES[5]!;
    const wish = WISHES_UZ.dost[sess.wishIndex]!;
    const finalUrl = `${rendererBase}/cards/preview?tpl=${encodeURIComponent(tpl.slug)}&name=${encodeURIComponent(sess.recipientName)}&wish=${encodeURIComponent(wish)}&font=${sess.font}&lang=uz`;
    await replyCardPhotoSafe(
      ctx,
      finalUrl,
      `🎄 Yangi yil tabrigi\n\n🎁 @${botUsername} orqali yaratildi`,
      buildFinalCardKeyboard(sess.recipientName, env),
    );
  });

  bot.callbackQuery("card:edit", async (ctx) => {
    await ctx.answerCallbackQuery();
    const uid = ctx.from.id;
    const sess = wizardSessions.get(uid);
    if (sess) sess.step = "awaiting_name";
    await ctx.reply("✏️ Yangi ism yozing:");
  });

  bot.on("message:text", async (ctx) => {
    const uid = ctx.from.id;
    const isPrivate = ctx.chat?.type === "private";
    const text = ctx.message.text.trim();

    if (text.startsWith("/")) {
      if (isPrivate) {
        await ctx.reply("Buyruqlar ro'yxatini ko'rish uchun /help ni bosing yoki menyudan tanlang 👇", {
          reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate),
        });
      }
      return;
    }

    const sess = wizardSessions.get(uid);
    if (sess && sess.step === "awaiting_name") {
      sess.recipientName = text.slice(0, 48);
      sess.step = "awaiting_template";
      wizardSessions.set(uid, sess);
      const gridUrl = `${rendererBase}/cards/grid.png?lang=uz`;
      await replyCardPhotoSafe(
        ctx,
        gridUrl,
        `${sess.recipientName} uchun dizaynni tanlang 👇`,
        buildTemplateGridKeyboard(),
      );
      return;
    }

    const pendingLetterOwner = letterSessions.get(uid);
    if (pendingLetterOwner) {
      if (text.length < 3) {
        await ctx.reply("✍️ Kamida 3 ta harfdan iborat tilak yozing:");
        return;
      }
      letterSessions.delete(uid);
      const senderName = ctx.from.first_name || "Sirli do'st";
      const { count, receiverPoints, senderPoints } = saveBotLetter(
        pendingLetterOwner,
        uid,
        senderName,
        text,
        { hintType: "anonymous" },
      );
      const ownerKb = addMiniAppButton(new InlineKeyboard(), "💌 Maktublar qutisini ochish", env, "letters", true);
      await ctx.api
        .sendMessage(
          pendingLetterOwner,
          `💌 <b>Sizga yangi sirli Yangi yil maktubi keldi!</b>${receiverPoints > 0 ? ` (+${receiverPoints} ⭐)` : ""}\n\n🔐 Jami muhrlangan maktublar: <b>${count} ta</b>\n1-yanvar 00:00 da Mini App va <code>/maktublar</code> orqali ochiladi ✨`,
          { parse_mode: "HTML", reply_markup: ownerKb },
        )
        .catch(() => undefined);
      await ctx.reply(
        `🔒 <b>Maktubingiz muhrlandi!</b>${senderPoints > 0 ? ` (+${senderPoints} ⭐)` : ""}\n\nDo'stingizga 1-yanvar 00:00 da ochiladi. Endi o'z Archangizni oching 👇`,
        { parse_mode: "HTML", reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate) },
      );
      return;
    }

    // Handle pasted t.me deep links or raw referral/letter/score codes properly
    const extracted = extractDeepLinkParam(text);
    if (
      extracted.startsWith("r_") ||
      extracted.startsWith("ref_") ||
      extracted.startsWith("letter_") ||
      extracted.startsWith("d_") ||
      extracted.startsWith("santa_")
    ) {
      if (await handleStartPayload(ctx, env, extracted)) return;
    }

    if (!isPrivate) return;

    const code = extracted.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
    if (code.length >= 3) {
      const kb = addMiniAppButton(new InlineKeyboard(), "🎄 Do'stingning archasini ochish", env, code, isPrivate);
      await ctx.reply(`🎄 Archa kodi qabul qilindi: <b>${escHtml(code)}</b>`, {
        parse_mode: "HTML",
        reply_markup: kb,
      });
      return;
    }

    await ctx.reply(buildStartWelcomeText(), {
      parse_mode: "HTML",
      reply_markup: buildStartMenuKeyboard(env, undefined, isPrivate),
    });
  });

  bot.on("inline_query", async (ctx) => {
    const results = buildInlineGreetingResults(ctx.inlineQuery.query, env);
    await ctx.answerInlineQuery(results, { cache_time: 60 });
  });

  bot.on("pre_checkout_query", async (ctx) => {
    await ctx.answerPreCheckoutQuery(true);
  });

  return bot;
}
