import type { Language, WishRole } from "@sa/contracts";
import { FLAGSHIP_QUESTIONS } from "./questionBank";

export interface LocalQuestion {
  id: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  textUz: string;
  textRu: string;
  optionsUz: [string, string, string, string];
  optionsRu: [string, string, string, string];
}

export interface LocalWord {
  id: number;
  labelUz: string;
  labelRu: string;
}

export interface LocalTemplate {
  slug: string;
  titleUz: string;
  titleRu: string;
  accentColor: string;
  bgGradient: string;
}

export interface LocalTreeSkin {
  slug: string;
  nameUz: string;
  nameRu: string;
  subtitleUz: string;
  subtitleRu: string;
  priceStars: number;
  isFree: boolean;
  accentColor: string;
}

export const LOCAL_TREE_SKINS: LocalTreeSkin[] = [
  { slug: "classic", nameUz: "Klassik Archa", nameRu: "Классическая Ёлка", subtitleUz: "Zumrad barglar va oltin chiroqlar", subtitleRu: "Изумрудная хвоя и золотые огни", priceStars: 0, isFree: true, accentColor: "#10B981" },
  { slug: "snow", nameUz: "Qorli Archa", nameRu: "Снежная Ёлка", subtitleUz: "Kumush qor va moviy yog'du", subtitleRu: "Серебристый снег и ледяное сияние", priceStars: 0, isFree: true, accentColor: "#38BDF8" },
  { slug: "atlas", nameUz: "Atlas Naqshi", nameRu: "Узор Атласа", subtitleUz: "Milliy bezak va issiq ranglar", subtitleRu: "Национальный орнамент и тёплые краски", priceStars: 50, isFree: false, accentColor: "#FB7185" },
  { slug: "sakura", nameUz: "Sakura", nameRu: "Сакура", subtitleUz: "Pushti gullar va qishki sehr", subtitleRu: "Нежные лепестки и зимняя магия", priceStars: 50, isFree: false, accentColor: "#F472B6" },
  { slug: "samarkand", nameUz: "Samarqand Firuzasi", nameRu: "Бирюза Самарканда", subtitleUz: "Registon gumbazi rangidagi archa", subtitleRu: "Оттенки куполов Регистана", priceStars: 75, isFree: false, accentColor: "#0EA5E9" },
  { slug: "neon", nameUz: "Toshkent Neoni", nameRu: "Неон Ташкента", subtitleUz: "Zamonaviy kiber-bayram uslubi", subtitleRu: "Яркий неоновый стиль мегаполиса", priceStars: 75, isFree: false, accentColor: "#22D3EE" },
  { slug: "gold", nameUz: "Oltin Yulduz", nameRu: "Золотая Звезда", subtitleUz: "Sof oltin bezaklar va shohona nur", subtitleRu: "Золотые игрушки и тёплое сияние", priceStars: 100, isFree: false, accentColor: "#F5C451" },
  { slug: "royal", nameUz: "Shohona Buxoro", nameRu: "Королевская Бухара", subtitleUz: "Zardo'zi naqsh va zumrad toshlar", subtitleRu: "Бухарская вышивка и изумруды", priceStars: 150, isFree: false, accentColor: "#C084FC" },
];

