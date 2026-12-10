export interface SeedQuestion {
  questionId: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  textUz: string;
  textRu: string;
  optionsUz: [string, string, string, string];
  optionsRu: [string, string, string, string];
}

export interface SeedWord {
  wordId: number;
  labelUz: string;
  labelRu: string;
  tone: string;
}

export interface SeedTemplate {
  slug: string;
  titleUz: string;
  titleRu: string;
  styleLabel: string;
  accentColor: string;
  bgGradient: string;
  isPremium: boolean;
}

export interface SeedTreeType {
  slug: string;
  nameUz: string;
  nameRu: string;
  subtitleUz: string;
  subtitleRu: string;
  priceStars: number;
  isFree: boolean;
  accentColor: string;
  sortOrder: number;
}

export interface SeedTeam {
  teamId: string;
  kind: "region" | "university" | "office";
  name: string;
  region: string | null;
}

export const SEED_QUESTIONS: SeedQuestion[] = [
  {
    questionId: 1,
    category: "holiday",
    difficulty: "easy",
    textUz: "Yangi yil kechasida menga eng yoqadigan taom qaysi?",
    textRu: "Какое блюдо я больше всего люблю на новогоднем столе?",
    optionsUz: ["Palov", "Olivye salati", "Somsa va shashlik", "Mandarin va shirinlik"],
    optionsRu: ["Плов", "Салат Оливье", "Самса и шашлык", "Мандарины и сладости"],
  },
  {
    questionId: 2,
    category: "habits",
    difficulty: "easy",
    textUz: "Ertalab uyg'onganda birinchi qiladigan ishim nima?",
    textRu: "Что я делаю первым делом после пробуждения?",
    optionsUz: ["Choy yoki kofe damlayman", "Telegramni tekshiraman", "Yana 10 daqiqa uxlayman", "Sport yoki sayr qilaman"],
    optionsRu: ["Завариваю чай или кофе", "Проверяю Telegram", "Сплю ещё 10 минут", "Делаю зарядку"],
  },
  {
    questionId: 3,
    category: "social",
    difficulty: "medium",
    textUz: "Dam olish kunini qanday o'tkazishni afzal ko'raman?",
    textRu: "Как я предпочитаю проводить выходной день?",
    optionsUz: ["Do'stlar bilan kafeda", "Uyda kino ko'rib", "Tog'ga yoki sayohatga chiqib", "Yangi loyiha ustida ishlab"],
    optionsRu: ["С друзьями в кафе", "Дома за фильмами", "В горах или в поездке", "Работая над новым проектом"],
  },
  {
    questionId: 4,
    category: "taste",
    difficulty: "easy",
    textUz: "Qaysi ichimlikni hammadan ko'p ichaman?",
    textRu: "Какой напиток я пью чаще всего?",
    optionsUz: ["Ko'k choy", "Amerikano / Latte", "Qora choy limon bilan", "Gazli ichimlik yoki sharbat"],
    optionsRu: ["Зелёный чай", "Американо / Латте", "Чёрный чай с лимоном", "Газировка или сок"],
  },
  {
    questionId: 5,
    category: "holiday",
    difficulty: "medium",
    textUz: "31-dekabr soat 23:55 da meni qayerdan topasiz?",
    textRu: "Где меня можно найти 31 декабря в 23:55?",
    optionsUz: ["Oila davrasida dasturxon atrofida", "Do'stlar bilan shahar markazida", "Yaqinlarga tabrik yozayotgan holda", "Yangi yil filmini tomosha qilib"],
    optionsRu: ["За семейным праздничным столом", "С друзьями в центре города", "Отправляющим поздравления близким", "За просмотром новогоднего фильма"],
  },
  {
    questionId: 6,
    category: "habits",
    difficulty: "medium",
    textUz: "Chatlarda xabarlarga odatda qanday javob beraman?",
    textRu: "Как я обычно отвечаю на сообщения в чатах?",
    optionsUz: ["Darhol, 1 daqiqa ichida", "Ovozli xabar yuboraman", "Faqat stiker yoki emoji bilan", "Kechqurun hammasiga birdan"],
    optionsRu: ["Мгновенно, за минуту", "Отправляю голосовое", "Только стикерами или эмодзи", "Вечером всем сразу"],
  },
  {
    questionId: 7,
    category: "dreams",
    difficulty: "hard",
    textUz: "2027-yilda amalga oshirmoqchi bo'lgan eng katta orzuim nima?",
    textRu: "Какая моя главная цель или мечта на 2027 год?",
    optionsUz: ["Chet elga sayohat qilish", "Karyera yoki biznesda o'sish", "Yangi til yoki kasb o'rganish", "Oila va yaqinlar bilan ko'proq vaqt"],
    optionsRu: ["Путешествие за границу", "Рост в карьере или бизнесе", "Освоить новый язык или навык", "Больше времени с семьёй"],
  },
  {
    questionId: 8,
    category: "taste",
    difficulty: "easy",
    textUz: "Mening eng sevimli faslim qaysi?",
    textRu: "Какое моё любимое время года?",
    optionsUz: ["Qorli qish", "Gulli bahor", "Quyoshli yoz", "Salqin oltin kuz"],
    optionsRu: ["Снежная зима", "Цветущая весна", "Солнечное лето", "Золотая осень"],
  },
  {
    questionId: 9,
    category: "social",
    difficulty: "medium",
    textUz: "Do'stlar orasida men ko'proq kimman?",
    textRu: "Какая у меня роль в компании друзей?",
    optionsUz: ["Rejalar tuzuvchi tashkilotchi", "Hazil va kayfiyat manbai", "Diqqat bilan tinglovchi maslahatchi", "Har doim kech qoladigan, lekin sevimli"],
    optionsRu: ["Организатор всех встреч", "Источник шуток и настроения", "Мудрый слушатель и советчик", "Вечно опаздывающий, но любимый"],
  },
  {
    questionId: 10,
    category: "habits",
    difficulty: "hard",
    textUz: "Kechasi soat 2:00 da uyg'oq bo'lsam, nima qilayotgan bo'laman?",
    textRu: "Если я не сплю в 2 часа ночи, чем я занимаюсь?",
    optionsUz: ["Reels yoki Shorts ko'rayotgan", "Kitob yoki maqola o'qiyotgan", "Ish yoki o'qish topshirig'ini qilayotgan", "Muzlatkich oldida nimadir izlayotgan"],
    optionsRu: ["Смотрю Reels или Shorts", "Читаю книгу или статью", "Доделываю работу или учёбу", "Ищу что-нибудь в холодильнике"],
  },
  {
    questionId: 11,
    category: "holiday",
    difficulty: "easy",
    textUz: "Yangi yilda menga qaysi sovg'a eng ko'p quvonch beradi?",
    textRu: "Какой новогодний подарок порадует меня больше всего?",
    optionsUz: ["Samimiy xat va qo'lda yozilgan tilak", "Gadjet yoki foydali texnika", "Sayohat chiptasi", "Shirinlik va iliq sharf/sviter"],
    optionsRu: ["Искреннее письмо от души", "Гаджет или полезная техника", "Билет в путешествие", "Сладости и уютный свитер/шарф"],
  },
  {
    questionId: 12,
    category: "taste",
    difficulty: "medium",
    textUz: "Musiqa pleyerida ko'pincha qaysi janr yangraydi?",
    textRu: "Какой жанр музыки чаще всего играет в моих наушниках?",
    optionsUz: ["O'zbek pop / milliy xitlar", "Lo-fi va sokin treklar", "Hip-hop / R&B", "Kino saundtreklari va klassika"],
    optionsRu: ["Узбекский поп и хиты", "Lo-fi и спокойные треки", "Хип-хоп / R&B", "Саундтреки и классика"],
  },
  {
    questionId: 13,
    category: "social",
    difficulty: "medium",
    textUz: "Mening xarakterimdagi eng kuchli tomon qaysi?",
    textRu: "Какая моя самая сильная черта характера?",
    optionsUz: ["Sadoqat va ishonchlilik", "Hazil tuyg'usi va nekbinlik", "Qat'iyat va mehnatsevarlik", "Mehribonlik va e'tiborlilik"],
    optionsRu: ["Верность и надёжность", "Чувство юмора и оптимизм", "Упорство и трудолюбие", "Доброта и внимательность"],
  },
  {
    questionId: 14,
    category: "dreams",
    difficulty: "medium",
    textUz: "Qaysi shaharga albatta borib ko'rishni xohlayman?",
    textRu: "В каком городе мира я мечтаю побывать?",
    optionsUz: ["Istanbul", "Tokio", "Parij", "London yoki Nyu-York"],
    optionsRu: ["Стамбул", "Токио", "Париж", "Лондон или Нью-Йорк"],
  },
  {
    questionId: 15,
    category: "holiday",
    difficulty: "easy",
    textUz: "2026-yil men uchun qanday so'z bilan esda qoldi?",
    textRu: "Каким словом для меня запомнился 2026 год?",
    optionsUz: ["O'sish va tajriba", "Kutilmagan sarguzashtlar", "Sokinlik va barqarorlik", "Yangi do'stlar va muhabbat"],
    optionsRu: ["Рост и опыт", "Неожиданные приключения", "Спокойствие и стабильность", "Новые друзья и тепло"],
  },
  {
    questionId: 16,
    category: "habits",
    difficulty: "easy",
    textUz: "Telefonimda eng ko'p ishlatadigan ilova qaysi?",
    textRu: "Какое приложение на телефоне я открываю чаще всего?",
    optionsUz: ["Telegram", "Instagram", "YouTube", "Musiqa yoki o'yinlar"],
    optionsRu: ["Telegram", "Instagram", "YouTube", "Музыка или игры"],
  },
  {
    questionId: 17,
    category: "taste",
    difficulty: "medium",
    textUz: "Shirinliklardan qay birini hech qachon rad etmayman?",
    textRu: "От какого десерта я никогда не откажусь?",
    optionsUz: ["Medovik yoki Napoleon", "Shokoladli brauni", "Muzqaymoq", "Pahlava va sharq shirinliklari"],
    optionsRu: ["Медовик или Наполеон", "Шоколадный брауни", "Мороженое", "Пахлава и восточные сладости"],
  },
  {
    questionId: 18,
    category: "social",
    difficulty: "hard",
    textUz: "Stress paytida meni nima tez tinchlantiradi?",
    textRu: "Что быстрее всего успокаивает меня в стрессовой ситуации?",
    optionsUz: ["Yolg'iz sayr qilish", "Yaqin do'st bilan suhbat", "Issiq choy va musiqa", "Uxlab dam olish"],
    optionsRu: ["Прогулка в одиночестве", "Разговор с близким другом", "Горячий чай и музыка", "Хороший сон"],
  },
  {
    questionId: 19,
    category: "dreams",
    difficulty: "medium",
    textUz: "Agar sehrli tayoqcham bo'lsa, birinchi nimani o'zgartirardim?",
    textRu: "Если бы у меня была волшебная палочка, что бы я сделал?",
    optionsUz: ["Hamma yaqinlarimni baxtli va sog'lom qilardim", "Vaqt mashinasi yasardim", "Dunyo bo'ylab bepul uchardim", "Sutkada 30 soat qilardim"],
    optionsRu: ["Сделал бы близких счастливыми и здоровыми", "Создал бы машину времени", "Бесплатно облетел бы весь мир", "Сделал бы 30 часов в сутках"],
  },
  {
    questionId: 20,
    category: "holiday",
    difficulty: "medium",
    textUz: "Qishki ta'tilda men uchun ideal muhit qanday?",
    textRu: "Какая атмосфера для меня идеальна на зимних каникулах?",
    optionsUz: ["Chimyonda qor va chang'i", "Issiq uyda shamlar va chiroqlar", "Samarqand yoki Buxoroga safar", "Katta oilaviy bazm"],
    optionsRu: ["Снег и лыжи в Чимгане", "Тёплый дом с гирляндами", "Поездка в Самарканд или Бухару", "Большой семейный праздник"],
  },
  {
    questionId: 21,
    category: "habits",
    difficulty: "easy",
    textUz: "Uchrashuvlarga odatda qachon yetib kelaman?",
    textRu: "Когда я обычно прихожу на встречи?",
    optionsUz: ["5-10 daqiqa oldin", "Xuddi o'z vaqtida", "10-15 daqiqa kechikib", "\"Yo'ldaman\" deb endi chiqayotgan bo'laman"],
    optionsRu: ["На 5-10 минут раньше", "Ровно вовремя", "С опозданием на 10-15 минут", "Пишу «уже выхожу» из дома"],
  },
  {
    questionId: 22,
    category: "taste",
    difficulty: "medium",
    textUz: "Kino janrlaridan qay biri menga ko'proq yoqadi?",
    textRu: "Какой жанр кино мне нравится больше всего?",
    optionsUz: ["Komediya", "Fantastika / sarguzasht", "Detektiv / triller", "Romantik drama"],
    optionsRu: ["Комедия", "Фантастика / приключения", "Детектив / триллер", "Романтическая драма"],
  },
  {
    questionId: 23,
    category: "social",
    difficulty: "easy",
    textUz: "Meni eng oson xursand qiladigan narsa nima?",
    textRu: "Что проще всего поднимает мне настроение?",
    optionsUz: ["Kutilmagan iliq xabar", "Mazali ovqat", "Yaxshi hazil yoki mem", "Quyoshli ob-havo"],
    optionsRu: ["Неожиданное тёплое сообщение", "Вкусная еда", "Удачная шутка или мем", "Солнечная погода"],
  },
  {
    questionId: 24,
    category: "dreams",
    difficulty: "hard",
    textUz: "5 yildan keyin o'zimni qanday tasavvur qilaman?",
    textRu: "Кем и где я вижу себя через 5 лет?",
    optionsUz: ["O'z sohamning yetakchi mutaxassisi", "Xalqaro loyiha asoschisi", "Katta va baxtli oila boshlig'i", "Dunyo kezayotgan erkin ijodkor"],
    optionsRu: ["Ведущим экспертом в своём деле", "Основателем международного проекта", "Главой большой и счастливой семьи", "Путешествующим свободным творцом"],
  },
  {
    questionId: 25,
    category: "holiday",
    difficulty: "easy",
    textUz: "Archa bezatishda menga nima ko'proq yoqadi?",
    textRu: "Что мне больше всего нравится в украшении ёлки?",
    optionsUz: ["Oltin yulduz va chiroqlar", "Qor parchalari va oq bezaklar", "Rang-barang sharchalar", "Hamma oila bilan birga bezatish"],
    optionsRu: ["Золотая звезда и гирлянды", "Снежинки и белые игрушки", "Разноцветные шары", "Украшать вместе со всей семьёй"],
  },
  {
    questionId: 26,
    category: "habits",
    difficulty: "medium",
    textUz: "Telefonimda zaryad odatda necha foizda yuradi?",
    textRu: "Сколько процентов заряда обычно на моём телефоне?",
    optionsUz: ["Doim 80% dan yuqori", "20% atrofida, xotirjam", "1% bilan ham yuraveraman", "Powerbank bilan yashayman"],
    optionsRu: ["Всегда выше 80%", "Около 20%, спокойно", "Хожу даже с 1%", "Живу с повербанком"],
  },
  {
    questionId: 27,
    category: "agar",
    difficulty: "medium",
    textUz: "Agar bir kun telefonsiz qolsam, nima qilaman?",
    textRu: "Если я останусь без телефона на один день, что буду делать?",
    optionsUz: ["Bemalol yashayman", "Tushgacha chidayman", "Boshqanidan so'rab turaman", "Kun bo'yi telefonimni qidiraman"],
    optionsRu: ["Спокойно проживу", "Продержусь до обеда", "Буду просить у других", "Буду искать телефон весь день"],
  },
  {
    questionId: 28,
    category: "agar",
    difficulty: "hard",
    textUz: "Agar tasodifan 100 million so'm yutib olsam, birinchi nima qilaman?",
    textRu: "Если я случайно выиграю крупную сумму, что сделаю первым делом?",
    optionsUz: ["Oila va do'stlarga ziyofat", "Sayohat chiptasi olaman", "Investitsiya yoki biznesga", "Yangi texnika va sovg'alar"],
    optionsRu: ["Устрою праздник близким", "Куплю билет в поездку", "Вложу в проект/бизнес", "Куплю технику и подарки"],
  },
  {
    questionId: 29,
    category: "taste",
    difficulty: "easy",
    textUz: "Qahvaxona yoki choyxonada doim nimani buyurtma qilaman?",
    textRu: "Что я всегда заказываю в кафе или чайхане?",
    optionsUz: ["Issiq kapuchino / latte", "Limonli ko'k choy", "Muzdek limonad / moxito", "Shirin choy va shirinlik"],
    optionsRu: ["Капучино или латте", "Зелёный чай с лимоном", "Холодный мохито", "Чай со сладостями"],
  },
  {
    questionId: 30,
    category: "social",
    difficulty: "easy",
    textUz: "Do'stlar bilan guruh chatida men odatda kimman?",
    textRu: "Кто я обычно в групповом чате друзей?",
    optionsUz: ["Mem va video tashlovchi", "Hamma narsaga layk bosuvchi", "Jim kuzatib o'tiruvchi", "Bahs va muhokama boshlovchi"],
    optionsRu: ["Скидываю мемы и рилсы", "Ставлю реакции на всё", "Тихо читаю всё", "Начинаю все обсуждения"],
  },
];

