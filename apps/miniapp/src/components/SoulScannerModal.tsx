import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, Fingerprint, Flame, RefreshCw, Share2, Sparkles, X, Zap } from "lucide-react";
import type { Language } from "@sa/contracts";
import { playBellChime } from "../lib/sound";
import { hapticImpact, shareViaTelegram } from "../lib/telegram";

interface SecretPersona {
  emoji: string;
  titleUz: string;
  titleRu: string;
  weaponUz: string;
  weaponRu: string;
  weaknessUz: string;
  weaknessRu: string;
  prophecyUz: string;
  prophecyRu: string;
  cunning: number;
  nightEnergy: number;
  mystery: number;
}

const SECRET_PERSONAS: SecretPersona[] = [
  {
    emoji: "🦝",
    titleUz: "Tungi 03:17 Xolodilnik Kardinali",
    titleRu: "Ночной кардинал холодильника 03:17",
    weaponUz: "Qorong'ida birorta idishni shaqirlatmay shirinlik topish",
    weaponRu: "Находить сладкое в полной темноте без единого шороха",
    weaknessUz: "«Yana 5 daqiqa uxlayman» deb 2 soat yo'q bo'lib ketish",
    weaknessRu: "Фраза «полежу ещё 5 минут», крадущая ровно два часа",
    prophecyUz: "2027-yilda kutilmagan tungi g'oyangiz katta pul olib keladi",
    prophecyRu: "В 2027 году случайная ночная идея принесёт крупные деньги",
    cunning: 94,
    nightEnergy: 99,
    mystery: 88,
  },
  {
    emoji: "🕵️",
    titleUz: "O'qib Javob Yozmaslik Vaziri",
    titleRu: "Министр прочитанных сообщений без ответа",
    weaponUz: "Xabarni bildirishnomadan o'qib, 3 kun «band edim» deyish",
    weaponRu: "Читать всё из шторки и три дня загадочно молчать",
    weaknessUz: "Qiziq g'iybat boshlansa 0.4 soniyada onlayn paydo bo'lish",
    weaknessRu: "Появляться в сети за 0.4 секунды, если начался скандал",
    prophecyUz: "2027-yilda uzoq kutgan odamingiz birinchi bo'lib o'zi yozadi",
    prophecyRu: "В 2027 году тот самый человек напишет первым сам",
    cunning: 97,
    nightEnergy: 91,
    mystery: 96,
  },
  {
    emoji: "🦊",
    titleUz: "Muzdek Yuzli Drama Rejissyori",
    titleRu: "Режиссёр драмы с каменным лицом",
    weaponUz: "Ichida to'fon bo'lsa ham «hammasi joyida» deb jilmayib turish",
    weaponRu: "Держать невозмутимую улыбку, когда внутри бушует ураган",
    weaknessUz: "Bitta kulgili ko'z urishtirishdan jiddiy majlisda kulib yuborish",
    weaknessRu: "Сорваться на смех от одного взгляда друга в тишине",
    prophecyUz: "2027-yilda bitta dadil qaroringiz hayotingizni 180° yaxshilaydi",
    prophecyRu: "В 2027 году одно смелое решение развернёт жизнь к лучшему",
    cunning: 95,
    nightEnergy: 89,
    mystery: 98,
  },
  {
    emoji: "👑",
    titleUz: "Yashirin Choyxona Milliarderi",
    titleRu: "Тайный миллиардер под прикрытием",
    weaponUz: "Hamyonda oxirgi pul qolsa ham qirollardek xotirjam yurish",
    weaponRu: "Гулять с королевским видом даже с последней купюрой в кармане",
    weaknessUz: "Chegirma yoki bepul yetkazib berish ko'rsa o'zini tutolmaslik",
    weaknessRu: "Магическое слово «скидка», отключающее холодную логику",
    prophecyUz: "2027-yilda hamyoningiz siz o'ylagandan 3 baravar tez to'ladi",
    prophecyRu: "В 2027 году доход вырастет втрое быстрее любого плана",
    cunning: 92,
    nightEnergy: 87,
    mystery: 90,
  },
  {
    emoji: "🔮",
    titleUz: "G'iybat va Sirlar Oliy Sudyasi",
    titleRu: "Верховный судья чужих секретов",
    weaponUz: "Odamning yolg'on gapirayotganini 2-jumladayoq sezib qo'yish",
    weaponRu: "Вычислять чужую фальшь буквально со второй секунды",
    weaknessUz: "«Hech kimga aytma» deyilsa, eng yaqin do'stiga baribir aytish",
    weaknessRu: "Секрет держится строго до встречи с лучшим другом",
    prophecyUz: "2027-yilda katta bir sirni bilib, vaziyat egasiga aylanasiz",
    prophecyRu: "В 2027 году редкий инсайд сделает тебя главным в игре",
    cunning: 98,
    nightEnergy: 93,
    mystery: 95,
  },
  {
    emoji: "🎩",
    titleUz: "Bahona To'qish bo'yicha Oskar Egasi",
    titleRu: "Обладатель «Оскара» за гениальные отмазки",
    weaponUz: "«Yo'ldaman, 5 daqiqada yetaman» deb hali yostiqdan turmaslik",
    weaponRu: "Писать «уже подъезжаю», не вылезая из-под тёплого одеяла",
    weaknessUz: "Issiq somsa yoki shirin qahva hidi kelsa barcha rejani unutish",
    weaknessRu: "Аромат горячей выпечки мгновенно отменяет любую спешку",
    prophecyUz: "2027-yilda eng katta orzungizga kutilmagan qisqa yo'l ochiladi",
    prophecyRu: "В 2027 году откроется короткий VIP-путь к главной мечте",
    cunning: 99,
    nightEnergy: 90,
    mystery: 86,
  },
  {
    emoji: "🐈",
    titleUz: "Erkalasang Tirnaydigan Aristokrat",
    titleRu: "Независимый аристократ с кошачьей душой",
    weaponUz: "O'zi xohlaganda mehribon, yoqmasa darhol ko'rinmas bo'lib ketish",
    weaponRu: "Исчезать с радаров без предупреждения, когда села соцбатарейка",
    weaknessUz: "Chin dildan bitta samimiy maqtov eshitsa darhol erib ketish",
    weaknessRu: "Таять за секунду от одного искреннего комплимента",
    prophecyUz: "2027-yilda sizni chinakam qadrlaydigan sodiq insonlar ko'payadi",
    prophecyRu: "В 2027 году рядом соберутся люди, ценящие тебя без масок",
    cunning: 91,
    nightEnergy: 96,
    mystery: 94,
  },
  {
    emoji: "⚡",
    titleUz: "Dedlayn va Tasodifiy Omad Dahosi",
    titleRu: "Гений последнего часа и шальной удачи",
    weaponUz: "3 haftalik ishni oxirgi 40 daqiqada hammadan zo'r bitirish",
    weaponRu: "Делать трёхнедельный шедевр за последние сорок минут",
    weaknessUz: "Telefonda 1% zaryad qolguncha quvvatlagichga ulamaslik",
    weaknessRu: "Искать зарядку строго на одном проценте батареи",
    prophecyUz: "2027-yilda tavakkal qilgan bitta qadamingiz oltin yutuq beradi",
    prophecyRu: "В 2027 году один дерзкий риск сорвёт настоящий джекпот",
    cunning: 93,
    nightEnergy: 98,
    mystery: 89,
  },
  {
    emoji: "🛸",
    titleUz: "Parallel Koinotning Maxfiy Elchisi",
    titleRu: "Секретный посол параллельной вселенной",
    weaponUz: "Hech kim o'ylamagan g'alati fikr bilan hammani qotirib qo'yish",
    weaponRu: "Выдавать такие мысли вслух, что компания смеётся до слёз",
    weaknessUz: "Do'konga bitta narsa uchun kirib, 4 paket boshqa narsa bilan chiqish",
    weaknessRu: "Зайти за хлебом и выйти с четырьмя пакетами сюрпризов",
    prophecyUz: "2027-yilda uzoq va unutilmas sayohat chiptasi qo'lingizga tushadi",
    prophecyRu: "В 2027 году тебя ждёт яркая поездка, которая всё изменит",
    cunning: 89,
    nightEnergy: 97,
    mystery: 99,
  },
  {
    emoji: "🧊",
    titleUz: "Sokin Ko'ringan Yashirin To'fon",
    titleRu: "Тихий шторм особого назначения",
    weaponUz: "Kam gapirib, bitta o'tkir hazil bilan butun davrani egallash",
    weaponRu: "Молчать полвечера и одной фразой уложить всех со смеху",
    weaknessUz: "Qorni och qolsa dunyodagi eng xavfli insonga aylanish",
    weaknessRu: "Опасный уровень раздражения, если вовремя не покормить",
    prophecyUz: "2027-yilda jim yurib tayyorlagan rejangiz hammani lol qoldiradi",
    prophecyRu: "В 2027 году твой тихий план выстрелит громче всех вокруг",
    cunning: 96,
    nightEnergy: 92,
    mystery: 97,
  },
];

