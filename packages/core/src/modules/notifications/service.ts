import { RedisKeys } from "@sa/cache";
import type { Language } from "@sa/contracts";
import type { CoreContext } from "../../context.js";
import { getCurrentCampaignState } from "../campaigns/index.js";
import { enqueueNotificationOutbox, logNotificationDispatch } from "./repo.js";
import type { NotificationDispatchInput } from "./types.js";

export function isTashkentQuietHours(
  now = new Date(),
  startHour = 22,
  endHour = 8,
): boolean {
  // Tashkent is UTC+5 year-round
  const tashkentHour = (now.getUTCHours() + 5) % 24;
  if (startHour > endHour) {
    return tashkentHour >= startHour || tashkentHour < endHour;
  }
  return tashkentHour >= startHour && tashkentHour < endHour;
}

export function renderNotificationText(
  template: string,
  lang: Language,
  vars: Record<string, string | number>,
): string {
  const s = (k: string) => String(vars[k] ?? "");
  switch (template) {
    case "capsule_received":
      return lang === "ru"
        ? `✉️ Вам пришло новое тайное письмо к Новому году! Откроется 1 января в 00:00.`
        : `✉️ Sizga Yangi yil uchun yangi sirli maktub keldi! 1-yanvar soat 00:00 da ochiladi.`;
    case "quiz_guessed":
      return lang === "ru"
        ? `🎄 ${s("guesserName")} прошёл ваш тест и угадал ${s("score")}/${s("max")}!`
        : `🎄 ${s("guesserName")} savollaringizga javob berdi: ${s("score")}/${s("max")} to'g'ri!`;
    case "eyes_unlocked":
      return lang === "ru"
        ? `👀 Раздел «Глазами друзей» открыт! Уже ${s("count")} друзей описали вас.`
        : `👀 «Do'stlar ko'zi» ochildi! ${s("count")} ta do'stingiz siz haqingizda fikr bildirdi.`;
    case "santa_drawn":
      return lang === "ru"
        ? `🎅 Жеребьёвка Тайного Санты «${s("title")}» проведена! Откройте приложение, чтобы узнать своего получателя.`
        : `🎅 «${s("title")}» Maxfiy Qor Bobo qur'asi tashlandi! Kimga sovg'a berishingizni ilovada ko'ring.`;
    case "santa_qa":
      return lang === "ru"
        ? `🎁 Анонимное сообщение по игре «${s("title")}»: ${s("text")}`
        : `🎁 «${s("title")}» o'yini bo'yicha sirli xabar: ${s("text")}`;
    case "midnight_unlock":
      return lang === "ru"
        ? `🎆 С Новым 2027 годом! Все тайные письма под вашей ёлкой открыты!`
        : `🎆 Yangi 2027-yil muborak! Archangiz ostidagi barcha sirli maktublar ochildi!`;
    default:
      return lang === "ru"
        ? `🎄 Новое событие в Sirli Archa!`
        : `🎄 Sirli Archada yangi xabar bor!`;
  }
}

export async function dispatchNotification(
  ctx: CoreContext,
  input: NotificationDispatchInput,
): Promise<{ queued: boolean; reason?: string }> {
  // P2/P3 respect quiet hours (22:00 - 08:00 Tashkent) and daily user cap (max 3/day)
  if (input.priority !== "P1") {
    if (isTashkentQuietHours(new Date(), ctx.env.QUIET_HOURS_START, ctx.env.QUIET_HOURS_END)) {
      return { queued: false, reason: "quiet_hours" };
    }
    const dateKey = new Date().toISOString().slice(0, 10);
    const budgetKey = RedisKeys.notifBudget(input.userId, dateKey);
    const count = await ctx.redis.state.incr(budgetKey);
    if (count === 1) {
      await ctx.redis.state.expire(budgetKey, 86400);
    }
    if (count > 3) {
      return { queued: false, reason: "daily_budget_exceeded" };
    }
  }

  const campaign = await getCurrentCampaignState(ctx);
  await enqueueNotificationOutbox(ctx.db, campaign.campaignId, input);
  await logNotificationDispatch(ctx.db, input.userId, input.template, input.priority);
  return { queued: true };
}