export const SEED_WORDS: SeedWord[] = [
  { wordId: 1, labelUz: "Samimiy", labelRu: "Искренний", tone: "warm" },
  { wordId: 2, labelUz: "Hazilkash", labelRu: "Весёлый", tone: "playful" },
  { wordId: 3, labelUz: "Ishonchli", labelRu: "Надёжный", tone: "solid" },
  { wordId: 4, labelUz: "Aqlli", labelRu: "Умный", tone: "bright" },
  { wordId: 5, labelUz: "Mehribon", labelRu: "Добрый", tone: "warm" },
  { wordId: 6, labelUz: "Ijodkor", labelRu: "Креативный", tone: "bright" },
  { wordId: 7, labelUz: "Quvnoq", labelRu: "Жизнерадостный", tone: "playful" },
  { wordId: 8, labelUz: "Sadoqatli", labelRu: "Преданный", tone: "solid" },
  { wordId: 9, labelUz: "Jasur", labelRu: "Смелый", tone: "bold" },
  { wordId: 10, labelUz: "Nozik", labelRu: "Чуткий", tone: "warm" },
  { wordId: 11, labelUz: "Zamonaviy", labelRu: "Стильный", tone: "bright" },
  { wordId: 12, labelUz: "G'ayratli", labelRu: "Энергичный", tone: "bold" },
  { wordId: 13, labelUz: "Sabrli", labelRu: "Терпеливый", tone: "solid" },
  { wordId: 14, labelUz: "Kuzatuvchan", labelRu: "Внимательный", tone: "bright" },
  { wordId: 15, labelUz: "Romantik", labelRu: "Романтичный", tone: "warm" },
  { wordId: 16, labelUz: "Chaqqon", labelRu: "Находчивый", tone: "playful" },
  { wordId: 17, labelUz: "Dono", labelRu: "Мудрый", tone: "solid" },
  { wordId: 18, labelUz: "Ochiqko'ngil", labelRu: "Открытый", tone: "warm" },
  { wordId: 19, labelUz: "Sirli", labelRu: "Загадочный", tone: "playful" },
  { wordId: 20, labelUz: "Ilhomlantiruvchi", labelRu: "Вдохновляющий", tone: "bright" },
  { wordId: 21, labelUz: "Tirishqoq", labelRu: "Упорный", tone: "bold" },
  { wordId: 22, labelUz: "Halol", labelRu: "Честный", tone: "solid" },
  { wordId: 23, labelUz: "Pozitiv", labelRu: "Позитивный", tone: "playful" },
  { wordId: 24, labelUz: "Yordamchi", labelRu: "Отзывчивый", tone: "warm" },
  { wordId: 25, labelUz: "Jozibali", labelRu: "Обаятельный", tone: "bright" },
  { wordId: 26, labelUz: "Kamtar", labelRu: "Скромный", tone: "solid" },
  { wordId: 27, labelUz: "Orzumand", labelRu: "Мечтательный", tone: "warm" },
  { wordId: 28, labelUz: "Yetakchi", labelRu: "Лидер", tone: "bold" },
  { wordId: 29, labelUz: "Erkin", labelRu: "Свободный", tone: "bold" },
  { wordId: 30, labelUz: "Madaniyatli", labelRu: "Интеллигентный", tone: "solid" },
  { wordId: 31, labelUz: "Kirishimli", labelRu: "Общительный", tone: "playful" },
  { wordId: 32, labelUz: "Beparvo emas", labelRu: "Неравнодушный", tone: "warm" },
  { wordId: 33, labelUz: "Tezkor", labelRu: "Шустрый", tone: "playful" },
  { wordId: 34, labelUz: "Bosiq", labelRu: "Спокойный", tone: "solid" },
  { wordId: 35, labelUz: "Saxiy", labelRu: "Щедрый", tone: "warm" },
  { wordId: 36, labelUz: "Zukko", labelRu: "Сообразительный", tone: "bright" },
  { wordId: 37, labelUz: "Mustaqil", labelRu: "Независимый", tone: "bold" },
  { wordId: 38, labelUz: "Chiroyli qalbli", labelRu: "Душевный", tone: "warm" },
  { wordId: 39, labelUz: "Talantli", labelRu: "Талантливый", tone: "bright" },
  { wordId: 40, labelUz: "Baxt keltiruvchi", labelRu: "Солнечный", tone: "warm" },
];