export const LOCAL_TEMPLATES: LocalTemplate[] = [
  { slug: "emerald-gold", titleUz: "Zumrad va Oltin", titleRu: "Изумруд и Золото", accentColor: "#F5C451", bgGradient: "linear-gradient(135deg, #062822 0%, #0D4A3E 100%)" },
  { slug: "midnight-velvet", titleUz: "Tungi Baxmal", titleRu: "Полуночный Бархат", accentColor: "#FDE047", bgGradient: "linear-gradient(135deg, #090D16 0%, #1E293B 100%)" },
  { slug: "samarkand-tile", titleUz: "Samarqand Firuzasi", titleRu: "Бирюза Самарканда", accentColor: "#38BDF8", bgGradient: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 100%)" },
  { slug: "atlas-silk", titleUz: "Atlas Naqshi", titleRu: "Узор Атласа", accentColor: "#FB7185", bgGradient: "linear-gradient(135deg, #4C0519 0%, #9F1239 100%)" },
  { slug: "snowy-chimgan", titleUz: "Qorli Chimyon", titleRu: "Снежный Чимган", accentColor: "#BAE6FD", bgGradient: "linear-gradient(135deg, #0F172A 0%, #1D4ED8 100%)" },
  { slug: "ruby-post", titleUz: "Yoqut Pochta", titleRu: "Рубиновая Почта", accentColor: "#FBBF24", bgGradient: "linear-gradient(135deg, #7F1D1D 0%, #DC2626 100%)" },
  { slug: "champagne-spark", titleUz: "Oltin Uchqun", titleRu: "Золотая Искра", accentColor: "#FCD34D", bgGradient: "linear-gradient(135deg, #27272A 0%, #78350F 100%)" },
  { slug: "sakura-winter", titleUz: "Qishki Sakura", titleRu: "Зимняя Сакура", accentColor: "#F9A8D4", bgGradient: "linear-gradient(135deg, #500724 0%, #831843 100%)" },
  { slug: "registan-night", titleUz: "Registon Kechasi", titleRu: "Ночь Регистана", accentColor: "#FBBF24", bgGradient: "linear-gradient(135deg, #172554 0%, #1E3A8A 100%)" },
  { slug: "aurora-frost", titleUz: "Shimol Yog'dusi", titleRu: "Северное Сияние", accentColor: "#34D399", bgGradient: "linear-gradient(135deg, #022C22 0%, #065F46 100%)" },
  { slug: "tashkent-neon", titleUz: "Toshkent Neoni", titleRu: "Неон Ташкента", accentColor: "#22D3EE", bgGradient: "linear-gradient(135deg, #09090B 0%, #312E81 100%)" },
  { slug: "warm-cinnamon", titleUz: "Issiq Dolchin", titleRu: "Тёплая Корица", accentColor: "#FDBA74", bgGradient: "linear-gradient(135deg, #431407 0%, #7C2D12 100%)" },
  { slug: "ivory-minimal", titleUz: "Minimal Oq", titleRu: "Минимализм", accentColor: "#065F46", bgGradient: "linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 100%)" },
  { slug: "royal-violet", titleUz: "Binafsha Shohona", titleRu: "Королевский Фиолет", accentColor: "#E879F9", bgGradient: "linear-gradient(135deg, #2E1065 0%, #581C87 100%)" },
  { slug: "bukhara-gold", titleUz: "Buxoro Zardo'zi", titleRu: "Бухарское Золото", accentColor: "#FACC15", bgGradient: "linear-gradient(135deg, #14532D 0%, #854D0E 100%)" },
  { slug: "starlight-wish", titleUz: "Yulduzli Tilak", titleRu: "Звёздное Желание", accentColor: "#93C5FD", bgGradient: "linear-gradient(135deg, #020617 0%, #0F172A 100%)" },
  { slug: "mint-breeze", titleUz: "Yalpiz Nafas", titleRu: "Мятный Бриз", accentColor: "#6EE7B7", bgGradient: "linear-gradient(135deg, #064E3B 0%, #0F766E 100%)" },
  { slug: "crimson-garland", titleUz: "Gulchambar", titleRu: "Гирлянда", accentColor: "#FDE68A", bgGradient: "linear-gradient(135deg, #450A0A 0%, #064E3B 100%)" },
];