interface BlitzDilemma {
  id: number;
  promptUz: string;
  promptRu: string;
  aUz: string;
  aRu: string;
  bUz: string;
  bRu: string;
  pctA: number;
  verdictAUz: string;
  verdictARu: string;
  verdictBUz: string;
  verdictBRu: string;
}

const BLITZ_DILEMMAS: BlitzDilemma[] = [
  {
    id: 1,
    promptUz: "Soat 03:00 da uyingdagi mushuk sof o'zbek tilida «choy quy» dedi. Nima qilasan?",
    promptRu: "В 03:00 ночи домашний кот чистым голосом говорит: «Налей чаю». Твой шаг?",
    aUz: "🫖 Indamay choy quyib, yoniga shirinlik ham qo'yaman",
    aRu: "🫖 Молча налью чай и пододвину вазочку с печеньем",
    bUz: "🏃 Uy kalitini mushukka topshirib, derazadan chiqib ketaman",
    bRu: "🏃 Молча положу ключи на стол и съеду с квартиры",
    pctA: 74,
    verdictAUz: "74% odam kabi sovuqqon mehmondo'stsan — mushuk endi sendan qarz so'raydi!",
    verdictARu: "74% выбрали вежливость — завтра кот попросит пароль от карты!",
    verdictBUz: "26% ehtiyotkorlar ichidasan — horror kinoda 100% tirik qolasan!",
    verdictBRu: "Ты в редких 26% — в любом фильме ужасов выживешь первым!",
  },
  {
    id: 2,
    promptUz: "Hoziroq 1 million$ berishadi, lekin oxirgi 20 ta qidiruving oilaviy guruhga tushadi:",
    promptRu: "Тебе дают 1 миллион $, но последние 20 запросов летят в семейный чат:",
    aUz: "💸 Olaman! «Telefonimni virus bosibdi» deb yig'lab yuboraman",
    aRu: "💸 Беру! Сразу напишу в чат: «Осторожно, меня взломали!»",
    bUz: "🔥 Yo'q! Kamtar yashasam ham sirim o'zim bilan qolsin",
    bRu: "🔥 Откажусь! Спокойный сон дороже любых миллионов",
    pctA: 68,
    verdictAUz: "68% ayyorlar safidasan — yangi villada uyat tez unutiladi!",
    verdictARu: "68% сделали так же — на личной яхте стыд проходит быстро!",
    verdictBUz: "32% sirli odam! Qidiruv tarixingda nimalar bor o'zi?! 👀",
    verdictBRu: "Редкие 32%! Страшно представить, что там в истории поиска 👀",
  },
  {
    id: 3,
    promptUz: "Vaqt 10 daqiqaga muzlab qoldi, sen esa ulkan savdo markazi o'rtasidasan:",
    promptRu: "Время замерло ровно на 10 минут, а ты посреди огромного ТЦ:",
    aUz: "📱 Eng qimmat texnika bo'limiga yugurib «xarid» qilaman",
    aRu: "📱 Спринтом лечу в отдел с самой дорогой техникой",
    bUz: "🍦 Muzqaymoq yeb, manekenlarni kulgili pozaga qo'yib chiqaman",
    bRu: "🍦 Возьму мороженое и переставлю людей в смешные позы",
    pctA: 71,
    verdictAUz: "71% pragmatiklardansan — bir soniyani ham bekor ketkazmaysan!",
    verdictARu: "71% практиков — ни одной секунды магии впустую!",
    verdictBUz: "29% haqiqiy xaos san'atkori — kameralar yozuvida afsona bo'lasan!",
    verdictBRu: "29% чистых гениев хаоса — охрана будет гадать сто лет!",
  },
  {
    id: 4,
    promptUz: "Eng yaqin do'stingning telefoni ochiq qoldi va «Men haqimda» papkasi ko'rinib turibdi:",
    promptRu: "Телефон лучшего друга разблокирован, а на экране папка с твоим именем:",
    aUz: "👀 Faqat 3 soniya ko'z qirim bilan qarab, tez yopib qo'yaman",
    aRu: "👀 Гляну буквально три секунды одним глазом и закрою",
    bUz: "🛡️ Qaramay ekranini o'chiraman — lekin uxlolmay chiqaman",
    bRu: "🛡️ Заблокирую не глядя, но потом не усну до утра",
    pctA: 79,
    verdictAUz: "79% odam chidolmay ochdi — ichida sening uxlab qolgan stikerlaring bor!",
    verdictARu: "79% тоже не удержались — там коллекция твоих смешных фото!",
    verdictBUz: "21% temir iroda! Sen haqiqiy maxfiy agent darajasidagi do'stsan!",
    verdictBRu: "21% стальной воли — тебе можно доверять коды от сейфа!",
  },
  {
    id: 5,
    promptUz: "Sehrgar 2 ta tugma tutdi — faqat bittasini umrbod olish mumkin:",
    promptRu: "Волшебник протянул две кнопки — выбрать можно только одну навсегда:",
    aUz: "🍕 Nima yesang ham umuman semirmaysan va charchamaysan",
    aRu: "🍕 Есть любую еду в 3 ночи и всегда быть в идеальной форме",
    bUz: "✈️ Dunyoning istalgan nuqtasiga 1 soniyada bepul teleport",
    bRu: "✈️ Бесплатный телепорт в любую точку мира за одну секунду",
    pctA: 37,
    verdictAUz: "37% lazzat qirollari! Tungi somsa va tortlar endi seniki!",
    verdictARu: "37% гедонистов — ночной холодильник официально побеждён!",
    verdictBUz: "63% erkin sayohatchilar — nonushta Parijda, tushlik Toshkentda!",
    verdictBRu: "63% ловцов приключений — пробки для тебя больше не существуют!",
  },
  {
    id: 6,
    promptUz: "Kechasi ko'zgudagi aksing senga ko'z qisib, «hech kim ishonmaydi» dedi:",
    promptRu: "Ночью отражение в зеркале подмигнуло тебе: «Всё равно никто не поверит»:",
    aUz: "😎 Men ham ko'z qisib: «Ertaga ishga o'rnimdan sen borasan» deyman",
    aRu: "😎 Подмигну в ответ: «Отлично, завтра на учёбу идёшь вместо меня»",
    bUz: "🙈 Oynani sochiq bilan yopib, chiroqni ertalabgacha o'chirmayman",
    bRu: "💡 Накрою зеркало пледом и включу вообще весь свет в доме",
    pctA: 58,
    verdictAUz: "58% muzokarachi! Hatto arvohni ham o'zingga ishlatib yuborasan!",
    verdictARu: "58% прирождённых боссов — даже мистику заставишь работать!",
    verdictBUz: "42% sog'lom aql! Elektr hisoblagichi yig'laydi, lekin tinch uxlaysan!",
    verdictBRu: "42% осторожных — зато до рассвета ни один дух не подойдёт!",
  },
  {
    id: 7,
    promptUz: "Boshliq/ustoz adashib senga 10 baravar ko'p mukofot o'tkazib yubordi va sezmadi:",
    promptRu: "Тебе по ошибке начислили премию в 10 раз больше обычной и молчат:",
    aUz: "😇 Darhol yozib, xatoni halol aytaman (ichim ming achisa ham)",
    aRu: "😇 Честно напишу о странной ошибке, хоть сердце и сожмётся",
    bUz: "🤫 30 kun jim kutaman — balki rostdan ham qadrimni bilishgandir?",
    bRu: "🤫 Выжду месяц в тишине — вдруг просто оценили мой талант?",
    pctA: 46,
    verdictAUz: "46% oltin vijdon! Bunday halollik 2027-yilda 2 hissa bo'lib qaytadi!",
    verdictARu: "46% кристальной совести — карма вернёт вдвойне!",
    verdictBUz: "54% sokin optimistlar — «so'ramaganga indama» oltin qoidasi!",
    verdictBRu: "54% тихих стратегов — скромное молчание иногда золото!",
  },
  {
    id: 8,
    promptUz: "Do'stlar davrasida hamma kulayotgan hazilni umuman tushunmay qolding:",
    promptRu: "Вся компания хохочет над шуткой, смысл которой ты вообще не уловил:",
    aUz: "😂 Hammadan qattiqroq kulib, bosh irg'ab ketaveraman",
    aRu: "😂 Смеюсь громче остальных и одобрительно киваю головой",
    bUz: "🗿 To'xtatib: «To'xtanglar, nimasiga kulyapmiz?» deb buzaman",
    bRu: "🗿 Остановлю всех: «Подождите, объясните, где тут смеяться?»",
    pctA: 82,
    verdictAUz: "82% aktyorlik mahorati! Hech kim sening tushunmaganingni sezmadi!",
    verdictARu: "82% мастеров маскировки — Оскар за лучшую роль второго плана!",
    verdictBUz: "18% to'g'riso'z buzg'unchilar — sukunat tushishi kafolatlangan 💀",
    verdictBRu: "18% разрушителей атмосферы — неловкая пауза обеспечена 💀",
  },
  {
    id: 9,
    promptUz: "Bir kunga atrofdagi barcha odamning ichki fikrini ovozli eshitish imkoni berildi:",
    promptRu: "На 24 часа ты можешь слышать настоящие мысли каждого человека рядом:",
    aUz: "🎧 Yoqaman! Kim do'st, kim ikkiyuzlamachi — bittada bilib olaman",
    aRu: "🎧 Включаю! За один день узнаю всю правду без розовых очков",
    bUz: "🙉 Rad etaman — ba'zi sirlarni bilmagan ming marta tinchroq",
    bRu: "🙉 Откажусь — крепкие нервы дороже чужих тайн в голове",
    pctA: 69,
    verdictAUz: "69% haqiqat ovchilari — kun oxirida kontaktlaring yarmiga qisqaradi!",
    verdictARu: "69% охотников за правдой — к вечеру список друзей обновится!",
    verdictBUz: "31% donishmand xotirjamlik — asab tolalaring oltindan qimmat!",
    verdictBRu: "31% истинных мудрецов — внутренний дзен не пробить ничем!",
  },
  {
    id: 10,
    promptUz: "Yangi yil kechasi Qorbobo sovg'a o'rniga 1 ta sirni ochuvchi konvert qoldirdi:",
    promptRu: "Под ёлкой конверт с тайной: кто тайно был влюблён в тебя весь год:",
    aUz: "💌 Shu soniyadayoq yirtib ochaman — qiziqishdan portlab ketaman!",
    aRu: "💌 Вскрою за полсекунды — любопытство сильнее любой выдержки!",
    bUz: "🕯️ Soat 00:00 urishini kutib, tantanali ravishda yolg'iz ochaman",
    bRu: "🕯️ Дождусь боя курантов в полночь и открою наедине с собой",
    pctA: 84,
    verdictAUz: "84% sabrsiz detektivlar — konvert 3 soniyaga ham yetmadi!",
    verdictARu: "84% нетерпеливых — конверт не прожил бы и трёх секунд!",
    verdictBUz: "16% kino qahramonlari — sendagi sabrga hatto josuslar havas qiladi!",
    verdictBRu: "16% эстетов интриги — выдержка уровня секретной разведки!",
  },
  {
    id: 11,
    promptUz: "Liftda yolg'iz ketayotib g'alati raqs tushding, keyin bilsang kamera jonli efirda ekan:",
    promptRu: "Танцевал в пустом лифте, а потом увидел табличку «Идёт прямая трансляция»:",
    aUz: "🕺 Oxirigacha davom ettirib, kameraga ta'zim ham qilib chiqaman",
    aRu: "🕺 Дотанцую финал и эффектно поклонюсь прямо в объектив",
    bUz: "🧢 Kapushonni tortib, bu binoga boshqa umuman qadam bosmayman",
    bRu: "🧢 Натяну капюшон до носа и больше никогда туда не зайду",
    pctA: 61,
    verdictAUz: "61% sahna yulduzlari — qorovullar senga 10 ball qo'yishdi!",
    verdictARu: "61% прирождённых звёзд — пост охраны аплодировал стоя!",
    verdictBUz: "39% yashirin soyalar — endi faqat zinadan chiqishga to'g'ri keladi!",
    verdictBRu: "39% мастеров побега — зато лестница отлично тренирует ноги!",
  },
  {
    id: 12,
    promptUz: "Kimsasiz orolga faqat 1 ta narsani olib ketish mumkin (qutqaruv 30 kundan keyin):",
    promptRu: "Месяц на тёплом необитаемом острове с едой — можно взять одну вещь:",
    aUz: "📶 Cheksiz quvvat va sun'iy yo'ldosh internetli telefon",
    aRu: "📶 Смартфон с вечной батареей и спутниковым интернетом",
    bUz: "🧑‍🤝‍🧑 Eng kulgili yaqin do'stimni (telefonsiz, lekin zerikmaymiz)",
    bRu: "🧑‍🤝‍🧑 Самого весёлого друга без связи, зато с вечным юмором",
    pctA: 52,
    verdictAUz: "52% raqamli avlod — oroldan Reels olib million obunachi yig'asan!",
    verdictARu: "52% цифровых гениев — вернёшься с острова топ-блогером!",
    verdictBUz: "48% sodiq jigarlar — lekin 5-kuni kokos ustida bahslashib qolasizlar!",
    verdictBRu: "48% верных друзей — главное не поссориться из-за кокосов!",
  },
];