export const SEED_TEMPLATES: SeedTemplate[] = [
  { slug: "emerald-gold", titleUz: "Zumrad va Oltin", titleRu: "Изумруд и Золото", styleLabel: "Klassik", accentColor: "#F5C451", bgGradient: "linear-gradient(135deg, #062822 0%, #0D4A3E 100%)", isPremium: false },
  { slug: "midnight-velvet", titleUz: "Tungi Baxmal", titleRu: "Полуночный Бархат", styleLabel: "Premium", accentColor: "#FDE047", bgGradient: "linear-gradient(135deg, #090D16 0%, #1E293B 100%)", isPremium: false },
  { slug: "samarkand-tile", titleUz: "Samarqand Firuzasi", titleRu: "Бирюза Самарканда", styleLabel: "Milliy", accentColor: "#38BDF8", bgGradient: "linear-gradient(135deg, #0C4A6E 0%, #0284C7 100%)", isPremium: false },
  { slug: "atlas-silk", titleUz: "Atlas Naqshi", titleRu: "Узор Атласа", styleLabel: "Milliy", accentColor: "#FB7185", bgGradient: "linear-gradient(135deg, #4C0519 0%, #9F1239 100%)", isPremium: false },
  { slug: "snowy-chimgan", titleUz: "Qorli Chimyon", titleRu: "Снежный Чимган", styleLabel: "Qishki", accentColor: "#BAE6FD", bgGradient: "linear-gradient(135deg, #0F172A 0%, #1D4ED8 100%)", isPremium: false },
  { slug: "ruby-post", titleUz: "Yoqut Pochta", titleRu: "Рубиновая Почта", styleLabel: "Bayram", accentColor: "#FBBF24", bgGradient: "linear-gradient(135deg, #7F1D1D 0%, #DC2626 100%)", isPremium: false },
  { slug: "champagne-spark", titleUz: "Oltin Uchqun", titleRu: "Золотая Искра", styleLabel: "Hashamat", accentColor: "#FCD34D", bgGradient: "linear-gradient(135deg, #27272A 0%, #78350F 100%)", isPremium: false },
  { slug: "sakura-winter", titleUz: "Qishki Sakura", titleRu: "Зимняя Сакура", styleLabel: "Nozik", accentColor: "#F9A8D4", bgGradient: "linear-gradient(135deg, #500724 0%, #831843 100%)", isPremium: false },
  { slug: "registan-night", titleUz: "Registon Kechasi", titleRu: "Ночь Регистана", styleLabel: "Milliy", accentColor: "#FBBF24", bgGradient: "linear-gradient(135deg, #172554 0%, #1E3A8A 100%)", isPremium: false },
  { slug: "aurora-frost", titleUz: "Shimol Yog'dusi", titleRu: "Северное Сияние", styleLabel: "Zamonaviy", accentColor: "#34D399", bgGradient: "linear-gradient(135deg, #022C22 0%, #065F46 100%)", isPremium: false },
  { slug: "tashkent-neon", titleUz: "Toshkent Neoni", titleRu: "Неон Ташкента", styleLabel: "Neon", accentColor: "#22D3EE", bgGradient: "linear-gradient(135deg, #09090B 0%, #312E81 100%)", isPremium: false },
  { slug: "warm-cinnamon", titleUz: "Issiq Dolchin", titleRu: "Тёплая Корица", styleLabel: "Uyda", accentColor: "#FDBA74", bgGradient: "linear-gradient(135deg, #431407 0%, #7C2D12 100%)", isPremium: false },
  { slug: "ivory-minimal", titleUz: "Minimal Oq", titleRu: "Минимализм", styleLabel: "Minimal", accentColor: "#065F46", bgGradient: "linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%)", isPremium: false },
  { slug: "royal-violet", titleUz: "Binafsha Shohona", titleRu: "Королевский Фиолет", styleLabel: "Premium", accentColor: "#E879F9", bgGradient: "linear-gradient(135deg, #2E1065 0%, #581C87 100%)", isPremium: true },
  { slug: "bukhara-gold", titleUz: "Buxoro Zardo'zi", titleRu: "Бухарское Золото", styleLabel: "Milliy", accentColor: "#FACC15", bgGradient: "linear-gradient(135deg, #14532D 0%, #854D0E 100%)", isPremium: true },
  { slug: "starlight-wish", titleUz: "Yulduzli Tilak", titleRu: "Звёздное Желание", styleLabel: "Sehrli", accentColor: "#93C5FD", bgGradient: "linear-gradient(135deg, #020617 0%, #0F172A 100%)", isPremium: false },
  { slug: "mint-breeze", titleUz: "Yalpiz Nafas", titleRu: "Мятный Бриз", styleLabel: "Yengil", accentColor: "#6EE7B7", bgGradient: "linear-gradient(135deg, #064E3B 0%, #0F766E 100%)", isPremium: false },
  { slug: "crimson-garland", titleUz: "Gulchambar", titleRu: "Гирлянда", styleLabel: "Bayram", accentColor: "#FDE68A", bgGradient: "linear-gradient(135deg, #450A0A 0%, #064E3B 100%)", isPremium: false },
];