export const LOCAL_WORDS: LocalWord[] = [
  { id: 1, labelUz: "Samimiy", labelRu: "Искренний" },
  { id: 2, labelUz: "Hazilkash", labelRu: "Весёлый" },
  { id: 3, labelUz: "Ishonchli", labelRu: "Надёжный" },
  { id: 4, labelUz: "Aqlli", labelRu: "Умный" },
  { id: 5, labelUz: "Mehribon", labelRu: "Добрый" },
  { id: 6, labelUz: "Ijodkor", labelRu: "Креативный" },
  { id: 7, labelUz: "Quvnoq", labelRu: "Жизнерадостный" },
  { id: 8, labelUz: "Sadoqatli", labelRu: "Преданный" },
  { id: 9, labelUz: "Jasur", labelRu: "Смелый" },
  { id: 10, labelUz: "Nozik", labelRu: "Чуткий" },
  { id: 11, labelUz: "Zamonaviy", labelRu: "Стильный" },
  { id: 12, labelUz: "G'ayratli", labelRu: "Энергичный" },
  { id: 13, labelUz: "Sabrli", labelRu: "Терпеливый" },
  { id: 14, labelUz: "Kuzatuvchan", labelRu: "Внимательный" },
  { id: 15, labelUz: "Romantik", labelRu: "Романтичный" },
  { id: 16, labelUz: "Chaqqon", labelRu: "Находчивый" },
  { id: 17, labelUz: "Dono", labelRu: "Мудрый" },
  { id: 18, labelUz: "Ochiqko'ngil", labelRu: "Открытый" },
  { id: 19, labelUz: "Sirli", labelRu: "Загадочный" },
  { id: 20, labelUz: "Ilhomlantiruvchi", labelRu: "Вдохновляющий" },
  { id: 21, labelUz: "Tirishqoq", labelRu: "Упорный" },
  { id: 22, labelUz: "Halol", labelRu: "Честный" },
  { id: 23, labelUz: "Pozitiv", labelRu: "Позитивный" },
  { id: 24, labelUz: "Yordamchi", labelRu: "Отзывчивый" },
  { id: 25, labelUz: "Jozibali", labelRu: "Обаятельный" },
  { id: 26, labelUz: "Kamtar", labelRu: "Скромный" },
  { id: 27, labelUz: "Orzumand", labelRu: "Мечтательный" },
  { id: 28, labelUz: "Yetakchi", labelRu: "Лидер" },
  { id: 29, labelUz: "Erkin", labelRu: "Свободный" },
  { id: 30, labelUz: "Madaniyatli", labelRu: "Интеллигентный" },
  { id: 31, labelUz: "Kirishimli", labelRu: "Общительный" },
  { id: 32, labelUz: "Beparvo emas", labelRu: "Неравнодушный" },
  { id: 33, labelUz: "Tezkor", labelRu: "Шустрый" },
  { id: 34, labelUz: "Bosiq", labelRu: "Спокойный" },
  { id: 35, labelUz: "Saxiy", labelRu: "Щедрый" },
  { id: 36, labelUz: "Zukko", labelRu: "Сообразительный" },
  { id: 37, labelUz: "Mustaqil", labelRu: "Независимый" },
  { id: 38, labelUz: "Chiroyli qalbli", labelRu: "Душевный" },
  { id: 39, labelUz: "Talantli", labelRu: "Талантливый" },
  { id: 40, labelUz: "Baxt keltiruvchi", labelRu: "Солнечный" },
];

export const FALLBACK_WISHES: Record<WishRole, Record<Language, string[]>> = {
  dost: {
    uz: [
      "Do'stim, Yangi 2027-yil senga cheksiz omad, katta g'alabalar va unutilmas sarguzashtlar olib kelsin!",
      "Yangi yil muborak! 2027-yilda barcha rejalaring 100% amalga oshsin!",
      "Sen bilan o'tgan har bir kun zo'r xotira. 2027-yilda ham birga yuksalaylik!",
    ],
    ru: [
      "Друг, пусть 2027 год принесёт тебе удачу, крутые победы и яркие путешествия!",
      "С Новым годом! Пусть в 2027-м все цели перейдут в статус «выполнено»!",
      "Каждый день с тобой — отличная история. Давай расти вместе в 2027 году!",
    ],
  },
  ona: {
    uz: [
      "Aziz Onajonim, Yangi 2027-yil sizga mustahkam sog'lik, cheksiz quvonch va fayzu baraka olib kelsin!",
      "Mehribon Onam, yuzingizdan tabassum hech qachon arimasin, umringiz uzoq bo'lsin!",
    ],
    ru: [
      "Дорогая Мамочка, пусть 2027 год принесёт тебе крепкое здоровье, тепло и радость!",
      "Любимая Мама, пусть улыбка никогда не сходит с твоего лица!",
    ],
  },
  ota: {
    uz: [
      "Aziz Otajonim, Yangi 2027-yil sizga mustahkam sog'lik, kuch-quvvat va xonadonimizga baraka keltirsin!",
      "Qadrli Otam, siz bizning suyanchig'imiz va g'ururimizsiz. Yangi yilingiz muborak!",
    ],
    ru: [
      "Дорогой Папа, пусть 2027 год принесёт тебе крепкое здоровье, силу духа и достаток!",
      "Родной Отец, ты наша опора и гордость. С Новым 2027 годом!",
    ],
  },
  ustoz: {
    uz: [
      "Hurmatli Ustoz, Yangi 2027-yil sizga mustahkam sog'lik, ilhom va shogirdlaringiz muvaffaqiyatini ko'rish baxtini bersin!",
      "Aziz Ustoz, bergan bilimingiz va sabringiz uchun cheksiz rahmat. Yangi yilingiz muborak!",
    ],
    ru: [
      "Уважаемый Наставник, пусть 2027 год принесёт Вам крепкое здоровье, вдохновение и гордость за учеников!",
      "Дорогой Учитель, спасибо за знания и мудрость. С Новым 2027 годом!",
    ],
  },
  rahbar: {
    uz: [
      "Hurmatli Rahbar, Yangi 2027-yil jamoamizga yangi marralar, barqaror o'sish va katta zafarlar olib kelsin!",
      "Yangi yilingiz muborak! Sizning dono boshqaruvingiz ostida yanada yuksak cho'qqilarni zabt etamiz!",
    ],
    ru: [
      "Уважаемый Руководитель, пусть 2027 год принесёт нашей команде новые высоты и большие победы!",
      "С Новым годом! Под Вашим руководством в 2027 году покорим ещё более смелые цели!",
    ],
  },
};