function hashName(name: string, salt: number): number {
  let h = (2166136261 ^ salt) >>> 0;
  for (let i = 0; i < name.length; i++) {
    h ^= name.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function downloadDossierPosterPng(
  userName: string,
  persona: SecretPersona,
  lang: Language,
) {
  const isRu = lang === "ru";
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const bg = ctx.createLinearGradient(0, 0, 0, 1920);
  bg.addColorStop(0, "#03110E");
  bg.addColorStop(0.5, "#072821");
  bg.addColorStop(1, "#04121C");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1920);

  const glow = ctx.createRadialGradient(540, 560, 40, 540, 560, 620);
  glow.addColorStop(0, "rgba(245, 196, 81, 0.28)");
  glow.addColorStop(0.6, "rgba(16, 185, 129, 0.12)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1300);

  ctx.strokeStyle = "rgba(245, 196, 81, 0.45)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(72, 120, 936, 1680, 48);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#FDE68A";
  ctx.font = "800 34px sans-serif";
  ctx.fillText(isRu ? "🔮 SIRLI ARCHA • СЕКРЕТНОЕ ДОСЬЕ #2027" : "🔮 SIRLI ARCHA • MAXFIY DOSYE #2027", 540, 220);

  ctx.font = "160px sans-serif";
  ctx.fillText(persona.emoji, 540, 430);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 58px sans-serif";
  ctx.fillText(userName.slice(0, 22), 540, 545);

  ctx.fillStyle = "#34D399";
  ctx.font = "800 42px sans-serif";
  const title = isRu ? persona.titleRu : persona.titleUz;
  ctx.fillText(title, 540, 625);

  const bars: Array<[string, number, string]> = [
    [isRu ? "Хитрость" : "Ayyorlik", persona.cunning, "#F59E0B"],
    [isRu ? "Ночная энергия" : "Tungi faollik", persona.nightEnergy, "#10B981"],
    [isRu ? "Загадочность" : "Sirlilik", persona.mystery, "#38BDF8"],
  ];

  bars.forEach(([label, val, col], idx) => {
    const y = 740 + idx * 125;
    ctx.textAlign = "left";
    ctx.fillStyle = "#E2E8F0";
    ctx.font = "700 34px sans-serif";
    ctx.fillText(label, 140, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#FDE68A";
    ctx.font = "900 36px sans-serif";
    ctx.fillText(`${val}%`, 940, y);

    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.roundRect(140, y + 20, 800, 24, 12);
    ctx.fill();

    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.roundRect(140, y + 20, Math.round(800 * (val / 100)), 24, 12);
    ctx.fill();
  });

  const drawBox = (y: number, heading: string, body: string) => {
    ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
    ctx.beginPath();
    ctx.roundRect(128, y, 824, 175, 28);
    ctx.fill();
    ctx.textAlign = "left";
    ctx.fillStyle = "#FDE68A";
    ctx.font = "800 28px sans-serif";
    ctx.fillText(heading, 164, y + 52);
    ctx.fillStyle = "#F8FAFC";
    ctx.font = "700 31px sans-serif";
    const words = body.split(" ");
    let line = "";
    let ly = y + 102;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 750) {
        ctx.fillText(line, 164, ly);
        line = w;
        ly += 42;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 164, ly);
  };

  drawBox(
    1135,
    isRu ? "⚡ ТАЙНАЯ СУПЕРСИЛА" : "⚡ YASHIRIN SUPER-KUCHI",
    isRu ? persona.weaponRu : persona.weaponUz,
  );
  drawBox(
    1340,
    isRu ? "🌟 ПРОРОЧЕСТВО НА 2027" : "🌟 2027 SIRLI BASHORAT",
    isRu ? persona.prophecyRu : persona.prophecyUz,
  );

  ctx.textAlign = "center";
  ctx.fillStyle = "#94A3B8";
  ctx.font = "700 32px sans-serif";
  ctx.fillText(
    isRu ? "Проверь свою ауру в Telegram • @archaa_ai" : "O'z dosyengni Telegramda och • @archaa_ai",
    540,
    1695,
  );

  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = `sirli-dosye-${Date.now()}.png`;
  a.click();
}

export interface SoulScannerModalProps {
  open: boolean;
  onClose: () => void;
  userName: string;
  lang: Language;
  soundEnabled: boolean;
  referralUrl: string;
  onCelebrateSpark: () => void;
  onShowToast: (msg: string) => void;
}

export function SoulScannerModal({
  open,
  onClose,
  userName,
  lang,
  soundEnabled,
  referralUrl,
  onCelebrateSpark,
  onShowToast,
}: SoulScannerModalProps) {
  const isRu = lang === "ru";
  const [tab, setTab] = useState<"scanner" | "blitz">("scanner");
  const [scanProgress, setScanProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [layerSalt, setLayerSalt] = useState(0);
  const holdTimerRef = useRef<number | null>(null);

  // Blitz game state
  const [blitzIdx, setBlitzIdx] = useState(() => hashName(userName, 77) % BLITZ_DILEMMAS.length);
  const [pickedChoice, setPickedChoice] = useState<"A" | "B" | null>(null);
  const [blitzStreak, setBlitzStreak] = useState(0);
  const [rarePicks, setRarePicks] = useState(0);

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
    };
  }, []);

  if (!open || typeof document === "undefined") return null;

  const personaIdx = hashName(userName || "Archa", layerSalt * 131 + 17) % SECRET_PERSONAS.length;
  const persona = SECRET_PERSONAS[personaIdx]!;

  const scanStatusLine =
    scanProgress < 34
      ? isRu
        ? "🔍 Сканируем мысли в 03:17 ночи..."
        : "🔍 Tungi 03:17 dagi xayollar tekshirilmoqda..."
      : scanProgress < 72
        ? isRu
          ? "🧊 Найдены следы у холодильника и скрытых чатов..."
          : "🧊 Xolodilnik izlari va yashirin odatlar topildi..."
        : isRu
          ? "⚡ Расшифровка тайного кода 2027..."
          : "⚡ 2027 maxfiy taqdir kodi ochilmoqda...";

  const stopHold = () => {
    if (holdTimerRef.current) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setScanning(false);
    setScanProgress((cur) => (cur >= 100 ? 100 : 0));
  };

  const startHoldScan = () => {
    if (revealed) return;
    if (holdTimerRef.current) window.clearInterval(holdTimerRef.current);
    setScanning(true);
    setScanProgress(6);
    hapticImpact("light");

    let prog = 6;
    let tick = 0;
    holdTimerRef.current = window.setInterval(() => {
      prog += 8;
      tick += 1;
      if (tick % 3 === 0) hapticImpact("medium");
      if (prog >= 100) {
        if (holdTimerRef.current) {
          window.clearInterval(holdTimerRef.current);
          holdTimerRef.current = null;
        }
        setScanProgress(100);
        setScanning(false);
        setRevealed(true);
        hapticImpact("heavy");
        playBellChime(soundEnabled, "grow");
        onCelebrateSpark();
      } else {
        setScanProgress(prog);
      }
    }, 95);
  };

  const handleShareDossier = () => {
    hapticImpact("medium");
    const title = isRu ? persona.titleRu : persona.titleUz;
    const text = isRu
      ? `🔮 Дух Ёлки вскрыл моё тайное досье: «${persona.emoji} ${title}» (хитрость ${persona.cunning}%) 💀 Правда похоже на меня? Докажи в моём тесте 👇`
      : `🔮 Archa Ruhi mening maxfiy dosyemni fosh qildi: «${persona.emoji} ${title}» (${persona.cunning}% ayyorlik) 💀 Rostdan shunaqamanmi? Savollarimda isbotla 👇`;
    shareViaTelegram(referralUrl, text);
  };

  const currentDilemma = BLITZ_DILEMMAS[blitzIdx % BLITZ_DILEMMAS.length]!;
  const pctB = 100 - currentDilemma.pctA;

  const handlePickBlitz = (choice: "A" | "B") => {
    if (pickedChoice) return;
    setPickedChoice(choice);
    const chosenPct = choice === "A" ? currentDilemma.pctA : pctB;
    const isRare = chosenPct < 50;
    const nextStreak = blitzStreak + 1;
    setBlitzStreak(nextStreak);
    if (isRare) setRarePicks((r) => r + 1);
    hapticImpact(isRare ? "heavy" : "medium");
    playBellChime(soundEnabled, isRare ? "grow" : "correct");
    if (nextStreak % 3 === 0) {
      onCelebrateSpark();
    }
  };

  const handleNextBlitz = () => {
    hapticImpact("light");
    setPickedChoice(null);
    setBlitzIdx((i) => (i + 1) % BLITZ_DILEMMAS.length);
  };

  const handleShareBlitz = () => {
    hapticImpact("medium");
    const qText = isRu ? currentDilemma.promptRu : currentDilemma.promptUz;
    const msg = isRu
      ? `⚡ Блиц-провокация (${blitzStreak}x серия!): «${qText}» — угадай, что выбрал(а) я, и пройди мой секретный тест 👇`
      : `⚡ Vijdon Blitsi (${blitzStreak}x seriya!): «${qText}» — men qaysi birini tanlaganimni top va sirli testimni yech 👇`;
    shareViaTelegram(referralUrl, msg);
  };

  const circumference = 2 * Math.PI * 58;
  const dashOffset = circumference * (1 - scanProgress / 100);

  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 95,
        background: "rgba(2, 11, 9, 0.82)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "14px 12px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 420,
          maxHeight: "90vh",
          overflowY: "auto",
          borderRadius: 24,
          background: "linear-gradient(180deg, #072620 0%, #041512 100%)",
          border: "1.5px solid rgba(245, 196, 81, 0.42)",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65)",
          padding: "16px 15px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 13,
          color: "#F8FAFC",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>🔮</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: "-0.01em", color: "#FEF3C7" }}>
                {isRu ? "Дух Тайной Ёлки" : "Sirli Archa Ruhi"}
              </div>
              <div style={{ fontSize: 11, color: "#9FB8B2", fontWeight: 600 }}>
                {isRu ? "Детектор личности и блиц-выбор" : "Asl yuz skaneri va vijdon blitsi"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.14)",
              background: "rgba(255,255,255,0.06)",
              color: "#CBD5E1",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Mode Switcher */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 6,
            padding: 4,
            borderRadius: 14,
            background: "rgba(0, 0, 0, 0.28)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <button
            type="button"
            onClick={() => {
              hapticImpact("light");
              setTab("scanner");
            }}
            className={tab === "scanner" ? "btn-gold" : "btn-ghost"}
            style={{ height: 36, fontSize: 12, borderRadius: 10 }}
          >
            <Fingerprint size={14} />
            <span>{isRu ? "Сканер ауры" : "Barmoq skaneri"}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              hapticImpact("light");
              setTab("blitz");
            }}
            className={tab === "blitz" ? "btn-gold" : "btn-ghost"}
            style={{ height: 36, fontSize: 12, borderRadius: 10 }}
          >
            <Zap size={14} />
            <span>{isRu ? "Блиц 99%" : "Vijdon Blitsi"}</span>
          </button>
        </div>

        {tab === "scanner" ? (
          !revealed ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "14px 8px 10px",
                gap: 14,
              }}
            >
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "#E2E8F0", lineHeight: 1.4 }}>
                {isRu
                  ? `${userName}, зажми кристалл пальцем на 1.5 сек — ёлка вскроет твоё тайное досье 2027`
                  : `${userName}, kristallni barmog'ing bilan 1.5 soniya bosib tur — archa yashirin 2027 dosyengni ochadi`}
              </div>

              {/* Biometric Hold Orb */}
              <div
                onPointerDown={startHoldScan}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  position: "relative",
                  width: 144,
                  height: 144,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  userSelect: "none",
                  WebkitUserSelect: "none",
                  touchAction: "none",
                }}
              >
                <svg width="144" height="144" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
                  <circle cx="72" cy="72" r="58" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="7" />
                  <circle
                    cx="72"
                    cy="72"
                    r="58"
                    fill="none"
                    stroke="#F5C451"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    style={{ transition: "stroke-dashoffset 0.09s linear" }}
                  />
                </svg>

                <motion.div
                  animate={
                    scanning
                      ? { scale: [1, 1.07, 1], boxShadow: "0 0 38px rgba(245, 196, 81, 0.65)" }
                      : { scale: [1, 1.03, 1], boxShadow: "0 0 22px rgba(16, 185, 129, 0.35)" }
                  }
                  transition={{ repeat: Infinity, duration: scanning ? 0.55 : 1.8 }}
                  style={{
                    width: 102,
                    height: 102,
                    borderRadius: "50%",
                    background: scanning
                      ? "radial-gradient(circle, rgba(245,196,81,0.38) 0%, rgba(16,185,129,0.25) 65%, rgba(4,21,18,0.9) 100%)"
                      : "radial-gradient(circle, rgba(16,185,129,0.32) 0%, rgba(6,78,59,0.5) 70%, rgba(4,21,18,0.95) 100%)",
                    border: scanning ? "2px solid #FDE68A" : "1.5px solid rgba(52, 211, 153, 0.6)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 3,
                  }}
                >
                  <Fingerprint size={44} color={scanning ? "#FDE68A" : "#34D399"} />
                  <span className="tabular" style={{ fontSize: 11, fontWeight: 900, color: "#FEF3C7" }}>
                    {scanning ? `${scanProgress}%` : isRu ? "ЗАЖМИ" : "BOSIB TUR"}
                  </span>
                </motion.div>
              </div>

              <div
                style={{
                  minHeight: 22,
                  fontSize: 12,
                  fontWeight: 700,
                  color: scanning ? "#FDE68A" : "#8FA6A1",
                }}
              >
                {scanning
                  ? scanStatusLine
                  : isRu
                    ? "👆 Удерживай палец, пока кольцо не замкнётся"
                    : "👆 Halqa to'lguncha barmog'ingni uzmay ushlab tur"}
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ display: "flex", flexDirection: "column", gap: 11 }}
            >
              <div
                style={{
                  background: "linear-gradient(145deg, rgba(245,196,81,0.14) 0%, rgba(16,185,129,0.12) 100%)",
                  border: "1px solid rgba(245, 196, 81, 0.38)",
                  borderRadius: 18,
                  padding: "13px 13px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 900,
                      letterSpacing: "0.08em",
                      color: "#FDE68A",
                      background: "rgba(245, 196, 81, 0.16)",
                      padding: "3px 8px",
                      borderRadius: 999,
                    }}
                  >
                    {isRu ? `СЕКРЕТНОЕ ДОСЬЕ • ${userName.toUpperCase()}` : `MAXFIY DOSYE • ${userName.toUpperCase()}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      hapticImpact("medium");
                      setLayerSalt((s) => s + 1);
                      onCelebrateSpark();
                    }}
                    style={{
                      background: "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "#FDE68A",
                      borderRadius: 999,
                      padding: "3px 9px",
                      fontSize: 10.5,
                      fontWeight: 800,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 4,
                      cursor: "pointer",
                    }}
                  >
                    <RefreshCw size={11} />
                    <span>{isRu ? "Другая грань" : "2-qirrasini och"}</span>
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
                  <div
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      background: "rgba(4, 21, 18, 0.72)",
                      border: "1px solid rgba(245, 196, 81, 0.35)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 30,
                      flexShrink: 0,
                    }}
                  >
                    {persona.emoji}
                  </div>
                  <div>
                    <div style={{ fontSize: 15.5, fontWeight: 900, lineHeight: 1.25, color: "#FFFFFF" }}>
                      {isRu ? persona.titleRu : persona.titleUz}
                    </div>
                    <div style={{ fontSize: 11, color: "#A7F3D0", fontWeight: 700, marginTop: 2 }}>
                      {isRu ? "Точность сканирования: 99.4%" : "Skaner aniqligi: 99.4%"}
                    </div>
                  </div>
                </div>

                {/* 3 Trait Bars */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[
                    { label: isRu ? "Хитрость" : "Ayyorlik", val: persona.cunning, col: "#F59E0B" },
                    { label: isRu ? "Ночной движ" : "Tungi faollik", val: persona.nightEnergy, col: "#10B981" },
                    { label: isRu ? "Загадочность" : "Sirlilik", val: persona.mystery, col: "#38BDF8" },
                  ].map((b) => (
                    <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 92, fontSize: 11, fontWeight: 700, color: "#CBD5E1" }}>{b.label}</span>
                      <div
                        style={{
                          flex: 1,
                          height: 7,
                          borderRadius: 99,
                          background: "rgba(255,255,255,0.1)",
                          overflow: "hidden",
                        }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${b.val}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          style={{ height: "100%", background: b.col, borderRadius: 99 }}
                        />
                      </div>
                      <span className="tabular" style={{ width: 34, textAlign: "right", fontSize: 11, fontWeight: 900, color: "#FEF3C7" }}>
                        {b.val}%
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    background: "rgba(4, 21, 18, 0.56)",
                    borderRadius: 12,
                    padding: "8px 10px",
                    fontSize: 12,
                    lineHeight: 1.4,
                    display: "flex",
                    flexDirection: "column",
                    gap: 5,
                  }}
                >
                  <div>
                    <strong style={{ color: "#FDE68A" }}>{isRu ? "⚡ Суперсила: " : "⚡ Yashirin quroli: "}</strong>
                    <span>{isRu ? persona.weaponRu : persona.weaponUz}</span>
                  </div>
                  <div>
                    <strong style={{ color: "#FDA4AF" }}>{isRu ? "😅 Слабость: " : "😅 Zaif nuqtasi: "}</strong>
                    <span>{isRu ? persona.weaknessRu : persona.weaknessUz}</span>
                  </div>
                  <div>
                    <strong style={{ color: "#6EE7B7" }}>{isRu ? "🌟 2027: " : "🌟 2027 bashorati: "}</strong>
                    <span>{isRu ? persona.prophecyRu : persona.prophecyUz}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="btn-gold"
                onClick={handleShareDossier}
                style={{ width: "100%", height: 45, fontSize: 13.5 }}
              >
                <Share2 size={15} />
                <span>{isRu ? "Спросить друзей: правда ли это?" : "Do'stlardan so'rash: rostdan shunaqamanmi?"}</span>
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    hapticImpact("medium");
                    downloadDossierPosterPng(userName, persona, lang);
                    navigator.clipboard?.writeText(referralUrl).catch(() => undefined);
                    onShowToast(
                      isRu ? "Досье Story (9:16) скачано!" : "Maxfiy Dosye Story (9:16) yuklab olindi!",
                    );
                  }}
                  style={{ height: 38, fontSize: 11.5 }}
                >
                  <Camera size={14} color="#F472B6" />
                  <span>{isRu ? "Досье в Story" : "Story rasm (9:16)"}</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => {
                    hapticImpact("light");
                    setTab("blitz");
                  }}
                  style={{ height: 38, fontSize: 11.5 }}
                >
                  <Sparkles size={14} color="#34D399" />
                  <span>{isRu ? "Играть в Блиц →" : "Vijdon Blitsi →"}</span>
                </button>
              </div>
            </motion.div>
          )
        ) : (
          /* TAB 2: VIJDON BLITSI (Endless 2-Choice Crowd Dilemma Game) */
          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "#A7F3D0",
                  background: "rgba(16, 185, 129, 0.14)",
                  border: "1px solid rgba(52, 211, 153, 0.3)",
                  padding: "3px 9px",
                  borderRadius: 999,
                }}
              >
                {isRu ? `Вопрос #${(blitzIdx % BLITZ_DILEMMAS.length) + 1}` : `provokatsiya #${(blitzIdx % BLITZ_DILEMMAS.length) + 1}`}
              </span>

              <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                {rarePicks > 0 && (
                  <span style={{ fontSize: 11, fontWeight: 800, color: "#C4B5FD" }}>
                    🦊 {rarePicks} {isRu ? "редких" : "noyob"}
                  </span>
                )}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 4,
                    fontSize: 11,
                    fontWeight: 900,
                    color: "#FEF3C7",
                    background: "linear-gradient(135deg, rgba(249,115,22,0.35), rgba(225,29,72,0.35))",
                    border: "1px solid rgba(251, 146, 60, 0.45)",
                    borderRadius: 999,
                    padding: "3px 9px",
                  }}
                >
                  <Flame size={12} color="#FDBA74" />
                  <span>{blitzStreak}x</span>
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentDilemma.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.18 }}
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: 18,
                  padding: "13px 13px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ fontSize: 15.5, fontWeight: 800, lineHeight: 1.4, color: "#FFFFFF" }}>
                  {isRu ? currentDilemma.promptRu : currentDilemma.promptUz}
                </div>

                {(["A", "B"] as const).map((key) => {
                  const label =
                    key === "A"
                      ? isRu
                        ? currentDilemma.aRu
                        : currentDilemma.aUz
                      : isRu
                        ? currentDilemma.bRu
                        : currentDilemma.bUz;
                  const pct = key === "A" ? currentDilemma.pctA : pctB;
                  const selected = pickedChoice === key;

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handlePickBlitz(key)}
                      style={{
                        position: "relative",
                        overflow: "hidden",
                        width: "100%",
                        textAlign: "left",
                        padding: "12px 12px",
                        borderRadius: 14,
                        border: selected
                          ? "1.5px solid #F5C451"
                          : "1px solid rgba(255, 255, 255, 0.14)",
                        background: selected ? "rgba(245, 196, 81, 0.14)" : "rgba(4, 21, 18, 0.65)",
                        color: "#F8FAFC",
                        cursor: pickedChoice ? "default" : "pointer",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      {pickedChoice && (
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.45, ease: "easeOut" }}
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            bottom: 0,
                            background: selected
                              ? "rgba(245, 196, 81, 0.24)"
                              : "rgba(255, 255, 255, 0.07)",
                            pointerEvents: "none",
                          }}
                        />
                      )}
                      <span style={{ position: "relative", zIndex: 1, fontSize: 13.5, fontWeight: 700, lineHeight: 1.35 }}>
                        {label}
                      </span>
                      {pickedChoice && (
                        <span
                          className="tabular"
                          style={{
                            position: "relative",
                            zIndex: 1,
                            fontSize: 13,
                            fontWeight: 900,
                            color: selected ? "#FDE68A" : "#94A3B8",
                            flexShrink: 0,
                          }}
                        >
                          {pct}%
                        </span>
                      )}
                    </button>
                  );
                })}

                {pickedChoice && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      background: "rgba(16, 185, 129, 0.12)",
                      border: "1px solid rgba(52, 211, 153, 0.32)",
                      borderRadius: 12,
                      padding: "9px 11px",
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: 1.4,
                      color: "#D1FAE5",
                    }}
                  >
                    🔮{" "}
                    {pickedChoice === "A"
                      ? isRu
                        ? currentDilemma.verdictARu
                        : currentDilemma.verdictAUz
                      : isRu
                        ? currentDilemma.verdictBRu
                        : currentDilemma.verdictBUz}
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>

            <div style={{ display: "grid", gridTemplateColumns: pickedChoice ? "1.2fr 1fr" : "1fr", gap: 8 }}>
              {pickedChoice ? (
                <>
                  <button
                    type="button"
                    className="btn-gold"
                    onClick={handleNextBlitz}
                    style={{ height: 43, fontSize: 13.5 }}
                  >
                    <span>{isRu ? "Следующая провокация →" : "Keyingi provokatsiya →"}</span>
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={handleShareBlitz}
                    style={{ height: 43, fontSize: 12 }}
                  >
                    <Share2 size={14} color="#FDE68A" />
                    <span>{isRu ? "Бросить вызов" : "Do'stni sinash"}</span>
                  </button>
                </>
              ) : (
                <div style={{ textAlign: "center", fontSize: 11.5, color: "#8FA6A1", fontWeight: 600 }}>
                  {isRu
                    ? "Выбери вариант, чтобы увидеть честную статистику людей 👀"
                    : "Variantlardan birini bos — odamlarning necha % shuni tanlaganini ko'rasan 👀"}
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>,
    document.body,
  );
}