export const SEED_TREE_TYPES: SeedTreeType[] = [
  { slug: "classic", nameUz: "Klassik Archa", nameRu: "Классическая Ёлка", subtitleUz: "Zumrad barglar va oltin chiroqlar", subtitleRu: "Изумрудная хвоя и золотые огни", priceStars: 0, isFree: true, accentColor: "#10B981", sortOrder: 1 },
  { slug: "snow", nameUz: "Qorli Archa", nameRu: "Снежная Ёлка", subtitleUz: "Kumush qor va moviy yog'du", subtitleRu: "Серебристый снег и ледяное сияние", priceStars: 0, isFree: true, accentColor: "#38BDF8", sortOrder: 2 },
  { slug: "atlas", nameUz: "Atlas Naqshi", nameRu: "Узор Атласа", subtitleUz: "Milliy bezak va issiq ranglar", subtitleRu: "Национальный орнамент и тёплые краски", priceStars: 50, isFree: false, accentColor: "#FB7185", sortOrder: 3 },
  { slug: "sakura", nameUz: "Sakura", nameRu: "Сакура", subtitleUz: "Pushti gullar va qishki sehr", subtitleRu: "Нежные лепестки и зимняя магия", priceStars: 50, isFree: false, accentColor: "#F472B6", sortOrder: 4 },
  { slug: "samarkand", nameUz: "Samarqand Firuzasi", nameRu: "Бирюза Самарканда", subtitleUz: "Registon gumbazi rangidagi archa", subtitleRu: "Оттенки куполов Регистана", priceStars: 75, isFree: false, accentColor: "#0EA5E9", sortOrder: 5 },
  { slug: "neon", nameUz: "Toshkent Neoni", nameRu: "Неон Ташкента", subtitleUz: "Zamonaviy kiber-bayram uslubi", subtitleRu: "Яркий неоновый стиль мегаполиса", priceStars: 75, isFree: false, accentColor: "#22D3EE", sortOrder: 6 },
  { slug: "gold", nameUz: "Oltin Yulduz", nameRu: "Золотая Звезда", subtitleUz: "Sof oltin bezaklar va shohona nur", subtitleRu: "Золотые игрушки и тёплое сияние", priceStars: 100, isFree: false, accentColor: "#F5C451", sortOrder: 7 },
  { slug: "royal", nameUz: "Shohona Buxoro", nameRu: "Королевская Бухара", subtitleUz: "Zardo'zi naqsh va zumrad toshlar", subtitleRu: "Бухарская вышивка и изумруды", priceStars: 150, isFree: false, accentColor: "#C084FC", sortOrder: 8 },
];