export interface OrnamentItem {
  id: string;
  emoji: string;
  nameUz: string;
  nameRu: string;
  minFriends: number;
  color: string;
}

export interface CountryOption {
  code: string;
  flag: string;
  nameUz: string;
  nameRu: string;
}

export const COUNTRIES: CountryOption[] = [
  { code: "UZ", flag: "🇺🇿", nameUz: "O'zbekiston", nameRu: "Узбекистан" },
  { code: "KZ", flag: "🇰🇿", nameUz: "Qozog'iston", nameRu: "Казахстан" },
  { code: "KG", flag: "🇰🇬", nameUz: "Qirg'iziston", nameRu: "Кыргызстан" },
  { code: "TJ", flag: "🇹🇯", nameUz: "Tojikiston", nameRu: "Таджикистан" },
  { code: "OTHER", flag: "🌍", nameUz: "Boshqa davlat", nameRu: "Другая страна" },
];

export const ORNAMENT_CATALOG: OrnamentItem[] = [
  { id: "red_ball", emoji: "🔴", nameUz: "Qizil shar", nameRu: "Красный шар", minFriends: 0, color: "#EF4444" },
  { id: "gold_ball", emoji: "🟡", nameUz: "Oltin shar", nameRu: "Золотой шар", minFriends: 0, color: "#F59E0B" },
  { id: "blue_ball", emoji: "🔵", nameUz: "Moviy shar", nameRu: "Синий шар", minFriends: 0, color: "#38BDF8" },
  { id: "candle", emoji: "🕯", nameUz: "Shamchiroq", nameRu: "Свеча", minFriends: 0, color: "#FDE047" },
  { id: "bow", emoji: "🎀", nameUz: "Bantik", nameRu: "Бантик", minFriends: 0, color: "#FB7185" },
  { id: "bell", emoji: "🔔", nameUz: "Qo'ng'iroq", nameRu: "Колокольчик", minFriends: 3, color: "#FBBF24" },
  { id: "snowflake", emoji: "❄️", nameUz: "Qor parchasi", nameRu: "Снежинка", minFriends: 3, color: "#BAE6FD" },
  { id: "candy", emoji: "🍬", nameUz: "Shirinlik", nameRu: "Леденец", minFriends: 5, color: "#F43F5E" },
  { id: "bear", emoji: "🧸", nameUz: "Ayiqcha", nameRu: "Мишка", minFriends: 5, color: "#D97706" },
  { id: "crown", emoji: "👑", nameUz: "Oltin toj", nameRu: "Корона", minFriends: 10, color: "#FACC15" },
  { id: "cookie", emoji: "🍪", nameUz: "Pryanik", nameRu: "Пряник", minFriends: 10, color: "#B45309" },
];

export const LOCAL_QUESTIONS: LocalQuestion[] = FLAGSHIP_QUESTIONS;