export const SEED_TEAMS: SeedTeam[] = [
  // 14 Regions
  { teamId: "100001", kind: "region", name: "Toshkent shahri", region: "Toshkent" },
  { teamId: "100002", kind: "region", name: "Samarqand viloyati", region: "Samarqand" },
  { teamId: "100003", kind: "region", name: "Farg'ona viloyati", region: "Farg'ona" },
  { teamId: "100004", kind: "region", name: "Andijon viloyati", region: "Andijon" },
  { teamId: "100005", kind: "region", name: "Namangan viloyati", region: "Namangan" },
  { teamId: "100006", kind: "region", name: "Buxoro viloyati", region: "Buxoro" },
  { teamId: "100007", kind: "region", name: "Xorazm viloyati", region: "Xorazm" },
  { teamId: "100008", kind: "region", name: "Qashqadaryo viloyati", region: "Qashqadaryo" },
  { teamId: "100009", kind: "region", name: "Surxondaryo viloyati", region: "Surxondaryo" },
  { teamId: "100010", kind: "region", name: "Toshkent viloyati", region: "Toshkent viloyati" },
  { teamId: "100011", kind: "region", name: "Navoiy viloyati", region: "Navoiy" },
  { teamId: "100012", kind: "region", name: "Jizzax viloyati", region: "Jizzax" },
  { teamId: "100013", kind: "region", name: "Sirdaryo viloyati", region: "Sirdaryo" },
  { teamId: "100014", kind: "region", name: "Qoraqalpog'iston", region: "Qoraqalpog'iston" },
  // 10 Universities (OTM)
  { teamId: "200001", kind: "university", name: "TATU (TUIT)", region: "Toshkent" },
  { teamId: "200002", kind: "university", name: "O'zMU (NUUz)", region: "Toshkent" },
  { teamId: "200003", kind: "university", name: "WIUT (Westminster)", region: "Toshkent" },
  { teamId: "200004", kind: "university", name: "Inha Universiteti", region: "Toshkent" },
  { teamId: "200005", kind: "university", name: "TDTU (Tashkent State Tech)", region: "Toshkent" },
  { teamId: "200006", kind: "university", name: "SamDU", region: "Samarqand" },
  { teamId: "200007", kind: "university", name: "FarDU", region: "Farg'ona" },
  { teamId: "200008", kind: "university", name: "TDYU (Yuridik)", region: "Toshkent" },
  { teamId: "200009", kind: "university", name: "TDIU (Narxoz)", region: "Toshkent" },
  { teamId: "200010", kind: "university", name: "New Uzbekistan University", region: "Toshkent" },
  // 10 Offices
  { teamId: "300001", kind: "office", name: "Uzum Ekotizimi", region: "Toshkent" },
  { teamId: "300002", kind: "office", name: "Payme", region: "Toshkent" },
  { teamId: "300003", kind: "office", name: "Click", region: "Toshkent" },
  { teamId: "300004", kind: "office", name: "TBC Bank Uzbekistan", region: "Toshkent" },
  { teamId: "300005", kind: "office", name: "IT Park Uzbekistan", region: "Toshkent" },
  { teamId: "300006", kind: "office", name: "Korzinka", region: "Toshkent" },
  { teamId: "300007", kind: "office", name: "Beeline Uzbekistan", region: "Toshkent" },
  { teamId: "300008", kind: "office", name: "Artel Electronics", region: "Toshkent" },
  { teamId: "300009", kind: "office", name: "EPAM Uzbekistan", region: "Toshkent" },
  { teamId: "300010", kind: "office", name: "Kapitalbank", region: "Toshkent" },
];
