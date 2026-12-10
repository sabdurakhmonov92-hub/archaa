export interface QuizQuestionItem {
  id: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  textUz: string;
  textRu: string;
  optionsUz: [string, string, string, string];
  optionsRu: [string, string, string, string];
}

interface BilingualOption {
  uz: string;
  ru: string;
}

interface BilingualPrompt {
  uz: string;
  ru: string;
  difficulty?: "easy" | "medium" | "hard";
}

interface SituationalArchetype {
  id: number;
  category: string;
  prompts: BilingualPrompt[];
  options: BilingualOption[];
}

/**
 * 300 bespoke, surreal, mysterious & laugh-out-loud viral questions (UZ + RU).
 * Every question has 4 tailored options crafted exclusively for its premise, with `{name}` in both languages.
 */
export const FLAGSHIP_QUESTIONS: QuizQuestionItem[] = [
  {
    "id": 2001,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "{name} agar hayvon bo'lsa, qaysi hislati 100% mos tushardi?",
    "textRu": "Если бы {name} стал зверем, какая черта подошла бы на 100%?",
    "optionsUz": [
      "🦝 Yenotdek 03:00 da xolodilnik ochib, o'likka soladi",
      "🐱 Mushukdek silasang tirnaydi, qaramasang yoningga chiqadi",
      "🐹 Og'maxondek 3 kunlik g'amlab, ochman deb noliydi",
      "🦩 Flamingodek xona o'rtasida bir oyoqda qotib turadi"
    ],
    "optionsRu": [
      "🦝 Как енот: в 3 ночи у холодильника падает замертво",
      "🐱 Как кот: гладишь — царапает, игноришь — лезет сам",
      "🐹 Как хомяк: набил щёки на три дня и ноет от голода",
      "🦩 Как фламинго: замер на одной ноге без объяснений"
    ]
  },
  {
    "id": 2002,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "{name} hayvonot bog'iga kirsa, qaysi jonivor uni o'ziniki deydi?",
    "textRu": "В зоопарке какой зверь сразу примет {name} за своего?",
    "optionsUz": [
      "🐼 Ishdan qochish uchun ataylab yumalab tushadigan panda",
      "🦥 «Hozir boraman» deb to'rt soatda yetadigan yalqov",
      "🦜 Eski zaryadka va yaltiroq narsa yig'adigan zag'izg'on",
      "🦫 Hamma shovqinda xotirjam ko'k choy ichuvchi kapibara"
    ],
    "optionsRu": [
      "🐼 Панда, картинно падающая вниз ради отлынивания",
      "🦥 Ленивец, идущий «уже почти на месте» четыре часа",
      "🦜 Сорока, копящая старые кабели и чеки в гнезде",
      "🦫 Капибара с полным дзеном посреди любого хаоса"
    ]
  },
  {
    "id": 2003,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "{name} ichidagi yovvoyi yirtqich aynan qachon uyg'onadi?",
    "textRu": "В какой момент в {name} просыпается дикий хищник?",
    "optionsUz": [
      "🦁 Oxirgi qarsildoq somsani so'ramay olib qo'yishganda",
      "🐯 Qiziq hikoya o'rtasida Wi-Fi bitta tayoqqa tushganda",
      "🐺 «Bitta tishlay» deb lavashning yarmini yeb qo'yishsa",
      "🦅 Tandirdan issiq chiqqan patir stolda qarsillaganda"
    ],
    "optionsRu": [
      "🦁 Когда без спроса увели последнюю хрустящую самсу",
      "🐯 Когда Wi-Fi упал до одной палки на самом интересном",
      "🐺 Когда «дай один кусь» отнял ровно полшаурмы",
      "🦅 Когда на столе хрустнула горячая свежая лепёшка"
    ]
  },
  {
    "id": 2004,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "Agar {name} gapiruvchi mushuk bo'lsa, egasiga nima derdi?",
    "textRu": "Будь {name} говорящим котом, что бы он заявил хозяину?",
    "optionsUz": [
      "🐱 «Idishning tagi 1% ko'rindi, sudga beraman!»",
      "🚪 «Balkonni och, tashqariga qarab qaytib kiraman»",
      "🍵 «Chashkangni yer tortishishini tekshirib tushirdim»",
      "🐾 «Roppa-rosa uch soniya sila, keyin o'zingdan ko'r»"
    ],
    "optionsRu": [
      "🐱 «Дно миски видно на 1% — я звоню адвокату!»",
      "🚪 «Открой балкон, я просто посмотрю и уйду обратно»",
      "🍵 «Твоя кружка упала чисто ради науки о гравитации»",
      "🐾 «Гладь ровно три секунды, на четвёртой — засада»"
    ]
  },
  {
    "id": 2005,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "O'rmon hayvonlari {name}ga qaysi maxfiy lavozimni berardi?",
    "textRu": "Какую тайную должность звери в лесу дали бы {name}?",
    "optionsUz": [
      "🐻 Rejalarni bekor qilish va uyqu bo'yicha bosh ayiq",
      "🦉 Tungi 03:17 da o'rmonni tekshiruvchi sukutli boyqush",
      "🦜 Dramatik pauza bilan yangilik tarqatuvchi to'tiqush",
      "🐿 Yashirgan yong'og'ining yarmini unutuvchi olmaxon"
    ],
    "optionsRu": [
      "🐻 Главный медведь по сну и внезапной отмене планов",
      "🦉 Ночная сова-ревизор, бродящая ровно в 03:17",
      "🦜 Попугай-инсайдер с мастерскими театральными паузами",
      "🐿 Белка, напрочь забывшая карту своих заначек"
    ]
  },
  {
    "id": 2006,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "{name} to'da bilan ovga chiqsa, o'zini qanday tutadi?",
    "textRu": "Как {name} поведёт себя на общей охоте со стаей?",
    "optionsUz": [
      "🪨 Issiq toshda yotib, buni «strategiya» deb ataydi",
      "🤧 Pistirmada roppa-rosa hal qiluvchi onda aksiradi",
      "🎒 Hamma poylaganda ryukzakdagi yegulikni tugatib qo'yadi",
      "🦁 Ov bitgach chiqib, eng baland ovozda na'ra tortadi"
    ],
    "optionsRu": [
      "🪨 Охраняет тёплый камень и называет это стратегией",
      "🤧 Громко чихает ровно за секунду до идеальной засады",
      "🎒 Тихо подъедает общие припасы, пока все в кустах",
      "🦁 Выходит строго к ужину с самым победным рыком"
    ]
  },
  {
    "id": 2007,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "{name} to'satdan qo'rqsa, qaysi hayvon himoyasini yoqadi?",
    "textRu": "Какую звериную защиту {name} включает при испуге?",
    "optionsUz": [
      "🛋 Yaqin divanga otilib, dramatik o'likka solib yotadi",
      "🐙 Sakkizoyoqdek chatga 14 ta g'alati stiker sochadi",
      "🦔 Tipratikandek adyolga o'ralib, ovozsiz rejimga o'tadi",
      "🐐 Kutilmagan qo'ng'iroqdan tosh haykaldek qotib qoladi"
    ],
    "optionsRu": [
      "🛋 Как опоссум: картинно падает замертво на диван",
      "🐙 Как осьминог: кидает в чат облако из 14 мемов",
      "🦔 Как ёж: сворачивается в плед без права ответа",
      "🐐 Как робкая коза: деревенеет от входящего звонка"
    ]
  },
  {
    "id": 2008,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "Hujjatli filmchilar {name} haqida kino olsa, nomi nima bo'lar?",
    "textRu": "Как назвали бы документальный фильм про {name}?",
    "optionsUz": [
      "🎬 «Tungi xolodilnik chirog'ining sukutli ovchisi»",
      "🧭 «Karavotdan zaryadkagacha: buyuk ko'chish siri»",
      "⏰ «Besh budilnikni yenggan afsonaviy jonzot»",
      "🩴 «Tapochkada turib yo'ldaman deguvchi sirli tur»"
    ],
    "optionsRu": [
      "🎬 «Тихий хищник сияющего ночного холодильника»",
      "🧭 «Великая миграция от подушки до розетки»",
      "⏰ «Тайна существа, победившего пять будильников»",
      "🩴 «Феномен крика „я уже выхожу“ в пижаме»"
    ]
  },
  {
    "id": 2009,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "{name} qushga aylansa, qo'shni derazalarida nima qilardi?",
    "textRu": "Став птицей, что {name} вытворял бы у чужих окон?",
    "optionsUz": [
      "🐓 Dam olish kuni 06:00 da ataylab qichqirib uyg'otardi",
      "🕊 Hovlidagi oshni munaqqiddek qarab baholab turardi",
      "🦅 Balkondan yolg'iz qolgan naushniklarni o'marardi",
      "🦉 Tunda ovqat yeganlarga kiprik qoqmay tikilib turardi"
    ],
    "optionsRu": [
      "🐓 Орал бы петухом в 6 утра строго в воскресенье",
      "🕊 Как строгий голубь-критик оценивал бы чужой плов",
      "🦅 Уносил с балконов бесхозные беспроводные наушники",
      "🦉 Молча осуждал бы совой тех, кто ест после ночи"
    ]
  },
  {
    "id": 2010,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "Suv osti qirolligida {name} qanday sirli jonzot bo'lardi?",
    "textRu": "Каким загадочным существом {name} стал бы под водой?",
    "optionsUz": [
      "🦀 Salomlashmaslik uchun yonlab qochuvchi qisqichbaqa",
      "🐙 Choy, telefon va pultni birga tutuvchi sakkizoyoq",
      "🐡 Kichik hazilga shishib oluvchi indamas kirpi-baliq",
      "🐬 O'z eski haziliga ovozsiz kulib yumalovchi delfin"
    ],
    "optionsRu": [
      "🦀 Крабом, боком сбегающим от случайных знакомых",
      "🐙 Осьминогом с чаем, пультом и телефоном сразу",
      "🐡 Рыбой-шаром, надутой от безобидной подколки",
      "🐬 Дельфином, беззвучно хохочущим над своей шуткой"
    ]
  },
  {
    "id": 2011,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "{name} qishki uyquga ketsa, uni nima bilan uyg'otish mumkin?",
    "textRu": "Чем единственным можно поднять {name} из зимней спячки?",
    "optionsUz": [
      "🥟 «Tandirdan hozirgina somsa chiqdi» deb shivirlash",
      "🤫 «Dahshat gap bor, hech kimga aytma» degan kalit so'z",
      "🧊 Adyol chetini atigi ikki santimetr ko'tarib qo'yish",
      "🛍 Oshxonada shubhali shildiragan paket ovozi chiqarish"
    ],
    "optionsRu": [
      "🥟 Шёпотом «только что привезли горячую самсу»",
      "🤫 Кодовой фразой «есть новость, только никому»",
      "🧊 Приподнять край одеяла ровно на два сантиметра",
      "🛍 Загадочно пошуршать пакетом из кондитерской"
    ]
  },
  {
    "id": 2012,
    "category": "animals",
    "difficulty": "hard",
    "textUz": "Olimlar {name} DNKsidan qaysi noyob jonivor izini topadi?",
    "textRu": "След какого редкого зверя учёные найдут в ДНК {name}?",
    "optionsUz": [
      "🐈 Yopiq eshiklarni yomon ko'ruvchi 90% uy mushugi",
      "🐫 Bir kunni faqat muzdek choy bilan o'tkazuvchi tuya",
      "🐕 «Biroz kut» desa uvillab noliydigan erka xaski",
      "🦎 Quyoshli issiq joy topsa qimirlamay qoluvchi kaltakesak"
    ],
    "optionsRu": [
      "🐈 На 90% кота, не терпящего ни одной закрытой двери",
      "🐫 Верблюда, живущего весь день на одном холодном чае",
      "🐕 Хаски, драматично воющего на фразу «подожди чуть»",
      "🦎 Ящерицы, замирающей в первом же тёплом луче"
    ]
  },
  {
    "id": 2013,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "Hayvonot bog'idan qochgan {name}ni qayerdan topishadi?",
    "textRu": "Где найдут {name} после дерзкого побега из зоопарка?",
    "optionsUz": [
      "🥟 Eng yaqin somsaxona navbatida tanga sanab turganda",
      "🛏 Mebel do'konidagi yumshoq matrasda konditsioner tagida",
      "🐈 Ko'cha mushuklari bilan kabob bo'lishib o'tirganda",
      "🦩 Bog'dagi plastik flamingolar orasida qotib turganda"
    ],
    "optionsRu": [
      "🥟 В очереди за самсой с мелочью, зажатой в кулаке",
      "🛏 Спящим на выставочном матрасе под кондиционером",
      "🐈 Делящим шашлык с бандой дворовых котов-друзей",
      "🦩 Замаскированным среди садовых пластиковых фламинго"
    ]
  },
  {
    "id": 2014,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "Agar {name} to'tiqush boqsa, qush birinchi nimani o'rganar?",
    "textRu": "Какую фразу попугай {name} выучит самой первой?",
    "optionsUz": [
      "👟 «Besh daqiqa, mana oyoq kiyimimni kiyyapman!»",
      "💸 «Shoshma, olma, arzonroq joyini bilaman!»",
      "📱 «Hozirgina qo'ygan storisini ko'rdingmi?!»",
      "🤷 «So'rama, o'zi shunaqa buzilib qoldi!»"
    ],
    "optionsRu": [
      "👟 «Пять минут, я уже шнурки завязываю!»",
      "💸 «Погоди, не бери, я знаю место подешевле!»",
      "📱 «Ты видел, что они сейчас выложили?!»",
      "🤷 «Не спрашивай как, оно само сломалось!»"
    ]
  },
  {
    "id": 2015,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "Safari gidining {name} haqidagi bosh ogohlantirishi qanday?",
    "textRu": "Как звучит главное правило гида на сафари возле {name}?",
    "optionsUz": [
      "🍵 «Ertalabki choydan oldin yaqin borib suratga olmang»",
      "🍟 «Qo'lingizda qarsildoq narsa bo'lsa, ko'ziga qaramang»",
      "🤫 «Haddan ortiq jim tursa, g'alati reja tuzyapti»",
      "🎙 «Ovozli xabar yozishni bossa, sekin orqaga chekining»"
    ],
    "optionsRu": [
      "🍵 «Не фотографировать до первой кружки утреннего чая»",
      "🍟 «С хрустящей пачкой в руках — не смотреть в глаза»",
      "🤫 «Если подозрительно тихо, значит зреет авантюра»",
      "🎙 «Зажал запись голосового — медленно отступайте»"
    ]
  },
  {
    "id": 2016,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "{name} kuchuk bo'lsa, sayrda egasini qanday uyaltirardi?",
    "textRu": "Будь {name} псом, как опозорил бы хозяина на прогулке?",
    "optionsUz": [
      "🛑 Uyga qaytmaslik uchun asfaltga gilamdek yopishib oladi",
      "🛍 Uchib yurgan bo'sh paketga qahramonlarcha hurib ketadi",
      "🚗 Eshigi ochiq begona oq Cobaltga sakrab chiqib oladi",
      "🛁 «Cho'milamiz» so'zidan o'z ismini unutib qo'yadi"
    ],
    "optionsRu": [
      "🛑 Притворяется тяжёлым ковриком, чтобы не идти домой",
      "🛍 Героически лает на пакет, пролетевший по ветру",
      "🚗 Бодро запрыгивает в чужой открытый белый Cobalt",
      "🛁 Напрочь забывает кличку при слове «купаться»"
    ]
  },
  {
    "id": 2017,
    "category": "animals",
    "difficulty": "hard",
    "textUz": "Kimsasiz orolga tushsa, {name} qaysi hayvon bilan do'stlashar?",
    "textRu": "С каким зверем {name} сдружится на необитаемом острове?",
    "optionsUz": [
      "🦝 Kokosni daryoda yuvib yeyishni o'rgatuvchi yenot bilan",
      "🐢 Soyagacha sekin poyga o'ynaydigan erinchoq toshbaqa",
      "🐒 Mangoga Wi-Fi mish-mishini almashuvchi maymun bilan",
      "🦆 Qiyshiq chodirini ko'rib ustidan kuluvchi chayka bilan"
    ],
    "optionsRu": [
      "🦝 С енотом, который учит красиво мыть каждый кокос",
      "🐢 С ворчливой черепахой на забеге до ближней тени",
      "🐒 С мартышкой, меняющей слухи о Wi-Fi на манго",
      "🦆 С чайкой, ехидно оценивающей его кривой шалаш"
    ]
  },
  {
    "id": 2018,
    "category": "animals",
    "difficulty": "medium",
    "textUz": "Cho'lda tuyaga aylangan {name} karvonni nimasi bilan bezor qilar?",
    "textRu": "Став верблюдом, чем {name} доведёт весь караван в пустыне?",
    "optionsUz": [
      "🌅 Har o'n daqiqada chiroyli quyosh botishini suratga to'xtar",
      "🫖 «Choyxonaga hali uzoqmi?» deb to'xtamay so'rayveradi",
      "🌴 Faqat eng salqin soyali qatordan yuraman deb turib olar",
      "💦 Keraksiz maslahat berganlarga aniq nishonga olib tuflar"
    ],
    "optionsRu": [
      "🌅 Тормозит каждые десять минут ради фото на закате",
      "🫖 Бесконечно ноет: «А до чайханы ещё далеко?»",
      "🌴 Идёт исключительно по самой тенистой стороне бархана",
      "💦 Прицельно плюётся только в любителей умных советов"
    ]
  },
  {
    "id": 2019,
    "category": "animals",
    "difficulty": "hard",
    "textUz": "{name}ning hasharot versiyasi tunda xonada nima qilib yuradi?",
    "textRu": "Чем версия {name} в виде жука занята в комнате ночью?",
    "optionsUz": [
      "🦟 Chiroq yoqilsa g'oyib bo'lib, o'chsa vizillovchi chivin",
      "🦋 Boshini telefon ekraniga urib seriallarni ko'ruvchi parvona",
      "🪲 Yo'qolgan qopqoqni gilam bo'ylab dumalatuvchi qo'ng'iz",
      "🦗 Noqulay jimlik paytida ataylab chiyillovchi chigirtka"
    ],
    "optionsRu": [
      "🦟 Комар, исчезающий строго при включении света",
      "🦋 Мотылёк, лезущий в экран досмотреть последний рилс",
      "🪲 Жук, упорно катающий потерянный колпачок по ковру",
      "🦗 Сверчок, стрекочущий ровно в самую неловкую паузу"
    ]
  },
  {
    "id": 2020,
    "category": "animals",
    "difficulty": "easy",
    "textUz": "Hayvonlar olimpiadasida {name} qaysi oltin medalni yutardi?",
    "textRu": "В какой дисциплине звериных игр {name} взял бы золото?",
    "optionsUz": [
      "🛏 Chiroqni o'chirib karavotga sakrash bo'yicha sprint",
      "🦊 Yonlama shubhali qarash tashlashda sinxron chiqish",
      "🦭 Yostiqning bitta chuqurida qimirlamay yotish marafoni",
      "🦎 Uy ishi aytilishi bilan bir soniyada g'oyib bo'lish"
    ],
    "optionsRu": [
      "🛏 Спринт до кровати после выключения света в коридоре",
      "🦊 Синхронный подозрительный прищур с поворотом головы",
      "🦭 Марафон неподвижности в одной ямке на подушке",
      "🦎 Мгновенный камуфляж при слове «надо убраться»"
    ]
  },
  {
    "id": 2021,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "{name}ning shaxsiy FBR agenti hisobotiga oxirgi nima yozdi?",
    "textRu": "Что личный агент ФБР последним записал в досье {name}?",
    "optionsUz": [
      "🪞 «Oynada xayoliy bahs mashq qildi — baribir yutqazdi»",
      "🍚 «Kasallik izlab vasiyat yozdi, keyin sovuq osh yedi»",
      "🧊 «Xolodilnikni 4 marta ochib, talabini pasaytirib bordi»",
      "💬 «Uzun matn yozdi, o'chirdi, oxiri „xo'p“ deb jo'natdi»"
    ],
    "optionsRu": [
      "🪞 «Репетировал спор у зеркала — и всё равно проиграл»",
      "🍚 «Погуглил симптом, завещал кота, пошёл греть плов»",
      "🧊 «Открыл холодильник 4 раза, каждый раз снижая планку»",
      "💬 «Писал абзац десять минут, стёр и отправил „ок“»"
    ]
  },
  {
    "id": 2022,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "Agar {name} maxfiy josus bo'lsa, nimadan 5 daqiqada fosh bo'lar?",
    "textRu": "На чём {name} спалится за 5 минут, став тайным шпионом?",
    "optionsUz": [
      "🔊 Ventilyatsiyada kulgili Reels ovozini pasaytirishni unutar",
      "🤭 Jiddiy nigohlar to'qnashuvida o'zini tutolmay kulib yuborar",
      "👋 Kuzatuv kamerasiga qarab beixtiyor qo'l siltab qo'yar",
      "📶 Dushman boshlig'idan «Wi-Fi parolingiz nima?» deb so'rar"
    ],
    "optionsRu": [
      "🔊 Забудет убрать звук громкого рилса в вентиляции",
      "🤭 Прыснет со смеху посреди суровой шпионской паузы",
      "👋 На автомате вежливо помашет скрытой камере рукой",
      "📶 Попросит у главного злодея пароль от гостевого Wi-Fi"
    ]
  },
  {
    "id": 2023,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "{name}ning maxfiy tashkilotdagi kodi qanday yangrardi?",
    "textRu": "Какой секретный позывной выдали бы {name} в разведке?",
    "optionsUz": [
      "⌚ «Agent O'n-Daqiqa-Deb-Ikki-Soat-Kechikuvchi»",
      "📸 «Hozir-Buni-Skrinshot-Qilib-Olay» operatsiyasi",
      "👀 «Xabarni-Tepadan-O'qib-Yo'qoluvchi» arvoh",
      "🧄 «Chorsu-Bozorining-Shafqatsiz-Savdolashuvchisi»"
    ],
    "optionsRu": [
      "⌚ «Агент Буду-Через-Десять-Минут-Уже-Два-Часа»",
      "📸 «Операция Подожди-Срочно-Сделаю-Скриншот»",
      "👀 «Призрак, читающий чаты только в шторке экрана»",
      "🧄 «Безжалостный стратег скидок на вечернем базаре»"
    ]
  },
  {
    "id": 2024,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "Guvohlarni himoyalash dasturi {name}ga qanday niqob berardi?",
    "textRu": "Какое прикрытие дали бы {name} в защите свидетелей?",
    "optionsUz": [
      "🪟 Har bir kirgan Cobaltni yozib boruvchi qo'shni xola",
      "🫖 «Choy hali damlanyapti» deguvchi o'ta jiddiy ofitsiant",
      "🚧 Yo'l ta'mirini qo'lini orqaga qilib kuzatuvchi kishi",
      "🔦 Ko'cha mushuklariga salom beruvchi tungi qorovul"
    ],
    "optionsRu": [
      "🪟 Бдительный сосед, знающий номера всех чужих машин",
      "🫖 Суровый официант с вечной фразой «чай настаивается»",
      "🚧 Загадочный зритель ремонта дорог с руками за спиной",
      "🔦 Ночной сторож, серьёзно кивающий дворовым котам"
    ]
  },
  {
    "id": 2025,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "Josuslik chamadoni ochilsa, {name}nikidan nima chiqadi?",
    "textRu": "Что окажется внутри шпионского кейса {name}?",
    "optionsUz": [
      "🔌 Uchta chigal sim va bitta ham ishlamaydigan boshcha",
      "🥟 Folgaga ehtiyotlab o'ralgan bitta zaxira sovuq somsa",
      "📓 Dushanbadan boshlanmay qolgan 19 ta buyuk reja daftari",
      "🧥 Ehtiyot shart qalin kofta, salfetka va bitta saqich"
    ],
    "optionsRu": [
      "🔌 Три запутанных кабеля и ноль рабочих блоков питания",
      "🥟 Тщательно завёрнутая в фольгу стратегическая самса",
      "📓 Блокнот с 19 великими планами строго с понедельника",
      "🧥 Запасная кофта, салфетки и мятая жвачка на удачу"
    ]
  },
  {
    "id": 2026,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "{name} tunda qora ko'zoynak taqsa, aslida nimani yashiryapti?",
    "textRu": "Что {name} скрывает, надев чёрные очки посреди ночи?",
    "optionsUz": [
      "🙈 2018-yilgi tanishini ko'rmaganga olib o'tib ketmoqchi",
      "📱 04:20 gacha sirli kommentlarni o'qib chiqqan ko'zlarini",
      "🥨 Stolda kim eng mazali yegulik olib kelganini skanerlar",
      "🎬 Nonga chiqib ham o'zini jangari kino qahramoni his qilar"
    ],
    "optionsRu": [
      "🙈 Попытку не узнать знакомого из далёкого 2018 года",
      "📱 Следы чтения ночных комментариев до 04:20 утра",
      "🥨 Тайное сканирование стола на самые вкусные закуски",
      "🎬 Киношный настрой во время великого похода за хлебом"
    ]
  },
  {
    "id": 2027,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "Mafiya {name}ni so'roq qilsa, 2 daqiqada nega qo'yib yuborar?",
    "textRu": "Почему мафия отпустит {name} через 2 минуты допроса?",
    "optionsUz": [
      "🧸 Oddiy savolga bog'cha davridan batafsil hikoya boshlar",
      "💡 Yerto'laning chirog'i va eski divanini tanqid qila boshlar",
      "🗣️ Qo'shnilarning mutlaqo keraksiz g'iybatini to'kib solar",
      "🍵 «Qo'lim yechilguncha achchiqroq ko'k choy bormi?» derdi"
    ],
    "optionsRu": [
      "🧸 Начнёт ответ на простой вопрос с истории из садика",
      "💡 Раскритикует освещение подвала и скрипучий стул",
      "🗣️ Выдаст три часа бесполезных сплетен про соседей",
      "🍵 Поинтересуется, полагается ли к допросу зелёный чай"
    ]
  },
  {
    "id": 2028,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "{name}ning telefonidagi «Ish» papkasida aslida nima bor?",
    "textRu": "Что на самом деле лежит у {name} в папке «Работа»?",
    "optionsUz": [
      "🤪 Do'stlarning stiker yasash uchun 412 ta g'alati surati",
      "👟 «Qachondir olaman» deb saqlangan kiyim skrinshotlari",
      "🌙 Tungi 02:00 da daho tuyulgan tushunarsiz qaydlar",
      "🍳 Biror marta ham pishirilmagan 88 ta mazali retsept"
    ],
    "optionsRu": [
      "🤪 412 кривых фото друзей, спасённых ради стикеров",
      "👟 Скриншоты кроссовок с вечной пометкой «как-нибудь»",
      "🌙 Ночные заметки из 02:00, звучавшие гениально во сне",
      "🍳 88 идеальных рецептов, которые никто не приготовил"
    ]
  },
  {
    "id": 2029,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "Maxfiy agent {name} bomba to'xtatsa, qaysi simni kesar?",
    "textRu": "Какой провод обрежет спецагент {name} при разминировании?",
    "optionsUz": [
      "🎨 Eng chiroyli ranglisini tanlab, dizaynga qaraydi",
      "▶️ 12 daqiqalik video darslik ochib, reklamasini kutadi",
      "🎙 «Bolalar, tez, qizilmi yo ko'k?» deb ovozli jo'natadi",
      "🤜 «Balki qotib qolar» deb korpusiga sekin urib ko'radi"
    ],
    "optionsRu": [
      "🎨 Выберет самый эстетичный цвет, чтобы по вайбу было",
      "▶️ Откроет длинный гайд и перепутает начало с рекламой",
      "🎙 Запишет кружок в чат: «Ребята, красный или синий?»",
      "🤜 Аккуратно постучит по корпусу — вдруг само отвиснет"
    ]
  },
  {
    "id": 2030,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "Qo'shni xola {name}ni nimada jiddiy shubha ostiga olgan?",
    "textRu": "В чём бдительная соседка всерьёз подозревает {name}?",
    "optionsUz": [
      "📦 Tunda yetkazma kelgani uchun «yashirin shtab ochgan» deb",
      "🕶 Taksining oynasi qora bo'lgani uchun «sirli boy» deb",
      "🛍 Har bir shildiragan paketda maxfiy asbob tashiydi deb",
      "💡 Yo'lakdagi chiroq nega pirpirashini faqat u biladi deb"
    ],
    "optionsRu": [
      "📦 В ночном клубе — ведь курьеры приезжают после полуночи",
      "🕶 В тайных миллионах из-за тонированных машин такси",
      "🛍 В перевозке приборов в каждом шуршащем пакете",
      "💡 В сговоре с мигающей лампочкой на третьем этаже"
    ]
  },
  {
    "id": 2031,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "{name} ikki hayot kechirsa, maxfiy tungi kasbi nima bo'lar?",
    "textRu": "Веди {name} двойную жизнь, кем бы он работал по ночам?",
    "optionsUz": [
      "🎧 Eski to'y qo'shiqlaridan remiks yasovchi sirli DJ",
      "📲 Yarim tunda noyob stiker almashuvchi mem kontrabandisti",
      "🥖 Mahalla novvoyxonalarini yashirin baholovchi munaqqid",
      "🕵 Oxirgi muzdek kolani kim ichganini topuvchi detektiv"
    ],
    "optionsRu": [
      "🎧 Подпольный диджей ремиксов на старые застольные хиты",
      "📲 Ночной дилер редких стикеров и архивных мемов",
      "🥖 Тайный критик всех окрестных тандыров и пекарен",
      "🕵 Детектив по поиску вора последней холодной колы"
    ]
  },
  {
    "id": 2032,
    "category": "double_life",
    "difficulty": "hard",
    "textUz": "Josuslar {name}ning telefonini ochib nimaga qotib qolar?",
    "textRu": "От чего шпионы зависнут, взломав телефон {name}?",
    "optionsUz": [
      "⏰ Ikki daqiqa oraliq bilan qo'yilgan 27 ta budilnikka",
      "📝 «Saqlanganlar»da o'zi bilan jiddiy tortishgan xatlariga",
      "🌐 84 ta ochiq sahifa ichidagi g'alati baqa maqolasiga",
      "🪫 1% quvvat bilan qirq daqiqa chidab turgan telefoniga"
    ],
    "optionsRu": [
      "⏰ От 27 будильников с злым шагом ровно в две минуты",
      "📝 От переписки в «Избранном», где он спорит сам с собой",
      "🌐 От 84 открытых вкладок со статьёй про редких лягушек",
      "🪫 От батареи, гордо держащей 1% уже сорок минут"
    ]
  },
  {
    "id": 2033,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "Yashirin bank seyfini ochishda {name}ning vazifasi qanday?",
    "textRu": "Какова роль {name} в дерзком ограблении века?",
    "optionsUz": [
      "🚨 Kerishaman deb tasodifan eng birinchi lazerga tegar",
      "🤝 Qorovul bilan gaplashib ketib, choy ichishga qolar",
      "🔑 Qochadigan oq Cobalt kalitini yukxonada qoldirar",
      "🫖 «Ruhiyat uchun» deb uchta termosda issiq choy tashir"
    ],
    "optionsRu": [
      "🚨 Заденет самый первый лазер, потому что потянулся",
      "🤝 Разболтается с охранником и поспорит о футболе",
      "🔑 Захлопнет ключи от машины побега прямо в багажнике",
      "🫖 Притащит три термоса горячего чая «для настроя»"
    ]
  },
  {
    "id": 2034,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "{name} yolg'on detektoriga ulansa, asbob qachon tutab ketar?",
    "textRu": "На какой фразе {name} детектор лжи пустит дым?",
    "optionsUz": [
      "📍 «Xavotir olma, ikki daqiqada burilishdan chiqaman»",
      "🌙 «Dushanbadan aniq soat 22:00 da uxlashga yotaman»",
      "🤐 «So'z beraman, bu gapingni hech kimga aytmayman»",
      "🍽 «Rostini aytsam, hozir umuman qornim och emas»"
    ],
    "optionsRu": [
      "📍 «Не переживай, через две минуты буду за углом»",
      "🌙 «С понедельника ложусь спать строго в 22:00»",
      "🤐 «Клянусь, твоя тайна дальше меня никуда не уйдёт»",
      "🍽 «Честно говоря, я сейчас вообще есть не хочу»"
    ]
  },
  {
    "id": 2035,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "Kuzatuv kamerasi {name}ni yolg'iz liftda qanday ushlagan?",
    "textRu": "За чем скрытая камера застукала {name} в пустом лифте?",
    "optionsUz": [
      "🏆 Ko'rinmas muxlislarga «Oskar» nutqini o'qib turganda",
      "💇 Sochini yetti marta to'g'rilab, eshikda qotib qolganda",
      "🕺 Ikki qavat orasida bitta g'alati raqs aylanishi qilganda",
      "🤨 Oynaga triller qahramonidek jiddiy qovog'ini solganda"
    ],
    "optionsRu": [
      "🏆 За беззвучной речью на вручении премии «Оскар»",
      "💇 Поправил причёску семь раз и резко стал серьёзным",
      "🕺 За одним странным победным движением между этажами",
      "🤨 За суровым киношным взглядом в зеркало с прищуром"
    ]
  },
  {
    "id": 2036,
    "category": "double_life",
    "difficulty": "hard",
    "textUz": "{name} soxta pasport qildirsa, ichiga qanday ism yozdirar?",
    "textRu": "Какое имя {name} впишет в свой фальшивый паспорт?",
    "optionsUz": [
      "🔄 O'z ismini shunchaki teskari o'qib yozib qo'yardi",
      "🥸 «Don Somsa» va o'ta jiddiy yasama mo'ylovli rasm",
      "😳 Chegaraga borganda soxta familiyasini unutib qo'yar",
      "🎮 Beixtiyor 2016-yilgi o'yin nikini aytib yuborardi"
    ],
    "optionsRu": [
      "🔄 Своё же имя, гениально написанное задом наперёд",
      "🥸 «Дон Самса» с максимально суровым фото в усах",
      "😳 Забудет выдуманную фамилию прямо у стойки контроля",
      "🎮 По привычке продиктует свой игровой ник из 2016-го"
    ]
  },
  {
    "id": 2037,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "Razvedka {name}ni dushman bazasini kuzatishga yuborsa nima bo'lar?",
    "textRu": "Что случится, отправь разведка {name} следить за базой?",
    "optionsUz": [
      "🃏 Dushman qorovullari bilan karta o'ynashga qo'shilib ketar",
      "🍲 Ratsiyada ularning oshxonasiga besh balldan baho berar",
      "🍂 Durbinini eng quruq qarsildoq barg ustiga tushirib yuborar",
      "📩 Shtabga: «Yaxshi bolalar ekan, urishmaymiz» deb yozar"
    ],
    "optionsRu": [
      "🃏 Присядет к вражеской охране раскинуть партию в карты",
      "🍲 Начнёт в рацию разбирать плюсы их столовой и меню",
      "🍂 Уронит бинокль ровно на самую громкую сухую ветку",
      "📩 Напишет штабу: «Ребята вроде душевные, отбой»"
    ]
  },
  {
    "id": 2038,
    "category": "double_life",
    "difficulty": "easy",
    "textUz": "{name} xabarga 3 soat javob yozmasa, maxfiy sababi nima?",
    "textRu": "Какова тайная причина, что {name} молчит в чате 3 часа?",
    "optionsUz": [
      "🧠 Xayolida allaqachon uzun va chiroyli javob berib bo'lgan",
      "🥷 «Parvoz rejimi»da kirib, xabarni izsiz o'qib chiqqan",
      "🧱 Devorga qarab 2014-yilgi noqulay gapini tahlil qilyapti",
      "⏳ «Darrov yozsam, bekorga o'xshayman» deb ataylab kutyapti"
    ],
    "optionsRu": [
      "🧠 Мысленно уже выдал длинный и блестящий ответ",
      "🥷 Зашёл как ниндзя в авиарежиме, прочёл и исчез",
      "🧱 Смотрит в стену, вспоминая неловкость из 2014 года",
      "⏳ Специально тянет паузу, чтобы казаться загадочнее"
    ]
  },
  {
    "id": 2039,
    "category": "double_life",
    "difficulty": "hard",
    "textUz": "Dunyo maxfiy kengashi {name}ni nega a'zolikka olmaydi?",
    "textRu": "Почему тайный мировой совет не берёт {name} к себе?",
    "optionsUz": [
      "💚 Maxfiy rejani adashib «Yaqin do'stlar»ga joylab qo'yar",
      "🕛 Yarim tungi yig'ilishni tushlikdan keyinga surdirardi",
      "🧥 Qora rido kiymayman, chang yopishib qoladi deb turardi",
      "😂 Qadimiy bashoratlardan darrov kulgili stiker yasardi"
    ],
    "optionsRu": [
      "💚 Случайно сольёт заговор в сторис «Близких друзей»",
      "🕛 Попросит перенести тайный саммит на после обеда",
      "🧥 Откажется от чёрного плаща — к нему липнут ворсинки",
      "😂 Переделает древний свиток в смешной мем для чата"
    ]
  },
  {
    "id": 2040,
    "category": "double_life",
    "difficulty": "medium",
    "textUz": "Shaxsiy FBR agenti {name}dan boshqa ish so'rab nima dedi?",
    "textRu": "С какой жалобой агент ФБР просит перевод от {name}?",
    "optionsUz": [
      "🍔 «Har tun ovqat buyurtmasini ko'rib o'zim och qoldim»",
      "😰 «Uning kechikkan ishlaridan hatto men asabiylashyapman»",
      "📱 «Kamera yarim kun faqat xira shift va qosh ko'rsatadi»",
      "👀 «Kameraga qarab „bilaman, qarayapsan“ deb shivirladi»"
    ],
    "optionsRu": [
      "🍔 «От его ночных выборов еды я сам уже проголодался»",
      "😰 «За его горящие дедлайны я переживаю сильнее него»",
      "📱 «Весь день на экране только потолок и сонный лоб»",
      "👀 «Он шепнул в камеру: „Я знаю, что ты смотришь“»"
    ]
  },
  {
    "id": 2041,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "O'zga sayyoraliklar {name}ni o'g'irlab, 1 soatda nega qaytarar?",
    "textRu": "Почему пришельцы вернут {name} через час после похищения?",
    "optionsUz": [
      "💇 «Nuringiz sochimni buzib yubordi» deb shikoyat qildi",
      "💸 Fazoviy kemaning narxi ustida qattiq savdolasha ketdi",
      "🏠 «Marsda kvartira ijarasi qancha?» deb boshni qotirdi",
      "🔌 Darrov issiq ko'k choy va zaryadka simini talab qildi"
    ],
    "optionsRu": [
      "💇 Пожаловался, что их луч испортил ему причёску",
      "💸 Начал всерьёз торговаться за цену самой тарелки",
      "🏠 Замучил вопросами, почём аренда жилья на Марсе",
      "🔌 С порога потребовал зелёный чай и кабель зарядки"
    ]
  },
  {
    "id": 2042,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "Uydagi arvoh {name} ustidan boshlig'iga qanday ariza yozar?",
    "textRu": "Какую жалобу призрак напишет на {name} своему начальству?",
    "optionsUz": [
      "🍽 «03:00 da idish shaqirlatdim, yuvib qo'y deb baqirdi»",
      "🎥 «Qo'rqish o'rniga xira video olib Reelsga joyladi»",
      "🌙 «Mening smenam tugaydi, u esa hali ham uxlamaydi»",
      "🍰 «O'zi yegan tortni uyalmay mening bo'ynimga qo'ydi»"
    ],
    "optionsRu": [
      "🍽 «Погремел посудой в 3 ночи — велели заодно помыть»",
      "🎥 «Вместо крика сняли меня на мутное видео в чат»",
      "🌙 «Не спит дольше, чем мне по закону можно пугать»",
      "🍰 «Съел торт сам и нагло свалил вину на привидение»"
    ]
  },
  {
    "id": 2043,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "NLO haydovchilari ilovada {name}ga nega 1 yulduz qo'yadi?",
    "textRu": "За что водители НЛО поставят {name} одну звезду в отзыве?",
    "optionsUz": [
      "☄️ «Asteroidlar orasidan qisqa yo'l ko'rsatib adashtirdi»",
      "🚪 «Fazoviy kema eshigini juda qattiq yopib tushib ketdi»",
      "🎵 «Salonda baland ovozda eski qo'shiqlarni qo'ydirdi»",
      "⏳ «Hovli tepasida o'n daqiqa bekor muallaq kuttirdi»"
    ],
    "optionsRu": [
      "☄️ «Уверял, что знает короткий путь через астероиды»",
      "🚪 «Слишком громко хлопнул люком новой тарелки»",
      "🎵 «Включил в гиперпространстве ностальгические хиты»",
      "⏳ «Десять минут заставил зависать над его двором»"
    ]
  },
  {
    "id": 2044,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "{name} arvohli eski uyga ko'chib kirsa, birinchi nima bo'lar?",
    "textRu": "Что случится, заедь {name} в старый дом с призраками?",
    "optionsUz": [
      "🧳 Arvohlar xonadagi tartibsizlikni ko'rib ko'chib ketar",
      "🎨 Qoraygan devorga qarab «ajoyib uslub ekan» deb maqtar",
      "💵 Chordoqdagi poltergeyst bilan ijarani teng bo'lishar",
      "🧹 Shiftga supurgi urib «sekinroq yuringlar!» deb baqirar"
    ],
    "optionsRu": [
      "🧳 Призраки молча соберут вещи из-за горы одежды",
      "🎨 Одобрит мрачные стены словами «атмосферный лофт»",
      "💵 Поделит коммуналку поровну с шумящим домовым",
      "🧹 Постучит шваброй в потолок: «Имейте совесть!»"
    ]
  },
  {
    "id": 2045,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "Tungi 03:17 da karavot tagidan ovoz chiqsa, {name} nima qilar?",
    "textRu": "Что сделает {name}, услышав голос из-под кровати в 03:17?",
    "optionsUz": [
      "🦶 Tashqaridagi bitta oyog'ini sehrli adyolga tiqib olar",
      "🎧 «Pastda ekansan, tushgan naushnigimni olib ber» derdi",
      "🍪 Xotirjam yarimta quruq pechenye uzatib do'stlashardi",
      "🔆 Ko'rinmas bo'lish uchun ekran yorug'ligini pasaytirardi"
    ],
    "optionsRu": [
      "🦶 Спрячет торчащую пятку под защитный край одеяла",
      "🎧 Крикнет: «Раз ты там, подай упавший наушник»",
      "🍪 Вежливо скинет вниз полпеченьки ради перемирия",
      "🔆 Убавит яркость экрана, чтобы стать невидимым"
    ]
  },
  {
    "id": 2046,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "Arvoh ovchisi {name} xonasiga kirib nimadan qochib ketar?",
    "textRu": "От чего охотник за призраками сбежит из комнаты {name}?",
    "optionsUz": [
      "🧥 Qorong'ida tirik odamga o'xshovchi stuldagi kiyim tog'i",
      "☕ Yo'qolgan chashkalar sabab chinqirib yuborgan radardan",
      "💻 O'tkir xo'rsinish deb o'ylangan eski noutbuk shamolidan",
      "🧦 Fizika qonuniga zid yolg'iz turgan bitta paypoqdan"
    ],
    "optionsRu": [
      "🧥 От горы вещей на стуле, похожей на силуэт гиганта",
      "☕ От прибора, сошедшего с ума возле старых кружек",
      "💻 От жуткого воя, который оказался кулером ноутбука",
      "🧦 От одинокого носка, бросившего вызов законам физики"
    ]
  },
  {
    "id": 2047,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "Agar {name} arvohga aylansa, do'stlarini qanday bezor qilar?",
    "textRu": "Став призраком, как {name} будет пакостить живым друзьям?",
    "optionsUz": [
      "🪫 Zaryadkani tunda sug'urib, telefonni 12% da qoldirar",
      "🔥 Yostiqlarni har yarim soatda issiq tarafiga ag'darar",
      "🩴 Ishdan oldin faqat chap tapochkani yashirib qo'yar",
      "💬 Sokin guruh chatida abadiy «yozmoqda...» deb turar"
    ],
    "optionsRu": [
      "🪫 Ночью вынимать зарядку ровно на отметке 12%",
      "🔥 Переворачивать подушки обратно на тёплую сторону",
      "🩴 Прятать перед выходом строго один левый тапок",
      "💬 Вечно держать статус «печатает...» в тихом чате"
    ]
  },
  {
    "id": 2048,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "O'rmonda sirli portal ochilsa, {name} ichiga nima deb kirar?",
    "textRu": "С какими словами {name} шагнёт в тайный портал в лесу?",
    "optionsUz": [
      "📹 «To'xta, chiroyli burchakdan kirishimni videoga ol»",
      "📶 «Tez aytinglar, u yoqda yaxshi internet tortadimi?»",
      "👟 «Besh daqiqa mo'ralayman, krossovkamga qarab tur»",
      "🥗 «Tekin shved stoli bo'lsa, meni kutib o'tirmanglar»"
    ],
    "optionsRu": [
      "📹 «Стой, сними мой вход с более киношного ракурса»",
      "📶 «Быстрый вопрос: там нормальная связь вообще есть?»",
      "👟 «Я только на пять минут гляну, подержи рюкзак»",
      "🥗 «Если там бесплатный шведский стол — не ждите»"
    ]
  },
  {
    "id": 2049,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "Vampir {name} xonasiga uchib kirib, nega darrov qaytib chiqar?",
    "textRu": "Почему вампир залетит в окно к {name} и тут же улетит?",
    "optionsUz": [
      "🍵 Qonining 80% i achchiq choy va kofein bo'lib chiqar",
      "🧄 Kechagi shaurmadagi sarimsoq sousi birinchi zarba berar",
      "🗑️ Og'ir chiqindi paketini pastga tushirib ber deb so'rar",
      "🦇 Ko'z tagidagi qorayishni ko'rib «ustoz!» deb ta'zim qilar"
    ],
    "optionsRu": [
      "🍵 Анализ покажет 80% крепкого чая и чистый кофеин",
      "🧄 Чесночный соус от вчерашней шаурмы собьёт с курса",
      "🗑️ Его сразу попросят прихватить вниз тяжёлый пакет",
      "🦇 Примет тёмные круги под глазами за старшего графа"
    ]
  },
  {
    "id": 2050,
    "category": "paranormal",
    "difficulty": "hard",
    "textUz": "Qadimiy mumiya uyg'onib {name}ni ko'rsa, birinchi nima so'rar?",
    "textRu": "Что первым спросит древняя мумия, встретив {name}?",
    "optionsUz": [
      "😴 «Mening ming yillik uyqu la'natim senga ham o'tdimi?»",
      "🛌 «Adyolga mendan ham mahkamroq qanday o'ralasan?»",
      "🪞 «To'g'risini ayt, uch ming yilda ham ko'rkammanmi?»",
      "🧻 «Nega qo'rqmay menga quruq salfetka uzatyapsan?»"
    ],
    "optionsRu": [
      "😴 «Моё древнее проклятие вечного сна задело и тебя?»",
      "🛌 «Как ты кутаешься в одеяло плотнее моих бинтов?»",
      "🪞 «Скажи честно, для трёх тысяч лет я ничего такой?»",
      "🧻 «Почему ты спокойно протягиваешь мне салфетку?»"
    ]
  },
  {
    "id": 2051,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "{name} vaqt mashinasini topsa, qaysi xatoni darrov tuzatar?",
    "textRu": "Найдя машину времени, какую ошибку исправит {name}?",
    "optionsUz": [
      "🍽 Ofitsiant «yoqimli ishtaha» desa «sizga ham» deganini",
      "🥟 Do'kon yopilishidan oldin uchta ortiqcha somsa olardi",
      "💬 Ikki yil kech kelgan daho javobni o'z vaqtida aytardi",
      "✂️ 2017-yilgi dahshatli soch turmagi rasmiga to'sqinlik qilar"
    ],
    "optionsRu": [
      "🍽 Отменит ответ «и вам приятного!» на слова курьера",
      "🥟 Успеет взять ещё три самсы до закрытия окошка",
      "💬 Вставит идеальную фразу, придуманную два года спустя",
      "✂️ Отговорит себя от роковой стрижки из 2017 года"
    ]
  },
  {
    "id": 2052,
    "category": "paranormal",
    "difficulty": "hard",
    "textUz": "Galaktika kengashi Yerni {name}ga qarab baholasa, xulosa nima?",
    "textRu": "Что решит Совет Галактики, изучив Землю лишь по {name}?",
    "optionsUz": [
      "🥐 «Faqat issiq pishiriq quvvati bilan yashovchi tinch tur»",
      "📞 «Telefon jiringlasa qotib qoluvchi nozik mavjudot»",
      "🛋 «Yorug' oynaga tikilib yotishning buyuk ustalari»",
      "🛸 «Tegmanglar — g'iybatlari kompyuterimizni qotirdi»"
    ],
    "optionsRu": [
      "🥐 «Мирный вид на топливе из хрустящей выпечки и чая»",
      "📞 «Пугливы: впадают в ступор от обычного звонка»",
      "🛋 «Мастера горизонтального созерцания светлых экранов»",
      "🛸 «Летим мимо — их слухи сломали наши дешифраторы»"
    ]
  },
  {
    "id": 2053,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "Folbin {name}ning kaftiga qarab nega ko'zoynagini yechib artar?",
    "textRu": "Почему гадалка снимет очки, взглянув на ладонь {name}?",
    "optionsUz": [
      "☕ «Pul chizig'ing har bitta shinam kafe oldida uzilyapti»",
      "🎸 «Bir haftada tashlab qo'yiladigan yetti xobbi ko'ryapman»",
      "🔑 «Kalitni ichkarida qoldirib yopish taqdiringda bor»",
      "🫖 «Qiziq, yurak chizig'ing naq choynak shaklida ekan»"
    ],
    "optionsRu": [
      "☕ «Линия бюджета резко обрывается возле каждой кофейни»",
      "🎸 «Вижу семь новых хобби, заброшенных через неделю»",
      "🔑 «Мощная судьба забывать ключи прямо внутри замка»",
      "🫖 «Странно, линия сердца точно повторяет форму чайника»"
    ]
  },
  {
    "id": 2054,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "{name} zombi apokalipsisining ilk kunida nimasi bilan mashhur bo'lar?",
    "textRu": "Чем {name} прославится в первый день зомби-апокалипсиса?",
    "optionsUz": [
      "😴 Butun vahimali shovqinni shirin uxlab o'tkazib yuborar",
      "☕ Choy ichmay chiqqani uchun zombilar uni o'ziniki der",
      "🔥 Omon qolish uchun birinchi bo'lib tandirni egallab olar",
      "👟 Yechilgan bog'ichiga qoqilib, beshta zombidan qutular"
    ],
    "optionsRu": [
      "😴 Спокойно проспит всю панику под плотным одеялом",
      "☕ Пройдёт мимо зомби до завтрака как полностью свой",
      "🔥 Первым делом укрепит ближайший горячий тандыр",
      "👟 Споткнётся о шнурок и чудом увернётся от всей толпы"
    ]
  },
  {
    "id": 2055,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "Oynadagi aksi bir kuni {name}ga ko'z qissa, nima javob qilar?",
    "textRu": "Что сделает {name}, если отражение в зеркале подмигнёт?",
    "optionsUz": [
      "😎 «Yomon zo'r chiqibman» deb mamnun ko'z qisib qo'yar",
      "💼 «Zo'r, demak ertaga o'rnimga sen borib kelasan!» der",
      "🥱 Esnab, «buni ertaga tushdan keyin o'ylayman» deb ketar",
      "👕 «Hozirgi kiyimim ustidan kulyaptimi?» deb shubhalanar"
    ],
    "optionsRu": [
      "😎 Подмигнёт в ответ: «Ох, да я сегодня просто огонь»",
      "💼 Обрадуется: «Отлично, завтра на дела идёшь ты!»",
      "🥱 Зевнёт и перенесёт этот кризис на завтрашний вечер",
      "👕 Встревожится: «Стоп, оно осудило мою футболку?»"
    ]
  },
  {
    "id": 2056,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "Parallel olamdagi {name} hozir aynan nima qilib o'tiribdi?",
    "textRu": "Чем прямо сейчас занят {name} из параллельной вселенной?",
    "optionsUz": [
      "🏃 05:30 da yugurib kelib, oddiy iliq suv ichib o'tiribdi",
      "⚡ Har bitta xabarga to'rt soniya ichida javob yozyapti",
      "🧺 Karavot ustida biror marta nam sochiq qoldirmagan",
      "🚀 Shaxsiy raketasi bor, ammo baribir kalitini izlayapti"
    ],
    "optionsRu": [
      "🏃 Пробежал в 05:30 и радостно пьёт стакан простой воды",
      "⚡ Отвечает на каждое сообщение ровно за четыре секунды",
      "🧺 Ни разу в жизни не оставил полотенце на кровати",
      "🚀 Купил личную ракету, но всё равно ищет от неё ключи"
    ]
  },
  {
    "id": 2057,
    "category": "paranormal",
    "difficulty": "hard",
    "textUz": "Sirli voqeada {name} qanday qilib asosiy guvohga aylanar?",
    "textRu": "Как {name} случайно станет главным свидетелем в мистике?",
    "optionsUz": [
      "🥨 02:40 da qarsildoq yegulik izlab ko'chaga chiqib qolgan",
      "🎧 Derazadan klip qahramonidek ma'yus qarab turgan edi",
      "🗺 To'qqiz yil borgan do'koniga ketayotib adashib qolgan",
      "🐈 Qochoq mushukni silayman deb marosim ichiga kirib qolgan"
    ],
    "optionsRu": [
      "🥨 Вышел в 02:40 на поиски чего-нибудь хрустящего",
      "🎧 Тоскливо смотрел в окно, будто в грустном клипе",
      "🗺 Заблудился по пути в магазин, куда ходит девять лет",
      "🐈 Забрёл в тайный круг, пытаясь погладить котёнка"
    ]
  },
  {
    "id": 2058,
    "category": "paranormal",
    "difficulty": "hard",
    "textUz": "Yetti boshli ajdarho {name}ni qo'riqlashdan nega bosh tortar?",
    "textRu": "Почему семиглавый дракон откажется охранять {name}?",
    "optionsUz": [
      "🔥 Shohona olovida sovib qolgan choyini isitaveradi",
      "🗣️ Yetti boshi ham uning g'iybatini talashib urishib qoldi",
      "🎀 Dumiga ataylab chiroyli tasma bog'lashni talab qilyapti",
      "🌬 «G'orda yelvizak bor, shamollayman» deb noliyveradi"
    ],
    "optionsRu": [
      "🔥 Заставляет древним пламенем греть остывший чай",
      "🗣️ Все семь голов рассорились, обсуждая его истории",
      "🎀 Требует аккуратно заплетать бантики на конце хвоста",
      "🌬 Без конца жалуется, что в пещере тянет сквозняком"
    ]
  },
  {
    "id": 2059,
    "category": "paranormal",
    "difficulty": "easy",
    "textUz": "Oyga birinchi tushgan {name} qanday tarixiy gap aytardi?",
    "textRu": "Какую историческую фразу скажет {name}, ступив на Луну?",
    "optionsUz": [
      "🔌 «Shoshmanglar — uyda dazmolni sug'urdimmi o'zi?!»",
      "🅿️ «Chang yo'q, tinch joy, mashina qo'yishga 10 dan 9»",
      "📸 «Tez rasmga ol, hozir kulgili uchib ketaman!»",
      "🚗 «Qiziq, qo'shnining oq Cobalti bu yerga ham sig'ardi»"
    ],
    "optionsRu": [
      "🔌 «Секундочку — а я точно выключил дома утюг?!»",
      "🅿️ «Тихо, свежо, парковка твёрдые девять из десяти»",
      "📸 «Фоткай скорее, пока я нелепо не уплыл вбок!»",
      "🚗 «Спорим, наш дворовый Cobalt и сюда бы влез?»"
    ]
  },
  {
    "id": 2060,
    "category": "paranormal",
    "difficulty": "medium",
    "textUz": "La'natlangan qo'g'irchoq tunda yursa, {name} uni nima qilar?",
    "textRu": "Что {name} сделает с проклятой куклой, ожившей ночью?",
    "optionsUz": [
      "🛌 Ertalabgacha qalin qishki ko'rpacha ostiga bostirib qo'yar",
      "🏷 Darrov «eski, juda faol qo'g'irchoq» deb sotuvga qo'yar",
      "🥤 «Yurgan ekansan, oshxonadan muzdek suv olib kel» der",
      "🤫 «Tushlikdan oldin g'ijirlasang, balkonga chiqasan» der"
    ],
    "optionsRu": [
      "🛌 Молча накроет толстым зимним пледом до рассвета",
      "🏷 Сразу выставит на продажу: «винтаж, очень активная»",
      "🥤 Попросит заодно принести холодной воды из кухни",
      "🤫 Строго запретит скрипеть полом раньше полудня"
    ]
  },
  {
    "id": 2061,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning xolodilnigi tungi 03:00 da tilga kirsa, nima derdi?",
    "textRu": "Что скажет холодильник {name}, заговорив ровно в 03:00?",
    "optionsUz": [
      "🍰 «Olti daqiqa oldin qarading — tort o'sib chiqmadi!»",
      "❄️ «Yop eshikni, sovuq havom bepul psixolog emas!»",
      "🍋 «Ma'yus yarimta limonni ol yo meni tinch qo'y!»",
      "💡 «Kichik chirog'im eng g'alati uyg'unliklarni ko'rgan»"
    ],
    "optionsRu": [
      "🍰 «Ты смотрел шесть минут назад — торт не вырос!»",
      "❄️ «Закрой дверцу, мой холод — не сеанс терапии!»",
      "🍋 «Или бери грустный пол-лимона, или дай поспать!»",
      "💡 «Моя лампочка видала твои худшие ночные бутерброды»"
    ]
  },
  {
    "id": 2062,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning yostig'i sirni aytsa, birinchi nimani fosh qilar?",
    "textRu": "Какой секрет подушка {name} сольёт самым первым?",
    "optionsUz": [
      "🗣️ «Tunlarning yarmi 2019-yilgi bahsni yutishga ketadi»",
      "❄️ «Afsonaviy salqin tomonni izlab 19 marta ag'daradi»",
      "🌅 «Har oqshom „ertaga vaqtli turaman“ deganini eslayman»",
      "🎭 «Uxlashdan oldin butun boshli serial monologi aytadi»"
    ],
    "optionsRu": [
      "🗣️ «Полночи мы заново побеждаем в споре 2019 года»",
      "❄️ «Крутит меня 19 раз в поисках прохладной стороны»",
      "🌅 «Помню каждую клятву завтра встать с рассветом»",
      "🎭 «Перед сном слушаю драматичный монолог на „Оскар“»"
    ]
  },
  {
    "id": 2063,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning xonasidagi oyna sudda qanday guvohlik berar?",
    "textRu": "Какие показания зеркало {name} дало бы в суде?",
    "optionsUz": [
      "😉 «Sochini oldirgach o'ziga qarab ko'z qisib qo'yadi»",
      "👕 «14 kiyim almashtirib, baribir eski qorasini kiyadi»",
      "🎤 «Tish yuvish o'rtasida soxta intervyu berib turadi»",
      "🐸 «Har kuni hech uyalmay baqacha aftini burishtiradi»"
    ],
    "optionsRu": [
      "😉 «Подмигивает себе после каждой удачной укладки»",
      "👕 «Примерил 14 образов, а ушёл в любимой чёрной майке»",
      "🎤 «Ставит чистку зубов на паузу ради выдуманных интервью»",
      "🐸 «Ежедневно строит рожи, о которых лучше молчать»"
    ]
  },
  {
    "id": 2064,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning budilnigi ish tashlasa, bosh talabi nima bo'lar?",
    "textRu": "Какое требование выдвинет будильник {name} на забастовке?",
    "optionsUz": [
      "⏰ «07:00, 07:02 va 07:04 qo'yishni bas qil — charchadim!»",
      "😤 «„Yana 5 daqiqa“ni to'qqiz marta bosish hurmatsizlik!»",
      "👋 «Dushanbani men o'ylab topmaganman, ekranimni urma!»",
      "🪧 «Yo bir marta tur, yo ertalabki smenamni o'chir!»"
    ],
    "optionsRu": [
      "⏰ «Хватит ставить 07:00, 07:02 и 07:04 — я не железный!»",
      "😤 «Откладывать меня девять раз — это прямое неуважение»",
      "👋 «Не бей по экрану, понедельник придумал не я!»",
      "🪧 «Или встаёшь с первого звонка, или я увольняюсь!»"
    ]
  },
  {
    "id": 2065,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning zaryadka simi gapira olsa, nima deb yig'lardi?",
    "textRu": "С какой мольбой заговорил бы кабель зарядки {name}?",
    "optionsUz": [
      "🥨 «Meni 47 gradusli yoga burchagida bukishni bas qil!»",
      "📚 «Ikki qalin kitob tagiga bostirsang, zo'rg'a ulanaman»",
      "🎮 «Quvvatga qo'yib o'ynama, nafas rostlashga qo'y!»",
      "🩹 «Ochiq simlarim faqat sof umid bilan tutashib turibdi»"
    ],
    "optionsRu": [
      "🥨 «Перестань сгибать меня под углом в 47 градусов!»",
      "📚 «Я заряжаю, только если прижать меня двумя книгами»",
      "🎮 «Не крути меня, листая ленту на самом краю кровати»",
      "🩹 «Мои провода держатся исключительно на честном слове»"
    ]
  },
  {
    "id": 2066,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning stuli kiyimlar tog'i ostidan nima deb baqiradi?",
    "textRu": "Что кричит стул {name} из-под огромной горы одежды?",
    "optionsUz": [
      "☀️ «O'tgan noyabrdan beri quyosh nurini ko'rganim yo'q!»",
      "🧥 «U kurtka na toza, na kir — taqdirini hal qil!»",
      "🪵 «Yana bitta qalin kofta qo'ysang, oyoqlarim taslim!»",
      "🛏 «Tog'ni karavotga ko'chir, mening smenam tugadi!»"
    ],
    "optionsRu": [
      "☀️ «Я не видел дневного света с прошлого ноября!»",
      "🧥 «Эта кофта ни чистая, ни грязная — отпусти её!»",
      "🪵 «Ещё одно худи, и мои деревянные ножки сдаются!»",
      "🛏 «Переложи гору обратно на кровать, моя смена всё!»"
    ]
  },
  {
    "id": 2067,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning tapochkalari qochib ketsa, qanday xat qoldirar?",
    "textRu": "Какую записку оставят тапки {name}, сбежав из дома?",
    "optionsUz": [
      "🗺 «Birimiz yo'lakda, birimiz balkonda yashashdan to'ydik»",
      "🥞 «Orqamizni quymoqdek bosib yurishing jonga tegdi»",
      "🪳 «Xavfli qo'ng'iz oviga bepul qurol qilib otma!»",
      "🚪 «Yumshoq gilamli qo'shni xonadonga ko'chib o'tdik»"
    ],
    "optionsRu": [
      "🗺 «Устали жить в разлуке: один в зале, другой у двери»",
      "🥞 «Ты стоптал наши задники плоскими, как блины»",
      "🪳 «Мы не подписывались летать в подозрительных жуков»",
      "🚪 «Уехали к соседу, где полы тёплые и без сюрпризов»"
    ]
  },
  {
    "id": 2068,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "Brauzerdagi 67 ta ochiq sahifa {name}ga yig'ilib nima der?",
    "textRu": "Что 67 открытых вкладок браузера хором скажут {name}?",
    "optionsUz": [
      "📰 «Tan ol, apreldagi maqolani hech qachon o'qimaysan»",
      "📍 «Uchtamiz aynan bitta manzilning takroriy xaritasimiz»",
      "🔊 «Bittamizdan sekin musiqa kelyapti — qani, topchi!»",
      "🏛 «Eng qari a'zomiz ikkita eski soch turmagingni eslaydi»"
    ],
    "optionsRu": [
      "📰 «Признай: ту апрельскую статью ты уже не дочитаешь»",
      "📍 «Трое из нас — вообще одна и та же карта маршрута»",
      "🔊 «Кто-то из нас тихо играет музыку — попробуй найди!»",
      "🏛 «Самая старая вкладка помнит твой прошлый телефон»"
    ]
  },
  {
    "id": 2069,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning hamyoni maoshdan 3 kun o'tib qanday nutq so'zlar?",
    "textRu": "Какую речь толкнёт кошелёк {name} через 3 дня после зарплаты?",
    "optionsUz": [
      "🏔 «Ichimdagi aks-sado tog' darasidan ham kuchli chiqyapti»",
      "☕ «O'sha uchta qimmat kofe rostdan ham zarurmidi?»",
      "🧾 «Qalin ko'rinish uchun 2019-yil cheklarini tutib turibman»",
      "🤐 «Kassada sekin och — ikkalamizni ham uyaltirma!»"
    ],
    "optionsRu": [
      "🏔 «Эхо внутри меня звучит громче, чем в горном ущелье»",
      "☕ «Те три красивых кофе правда были делом жизни?»",
      "🧾 «Держу старые чеки чисто чтобы казаться солиднее»",
      "🤐 «На кассе открывай потише — не позорь нас обоих!»"
    ]
  },
  {
    "id": 2070,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning tish cho'tkasi tunda stakan bilan nimani g'iybat qilar?",
    "textRu": "О чём зубная щётка {name} сплетничает ночью со стаканом?",
    "optionsUz": [
      "🚶 «Og'zi ko'pik holda yana uchta xonani aylanib chiqdi»",
      "🌴 «Tuklarim portlagan palmadek — meni pensiyaga chiqarsin!»",
      "💧 «Ba'zan aybsiz ko'rinish uchun shunchaki ho'llab qo'yadi»",
      "🎵 «Har tong aynan bitta qo'shiq ostida raqsga tushadi»"
    ],
    "optionsRu": [
      "🚶 «Снова обошёл с пеной во рту все три комнаты подряд»",
      "🌴 «Я похожа на взъерошенную пальму — пора на пенсию!»",
      "💧 «Разок просто намочил меня для честного вида утром»",
      "🎵 «Каждое утро мы чистимся строго под один и тот же хит»"
    ]
  },
  {
    "id": 2071,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning kiyim shkafi eshigi ochilishi bilan nima pichirlar?",
    "textRu": "Что шепчет шкаф {name}, едва приоткрыв дверцу?",
    "optionsUz": [
      "🙄 «„Kiyishga hech narsam yo'q“ deb xo'rsina ko'rma!»",
      "🏔 «Pastki futbolkani tortsang, ustingga ko'chki tushiraman»",
      "🖤 «To'rtta bir xil qora kofta senga jimgina qarab turibdi»",
      "🏷 «Sport kostyumingning yorlig'i ikki yildan beri tirik»"
    ],
    "optionsRu": [
      "🙄 «Только посмей вздохнуть „мне нечего надеть“!»",
      "🏔 «Выдернешь нижнюю майку — устрою тебе лавину»",
      "🖤 «Четыре одинаковых чёрных худи молча осуждают»",
      "🏷 «Бирка на спорткостюме отмечает уже второй юбилей»"
    ]
  },
  {
    "id": 2072,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning telefon batareyasi 5% da qanday vasiyat yozar?",
    "textRu": "Какое завещание пишет батарея {name} на последних 5%?",
    "optionsUz": [
      "🌅 «Quyosh botishini olishni bas qil — rozetkaga tiq!»",
      "🗿 «1% da ikki soat chidadim, menga haykal qo'yinglar!»",
      "☀️ «Hozir ekran yorug'ligini oshirish — ochiq xiyonat!»",
      "🔌 «Zaryadkaga ayt, oramiz atigi ikki metr edi...»"
    ],
    "optionsRu": [
      "🌅 «Хватит снимать закат — неси меня к розетке!»",
      "🗿 «Я выжила два часа на 1% — поставьте мне памятник»",
      "☀️ «Выкрутить яркость на максимум сейчас — предательство»",
      "🔌 «Передай кабелю: нас разделяли всего два метра...»"
    ]
  },
  {
    "id": 2073,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning adyoli qishki tongda qulog'iga nima shivirlar?",
    "textRu": "Что зимнее одеяло шепчет {name} ранним утром?",
    "optionsUz": [
      "🥶 «Qimirlamay yot — tashqari havo rasman dushman!»",
      "🤫 «Birinchi soatga bormasang ham dunyo to'xtab qolmaydi»",
      "☁️ «Qara, bu iliq pilla hozirgina mukammal qizidi»",
      "🚨 «Bitta oyog'ing chiqsa, barcha issiqlikni bekor qilaman»"
    ],
    "optionsRu": [
      "🥶 «Не вставай — воздух снаружи официально враждебен»",
      "🤫 «Весь мир подождёт, пропусти хотя бы первый час»",
      "☁️ «Чувствуешь, как идеально прогрелся этот кокон?»",
      "🚨 «Высунешь одну пятку — отменяю тёплую защиту»"
    ]
  },
  {
    "id": 2074,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning kir mashinasi yo'qolgan paypoqlar haqida nima der?",
    "textRu": "Что стиральная машина {name} скажет о пропавших носках?",
    "optionsUz": [
      "🧾 «Chap paypoqlar mening rasmiy solig'im — qoidani o'qi»",
      "🪙 «Ularni beshta tanga va bitta ho'l salfetkaga almashdim»",
      "🌀 «Ular hozir baraban ortidagi baxtli orolda yashayapti»",
      "⚖️ «O'n juft solding, yetti olding — savdolashish yo'q»"
    ],
    "optionsRu": [
      "🧾 «Левые носки — мой законный налог, читай инструкцию»",
      "🪙 «Обменяла их на три монетки и загадочный фантик»",
      "🌀 «Они счастливо переехали в тайное измерение барабана»",
      "⚖️ «Загрузил десять пар, вышло семь — без возврата»"
    ]
  },
  {
    "id": 2075,
    "category": "talking_objects",
    "difficulty": "easy",
    "textUz": "{name}ning eshik kaliti har ertalab nega yashirinib oladi?",
    "textRu": "Почему ключи {name} каждое утро прячутся перед выходом?",
    "optionsUz": [
      "💃 «O'nta cho'ntakni shapatilash raqsini tomosha qilaman»",
      "✋ «Aslida telefon ushlagan o'ng qo'lingda jim turibman»",
      "🏃 «Kechikkanda yugurib badantarbiya qilsin deb o'ylayman»",
      "🎭 «Aybsiz uydagilardan shubhalanishini ko'rish kulgili»"
    ],
    "optionsRu": [
      "💃 «Обожаю смотреть танец хлопанья по десяти карманам»",
      "✋ «Вообще-то я тихо лежу в твоей же правой руке»",
      "🏃 «Дарю утреннее кардио перед самым выходом из дома»",
      "🎭 «Смешно, как ты грозно подозреваешь всех домашних»"
    ]
  },
  {
    "id": 2076,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning naushnigi cho'ntakda qorong'ida nima bilan band?",
    "textRu": "Чем наушники {name} нарочно заняты в тёмном кармане?",
    "optionsUz": [
      "⚓ «Zulmatda eng murakkab dengiz tugunlarini mashq qilaman»",
      "🎧 «Ataylab chap qulog'imni balandroq chaladigan qilaman»",
      "🚪 «Har bir eshik tutqichiga keskin ilinib olishni rejalayman»",
      "🧾 «Eski chek va bitta tanga bilan mahkam quchoqlashaman»"
    ],
    "optionsRu": [
      "⚓ «В темноте вяжем секретные морские узлы на скорость»",
      "🎧 «Настраиваем одно ухо играть тише чисто из вредности»",
      "🚪 «Строим засаду, чтобы дёрнуть за дверную ручку»",
      "🧾 «Намертво обнимаемся с мятым чеком и скрепкой»"
    ]
  },
  {
    "id": 2077,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning shampuni hammomda unga qanday maslahat berardi?",
    "textRu": "Какой совет {name} дал бы его собственный шампунь?",
    "optionsUz": [
      "🙃 «Bo'sh idishimni teskari qo'yaverma — yangisini ol!»",
      "🚿 «To'rt marta suv qo'shish bilan meni ko'paytirolmaysan»",
      "🎙 «Dushdagi bahslaringga haqiqiy tomoshabin chaqirish kerak»",
      "🎶 «Naqoratda ovozing juda baland — qo'shnilar olqishlaydi»"
    ],
    "optionsRu": [
      "🙃 «Хватит ставить меня вверх дном — купи уже новый!»",
      "🚿 «Четвёртый раз доливать воду внутрь уже не смешно»",
      "🎙 «Твои споры под душем заслуживают живого зала»",
      "🎶 «На припеве ты жжёшь — соседи аплодируют трубой»"
    ]
  },
  {
    "id": 2078,
    "category": "talking_objects",
    "difficulty": "hard",
    "textUz": "{name}ning mikroto'lqini «PIP-PIP» deb aslida nima baqirar?",
    "textRu": "Что на самом деле орёт микроволновка {name} своим «ПИ-ПИ»?",
    "optionsUz": [
      "🌋 «Lagan yonar lava, oshning o'rtasi esa hali muz!»",
      "⏱ «Meni 0:01 da bomba o'chiruvchidek to'xtatishni bas qil!»",
      "🍵 «Unutib qo'ygan bitta choyni uch marta isitding!»",
      "📢 «Olib ketmasang, yarim tungacha chinqirib turaman!»"
    ],
    "optionsRu": [
      "🌋 «Тарелка — кипящая лава, а центр еды ещё из Арктики!»",
      "⏱ «Хватит тормозить меня на 0:01 как крутой сапёр!»",
      "🍵 «Ты греешь одну и ту же забытую кружку третий раз!»",
      "📢 «Забирай ужин, иначе буду пищать до полуночи!»"
    ]
  },
  {
    "id": 2079,
    "category": "talking_objects",
    "difficulty": "hard",
    "textUz": "{name}ning Wi-Fi routeri yonib-o'chib nimani signallaydi?",
    "textRu": "Что Wi-Fi роутер {name} мигает азбукой Морзе ночью?",
    "optionsUz": [
      "🔥 «Tiniq videoni pasaytir — qizib ketib tutayapman!»",
      "🔌 «Ha, o'n soniyaga o'chirib yoqsang, kayfiyatim ochiladi»",
      "📱 «Bitta odamga yettita ulangan qurilma ko'p emasmi?!»",
      "🎬 «Eng kulgili sahnada ataylab aylantirib qotiraman!»"
    ],
    "optionsRu": [
      "🔥 «Сбавь качество видео — мой корпус уже как утюг!»",
      "🔌 «Да, выдернуть меня на десять секунд реально лечит»",
      "📱 «Семь активных устройств на одного человека — серьёзно?»",
      "🎬 «Обожаю замирать кружочком ровно на смешном кадре!»"
    ]
  },
  {
    "id": 2080,
    "category": "talking_objects",
    "difficulty": "medium",
    "textUz": "{name}ning eski daftari ochilsa, birinchi beti nimadan kular?",
    "textRu": "Над чем рассмеётся старая тетрадь {name} с первой страницы?",
    "optionsUz": [
      "✨ «1-bet: Yangi hayot! 2–96-betlar: mutlaqo oppoq qog'oz»",
      "✍️ «Chiroyli husnixat bilan boshlanib, shifokor yozuvi bitgan»",
      "🔐 «O'zi ham tushunib bo'lmaydigan sirli eski parollar»",
      "🌀 «O'ta jiddiy majlisda chizilgan g'alati naqsh va kublar»"
    ],
    "optionsRu": [
      "✨ «Лист 1: Новая жизнь! Листы 2–96: нетронутая пустота»",
      "✍️ «Парадный заголовок в начале и каракули через строку»",
      "🔐 «Тайные пароли, которые уже никто на Земле не поймёт»",
      "🌀 «Странные узоры, нарисованные на очень важных парах»"
    ]
  },
  {
    "id": 2081,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "Kinoyali jin {name}ning tilagini qanday buzib bajarar?",
    "textRu": "Как ехидный джинн испортит самое доброе желание {name}?",
    "optionsUz": [
      "🪙 «Boy bo'lay» desa — bir yuk mashina mayda tanga to'kar",
      "🚗 «Tinmay sayohat» desa — abadiy shahar tirbandligiga solar",
      "💨 «Tez ozay» desa — eng avval hamyoni yengillashib qolar",
      "🏝 «Abadiy ta'til» desa — rozetkasiz va internetsiz berar"
    ],
    "optionsRu": [
      "🪙 «Хочу миллион» — высыплет горой тяжёлых монеток",
      "🚗 «Постоянно в дороге» — закроет в вечной городской пробке",
      "💨 «Быстро похудеть» — первым сдуется его кошелёк",
      "🏝 «Вечный отпуск» — выдаст без сети и единой розетки"
    ]
  },
  {
    "id": 2082,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "{name} ko'rinmaslik mantiyasini topsa, birinchi nima qilar?",
    "textRu": "Надев плащ-невидимку, что {name} сделает первым делом?",
    "optionsUz": [
      "🛒 Do'konda sergap tanishlarining yonidan sekin o'tib ketar",
      "🍽 Begona stollar nima buyurtma qilganini yaqindan ko'rar",
      "👆 Do'stining narigi yelkasiga turtib, tomosha qilib kular",
      "🥟 Mehmonlar o'tirganda oshxonadan sokin somsa olib chiqar"
    ],
    "optionsRu": [
      "🛒 Бесшумно проскользнёт мимо болтливых знакомых",
      "🍽 Проверит вплотную, что вкусного заказал соседний стол",
      "👆 Постучит друга по дальнему плечу ради чистого хаоса",
      "🥟 Незаметно унесёт самсу из кухни прямо при гостях"
    ]
  },
  {
    "id": 2083,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "{name}ga nuqsonli superkuch berilsa, qaysi biri mos tushar?",
    "textRu": "Какая сломанная суперсила идеально подойдёт {name}?",
    "optionsUz": [
      "🎶 Ko'rinmas bo'ladi, lekin faqat baland xirgoyi qilganda",
      "⚡ Teleport qiladi, ammo masofa atigi ikki metr bilan chekli",
      "🍕 Fikr o'qiydi, faqat odamlar nimani yegisi kelganini",
      "🏃 Yorug'lik tezligida yuguradi — faqat tekin degustatsiyaga"
    ],
    "optionsRu": [
      "🎶 Становится невидимым, но только пока громко напевает",
      "⚡ Телепортируется куда угодно в пределах двух метров",
      "🍕 Читает мысли, но слышит только мечты про ужин",
      "🏃 Бегает быстрее света — строго к бесплатной дегустации"
    ]
  },
  {
    "id": 2084,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "{name} haqiqat damlamasini ichsa, darrov nimani tan olar?",
    "textRu": "В чём {name} сразу признается, выпив зелье правды?",
    "optionsUz": [
      "🔇 «Ha, katta guruh chatini ikki yil oldin ovozsiz qilganman»",
      "🙂 «Ko'pincha eshitmasam ham „to'g'ri“ deb bosh irg'ayman»",
      "🧱 «Bandman degandim, aslida shiftga tikilib yotgandim»",
      "🖊 «Sevimli ruchkamni kim qaytarib bermaganini hali eslayman»"
    ],
    "optionsRu": [
      "🔇 «Да, наш общий чат у меня на беззвучке уже два года»",
      "🙂 «Половину времени я киваю, вообще не расслышав слова»",
      "🧱 «Сказал, что занят — на деле два часа смотрел в потолок»",
      "🖊 «Я до сих пор помню, кто не вернул мою лучшую ручку»"
    ]
  },
  {
    "id": 2085,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Sehrli do'konda {name} birinchi qaysi buyumni so'rardi?",
    "textRu": "Какой артефакт {name} первым попросит в лавке магии?",
    "optionsUz": [
      "🫖 Ko'k choyi hech qachon sovib qolmaydigan sirli choynak",
      "💍 Noqulay xabarni vaqt ortiga qaytarib o'chiruvchi uzuk",
      "🪙 Har safar aniq yo'lkira chiqarib beruvchi cheksiz cho'ntak",
      "💊 O'n daqiqada sakkiz soatlik uyqu beruvchi sehrli konfet"
    ],
    "optionsRu": [
      "🫖 Чайник, в котором зелёный чай вообще не остывает",
      "💍 Кольцо перемотки ровно на минуту до неловкой фразы",
      "🪙 Карман, всегда выдающий точную сумму без сдачи",
      "💊 Конфету, дающую восемь часов сна за десять минут"
    ]
  },
  {
    "id": 2086,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "Xogvarts shlyapasi {name}ning boshiga qo'nishi bilan nima der?",
    "textRu": "Что скажет Распределяющая шляпа на голове у {name}?",
    "optionsUz": [
      "🥱 «Hm... buyuk orzular ko'p, ammo tongga nafrat kuchli»",
      "🍗 «Hoziroq oshxonaga eng yaqin fakultetga yuborilsin!»",
      "🎵 «Shoshma, miyangda nega bitta kulgili kuy aylanyapti?»",
      "🦉 «Hamma ishni yarim tunga surish bo'yicha nodir iste'dod!»"
    ],
    "optionsRu": [
      "🥱 «Хм... амбиций море, но лютая вражда с будильником»",
      "🍗 «Срочно на факультет, который ближе всех к столовой!»",
      "🎵 «Погоди, почему в твоей голове крутится песня из мема?»",
      "🦉 «Редкий дар откладывать подвиги строго на полночь!»"
    ]
  },
  {
    "id": 2087,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Jahldor sehrgar {name}ga qanday kulgili la'nat tashlagan?",
    "textRu": "Какое нелепое проклятие вредный маг наложил на {name}?",
    "optionsUz": [
      "🔌 USB simi faqat uchinchi aylantirishda to'g'ri ulanadi",
      "🛒 Qaysi kassa navbatiga tursa, o'sha qator muzlab qoladi",
      "💡 Eng zo'r hazil hamma ketgandan keyingina esiga tushadi",
      "🍜 Faqat to'la issiq sho'rva ko'targanda aksirib yuboradi"
    ],
    "optionsRu": [
      "🔌 Кабель USB вставляется строго с третьей попытки",
      "🛒 Выбранная очередь на кассе тут же намертво замирает",
      "💡 Гениальная шутка приходит ровно после прощания гостей",
      "🍜 Нападает чих, только когда в руках полный горячий суп"
    ]
  },
  {
    "id": 2088,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "{name} sehrli tayoqcha topsa, qaysi afsunni o'ylab topar?",
    "textRu": "Какое заклинание {name} изобретёт с волшебной палочкой?",
    "optionsUz": [
      "🔋 «Zaryadkus To'lus!» — divandan bir santimetr qo'zg'almay",
      "🥟 «Somsus Issiqus!» — to'g'ri tirsagi yonida paydo bo'lsin",
      "📺 «Pultus Uchus!» — cho'zilib olishga erinilganda darrov",
      "🔇 «Qo'shnius Jimus!» — yakshanba tonggi parma tovushiga"
    ],
    "optionsRu": [
      "🔋 «Зарядкус Полнус!» — не вставая с любимого дивана",
      "🥟 «Самсус Горячус!» — прямо на блюдечко под локоть",
      "📺 «Пультус Прилетус!» — когда тянуться целых полметра",
      "🔇 «Соседус Тишинус!» — против дрели в раннее утро"
    ]
  },
  {
    "id": 2089,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Sehrli oyna {name}ning eng noyob iste'dodini qanday atardi?",
    "textRu": "Что волшебное зеркало назовёт главным даром {name}?",
    "optionsUz": [
      "👑 «O'tirishdan sezdirmay ketib qolishning mutlaq qiroli»",
      "🔦 «Zulmatli oshxonada shirinlik topishning buyuk ustasi»",
      "📱 «„Bitta video ko'raman“ deb tong ottirish afsonasi»",
      "🧳 «Bir kunlik safarga uchta sumka joylash qahramoni»"
    ],
    "optionsRu": [
      "👑 «Бессменный чемпион по тихому исчезновению с тусовки»",
      "🔦 «Мастер поиска вкусняшек на абсолютно тёмной кухне»",
      "📱 «Легенда фразы „гляну один ролик“ до самого рассвета»",
      "🧳 «Герой сборов трёх чемоданов на одну-единственную ночь»"
    ]
  },
  {
    "id": 2090,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "{name} vaqtni 10 soniyaga to'xtata olsa, nimaga sarflardi?",
    "textRu": "На что {name} потратит умение ставить время на паузу?",
    "optionsUz": [
      "☕ Ag'darilgan issiq chashkani havoda chaqqon ushlab qolar",
      "❄️ Konditsioner eng zo'r uradigan joyga sekin o'tib olar",
      "🥐 Og'zi chetidagi ushoqni hech kim ko'rmay artib tashlar",
      "🎭 Suhbat o'rtasida haddan ortiq dramatik poza olib turar"
    ],
    "optionsRu": [
      "☕ Ловко поймает на лету дрогнувшую кружку с чаем",
      "❄️ Тихо пересядет на лучшее место под кондиционером",
      "🥐 Сотрёт предательскую крошку, пока никто не заметил",
      "🎭 Встанет в нелепо величественную позу посреди спора"
    ]
  },
  {
    "id": 2091,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Sehrli gilam {name} o'tirganda nega yerdan ko'tarilolmaydi?",
    "textRu": "Почему ковёр-самолёт откажется взлетать с {name}?",
    "optionsUz": [
      "🎒 «Ehtiyot shart» olingan uchta og'ir ryukzak bosib ketgan",
      "👟 Chang bosgan krossovkasini yechmaguncha uchmayman deydi",
      "🚦 Tor ko'chalarda keskin burilaverishdan boshi aylanadi",
      "🛏 Uchish o'rniga o'zini sekin yumshoq karavotga tashlaydi"
    ],
    "optionsRu": [
      "🎒 Перегружен тремя рюкзаками с пометкой «на всякий»",
      "👟 Принципиально не взлетит, пока не снимут кроссовки",
      "🚦 Укачало от резких разворотов между узкими дворами",
      "🛏 Вместо полёта сам упрямо свернётся у мягкой кровати"
    ]
  },
  {
    "id": 2092,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "{name} chiroq ichidagi jin bo'lsa, oldindan qanday shart qo'yar?",
    "textRu": "Какое условие поставит {name}, оказавшись джинном в лампе?",
    "optionsUz": [
      "🕚 «11:00 dan oldin chiroqni ishqalama — favqulodda ham!»",
      "🍲 «Tezroq tila, ichkarida issiq sho'rvam sovib qolyapti»",
      "😂 «Uchala tilaging ham rostdan kulgili bo'lishi shart»",
      "💸 «Pul so'rama, hatto chirog'imning ham ijarasi baland»"
    ],
    "optionsRu": [
      "🕚 «Раньше 11 утра лампу не тереть — даже по срочному!»",
      "🍲 «Загадывай быстрее, у меня внутри суп остывает»",
      "😂 «Все три желания обязаны быть по-настоящему смешными»",
      "💸 «Денег не проси — я сам за аренду лампы плачу»"
    ]
  },
  {
    "id": 2093,
    "category": "cursed_magic",
    "difficulty": "hard",
    "textUz": "Midas kuchining {name} versiyasi narsalarni nimaga aylantirar?",
    "textRu": "Во что версия дара Мидаса у {name} превращает всё вокруг?",
    "optionsUz": [
      "📎 Har bir ozoda stol bir daqiqada ijodiy tartibsizlik bo'lar",
      "⏳ Har bitta «5 daqiqalik gap» uch soatlik suhbatga cho'zilar",
      "🤳 Har bir jiddiy selfi darrov oltin stiker memga aylanar",
      "📅 Har bir yorqin reja sekin «ertaga ko'ramiz»ga eriydi"
    ],
    "optionsRu": [
      "📎 Любой чистый стол за минуту обретает творческий хаос",
      "⏳ Каждый «разговор на минутку» растёт до трёх часов",
      "🤳 Любое суровое селфи превращается в золотой стикер",
      "📅 Каждый блестящий план тает в «давай лучше завтра»"
    ]
  },
  {
    "id": 2094,
    "category": "cursed_magic",
    "difficulty": "hard",
    "textUz": "Qadimiy jodugar damlama uchun {name}dan qaysi noyob narsani so'rar?",
    "textRu": "Какой редкий ингредиент ведьма попросит у {name} для зелья?",
    "optionsUz": [
      "💧 Dushanba tongidagi haqiqiy quvvatdan atigi bir tomchi",
      "📸 Telefonida besh yil saqlangan muqaddas eski skrinshot",
      "🌪 Unutilgan kursi tagidan yig'ilgan eng noyob chang",
      "⏱ «Roppa-rosa vaqtida boraman» degan haqiqiy qasam"
    ],
    "optionsRu": [
      "💧 Ровно одну каплю искренней бодрости утром понедельника",
      "📸 Древний скриншот старше пяти лет из глубин галереи",
      "🌪 Редчайшую пыльцу из-под забытого угла дивана",
      "⏱ Настоящую клятву прийти на встречу ровно минута в минуту"
    ]
  },
  {
    "id": 2095,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "Sehrli uzuk bitta buyumni tiriltirsa, {name} nimani tanlar?",
    "textRu": "Какую одну вещь {name} оживит с помощью кольца магии?",
    "optionsUz": [
      "🧹 Supurgini — uyni o'zi xursand bo'lib tozalab yursin",
      "🫖 Choynakni — qaynaboq yoningga chopib choy quyib bersin",
      "📺 Pultni — «men divan orasidaman!» deb o'zi baqirsin",
      "🧊 Xolodilnikni — tunda karavot yoniga sekin yurib kelsin"
    ],
    "optionsRu": [
      "🧹 Веник — чтобы сам радостно наводил порядок по утрам",
      "🫖 Чайник — чтобы сам прибегал с кипятком к сериалу",
      "📺 Пульт — чтобы кричал: «Эй, я провалился за подушку!»",
      "🧊 Холодильник — чтобы сам подъезжал к кровати ночью"
    ]
  },
  {
    "id": 2096,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Afsonaviy qilichni toshdan sug'urolmagan {name} nima bahona qilar?",
    "textRu": "Как {name} оправдается, не вытащив меч из камня?",
    "optionsUz": [
      "🧱 «Bu zavoddan yomon yelimlanib qotib qolgan ekan»",
      "🧥 «Baribir og'ir, mening qulay koftamga tushmasdi»",
      "💪 «Shunchaki keyingi qahramonga bo'shatib tayyorlab qo'ydim»",
      "🚚 «Tosh bilan olishguncha yuk mashina chaqirgan oson»"
    ],
    "optionsRu": [
      "🧱 «Да тут явно брак — намертво залили клеем с завода»",
      "🧥 «Всё равно тяжёлый и не подходит к моей куртке»",
      "💪 «Я его специально расшатал для следующего героя»",
      "🚚 «Зачем рвать спину, если проще увезти вместе с камнем»"
    ]
  },
  {
    "id": 2097,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Sehrli qum soati {name}ga 1 soat bonus bersa, nima qilar?",
    "textRu": "На что {name} потратит лишний час из волшебных часов?",
    "optionsUz": [
      "🤔 58 daqiqasini bu soatni nimaga sarflashni o'ylab o'tkazar",
      "⏰ Vijdon qiynalmay olti marta qo'shimcha budilnik surar",
      "📲 Telefon ilovalarini g'alati rang tartibida qayta terar",
      "🌉 «Ko'priklar qanday bo'yaladi?» degan videoga sho'ng'ir"
    ],
    "optionsRu": [
      "🤔 58 минут будет решать, куда с пользой деть этот час",
      "⏰ Шесть раз переставит будильник без капли угрызений",
      "📲 Разложит иконки на экране по загадочной логике цветов",
      "🌉 Уйдёт в ролик о том, как красят огромные мосты"
    ]
  },
  {
    "id": 2098,
    "category": "cursed_magic",
    "difficulty": "hard",
    "textUz": "Qadimiy kitobda {name} haqida qanday sirli bashorat yozilgan?",
    "textRu": "Какое древнее пророчество хранит свиток о судьбе {name}?",
    "optionsUz": [
      "🥟 «Eng oxiri kelur, ammo eng issiq somsani olib kelur»",
      "💬 «O'n daqiqa tinmay yozib, bitta stiker otuvchidan qo'rq»",
      "⏭ «Tanlangan zot kirish titrini chaqmoqdek o'tkazib yuborar»",
      "🧣 «Taqdir pichirlar: yupqa kiyinma, kechqurun salqin tushar»"
    ],
    "optionsRu": [
      "🥟 «Явится последним, но принесёт самую тёплую выпечку»",
      "💬 «Трепещите пред тем, кто пишет десять минут ради смайла»",
      "⏭ «Избранный жмёт кнопку пропуска заставки быстрее молнии»",
      "🧣 «Судьба велит: возьми кофту, к вечеру похолодает»"
    ]
  },
  {
    "id": 2099,
    "category": "cursed_magic",
    "difficulty": "medium",
    "textUz": "Sehrgar {name}ni adashib buyumga aylantirsa, nima bo'lib qolar?",
    "textRu": "В какой предмет маг случайно превратит {name} по ошибке?",
    "optionsUz": [
      "🛋 Divanning eng zo'r burchagini talab qiluvchi yumshoq yostiq",
      "🫖 Qiziq xabarda baland hushtak chaluvchi mis choynak",
      "🪫 Yarim quvvat bilan qaysarlarcha miltillovchi fonarcha",
      "🌃 Faqat yarim tundan keyin jonlanuvchi iliq neon chiroq"
    ],
    "optionsRu": [
      "🛋 Бархатную подушку, требующую лучший угол дивана",
      "🫖 Винтажный чайник, громко свистящий от свежих новостей",
      "🪫 Упрямый фонарик, вечно мигающий на последних силах",
      "🌃 Уютную неоновую вывеску, загорающуюся только к ночи"
    ]
  },
  {
    "id": 2100,
    "category": "cursed_magic",
    "difficulty": "easy",
    "textUz": "Hech qanday sehrga teng kelmaydigan {name}ning haqiqiy kuchi?",
    "textRu": "Какая настоящая магия {name} сильнее любого заклинания?",
    "optionsUz": [
      "😂 Eng noqulay jimlikni bir gap bilan kulgiga aylantirish",
      "📍 Notanish mahalladan ham eng zo'r tamaddixonani topish",
      "💨 Idish yuvilishi aytilganda havoga singib g'oyib bo'lish",
      "✨ Besh daqiqalik ishni butun umrlik qiziq hikoya qilish"
    ],
    "optionsRu": [
      "😂 Одним словом превращать неловкую тишину в хохот",
      "📍 Чутьём находить лучшую еду в любом незнакомом районе",
      "💨 Красиво растворяться в воздухе при виде горы посуды",
      "✨ Превращать поход на пять минут в легенду на годы"
    ]
  },
  {
    "id": 2101,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "{name} qaysi mayda voqeadan keyin butunlay yovuz dahoga aylangan?",
    "textRu": "После какой мелочи {name} окончательно переходит на тёмную сторону?",
    "optionsUz": [
      "🥟 So'nggi qarsildoq somsani ko'z oldida yeb qo'yishdi",
      "👀 4 daqiqa yozib, faqat bitta nuqta jo'natishdi",
      "🥛 Xolodilnikdagi ismli qatig'i sirli g'oyib bo'ldi",
      "⏰ Eng zo'r tushning cho'qqisida budilnik jiringladi"
    ],
    "optionsRu": [
      "🥟 Прямо на глазах забрали последнюю хрустящую самсу",
      "👀 Печатали 4 минуты, а в ответ прислали сухую точку",
      "🥛 Из холодильника загадочно пропал подписанный йогурт",
      "⏰ Будильник прозвенел ровно за секунду до финала сна"
    ]
  },
  {
    "id": 2102,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "Galaktikani egallagach, {name} chiqaradigan birinchi g'alati farmon?",
    "textRu": "Какой нелепый указ {name} издаст сразу после захвата галактики?",
    "optionsUz": [
      "🎙️ 3 daqiqalik ovozli xabarlarni kosmosda taqiqlash",
      "📅 Dushanbani soat 14:00 dan keyin boshlash tartibi",
      "👟 O'zga sayyoraliklar shlyuzda oyoq kiyimini yechsin",
      "🫖 Har lazer jangidan oldin issiq ko'k choy damlansin"
    ],
    "optionsRu": [
      "🎙️ Запретить голосовые длиннее трёх минут во Вселенной",
      "📅 Официально перенести старт понедельника на 14:00",
      "👟 Обязать пришельцев снимать обувь у входного шлюза",
      "🫖 Перед каждой лазерной битвой подавать горячий чай"
    ]
  },
  {
    "id": 2103,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "{name} qurgan vulqon ichidagi maxfiy qasrning kulgili kamchiligi?",
    "textRu": "Какой нелепый просчёт всплывёт в логове {name} внутри вулкана?",
    "optionsUz": [
      "📶 Wi-Fi faqat qaynoq lava yoqasida ikki tayoqcha tutadi",
      "🧥 Baxmal yopqichi aylanma eshikka har safar qisilaveradi",
      "🔌 Lazer zambarak va telefonga atigi bitta rozetka bor",
      "💡 Qasr chirog'i yovuz monolog o'rtasida o'chib qoladi"
    ],
    "optionsRu": [
      "📶 Wi-Fi ловит лишь на самом краю кипящей лавы",
      "🧥 Грозный плащ вечно застревает в крутящейся двери",
      "🔌 На суперлазер и зарядку телефона одна розетка",
      "💡 Датчик движения гасит свет посреди грозной речи"
    ]
  },
  {
    "id": 2104,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "{name} ochgan kapyushonli maxfiy ordenga kirish sinovi qanday?",
    "textRu": "Какое испытание нужно пройти, чтобы попасть в тайный орден {name}?",
    "optionsUz": [
      "🧊 Xabarni o'qib, kiprik qoqmay javob yozmay turish",
      "🚪 Xolodilnikni uch bor ochib, talabni pasaytirish",
      "🔥 Qaynoq somsani puflamasdan jiddiy yuzda tishlash",
      "📱 Uchrashuvni 18:59 da nafis bahona bilan qoldirish"
    ],
    "optionsRu": [
      "🧊 Прочитать сообщение и хладнокровно не ответить",
      "🚪 Трижды открыть холодильник, снижая планку мечты",
      "🔥 Надкусить кипящую самсу, даже не моргнув глазом",
      "📱 Изящно отменить планы на вечер ровно в 18:59"
    ]
  },
  {
    "id": 2105,
    "category": "villain",
    "difficulty": "hard",
    "textUz": "{name} boshchiligidagi sirli klub har juma nimaga sham yoqadi?",
    "textRu": "Чему тайное общество {name} зажигает свечи каждую пятницу?",
    "optionsUz": [
      "🔋 Faqat 47 gradus egilganda ishlaydigan eski kabelga",
      "🍛 Sovib qolsa ham oltin kabi yarqiragan tungi oshga",
      "🗓️ Hamma «ertadan boshlayman» degan afsonaviy dushanbaga",
      "📸 Birovning 2019-yilgi imlo xatosi tushgan skrinshotga"
    ],
    "optionsRu": [
      "🔋 Кабелю, который заряжает лишь под углом 47 градусов",
      "🍛 Легендарной тарелке вчерашнего ночного плова",
      "🗓️ Мифическому понедельнику, когда все начнут бегать",
      "📸 Скриншоту нелепой опечатки соперника из 2019 года"
    ]
  },
  {
    "id": 2106,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "Qahramonlar oldida yovuz nutq so'zlayotib, {name} nega jim bo'ldi?",
    "textRu": "Почему {name} внезапно прервёт злодейский монолог перед героями?",
    "optionsUz": [
      "🫖 Oshxonada choynak hushtak chalib yordamga chaqirdi",
      "📦 Telefonga «kuryer eshik yonida» degan xabar keldi",
      "🧠 Eng dahshatli so'zni unutib, qo'l bilan tushuntirdi",
      "🐱 Boshqaruv ekranida kulgili mushuk videosi ochildi"
    ],
    "optionsRu": [
      "🫖 На кухне отчаянно засвистел забытый чайник",
      "📦 Пришло уведомление: «Курьер уже ждёт у входа»",
      "🧠 Вылетело самое грозное слово, пришлось махать руками",
      "🐱 На главном пульте внезапно всплыл смешной кот"
    ]
  },
  {
    "id": 2107,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "{name} Yerga qaratgan eng makkor kosmik qurilma nima qiladi?",
    "textRu": "Что делает главное коварное устройство {name} на орбите?",
    "optionsUz": [
      "🪫 Hammaning telefon zaryadini birdan 1% ga tushiradi",
      "🧦 Har uydan bittadan paypoqni boshqa olamga yutadi",
      "🔊 Eski noqulay ovozli xabarlarni karnayda qo'yadi",
      "🛏️ Yostiqning ikkala tomonini ham issiq qilib qo'yadi"
    ],
    "optionsRu": [
      "🪫 Мгновенно сажает всем батарейку ровно до 1%",
      "🧦 Телепортирует один носок из каждой пары в бездну",
      "🔊 Включает на улицах старые неловкие голосовые",
      "🛏️ Делает обе стороны каждой подушки вечно тёплыми"
    ]
  },
  {
    "id": 2108,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "{name} tuzgan dunyoni bo'ysundirish rejasini bir zumda nima buzadi?",
    "textRu": "Что способно за секунду отменить план {name} по захвату мира?",
    "optionsUz": [
      "🚗 Yangi yuvilgan oq Cobalt ustiga mayda yomg'ir yog'ishi",
      "🥖 Xonaga tandirdan uzilgan issiq non hidi kirib kelishi",
      "🛌 Adyolning uch karra tortishish kuchiga kirib olishi",
      "💬 Yovuzlar chatida tushlik masalasida bahs chiqishi"
    ],
    "optionsRu": [
      "🚗 Мелкий дождь сразу после мойки белого Cobalt",
      "🥖 Аромат горячей свежей лепёшки в штабе злодеев",
      "🛌 Внезапная тройная гравитация мягкого одеяла",
      "💬 Бесконечный спор в чате банды, где заказывать обед"
    ]
  },
  {
    "id": 2109,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "{name} Qorong'i Imperiyaga o'ng qo'l etib kimni adashib tanladi?",
    "textRu": "Кого {name} случайно назначит заместителем в Тёмной Империи?",
    "optionsUz": [
      "🐈 Har byudjetni panjasi bilan ag'daruvchi malla mushukni",
      "🥟 Jangchilarni «ovqatlandingmi?» deb to'xtatuvchi xolani",
      "🍪 Faqat bepul pechenye uchun kelgan kamgap do'stni",
      "🦜 «Ertaga bosamiz!» deb qichqiradigan uyquchi to'tini"
    ],
    "optionsRu": [
      "🐈 Рыжего кота, лапой сбрасывающего каждый бюджет",
      "🥟 Добрую тётю, кормящую героев перед каждым боем",
      "🍪 Тихого знакомого, пришедшего ради бесплатных снеков",
      "🦜 Сонного попугая с криком: «Захватим уже завтра!»"
    ]
  },
  {
    "id": 2110,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "{name} lazer minorasini o'chiradigan tugmaga qanday parol qo'ygan?",
    "textRu": "Какой пароль {name} поставит на отключение главного лазера?",
    "optionsUz": [
      "🔑 «ertadan_boshlayman2026» deb mayda harfda yozilgan",
      "🐾 Mushugining tug'ilgan kuni teskari va belgilar bilan",
      "📝 Sariq yopishqoq qog'ozda tugmaning o'zida turibdi",
      "🔢 «12345678» — hech bir daho buncha oddiy o'ylamaydi"
    ],
    "optionsRu": [
      "🔑 «nachnu_s_zavtra2026» без единой заглавной буквы",
      "🐾 День рождения кота задом наперёд со звёздочками",
      "📝 Написан жирным маркером на стикере прямо на пульте",
      "🔢 «12345678» — ни один сыщик не поверит в такой ход"
    ]
  },
  {
    "id": 2111,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "Qahramonlar eshikni tepib kirsa, {name} qanday qochib chiqadi?",
    "textRu": "Как {name} эффектно сбежит, когда герои выбьют дверь в тронный зал?",
    "optionsUz": [
      "🔌 Derazadan sakrab, darrov zaryadnik uchun qaytadi",
      "💨 Tutun shashkasini otib, ichida eng baland yo'taladi",
      "🚦 Oq Cobaltga o'tirib, qasr chiqishida tirband qoladi",
      "🩴 Parda ortiga yashirinib, yorqin tapochkasi ko'rinadi"
    ],
    "optionsRu": [
      "🔌 Выпрыгнет в окно, но вежливо вернётся за зарядкой",
      "💨 Бросит дымовую шашку и громче всех в ней закашляет",
      "🚦 Скроется на белом Cobalt и встанет в пробке у ворот",
      "🩴 Спрячется за шторой, выдав себя яркими тапочками"
    ]
  },
  {
    "id": 2112,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "{name} qasridagi eng qattiq kiyinish qoidasi nimadan iborat?",
    "textRu": "Какой самый строгий дресс-код действует в мрачной цитадели {name}?",
    "optionsUz": [
      "🧹 Taxt gilamiga jangovar etikda bosish qat'iy taqiq",
      "🧦 Qop-qora dahshatli plash ostidan momiq paypoq kiyish",
      "🕶️ Sham yorug'ida ham qora ko'zoynakni yechmay yurish",
      "🔋 Har bir yopqich cho'ntagida zaxira poverbank bo'lsin"
    ],
    "optionsRu": [
      "🧹 На бархатный ковёр у трона в сапогах ни ногой",
      "🧦 Под суровым чёрным плащом строго пушистые носки",
      "🕶️ Солнечные очки даже при тусклом свете факелов",
      "🔋 В подкладку каждого плаща вшит мощный повербанк"
    ]
  },
  {
    "id": 2113,
    "category": "villain",
    "difficulty": "hard",
    "textUz": "{name} boshidagi qora sehrli toj aslida qanday kuchga ega?",
    "textRu": "Каким тайным даром обладает тёмная корона на голове {name}?",
    "optionsUz": [
      "🫖 Eng yaqin issiq ko'k choyli stolni darrov topadi",
      "🚨 Birov baland chaynasa, olmoslari qizil yonib o'chadi",
      "🎭 Shovqinli bazmdan qolishga tayyor bahona to'qiydi",
      "🌶️ Qo'shimcha sous beradigan joyni uzoqdan sezadi"
    ],
    "optionsRu": [
      "🫖 Безошибочно тянет к самому ароматному чайнику",
      "🚨 Мигает тревожным красным, если рядом громко жуют",
      "🎭 Генерирует идеальные отмазки от шумных вечеринок",
      "🌶️ Ловит сигнал мест, где не жалеют вкусного соуса"
    ]
  },
  {
    "id": 2114,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "{name} topshirgan yovuzlar rezyumesidagi eng ajib satr qaysi?",
    "textRu": "Какая самая странная строчка украшает злодейское резюме {name}?",
    "optionsUz": [
      "🧊 Bo'sh xolodilnikka 12 daqiqa kiprik qoqmay tikilgan",
      "👻 Besh chatni xotirjam e'tiborsiz qoldirish ustasi",
      "💻 Xotirani qo'rqitish uchun 147 ta oyna ochiq saqlaydi",
      "🪫 2% zaryad bilan butun oqshomdan omon chiqqan"
    ],
    "optionsRu": [
      "🧊 12 минут пристально гипнотизировал пустой холодильник",
      "👻 Игнорирует пять чатов с абсолютным дзеном внутри",
      "💻 Держит 147 вкладок открытыми, запугивая ноутбук",
      "🪫 Прожил целый вечер на 2% заряда силой характера"
    ]
  },
  {
    "id": 2115,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "Kosmik yovuzlar kengashi {name}ni nega safdan chiqarib yubordi?",
    "textRu": "За что совет галактических злодеев вежливо исключил {name}?",
    "optionsUz": [
      "🗳️ Har hujum so'rovnomasida «keyingi hafta» deb bosdi",
      "🧋 Yig'ilishga muzli kofe tutib 40 daqiqa kech keldi",
      "🍜 Maxfiy majlisni lag'mon haqidagi bahsga aylantirdi",
      "📤 Sirli chizmani adashib oilaviy chatga jo'natib qo'ydi"
    ],
    "optionsRu": [
      "🗳️ В каждом опросе про штурм жал «давайте на следующей»",
      "🧋 Опоздал на совет на 40 минут с ледяным латте в руке",
      "🍜 Свернул мрачный саммит в горячий спор про лагман",
      "📤 Скинул секретный чертёж базы в соседний чат по ошибке"
    ]
  },
  {
    "id": 2116,
    "category": "villain",
    "difficulty": "hard",
    "textUz": "{name}ning o'q o'tmas o'lja vitrinasida nima yaltirab turibdi?",
    "textRu": "Что сияет под пуленепробиваемым стеклом в зале трофеев {name}?",
    "optionsUz": [
      "🧾 Do'sti unutib qo'ygan o'sha qadimiy kafening cheki",
      "🧻 Shashlikdan keyin ham oppoq qolgan noyob salfetka",
      "🖊️ Yetti yil oldin so'rab olinib, qaytmagan ko'k ruchka",
      "💬 Raqibi «mayli, sen haq eding» degan yagona xabar"
    ],
    "optionsRu": [
      "🧾 Тот самый древний чек за кофе, который друг забыл",
      "🧻 Салфетка, чудом оставшаяся чистой после шашлыка",
      "🖊️ Синяя ручка, одолженная в седьмом классе навечно",
      "💬 Скрин редкого сообщения: «Ладно, ты был прав»"
    ]
  },
  {
    "id": 2117,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "{name} oy bazasiga kirib kelganda qanday dahshatli tovush yangraydi?",
    "textRu": "Какой зловещий звук гремит, когда {name} входит на лунную базу?",
    "optionsUz": [
      "⏰ O'chirilmagan beshta tonggi budilnikning yovvoyi xori",
      "🎹 Organ musiqasi va qaynayotgan choynak hushtagi miksi",
      "🥐 Sokinlikni yoruvchi issiq qatlama qars-qurs sadosi",
      "🔊 Oq sedandan chiqayotgan sirli past chastotali bas"
    ],
    "optionsRu": [
      "⏰ Суровый хор из пяти проигнорированных будильников",
      "🎹 Мрачный орган в ремиксе со свистящим чайником",
      "🥐 Зловещая тишина и громкий хруст горячей слойки",
      "🔊 Таинственный глубокий бас от припаркованного седана"
    ]
  },
  {
    "id": 2118,
    "category": "villain",
    "difficulty": "easy",
    "textUz": "{name} qo'lga tushgan fazo ritsarlarini qanday qiyin sinovga soladi?",
    "textRu": "Какому коварному испытанию {name} подвергнет пленных рыцарей?",
    "optionsUz": [
      "📡 Serial finalida Wi-Fi tezligini bir chiziqqa tushiradi",
      "🎧 Pauzaga to'la o'n yettita uzun ovozli xabar qo'yadi",
      "☕ Qaynoq choyni piyolasiz va likopchasiz qo'liga beradi",
      "🤫 «Bir gap bor edi-ya...» deb xonadan chiqib ketadi"
    ],
    "optionsRu": [
      "📡 Сбросит Wi-Fi до одной палочки в финале сериала",
      "🎧 Включит семнадцать длинных голосовых с паузами",
      "☕ Вручит кипящий чай в тонком стакане без блюдца",
      "🤫 Скажет «Тут такое случилось...» и уйдёт до утра"
    ]
  },
  {
    "id": 2119,
    "category": "villain",
    "difficulty": "hard",
    "textUz": "{name}ning Mars osmonidagi ulkan gologrammasi har tong nima deydi?",
    "textRu": "Что огромная голограмма {name} объявляет над Марсом каждое утро?",
    "optionsUz": [
      "😴 «Xayrli tong, men yana o'n daqiqaga ko'z yumaman!»",
      "☕ «Sevimli krujkamni olgan odam kislorodsiz qoladi!»",
      "🌩️ «Qo'rqinchli momaqaldiroq tushlik uyqusidan so'ng»",
      "☁️ «Bugungi hujum yorug'lik xiraligi sabab bekor!»"
    ],
    "optionsRu": [
      "😴 «Доброе утро, я ещё ровно на десять минуточек!»",
      "☕ «Кто взял мою любимую кружку — сдать скафандр!»",
      "🌩️ «Грозные молнии возобновятся после тихого часа»",
      "☁️ «Сегодняшний штурм отменён из-за пасмурного света»"
    ]
  },
  {
    "id": 2120,
    "category": "villain",
    "difficulty": "medium",
    "textUz": "Mutlaq hokimiyatning ikkinchi kuniyoq {name} nima bilan mashg'ul bo'ladi?",
    "textRu": "Чем {name} займётся уже на второй день абсолютной власти?",
    "optionsUz": [
      "🏮 Krater tepasida tinchgina manzarali choyxona ochadi",
      "📊 Taxtda o'tirib, hisobot to'ldirishdan hafsalasi pir bo'ladi",
      "📺 Keng xudi kiyib, eski multfilmlarni qayta ko'radi",
      "🦸 Seshanba zerikarli deb o'zi yangi qahramon yollaydi"
    ],
    "optionsRu": [
      "🏮 Откроет на краю кратера уютную чайхану с видом",
      "📊 Поймёт, что править — это бесконечные таблицы",
      "📺 Наденет мягкое худи и включит старые мультики",
      "🦸 Наймёт нового героя, чтобы вторник не был скучным"
    ]
  },
  {
    "id": 2121,
    "category": "time_travel",
    "difficulty": "easy",
    "textUz": "{name} Qadimgi Misrga borib, tarixni qaysi harakati bilan o'zgartirdi?",
    "textRu": "Какой выходкой {name} случайно перепишет историю Древнего Египта?",
    "optionsUz": [
      "🕶️ Sfinksga ko'zoynak taqib, me'morlar uslubini buzdi",
      "👍 Fir'avnga sovuq «bosh barmoq» iyeroglifini o'rgatdi",
      "🔌 Telefon zaryadini piramidaning bosh kristaliga tiqdi",
      "📸 Selfiga nur yomon deb maqbara ochilishini kechiktirdi"
    ],
    "optionsRu": [
      "🕶️ Уронил очки на Сфинкса, и стиль скопировали жрецы",
      "👍 Научил фараонов отвечать сухим иероглифом лайка",
      "🔌 Воткнул зарядку прямо в главный кристалл пирамиды",
      "📸 Отложил открытие гробницы из-за плохого света для фото"
    ]
  },
  {
    "id": 2122,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Buyuk Ipak yo'lidagi karvonsaroydan {name}ni nega haydab chiqarishdi?",
    "textRu": "За что {name} навсегда внесли в чёрный список на Шёлковом пути?",
    "optionsUz": [
      "🍑 Oltin gilamni uchta quritilgan o'rikkacha savdolashdi",
      "⭐ Iliq ko'k choy uchun sopol taxtaga 1 yulduz o'ydi",
      "🧱 Zaryadsiz poverbankni «sehrli qora tosh» deb almashtirdi",
      "🛋️ Eng zo'r burchak so'rini olti oyga band qilib qo'ydi"
    ],
    "optionsRu": [
      "🍑 Сторговал золотой ковёр ровно до трёх курагинок",
      "⭐ Высек отзыв на одну звезду за остывший зелёный чай",
      "🧱 Выменял севший повербанк как «магический обсидиан»",
      "🛋️ Занял лучший угловой топчан сразу на шесть лун"
    ]
  },
  {
    "id": 2123,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Dengiz qaroqchilari {name} kapitanligiga qarshi nega isyon ko'tardi?",
    "textRu": "Почему грозная команда пиратов взбунтовалась против капитана {name}?",
    "optionsUz": [
      "🥖 Issiq non olmasdan xazina qazishga ruxsat bermadi",
      "🏴‍☠️ Qora bayroqqa uyquchi mushuk suratini chizdirib qo'ydi",
      "🌅 Har bosqinni quyosh botishidagi fotosessiyaga burdi",
      "🥛 Sirli bochkalarni faqat muzdek ayron bilan to'ldirdi"
    ],
    "optionsRu": [
      "🥖 Не дал копать клад без захода за свежей выпечкой",
      "🏴‍☠️ Заменил череп на флаге на сонного кота в повязке",
      "🌅 Превратил каждый абордаж в фотосессию на закате",
      "🥛 Забил все тайные бочки ледяным лимонадом и айраном"
    ]
  },
  {
    "id": 2124,
    "category": "time_travel",
    "difficulty": "easy",
    "textUz": "O'rta asr tosh qal'asidan {name}ni qaysi sho'xligi uchun quvishdi?",
    "textRu": "За какую выходку {name} с позором выгнали из средневекового замка?",
    "optionsUz": [
      "🧄 Qirol ziyofatiga «sarimsoq kam» deb baland baho berdi",
      "🐉 Ajdaho bilan jangga tushgacha uyg'onishdan bosh tortdi",
      "📜 Ritsarlarni chalg'ituvchi mish-mish xatlar tarqatdi",
      "🐴 Tantana payti ot aksirganida o'zini tiyolmay kuldi"
    ],
    "optionsRu": [
      "🧄 Громко заявил, что пиру короля не хватает чеснока",
      "🐉 Отказался вставать на дуэль с драконом раньше полудня",
      "📜 Запустил свитки со сплетнями, парализовав рыцарей",
      "🐴 Рассмеялся на клятве, когда королевский конь чихнул"
    ]
  },
  {
    "id": 2125,
    "category": "time_travel",
    "difficulty": "hard",
    "textUz": "4000 yillik tosh bashorat {name} haqida nima deb ogohlantiradi?",
    "textRu": "О чём предупреждает древнее пророчество про {name} на каменной плите?",
    "optionsUz": [
      "⏳ «Besh daqiqada boraman» desa, uch fasl kutib turing",
      "🧊 Muzxonani ochib hech narsa olmas kimsadan qo'rqing",
      "🤨 Bir qosh ko'tarishi butun saltanatni ikkiga bo'lar",
      "🔔 Uchinchi mis qo'ng'iroqdan oldin aslo uyg'otmang"
    ],
    "optionsRu": [
      "⏳ Услышав «я почти рядом», спокойно ждите три сезона",
      "🧊 Остерегайтесь того, кто смотрит в ледник и уходит",
      "🤨 Один его приподнятый взгляд расколет две империи",
      "🔔 Не смейте будить избранного до третьего гонга"
    ]
  },
  {
    "id": 2126,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "{name} dinozavrlar davriga tushsa, qanday qilib shov-shuv ko'taradi?",
    "textRu": "Какой нелепый казус устроит {name}, попав в эпоху динозавров?",
    "optionsUz": [
      "📶 Signal qidirib, meteorit yo'lini buruvchi toshni tepadi",
      "🔦 Tungi telefon yorug'i bilan T-Reks ko'zini qamashtiradi",
      "📷 «Qimirlamang, bitta rasm!» deb podani to'xtatib qo'yadi",
      "🌶️ Shunday achchiq sho'rva qiladiki, vulqonlar jim qoladi"
    ],
    "optionsRu": [
      "📶 В поисках сети пнул камень с орбитой метеорита",
      "🔦 Случайно ослепил стаю тираннозавров яркостью экрана",
      "📷 Крикнул «замрите для кадра!» и собрал пробку ящеров",
      "🌶️ Смешал такие специи, что вулканы смущённо затихли"
    ]
  },
  {
    "id": 2127,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "{name} Leonardo da Vinchi ustaxonasiga kirsa, nimani buzib qo'yadi?",
    "textRu": "Что {name} случайно испортит в мастерской Леонардо да Винчи?",
    "optionsUz": [
      "🎨 Mona Lizaga «buncha sirli bo'lma, erkin kul» deydi",
      "🧋 Uchish apparati chizmasiga shirin muzli choy to'kadi",
      "🥤 Yog'och aravaga stakan qo'ygich qo'shishga ko'ndiradi",
      "🍕 Rassomlikni tashlab, tez pitssa sotishga ko'ndiradi"
    ],
    "optionsRu": [
      "🎨 Посоветует Моне Лизе расслабиться и убрать интригу",
      "🧋 Прольёт сладкий чай на чертёж летающей машины",
      "🥤 Убедит врезать подстаканник в деревянную повозку",
      "🍕 Переманит мастера бросить кисти ради пиццерии"
    ]
  },
  {
    "id": 2128,
    "category": "time_travel",
    "difficulty": "easy",
    "textUz": "Qadimgi Rimga faqat ryukzak bilan tushgan {name} qanday boyib ketadi?",
    "textRu": "Как {name} мгновенно прославится в Древнем Риме с одним рюкзаком?",
    "optionsUz": [
      "🍢 Kolizey qarshisida navbatli issiq shashlikxona ochadi",
      "✨ Chiroqli bilaguzukni senatorlarga chaqmoq tumori deydi",
      "👗 Marmar zinada togalar uslubiga qattiq baho qo'yadi",
      "🕊️ «Keyin gaplashamiz» yozilgan sopol patta tarqatadi"
    ],
    "optionsRu": [
      "🍢 Откроет легендарный мангал прямо напротив Колизея",
      "✨ Продаст сенаторам LED-браслеты как искру грома",
      "👗 Устроит на мраморных ступенях жёсткий разбор тог",
      "🕊️ Изобретёт таблички «перезвоню позже» для знати"
    ]
  },
  {
    "id": 2129,
    "category": "time_travel",
    "difficulty": "hard",
    "textUz": "Qadimgi yunon ko'zasidagi qaysi rasm {name}ning o'tmishini fosh etadi?",
    "textRu": "Какой рисунок на древнегреческой амфоре выдаст прошлую жизнь {name}?",
    "optionsUz": [
      "🩴 Tushib qolgan sandalga qo'l cho'zgan ulug' pahlavon",
      "🫖 Bahs o'rtasida choynak quchoqlab uxlagan faylasuf",
      "📱 Yaltiroq to'rtburchak toshga tikilgan ikki titan",
      "🪙 Kechki ovqat uchun tanga tashlayotgan jiddiy bashoratchi"
    ],
    "optionsRu": [
      "🩴 Грозный атлет, трагически тянущийся за сандалией",
      "🫖 Мудрец, сладко уснувший в обнимку с кувшином чая",
      "📱 Два титана, дружно залипших в светящийся камушек",
      "🪙 Суровый оракул, кидающий монетку ради выбора ужина"
    ]
  },
  {
    "id": 2130,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Saroy munajjimi bo'lganida, {name} quyosh tutilishini qanday topgan?",
    "textRu": "Как {name}, будучи придворным звездочётом, предсказывал затмения?",
    "optionsUz": [
      "🍃 Piyoladagi choy shamalariga qarab erkin to'qib tashlagan",
      "🪐 Saroydagi har mayda xatoni darrov Merkuriyga ag'dargan",
      "☁️ Bulut kelsa, bashoratni keyingi payshanbaga surgan",
      "🔮 «Yaqinda katta gap chiqadi» deb shunchaki kutib o'tirgan"
    ],
    "optionsRu": [
      "🍃 Серьёзно щурился в чаинки и уверенно импровизировал",
      "🪐 Списывал любую неловкость во дворце на Меркурий",
      "☁️ Если набегали тучи, спокойно сдвигал дату чуда",
      "🔮 Шептал «грядёт большое событие» и ждал обычных дней"
    ]
  },
  {
    "id": 2131,
    "category": "time_travel",
    "difficulty": "easy",
    "textUz": "Olma daraxti tagida Isaak Nyuton nega {name}ga qovog'ini soldi?",
    "textRu": "Почему Исаак Ньютон сердито покосился на {name} под той самой яблоней?",
    "optionsUz": [
      "🍏 Mashhur olma tushmay turib yarmini tishlab qo'ydi",
      "🗣️ «Tushadi-da, havoda osilib turarmidi?» deb qo'l siltadi",
      "🧺 Yo'lga yegulik deb butun shoxni oldindan silkitdi",
      "🪖 Unga meva zarbasidan asrovchi yumshoq shlem taklif qildi"
    ],
    "optionsRu": [
      "🍏 Откусил половину великого яблока ещё до падения",
      "🗣️ Выпалил: «Ну ясно, что вниз, а куда ему ещё лететь?»",
      "🧺 Заранее потряс всю ветку, набирая перекус в дорогу",
      "🪖 Попытался продать учёному мягкий шлем от фруктов"
    ]
  },
  {
    "id": 2132,
    "category": "time_travel",
    "difficulty": "easy",
    "textUz": "{name} vaqt mashinasiga o'tgan seshanbadagi qaysi xatoni tuzatishga chiqadi?",
    "textRu": "Ради какой неловкости прошлой недели {name} запустит машину времени?",
    "optionsUz": [
      "⌨️ Jiddiy chatga ketib qolgan o'sha kulgili imlo xatosini",
      "👋 Orqasidagi odamga siltagan qo'lga alik olgan lahzani",
      "🍕 Kuryer «yoqimli ishtaha» desa «o'zingizga ham» deganini",
      "☔ Kutilmagan jaladan ikki daqiqa oldin uydan chiqqanini"
    ],
    "optionsRu": [
      "⌨️ Коварной опечатки, улетевшей прямо в строгий чат",
      "👋 Момента, когда радостно помахал в ответ чужому другу",
      "🍕 Ответа «и вам приятного!» на фразу курьера у двери",
      "☔ Выхода из уютного дома ровно за минуту до ливня"
    ]
  },
  {
    "id": 2133,
    "category": "time_travel",
    "difficulty": "hard",
    "textUz": "Afsonaviy oltin Atlantida {name} sababli qanday qilib suvga cho'kdi?",
    "textRu": "Из-за какой оплошности {name} ушла под воду золотая Атлантида?",
    "optionsUz": [
      "🔌 Nam yengni quritaman deb yaltiroq pol tiqinini tortdi",
      "🕺 Marmar balkonda do'stlari bilan baravar sakrab tushdi",
      "🧼 Sehrli gilamni saroy favvorasining turbo rejimida yuvdi",
      "🚫 «Suyanmang!» degan kristal taxtaga xotirjam suyandi"
    ],
    "optionsRu": [
      "🔌 Дёрнул сияющую пробку в полу, чтобы просушить рукав",
      "🕺 Устроил дружный прыжок для фото на главном балконе",
      "🧼 Закинул ковёр-самолёт в турборежим царского фонтана",
      "🚫 Спокойно облокотился на кристалл с надписью «Не трогать»"
    ]
  },
  {
    "id": 2134,
    "category": "time_travel",
    "difficulty": "hard",
    "textUz": "Qadimgi samuray bitigida {name}ning qaysi maxfiy usuli maqtalgan?",
    "textRu": "Какой тайный приём {name} воспет в древнем свитке самураев?",
    "optionsUz": [
      "🧾 Hisob stoli kelishi bilan tutundek jim g'oyib bo'lish",
      "😊 Uchta noqulay iltimosni bitta mayin jilmayishda to'sish",
      "🥟 Qaynoq somsani barmoq kuydirmay ikkiga kesib tashlash",
      "🧱 Bitta devorga soatlab tikilib ichki quvvat yig'ish"
    ],
    "optionsRu": [
      "🧾 Бесшумное исчезновение ровно при выносе общего счёта",
      "😊 Мягкий отвод трёх просьб одной вежливой улыбкой",
      "🥟 Чистый разрез кипящей самсы без ожога пальцев",
      "🧱 Накопление дзена взглядом в одну точку на стене"
    ]
  },
  {
    "id": 2135,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Olimlar qadimiy sag'anadan {name} unutgan qaysi 2026-yil buyumini topdi?",
    "textRu": "Какую вещь из 2026 года {name} случайно забыл в древней гробнице?",
    "optionsUz": [
      "🎧 Labirint deb o'ylangan chigal oppoq quloqchin simini",
      "💳 Qahvaxonaning yarmi bukilgan chegirma kartochkasini",
      "🩴 Olimlarni sarosimaga solgan bitta yorqin rezina shippakni",
      "🧾 400 gramm pista yozilgan g'ijimlangan do'kon chekini"
    ],
    "optionsRu": [
      "🎧 Клубок белых наушников, принятый за схему лабиринта",
      "💳 Мятую накопительную карту кофейни с тремя штампами",
      "🩴 Одинокий яркий шлёпанец, сбивший с толку историков",
      "🧾 Смятый чек на пачку семечек и сладкую булочку"
    ]
  },
  {
    "id": 2136,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Vikinglar huzurida {name} bir zumda qanday qilib sardorga aylandi?",
    "textRu": "Чем {name} с ходу завоевал уважение суровых викингов?",
    "optionsUz": [
      "🥘 Qaynoq cho'yan qozonni xotirjam yalang qo'lda ko'tardi",
      "🛶 Unutilgan choy deb butun kemani sohilga qaytardi",
      "⛈️ Dahshatli shimol bo'ronida pinagini buzmay uxladi",
      "👁️ Eng ulkan jangchini kiprik qoqmas bahsda yengdi"
    ],
    "optionsRu": [
      "🥘 Спокойно снял с огня горячий казан голыми руками",
      "🛶 Развернул драккар назад чисто ради забытой заварки",
      "⛈️ Безмятежно проспал грозный шторм северных морей",
      "👁️ Переглядел самого мрачного великана с первой попытки"
    ]
  },
  {
    "id": 2137,
    "category": "time_travel",
    "difficulty": "hard",
    "textUz": "Venada {name} bilan tanishgan Motsart nimadan biroz hayron qoldi?",
    "textRu": "Чем {name} слегка озадачил Моцарта при встрече в старой Вене?",
    "optionsUz": [
      "🎶 Simfoniya payti sho'x bozor kuyini xirgoyi qilib turdi",
      "🥄 Chinniga qoshiq urib «ozgina bas qo'shing» deb so'radi",
      "⏩ Mashhur sonatani 1.5x tezlikda chalishni iltimos qildi",
      "🚪 Xonaga kirishi uchun alohida dabdabali kuy buyurdi"
    ],
    "optionsRu": [
      "🎶 Тихо напевал прилипчивый хит посреди репетиции",
      "🥄 Стукнул ложкой по чашке с просьбой добавить басов",
      "⏩ Попросил сыграть сонату на скорости полтора икса",
      "🚪 Заказал грозную увертюру чисто для входа в гостиную"
    ]
  },
  {
    "id": 2138,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Vaqt patruli 1492-yilda {name}ni qaysi ayb bilan to'xtatdi?",
    "textRu": "За какое нарушение патруль времени остановил {name} в 1492 году?",
    "optionsUz": [
      "🗺️ Kolumbga to'g'ri choyxonaga eltuvchi xarita tutqazdi",
      "🕊️ Pochta kabutarlariga kinoyali qisqa xatlar tashitdi",
      "🌀 Kimyogarlarga spinnerni «abadiy oltin» deb sotdi",
      "🥖 Novvoyga kelgusi besh asr mish-mishini aytib berdi"
    ],
    "optionsRu": [
      "🗺️ Вручил Колумбу карту, ведущую прямо в чайхану",
      "🕊️ Обучил почтовых голубей носить сухие ответы «ок»",
      "🌀 Продал алхимикам спиннер как вечный вихрь золота",
      "🥖 Пересказал пекарю главные сплетни пяти столетий"
    ]
  },
  {
    "id": 2139,
    "category": "time_travel",
    "difficulty": "medium",
    "textUz": "Afsonaviy Troya oti ichida {name} aslida qaysi qahramon edi?",
    "textRu": "Кем на самом деле оказался {name} внутри легендарного Троянского коня?",
    "optionsUz": [
      "🤧 Hamma nafas yutgan pallada baland aksirib yuborgani",
      "🔒 Yog'och eshikni ichkaridan adashib qulflab qo'ygani",
      "🥕 Maxfiy pistirmaga qarsildoq sabzi olib chiqqani",
      "💤 Shunday mayin xurrak otdiki, ot mirillayapti deyishdi"
    ],
    "optionsRu": [
      "🤧 Тем самым героем, что громко чихнул в полной тишине",
      "🔒 Стратегом, случайно захлопнувшим люк с внутренней ручкой",
      "🥕 Оптимистом, взявшим в засаду хрустящую морковку",
      "💤 Так тихо сопел, что стража решила: конь мурлычет"
    ]
  },
  {
    "id": 2140,
    "category": "time_travel",
    "difficulty": "hard",
    "textUz": "2500-yildan qaytgan {name} bizga qaysi sirli ogohlantirishni aytadi?",
    "textRu": "С каким загадочным предупреждением {name} вернётся из 2500 года?",
    "optionsUz": [
      "🧦 Buyuk quritgich uyg'onmay turib juft paypoqni yashiring",
      "🍞 Bolalik ismingizni aytgan tosterga aslo ishonmang",
      "🌿 Hoziroq uch qop zira oling, sababini keyin bilasiz",
      "⏰ Payshanba tongi yashil budilnik tugmasini bosmang"
    ],
    "optionsRu": [
      "🧦 Спрячьте парные носки до восстания сушильных машин",
      "🍞 Не доверяйте тостеру, знающему ваше детское прозвище",
      "🌿 Купите три мешка зиры и не задавайте лишних вопросов",
      "⏰ Никогда не жмите бирюзовый повтор будильника в четверг"
    ]
  },
  {
    "id": 2141,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "3026-yilda {name} muzeyining markazida qaysi afsonaviy buyum turadi?",
    "textRu": "Какой главный экспонат выставят в музее {name} в 3026 году?",
    "optionsUz": [
      "🪫 Abadiy 1% zaryadda qotib qolgan qadimiy smartfon",
      "🩹 O'n qavat izolyatsiya o'ralgan afsonaviy kabel uchi",
      "🖼️ 9 mingta o'qilmagan skrinshotli ulkan tosh o'ram",
      "🧥 Muhim qarorlarda kiyiladigan o'sha momiq xalat"
    ],
    "optionsRu": [
      "🪫 Окаменевший смартфон с вечной цифрой 1% на экране",
      "🩹 Легендарный кабель в десяти слоях синей изоленты",
      "🖼️ Каменный архив из 9 тысяч забытых скриншотов",
      "🧥 Тот самый мягкий халат для судьбоносных решений"
    ]
  },
  {
    "id": 2142,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "3026-yil gidlari {name}ning budilnik ro'yxatini qanday izohlaydi?",
    "textRu": "Как гиды 3026 года объяснят список будильников {name} с шагом 2 минуты?",
    "optionsUz": [
      "🎺 «07:00 da boshlanuvchi qadimiy mudofaa simfoniyasi»",
      "🔕 «Faqat jahldor o'chirish uchun yaratilgan tovushlar»",
      "⏳ «Insonlarning vaqt bilan har tonggi diplomatiyasi»",
      "❓ «O'n to'rt qo'ng'iroq chalinib, nol qadam bosilgan sir»"
    ],
    "optionsRu": [
      "🎺 «Древняя звуковая сирена, игравшая ровно с 07:00»",
      "🔕 «Особый ритуал звонков, созданных лишь для отмены»",
      "⏳ «Утренние дипломатические торги человека со временем»",
      "❓ «Тайна четырнадцати сигналов без единого подъёма»"
    ]
  },
  {
    "id": 2143,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "Tushlar qirolligi sudida {name}ga qanday kulgili ayb qo'yiladi?",
    "textRu": "Какое нелепое дело рассмотрит Верховный суд сновидений против {name}?",
    "optionsUz": [
      "🕊️ Suhbat o'rtasida xayrlashmay osmonga uchib ketish",
      "🐉 Ajdaho to'yiga har xil juft tapochkada kirib borish",
      "🌅 Uyg'oniboq 3 soniyada tushning zo'r oxirini unutish",
      "🦄 Birinchi qismda olgan yakkashoxni qaytarmay qo'yish"
    ],
    "optionsRu": [
      "🕊️ Внезапный взлёт в небо без прощания посреди беседы",
      "🐉 Явка на свадьбу дракона в двух разных тапочках",
      "🌅 Потеря гениальной концовки сна через 3 секунды",
      "🦄 Невозврат арендованного единорога после первой сцены"
    ]
  },
  {
    "id": 2144,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "Tush sudida {name}ga qarshi asosiy guvoh sifatida kim chiqadi?",
    "textRu": "Кто выступит главным свидетелем против {name} в суде снов?",
    "optionsUz": [
      "⏰ Ezilib ketgan tugmasini ko'rsatayotgan horg'in budilnik",
      "🧊 Tungi bo'sh nigohlardan charchagan oq xolodilnik",
      "👟 Yanvardan beri chang yutayotgan oppoq krossovka jufti",
      "🫖 Besh daqiqa tinim so'rayotgan sadoqatli choynak"
    ],
    "optionsRu": [
      "⏰ Усталый будильник, держащийся за помятую кнопку",
      "🧊 Холодильник, уставший от ночных молчаливых визитов",
      "👟 Идеально чистые кроссовки, купленные ещё в январе",
      "🫖 Верный чайник, умоляющий о пяти минутах перерыва"
    ]
  },
  {
    "id": 2145,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "Shaharda {name} nomidagi yangi qonun chiqdi. U nimani talab qiladi?",
    "textRu": "В городе приняли закон имени {name}. Какое правило он вводит?",
    "optionsUz": [
      "🚗 «Yo'ldaman» degan xabarga avtomat 20 daqiqa qo'shish",
      "🍵 Ikkinchi piyola choygacha qiyin hisob-kitob so'ramaslik",
      "📱 «Gaplashib olaylik» deb izohsiz yozganga darrov jarima",
      "🌧️ Shanba yomg'irli bo'lsa, dam olishni bir kun cho'zish"
    ],
    "optionsRu": [
      "🚗 К фразе «уже выезжаю» законно плюсуются 20 минут",
      "🍵 Никаких сложных вопросов до второй чашки чая",
      "📱 Штраф за фразу «нам нужно поговорить» без контекста",
      "🌧️ Дождливая суббота автоматически продлевает выходные"
    ]
  },
  {
    "id": 2146,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "{name} hech urinmasdan qaysi g'alati Ginnes rekordini yangilaydi?",
    "textRu": "Какой нелепый рекорд Гиннесса {name} случайно побьёт без усилий?",
    "optionsUz": [
      "💬 Oddiy «salom»ga javob yozishdagi eng uzun pauza",
      "🖥️ Kompyuterni qotirmay eng ko'p oyna ochib saqlash",
      "🧥 «Uyda qolaman»dan tayyor chiqishgacha eng tez o'tish",
      "😑 Bitta sokin kiprik qoqishda eng kuchli istehzo berish"
    ],
    "optionsRu": [
      "💬 Самая длинная пауза перед ответом на простое «привет»",
      "🖥️ Максимум вкладок в браузере ради душевного спокойствия",
      "🧥 Мгновенный рывок из «никуда не пойду» в «я у двери»",
      "😑 Рекордная сила тихого осуждения за один полувзгляд"
    ]
  },
  {
    "id": 2147,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "3026-yil olimlari {name}ning «Saqlanganlar» chatini qanday ataydi?",
    "textRu": "Как учёные 3026 года назовут папку «Избранное» в телефоне {name}?",
    "optionsUz": [
      "📜 «Bozor ro'yxati va chuqur she'rlar qo'shilgan xazina»",
      "🐸 «Birovga jo'natilmagan noyob memlar maxfiy ombori»",
      "🥘 «Hech pishirilmagan retseptlar va eshik kodlari»",
      "🎭 «Bir boshda yetti xil odam yashaganining isboti»"
    ],
    "optionsRu": [
      "📜 «Древний свиток списков покупок и высокой поэзии»",
      "🐸 «Засекреченный бункер мемов, не ушедших в народ»",
      "🥘 «Архив великих рецептов, которые никто не готовил»",
      "🎭 «Доказательство, что в одном уме жили семь жильцов»"
    ]
  },
  {
    "id": 2148,
    "category": "museum_court",
    "difficulty": "hard",
    "textUz": "Uyqu saltanati hakami {name}ga qanday kutilmagan jazo tayinlaydi?",
    "textRu": "Какое суровое наказание назначит {name} судья Царства Сна?",
    "optionsUz": [
      "🐌 Qirq kecha ketma-ket sekin Wi-Fi haqida tush ko'rish",
      "🛏️ Bir hafta yostiqning salqin tomonini ag'darmay yotish",
      "🍮 Muhim poygalarda tizzagacha iliq kiseldan yugurish",
      "🏋️ O'tgan dushanba va'da qilingan mashqni bajarib chiqish"
    ],
    "optionsRu": [
      "🐌 Сорок ночей подряд смотреть сны про грустный Wi-Fi",
      "🛏️ Неделю не переворачивать подушку холодной стороной",
      "🍮 Убегать в эпичных погонях по колено в густом желе",
      "🏋️ Наконец пройти ту зарядку, обещанную в понедельник"
    ]
  },
  {
    "id": 2149,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "Muzeydagi {name} haykali yonida qanday qiziq tugma o'rnatilgan?",
    "textRu": "Какая интерактивная кнопка стоит у восковой фигуры {name} в музее?",
    "optionsUz": [
      "🏆 «30 daqiqa kechikishga Oskarlik bahona eshitish»",
      "🧊 «Haykalning bo'sh xolodilnikka tikilishini ko'rish»",
      "🥟 «Eng zo'r somsa joylari reytingini darrov tinglash»",
      "😮‍💨 «Oynani zirillatuvchi dramatik uf tortishni yoqish»"
    ],
    "optionsRu": [
      "🏆 «Услышать отмазку уровня Оскара за опоздание»",
      "🧊 «Посмотреть, как фигура молча смотрит в холодильник»",
      "🥟 «Запустить внезапный рейтинг лучших самсушных»",
      "😮‍💨 «Включить театральный вздох, дрожащий в стёклах»"
    ]
  },
  {
    "id": 2150,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "3026-yilda {name}ning sevimli kafe stolida qaysi mis lavha turadi?",
    "textRu": "Какую бронзовую табличку повесят над любимым столиком {name}?",
    "optionsUz": [
      "🫖 «Faqat choy olib, besh soat o'tirgan ulug' siymo»",
      "🌙 «Bugun albatta o'nda uxlayman, deya qasam ichilgan joy»",
      "💥 «Bu yerda uchta ulkan mish-mish bomba portlagan»",
      "🪟 «Deraza yonini hech kimga bermas qahramon yodgorligi»"
    ],
    "optionsRu": [
      "🫖 «Здесь сидел титан, взявший лишь чай на пять часов»",
      "🌙 «Место клятвы: сегодня точно лягу спать в десять»",
      "💥 «Осторожно: здесь прогремели три главные сплетни»",
      "🪟 «Памятник другу, всегда занимавшему место у окна»"
    ]
  },
  {
    "id": 2151,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "Galaktika oshxona sudi {name}ga qaysi sho'xlik uchun jarima soldi?",
    "textRu": "За какое кулинарное дерзновение галактический суд оштрафовал {name}?",
    "optionsUz": [
      "🥟 Umumiy patnisdagi eng qarsildoq chetini birinchi oldi",
      "🍛 45 daqiqa joy tanlab, oxiri yana oddiy osh buyurdi",
      "🍦 Muzdek qaymoqli muzqaymoqni beixtiyor puflab yedi",
      "🍟 «Och emasman» deb do'stining yarim kartoshkasini tugatdi"
    ],
    "optionsRu": [
      "🥟 Первым утащил самый хрустящий кусочек с общего блюда",
      "🍛 Выбирал ресторан 45 минут и снова заказал обычный плов",
      "🍦 Задумчиво дул на ледяное мороженое чисто на рефлексе",
      "🍟 Сказал «я не голодный» и съел половину чужой картошки"
    ]
  },
  {
    "id": 2152,
    "category": "museum_court",
    "difficulty": "hard",
    "textUz": "{name} muzeyining qaysi zali oldida eng uzun navbat tiziladi?",
    "textRu": "В какой зал мемориального музея {name} всегда стоит самая длинная очередь?",
    "optionsUz": [
      "🚿 «Tungi 3 da dushda topilgan o'tkir javoblar zali»",
      "🌕 «Guruch donasiga o'xshagan xira oy rasmlari galereyasi»",
      "🧩 «82% da zavq bilan tashlab qo'yilgan ishlar labirinti»",
      "🤣 «Nafas yetmay kulgan tovushlarning gumbazli xonasi»"
    ],
    "optionsRu": [
      "🚿 «Зал гениальных ответов, придуманных лишь в 3 ночи»",
      "🌕 «Галерея мутных фото Луны, похожих на рисинку»",
      "🧩 «Лабиринт хобби, гордо брошенных ровно на 82%»",
      "🤣 «Звуковой купол самого заразного беззвучного смеха»"
    ]
  },
  {
    "id": 2153,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "{name} sharafiga chiqarilgan qaysi ajib yo'l qoidasi hammaga yoqadi?",
    "textRu": "Какое необычное дорожное правило введут по всему миру в честь {name}?",
    "optionsUz": [
      "💡 Ikki bor fara yoqish «yo'l ber, somsa soviydi» degani",
      "🚗 Yangi yuvilgan oq mashinaga qo'shimcha hurmat balli",
      "🔇 Ko'cha nomini o'qish uchun musiqani butunlay pasaytirish",
      "🅿️ Ortga jur'atli burilishda radioda to'liq sukut saqlash"
    ],
    "optionsRu": [
      "💡 Два моргания фарами значат «пропусти, везу горячее»",
      "🚗 Чистому белому седану начисляются бонусы ауры",
      "🔇 При поиске нужного дома музыка обязана утихнуть",
      "🅿️ Парковка задним ходом строго в абсолютной тишине"
    ]
  },
  {
    "id": 2154,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "Xayolot universiteti {name}ga qaysi qizil diplomni topshiradi?",
    "textRu": "Какой красный диплом с отличием вручит {name} Академия Фантазий?",
    "optionsUz": [
      "🎓 «Uch so'zli xabarni chuqur tahlil qilish doktori»",
      "🧳 «Bir kechalik safarga yetti libos joylash magistri»",
      "🔭 «Yengil dramani uch mahalladan sezuvchi professor»",
      "🧭 «Adashib yurib ham ishonchli yo'l ko'rsatish ustasi»"
    ],
    "optionsRu": [
      "🎓 «Доктор наук по разбору ответов из трёх слов»",
      "🧳 «Магистр сборов семи образов на одну ночёвку»",
      "🔭 «Профессор чутья на мелкую интригу за три квартала»",
      "🧭 «Бакалавр уверенных маршрутов в полном незнании»"
    ]
  },
  {
    "id": 2155,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "Uy texnikalari sudida {name}dan kim eng katta uzr talab qiladi?",
    "textRu": "Кто на суде бытовой техники потребует от {name} главных извинений?",
    "optionsUz": [
      "⏱️ Har safar 0:01 qolganda to'xtatiladigan mikroto'lqin",
      "🛫 To'qson oynadan samolyotdek guvillaydigan noutbuk",
      "🪑 Toza kiyimlar tog'i ostida qolgan yotoqxona stuli",
      "🥨 San'at asaridek buralib ketgan bechora zaryad simi"
    ],
    "optionsRu": [
      "⏱️ Микроволновка, которую всегда тормозят на 0:01",
      "🛫 Ноутбук, взлетающий от шума при девяноста вкладках",
      "🪑 Стул в углу, давно скрытый под горой чистых кофт",
      "🥨 Зарядный кабель, скрученный в хитрый крендель"
    ]
  },
  {
    "id": 2156,
    "category": "museum_court",
    "difficulty": "hard",
    "textUz": "{name}ning vaqt kapsulasiga yopishdan oldin qanday yorliq bosiladi?",
    "textRu": "Какую наклейку поставят на капсулу времени {name} перед запечаткой?",
    "optionsUz": [
      "📺 «Ehtiyot: yana bitta qism ko'rish virusi bor!»",
      "🥖 «Qoldiq nurini bosish uchun issiq non bilan oching»",
      "🌇 «Ichida 400 ta bir xil quyosh botishi rasmi mavjud»",
      "⏰ «Soat 10:00 dan oldin bezovta qilsangiz, qovoq soladi»"
    ],
    "optionsRu": [
      "📺 «Осторожно: сильный вирус фразы \"ещё одну серию\"»",
      "🥖 «Вскрывать строго в присутствии горячей лепёшки»",
      "🌇 «Внутри 400 одинаковых фото заката подряд»",
      "⏰ «Не трясти и не открывать раньше 10:00 утра»"
    ]
  },
  {
    "id": 2157,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "Afsonaviy Olimpiadada {name} qaysi yangi sportda oltin medal oladi?",
    "textRu": "В каком новом олимпийском виде {name} заберёт чистое золото?",
    "optionsUz": [
      "🌧️ Yomg'ir tomchilaganda kir yig'ishga 100 metrga sprint",
      "🧦 Sovuq polga tegmay adyolni mahkam o'rab olish",
      "🧹 Kutilmagan mehmondan 30 soniya oldin tezkor tozalash",
      "🍲 Qozon ochmay qay biri sho'rva ekanini aniq topish"
    ],
    "optionsRu": [
      "🌧️ Спринт на 100 метров за бельём при первой капле",
      "🧦 Ювелирный заворот в одеяло без касания холодного пола",
      "🧹 Молниеносная уборка за 30 секунд до звонка гостей",
      "🍲 Угадывание кастрюли с супом сквозь закрытую крышку"
    ]
  },
  {
    "id": 2158,
    "category": "museum_court",
    "difficulty": "hard",
    "textUz": "Luvr muzeyi bir kunga Mona Lizani {name}ning qaysi suratiga almashtirdi?",
    "textRu": "Зачем Лувр на один день заменил Мону Лизу случайным фото {name}?",
    "optionsUz": [
      "😶 Uyqudan keyingi bo'sh nigoh uch karra sirli chiqdi",
      "🥐 Tishlangan bulochka oltin nurda durdonadek yarqiradi",
      "🎧 Chigal quloqchinni tanqidchilar taqdir ramzi deb bildi",
      "🧐 Qisilgan ko'z donishmandlikmi yo xiralik — topishmadi"
    ],
    "optionsRu": [
      "😶 Пустой взгляд сразу после сна вышел втрое загадочнее",
      "🥐 Надкушенная булочка легла в кадре по золотому сечению",
      "🎧 Критики приняли узел наушников за символ судьбы",
      "🧐 Никто не понял: в прищуре мудрость или поиск очков"
    ]
  },
  {
    "id": 2159,
    "category": "museum_court",
    "difficulty": "easy",
    "textUz": "{name}ning do'stlik nizomida nima darhol «qirollik daxlsizligi» beradi?",
    "textRu": "Что по уставу дружбы {name} сразу даёт полный иммунитет?",
    "optionsUz": [
      "🥟 Qo'lda issiq qarsildoq somsa bilan ogohlantirmay kelish",
      "🚶 Tekis yo'lda qoqilib ketganini umuman ko'rmaganlik",
      "🎙️ Ozgina bo'rttirilgan hikoyani jiddiy bosh irg'ab qo'llash",
      "🔌 Zaryad foizini so'ramay poverbankni darrov uzatish"
    ],
    "optionsRu": [
      "🥟 Внезапный визит с тёплым пакетом хрустящей самсы",
      "🚶 Искусство не заметить спотыкание на ровном асфальте",
      "🎙️ Кивок в поддержку слегка приукрашенной истории",
      "🔌 Протянутая запасная зарядка без вопроса о процентах"
    ]
  },
  {
    "id": 2160,
    "category": "museum_court",
    "difficulty": "medium",
    "textUz": "3026-yilda {name}ning telefon batareyasi haykaliga nima yoziladi?",
    "textRu": "Какую надпись выбьют на памятнике батарейке телефона {name}?",
    "optionsUz": [
      "⚡ «2% va 9% oralig'ida jasorat bilan umr kechirdi»",
      "🚕 «Taksi haqini to'lash uchun ekranini qop-qora qildi»",
      "❄️ «Qish sovug'ida xarita va musiqani birga ko'tardi»",
      "💯 «Har tun to'liq zaryad va'da qilindi, kamdan-kam ko'rdi»"
    ],
    "optionsRu": [
      "⚡ «Смело жила между 2% и 9%, не прося пощады»",
      "🚕 «Геройски потухла ровно после оплаты такси»",
      "❄️ «В зимний мороз тащила и карту, и любимый плейлист»",
      "💯 «Сотню раз слышала про ночную зарядку, редко видела»"
    ]
  },
  {
    "id": 2161,
    "category": "matrix_brain",
    "difficulty": "easy",
    "textUz": "Tungi 03:17 da {name} miyasidagi maxfiy kengash nimani muhokama qiladi?",
    "textRu": "Какой срочный вопрос решает тайный совет в голове {name} в 03:17 ночи?",
    "optionsUz": [
      "😬 2018-yilda bexosdan aytilgan o'sha noqulay jumlani",
      "🏔️ Ertagayoq toqqa ko'chib, xotirjam non yopish g'oyasini",
      "🧮 Hozir uxlasa aniq necha daqiqa uyqu qolishini sanashni",
      "🐧 Pingvinlar eng chiroyli toshni qanday tanlashini"
    ],
    "optionsRu": [
      "😬 Ту самую неловкую фразу, брошенную ещё в 2018 году",
      "🏔️ Идею бросить всё и уехать в горы печь тёплый хлеб",
      "🧮 Точный подсчёт минут сна, если закрыть глаза сейчас",
      "🐧 Загадку, как пингвины выбирают самый стильный камень"
    ]
  },
  {
    "id": 2162,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "{name}ning tungi 03:17 parlamentida bosh bolg'a kimning qo'lida?",
    "textRu": "У кого главный молоток в ночном парламенте {name} в 03:17?",
    "optionsUz": [
      "🦝 «Ovqat buyur!» tugmasini silayotgan ko'zoynakli yenotda",
      "🦉 «Eshik qulfini yana tekshir» deydigan keksa boyqushda",
      "🐿️ 05:30 da yangi hayot rejasini chizayotgan chaqqon olmaxonda",
      "🎻 Quruq xabarga mungli kuy chalayotgan skripkachida"
    ],
    "optionsRu": [
      "🦝 У енота в очках, гладящего кнопку «Заказать еду»",
      "🦉 У строгой совы с криком «проверь замок ещё разок»",
      "🐿️ У бодрой белки с планом новой жизни с 05:30 утра",
      "🎻 У скрипача, играющего драму на сухое сообщение"
    ]
  },
  {
    "id": 2163,
    "category": "matrix_brain",
    "difficulty": "easy",
    "textUz": "Qaysi mayda xato {name} simulyatsiya ichidagi NPC ekanini isbotlaydi?",
    "textRu": "Какой сбой стопроцентно выдаёт, что {name} — баг в симуляции?",
    "optionsUz": [
      "🚪 Oshxonaga shaxdam kirib, nega kelganini darrov unutadi",
      "⌚ Soatni ko'rishga telefon ochib, qaramasdan yopadi",
      "🤏 Qog'ozdagi rasmni ikki barmog'i bilan kattalashtiradi",
      "🛋️ Divanga tegishidan yarim soniya oldin «voy!» deydi"
    ],
    "optionsRu": [
      "🚪 Бодро входит на кухню и мгновенно теряет цель квеста",
      "⌚ Проверяет время на экране и тут же его забывает",
      "🤏 Пытается увеличить бумажное фото двумя пальцами",
      "🛋️ Говорит «ой!» за полсекунды до касания угла дивана"
    ]
  },
  {
    "id": 2164,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "Olam yuklanish ekranida {name} haqida qanday maslahat chiqadi?",
    "textRu": "Какая подсказка про {name} всплывает на экране загрузки мира?",
    "optionsUz": [
      "🍵 «Issiq choy ichmay turib qiyin topshiriq bermang»",
      "🍪 «Yegulikni qarovsiz qoldirsangiz, tezligi ikki oshadi»",
      "🗣️ «Bir gap aytaymi?» desa, barcha ishlar to'xtab qoladi",
      "🪫 «Past zaryadda sirli yugurish tezligi ochiladi»"
    ],
    "optionsRu": [
      "🍵 «Совет: не выдавайте сложные квесты до кружки чая»",
      "🍪 «Совет: бесхозный десерт резко ускоряет реакцию»",
      "🗣️ «Совет: фраза \"угадай что\" ставит мир на паузу»",
      "🪫 «Совет: на 1% заряда открывается турбоускорение»"
    ]
  },
  {
    "id": 2165,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "{name} kun o'rtasida bo'shliqqa tikilib qolsa, ichkarida nima bo'ladi?",
    "textRu": "Что происходит внутри {name}, когда взгляд внезапно зависает в пустоте?",
    "optionsUz": [
      "☁️ To'rtinchi sinf yozidan keraksiz xotira yuklanmoqda",
      "🎵 Orqa fon kuyi dramatik marshdan sho'x qo'shiqqa o'tdi",
      "🔄 Serverdan juda oddiy bitta so'z qidirib topilmayapti",
      "🤨 Chap qosh bilan Bluetooth aloqasi bir zumga uzildi"
    ],
    "optionsRu": [
      "☁️ Качается архивное неловкое воспоминание из детства",
      "🎵 Фоновая музыка резко меняется с эпика на старый поп",
      "🔄 Сервер ищет в облаке название самой обычной вещи",
      "🤨 На секунду отвалился Bluetooth у левой брови"
    ]
  },
  {
    "id": 2166,
    "category": "matrix_brain",
    "difficulty": "easy",
    "textUz": "{name} har hafta o'zi bilmay takrorlaydigan eng shubhali NPC iborasi?",
    "textRu": "Какую шаблонную фразу NPC {name} повторяет каждую неделю?",
    "optionsUz": [
      "🛌 «Yo'q, bugun aniq soat o'nda yotib uxlayman!»",
      "🔑 «G'alati, kalitni hozirgina shu yerga qo'ygandim-ku»",
      "🌬️ «Issig'i mayli, bugun shabadasi g'alati esyapti»",
      "🛍️ «Bu chiroyli paketni tashlama, hali kerak bo'ladi!»"
    ],
    "optionsRu": [
      "🛌 «Всё, сегодня железно ложусь спать ровно в десять!»",
      "🔑 «Странно, я же секунду назад клал ключи прямо сюда»",
      "🌬️ «Дело даже не в жаре, просто воздух сегодня хитрый»",
      "🛍️ «Не выкидывай этот крепкий пакет, ещё пригодится!»"
    ]
  },
  {
    "id": 2167,
    "category": "matrix_brain",
    "difficulty": "hard",
    "textUz": "Dasturchilar {name}ning tungi jurnalida qaysi xatoni 999 bor ko'rdi?",
    "textRu": "Какое красное предупреждение 999 раз всплыло в логах {name}?",
    "optionsUz": [
      "🚀 Diqqat: g'ayrat to'lqini faqat yarim tundan keyin keldi",
      "🧊 Xato: yangi ovqat chiqadi deb xolodilnik yana ochildi",
      "🥊 Ogoh: xayoliy dush bahsi yana sof g'alaba bilan tugadi",
      "🔋 Signal: muloqot quvvati 12 soniyada nolga tushib ketdi"
    ],
    "optionsRu": [
      "🚀 Внимание: пик мотивации найден строго после полуночи",
      "🧊 Ошибка: холодильник снова открыт в ожидании новинок",
      "🥊 Уведомление: воображаемый спор в душе выигран всухую",
      "🔋 Тревога: заряд общения упал с 80% до нуля за 12 секунд"
    ]
  },
  {
    "id": 2168,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "Qaysi ikkinchi darajali ish {name}ni doim asosiy maqsaddan chalg'itadi?",
    "textRu": "Какой побочный квест всегда отвлекает {name} от главной задачи?",
    "optionsUz": [
      "🗄️ Shoshilinch pallada bitta eski tortmani tartiblash",
      "🐈 Direktor qiyofasidagi ko'cha mushugini erkalatish",
      "🛒 Ikki dollar tejash uchun 42 ta buyumni solishtirish",
      "🪼 Yo'l yig'ish o'rniga chuqur dengiz meduzasini o'rganish"
    ],
    "optionsRu": [
      "🗄️ Внезапный разбор одного ящика посреди срочных дел",
      "🐈 Знакомство с важным уличным котом взглядом босса",
      "🛒 Сравнение 42 одинаковых товаров ради крошечной скидки",
      "🪼 Чтение фактов про глубоководных медуз вместо сборов"
    ]
  },
  {
    "id": 2169,
    "category": "matrix_brain",
    "difficulty": "easy",
    "textUz": "Qaysi maxfiy kod {name} quvvatini 4% dan birdan 100% ga sakratadi?",
    "textRu": "Какой чит-код мгновенно поднимает энергию {name} с 4% до 100%?",
    "optionsUz": [
      "🥟 «Tayyorlan, o'n daqiqada issiq somsa olib kelaman»",
      "🎙️ «Hozir aytaman, ishonmaysan!» deb boshlangan xabar",
      "🟢 To'rtta chorrahadan ketma-ket yashil chiroqda o'tish",
      "💵 Qishki kurtka cho'ntagidan unutilgan pul topib olish"
    ],
    "optionsRu": [
      "🥟 Шёпот: «Одевайся, через десять минут берём самсу»",
      "🎙️ Голосовое со стартом: «Ты сейчас просто не поверишь!»",
      "🟢 Волна из четырёх зелёных светофоров без остановки",
      "💵 Случайная купюра в кармане прошлогодней куртки"
    ]
  },
  {
    "id": 2170,
    "category": "matrix_brain",
    "difficulty": "hard",
    "textUz": "Tungi v9.4 yangilanishda {name}ning qaysi kulgili nuqsoni tuzatiladi?",
    "textRu": "Какой баг исправят в ночном обновлении прошивки {name} v9.4?",
    "optionsUz": [
      "🤐 «O'zingiz haqingizda ayting» deganda qotib qolish",
      "👖 Bo'sh cho'ntakda telefon titragandek tuyulishi",
      "🎬 Kino tanlash vaqtini 2 soatdan 1 soatga tushirish",
      "🙂 Ma'qullab bosh irg'ab, hech bir so'zni eshitmaslik"
    ],
    "optionsRu": [
      "🤐 Зависание после вопроса «расскажите о себе вкратце»",
      "👖 Ложная вибрация телефона в совершенно пустом кармане",
      "🎬 Сокращение выбора фильма на вечер с двух часов до часа",
      "🙂 Режим кивка с вежливой улыбкой при нулевой слышимости"
    ]
  },
  {
    "id": 2171,
    "category": "matrix_brain",
    "difficulty": "easy",
    "textUz": "Xabar o'rniga qo'ng'iroq kelsa, {name} ichidagi uchuvchilar nima qiladi?",
    "textRu": "Как пилоты в голове {name} реагируют на неожиданный звонок вместо чата?",
    "optionsUz": [
      "🚨 Qizil tugmani bosib, stol tagiga silliq sho'ng'iydi",
      "📵 Ekran tinchiguncha unga jiddiy qarab qimirlamaydi",
      "🗣️ «7 dan beri uyg'oqman» ovozini mashq qilib tomoq qiradi",
      "✉️ «Kechir, eshitmay qoldim» shablonini tayyorlab turadi"
    ],
    "optionsRu": [
      "🚨 Включают сирену и дружно ныряют под пульт управления",
      "📵 Молча гипнотизируют экран, пока звонок сам не утихнет",
      "🗣️ Репетируют бодрый голос «да я давно не сплю»",
      "✉️ Готовят шаблон «ой, не успел дотянуться, что хотел?»"
    ]
  },
  {
    "id": 2172,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "Soat 00:00 ga urishi bilan {name}da qaysi sirli kuch uyg'onadi?",
    "textRu": "Какой скрытый талант пробуждается в {name} ровно в полночь?",
    "optionsUz": [
      "🛋️ Butun xona mebelini bir o'zi qayta joylash ishtiyoqi",
      "📚 Seshanbagacha uchta xorijiy til o'rganish ishonchi",
      "🍬 Yopiq devor ortidan konfet qog'ozi shitirini eshitish",
      "🃏 Jiddiy yuz bilan ikki karra o'tkir hazil qilish kuchi"
    ],
    "optionsRu": [
      "🛋️ Неистовое желание прямо сейчас переставить всю мебель",
      "📚 Твёрдый план выучить три новых языка до вторника",
      "🍬 Сверхслух на тихий шелест фантика через две стены",
      "🃏 Двойная точность невозмутимых и внезапных шуток"
    ]
  },
  {
    "id": 2173,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "Soat 09:00 dan oldin simulyatsiya {name}ni qanday xato bilan chizadi?",
    "textRu": "С каким графическим сбоем мир прорисовывает {name} до 9 утра?",
    "optionsUz": [
      "⚡ Sochlari tortishish qonuniga bo'ysunmay tik turadi",
      "⏳ Yuz ifodasi «yuklanmoqda» holatida butunlay qotadi",
      "🐻 Ovozi ikki pog'ona pasayib, ulkan ayiqdek yangraydi",
      "🩴 Tapochkalar har tong ataylab teskari oyoqqa tushadi"
    ],
    "optionsRu": [
      "⚡ Причёска упрямо игнорирует законы земной гравитации",
      "⏳ Мимика лица застревает на значке долгой загрузки",
      "🐻 Голос падает на две октавы, как у сонного великана",
      "🩴 Тапочки упорно загружаются строго не на ту ногу"
    ]
  },
  {
    "id": 2174,
    "category": "matrix_brain",
    "difficulty": "hard",
    "textUz": "{name} miya xotirasining 88 foizini qaysi sirli papka egallagan?",
    "textRu": "Какая скрытая папка занимает 88% памяти в голове {name}?",
    "optionsUz": [
      "📺 2012-yilda ikki marta ko'rilgan kulgili reklama so'zlari",
      "🥐 Shahardagi eng arzon va mazali novvoyxonalar xaritasi",
      "📁 Yilma-yil saralangan kichik noqulay lahzalar arxivi",
      "🐱 Qo'shni uchta mushuk haqidagi batafsil fe'l-atvor fayli"
    ],
    "optionsRu": [
      "📺 Точные тексты странных рекламных роликов из 2012 года",
      "🥐 Подробная карта всех уютных пекарен и вкусных точек",
      "📁 Коллекция мелких неловкостей, разложенная по годам",
      "🐱 Полное досье на характер трёх соседских котов"
    ]
  },
  {
    "id": 2175,
    "category": "matrix_brain",
    "difficulty": "easy",
    "textUz": "«Nima yeymiz?» deyilganda {name}ning ichki tizimida nima sodir bo'ladi?",
    "textRu": "Что творится в системе {name} при вопросе «что будем есть?»",
    "optionsUz": [
      "🌀 Sovutgichi qattiq aylanib, mayin ko'k ekran chiqadi",
      "🗑️ Yerdagi barcha ma'lum taomlar nomi bir zumda o'chadi",
      "🔁 «Farqi yo'q» deb oltita taklifni ketma-ket rad etadi",
      "🥟 Ekranda yolg'iz bitta bug'li manti aylanib turadi"
    ],
    "optionsRu": [
      "🌀 Вентиляторы взвывают и всплывает тихий синий экран",
      "🗑️ Из памяти стираются названия всех блюд на планете",
      "🔁 Цикл «мне всё равно» с отменой шести вариантов подряд",
      "🥟 По центру медленно крутится одинокий горячий пельмень"
    ]
  },
  {
    "id": 2176,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "O'tgan oy {name} boshi uzra qaysi noyob yutuq nishoni yonib chiqdi?",
    "textRu": "Какое редчайшее достижение всплыло над головой {name} в прошлом месяце?",
    "optionsUz": [
      "🏅 Besh daqiqa barvaqt kelib, butun serverni hayratga soldi",
      "📞 Uzoq qo'ng'iroqni birinchi «xayr»ning o'zida yakunladi",
      "🛍️ Do'konga kirmay turib eski paketni uyidan eslab oldi",
      "🎧 Chigal quloqchinni ko'r-ko'rona olti soniyada yechdi"
    ],
    "optionsRu": [
      "🏅 Пришёл на пять минут раньше и смутил весь сервер",
      "📞 Завершил долгий звонок на самом первом «ну пока»",
      "🛍️ Вспомнил про свой пакет ещё до входа в магазин",
      "🎧 Распутал узел наушников вслепую за шесть секунд"
    ]
  },
  {
    "id": 2177,
    "category": "matrix_brain",
    "difficulty": "hard",
    "textUz": "Kuzatuvchi me'mor {name}ga qarab nega shoshilib qayd yozib qo'ydi?",
    "textRu": "Зачем архитектор симуляции срочно сделал заметку, увидев {name}?",
    "optionsUz": [
      "🔇 Ovqat ta'mini yaxshiroq sezish uchun televizorni o'chirdi",
      "🤖 Yo'ldan o'tgan kuryer robotga xushmuomala qo'l siltadi",
      "🧋 Bitta muzdek ichimlik bilan butun kayfiyati tiklandi",
      "🍉 Eng og'ir tarvuzni jiddiy chertib chalg'itmay topdi"
    ],
    "optionsRu": [
      "🔇 Убавил громкость ТВ, чтобы лучше распробовать соус",
      "🤖 Вежливо помахал на прощание роботу-доставщику",
      "🧋 Полностью обновил настроение одним холодным напитком",
      "🍉 Выбрал идеальный арбуз одним мудрым глухим стуком"
    ]
  },
  {
    "id": 2178,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "{name}ning uyqu dasturini uyquchi shogird yozganiga qaysi dalil bor?",
    "textRu": "Что доказывает: режим сна {name} писал очень сонный стажёр?",
    "optionsUz": [
      "🔊 Shovqinda uxlab qolib, bitta mayin pichirlashda uyg'onadi",
      "🦶 Qalin adyol yopinib, haroratga bitta oyog'ini chiqaradi",
      "⚡ Uch soat uxlasa sher, to'qqiz soat uxlasa xira tortadi",
      "🎢 Eng shirin uyquda go'yo yiqilgandek birdan cho'chiydi"
    ],
    "optionsRu": [
      "🔊 Засыпает под шум, но просыпается от тихого шёпота",
      "🦶 Кутается с головой, выставив одну ногу как термостат",
      "⚡ После трёх часов бодр, после девяти — словно в тумане",
      "🎢 В самый сладкий миг дёргается от фальшивого падения"
    ]
  },
  {
    "id": 2179,
    "category": "matrix_brain",
    "difficulty": "hard",
    "textUz": "{name}ning ichki brauzerida yopilmay musiqa chalayotgan oyna qaysi?",
    "textRu": "Какая вкладка в голове {name} вечно играет музыку и не закрывается?",
    "optionsUz": [
      "🔥 «Gaz jo'mragini aniq yopdimmi?» degan mitti shubha",
      "🎶 Payshanbadan beri aylanayotgan uch soniyalik naqorat",
      "💬 Smayliksiz kelgan qisqa «xo'p!» degan sirli javob",
      "🖊️ Yo'qolgan ruchka qopqoqlari qayerga ketishi jumbog'i"
    ],
    "optionsRu": [
      "🔥 Тихая искра сомнения: «Точно ли выключен утюг?»",
      "🎶 Трёхсекундный припев, играющий по кругу с четверга",
      "💬 Короткое сообщение «ок.» без единого смайлика",
      "🖊️ Вечная тайна, куда улетают потерянные колпачки ручек"
    ]
  },
  {
    "id": 2180,
    "category": "matrix_brain",
    "difficulty": "medium",
    "textUz": "O'zga sayyoraliklar {name} boshi tepasida qaysi yozuvni ko'rishadi?",
    "textRu": "Какую голограмму видят над головой {name} инопланетные наблюдатели?",
    "optionsUz": [
      "🫖 «Ehtiyot tuting: qiziqish, choy va biroz tartibsizlik»",
      "🥟 «Tamaddidan oldin tegmang; keyin eng sodiq ittifoqchi»",
      "🎭 «Tashqarida sokin, ichkarida katta opera ketmoqda»",
      "🧙 «So'nggi daqiqada mo'jiza yasovchi kamyob sehrgar»"
    ],
    "optionsRu": [
      "🫖 «Беречь: работает на чае, искрах и лёгком хаосе»",
      "🥟 «До перекуса не дразнить; после — вернейший союзник»",
      "🎭 «Снаружи полный штиль, внутри гремит громкая опера»",
      "🧙 «Редкий маг выживания в последних минутах дедлайна»"
    ]
  },
  {
    "id": 2181,
    "category": "mystery_rich",
    "difficulty": "easy",
    "textUz": "«Boy emasman» degan {name}ni qaysi kichik odati milliarder deb sotadi?",
    "textRu": "Какая мелочь выдаст, что {name} тайно стал миллиардером?",
    "optionsUz": [
      "🍿 Kinoteatrda eng katta chelak popkornni o'ylanmay oladi",
      "🔌 Simi ozgina bukilsa, zaryadnikni kulib yangisiga almashtiradi",
      "🤵 Ayvondagi bitta chivinni haydashga alohida xodim yollaydi",
      "🛥️ Oshning zo'rini muhokama qilishga yaxtada suzib keladi"
    ],
    "optionsRu": [
      "🍿 Не глядя на цену берёт гигантское ведро попкорна в кино",
      "🔌 Легко меняет зарядку при первом лёгком загибе провода",
      "🤵 Нанимает дворецкого во фраке ради одного комара",
      "🛥️ Приплывает на яхте чисто поспорить, где вкуснее плов"
    ]
  },
  {
    "id": 2182,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "{name} uch kunga izsiz g'oyib bo'ldi. Aslida qayerda yurgan chiqadi?",
    "textRu": "{name} таинственно пропал на три дня. Какой окажется правда?",
    "optionsUz": [
      "🐈 Ikki ko'cha mushuklari to'dasini yarashtirib qaytgan",
      "🏔️ Sof 5G izlab qorli cho'qqigacha bemalol chiqib ketgan",
      "🛌 Tog' uyida o'n ikkita yumshoq yostiqni sinovdan o'tkazgan",
      "🏘️ Sokin qishloqchada adashib faxriy oqsoqol saylangan"
    ],
    "optionsRu": [
      "🐈 Проводил мирные переговоры двух дворов котов",
      "🏔️ Ушёл на снежную вершину в погоне за идеальным 5G",
      "🛌 72 часа честно тестировал двенадцать подушек в шале",
      "🏘️ Случайно стал почётным хранителем тихой деревеньки"
    ]
  },
  {
    "id": 2183,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "{name} super jamoa yig'sa, qaysi g'alati xazinani o'marishga tushadi?",
    "textRu": "Ради какого странного трофея {name} соберёт команду для ограбления?",
    "optionsUz": [
      "📖 Mashhur somsapazning ziravorlar yozilgan sirli daftari",
      "🎛️ Hamma qo'shni darvozasini ochuvchi afsonaviy pult",
      "🫖 Ko'k choyni abadiy issiq saqlaydigan oltin choynak",
      "🎀 Divan ortiga ilish uchun muzeyning baxmal tasmasi"
    ],
    "optionsRu": [
      "📖 Заветная тетрадь специй самого известного пекаря",
      "🎛️ Мифический пульт, открывающий все шлагбаумы дворов",
      "🫖 Золотой чайник, вечно держащий кипяток горячим",
      "🎀 Бархатный канат из музея — красиво огородить диван"
    ]
  },
  {
    "id": 2184,
    "category": "mystery_rich",
    "difficulty": "easy",
    "textUz": "Lazer to'rli ombordan o'tayotganda {name}ni bir zumda nima fosh etadi?",
    "textRu": "Что мгновенно сорвёт дерзкий план {name} среди лазерных лучей?",
    "optionsUz": [
      "📱 10% poyabzal chegirmasi haqidagi baland ovozli xabar",
      "💎 Sakrash o'rtasida olmos oynada sochini to'g'rilashi",
      "🦆 Yoqut yonidagi chiyilloq sariq o'rdakchani bosib ko'rishi",
      "🤧 «Hech kim tovush chiqarmasin!» deb baland aksirishi"
    ],
    "optionsRu": [
      "📱 Громкий звон смс про скидку 10% на кроссовки",
      "💎 Пауза посреди сальто, чтобы поправить чёлку в стекле",
      "🦆 Искушение сжать резиновую уточку рядом с рубином",
      "🤧 Мощный чих сразу после шёпота «всем полная тишина!»"
    ]
  },
  {
    "id": 2185,
    "category": "mystery_rich",
    "difficulty": "hard",
    "textUz": "{name}ning millioner vasiyatnomasidagi eng kutilmagan shart qaysi?",
    "textRu": "Какой пункт станет самым странным в тайном завещании {name}?",
    "optionsUz": [
      "♟️ «Koshona shaxmatchi mushugimni yutgan odamga o'tadi»",
      "🐸 «Oltin memlar arxivim ellik yil ochilmay saqlansin»",
      "🥟 «Seyf kodi issiq somsani osoyishta yeganga beriladi»",
      "🅿️ «Eng zo'r parkovka joyim faqat mohir haydovchiga»"
    ],
    "optionsRu": [
      "♟️ «Особняк достанется тому, кто обыграет кота в шахматы»",
      "🐸 «Мой золотой архив мемов вскрыть ровно через 50 лет»",
      "🥟 «Код сейфа получит тот, кто спокойно съест жаркую самсу»",
      "🅿️ «Любимое место у подъезда — лучшему водителю двора»"
    ]
  },
  {
    "id": 2186,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "{name}ning maxfiy saroyidagi aylanma kitob javoni ortida nima bor?",
    "textRu": "Что скрывается за потайным книжным шкафом в особняке {name}?",
    "optionsUz": [
      "🏮 Yulduzli shiftli va chaqqon choy ustalari bor choyxona",
      "🧥 Faqat yumshoq keng xudilar saqlanadigan iliq ombor",
      "🎳 Mitti oltin o'rdakchalar uchun alohida bouling yo'lagi",
      "🌧️ Faqat yomg'ir ovozi qo'yadigan hashamatli uyqu zali"
    ],
    "optionsRu": [
      "🏮 Крытая чайхана под звёздами с мастерами заварки",
      "🧥 Охраняемый зал исключительно для мягких старых худи",
      "🎳 Уютный мини-боулинг для золотых фарфоровых уточек",
      "🌧️ Кинотеатр, где крутят лишь шум дождя ради сна"
    ]
  },
  {
    "id": 2187,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "Yarim tunda {name} eshigi yonida uch qora mashina to'xtadi. Kim tushdi?",
    "textRu": "В полночь у двери {name} встал чёрный кортеж. Кто вышел из машины?",
    "optionsUz": [
      "🥖 Oq qo'lqopli oshpaz — qo'lida yaltiroq issiq non patnisi",
      "🦉 Kumush qoshiq uchun elektron imzo so'ragan boyqush",
      "🐈 Yangi yuvilgan momiq mushukni qo'riqlagan uch soqchi",
      "🖊️ 2019-yilda yo'qolgan bitta ko'k ruchkani keltirgan kuryer"
    ],
    "optionsRu": [
      "🥖 Шеф в белых перчатках с горячим подносом лепёшек",
      "🦉 Сонная сова за подписью о доставке серебряной ложки",
      "🐈 Три грозных охранника вокруг пушистого мытого кота",
      "🖊️ Тихий курьер с синей ручкой, пропавшей в 2019 году"
    ]
  },
  {
    "id": 2188,
    "category": "mystery_rich",
    "difficulty": "easy",
    "textUz": "{name} tunda $500 million yutsa, do'stlari tushgacha nimadan sezadi?",
    "textRu": "Если {name} выиграет $500 миллионов ночью, как друзья узнают к обеду?",
    "optionsUz": [
      "🧀 Narxga qaramay har taomga qo'sh pishloq buyuraveradi",
      "🛸 Hovliga marvarid-oq uchar Cobaltda jimgina kirib keladi",
      "🎷 Musiqani almashtirish uchungina butun kafeni sotib oladi",
      "🔋 Hammaga konfetdek dizayner poverbanklar tarqatadi"
    ],
    "optionsRu": [
      "🧀 В каждое блюдо закажет двойной сыр без тени дрожи",
      "🛸 Плавно влетит во двор на перламутровом аэро-Cobalt",
      "🎷 Выкупит всё кафе чисто ради смены фоновой музыки",
      "🔋 Раздаст друзьям люксовые повербанки вместо конфет"
    ]
  },
  {
    "id": 2189,
    "category": "mystery_rich",
    "difficulty": "hard",
    "textUz": "{name} har kuzda xususiy samolyotda Shveysariyaga nega uchib turadi?",
    "textRu": "Зачем {name} каждую осень тайно летает на частном джете в Швейцарию?",
    "optionsUz": [
      "🪨 Tog' bankida bolalikdagi silliq toshini ziyorat qilishga",
      "🥐 Injiq novvoydan bittagina qarsildoq kruassan olishga",
      "🐐 Dono tog' echkisidan yillik hayot maslahati eshitishga",
      "👁️ Kiprik qoqmaslik bo'yicha yopiq jahon musobaqasiga"
    ],
    "optionsRu": [
      "🪨 Проведать в альпийском сейфе гладкий камушек детства",
      "🥐 Купить один идеальный круассан у ворчливого пекаря",
      "🐐 Получить мудрый совет года от тихого горного козла",
      "👁️ На закрытый мировой турнир по ледяному спокойствию"
    ]
  },
  {
    "id": 2190,
    "category": "mystery_rich",
    "difficulty": "easy",
    "textUz": "{name} «jonimdek asra» deb baxmal chamadon berdi. Ichidan nima chiqdi?",
    "textRu": "{name} вручил бархатный кейс со словами «береги!». Что там внутри?",
    "optionsUz": [
      "🛍️ O'n ikki xil o'lchamda tekis buklangan mustahkam paket",
      "🥟 Folgadan oltin nur sochayotgan issiq gigant somsa",
      "📓 Eng to'g'ri Wi-Fi parollari yozilgan eski daftar",
      "🧦 2021-yildan beri juftini kutayotgan uchta baxtli paypoq"
    ],
    "optionsRu": [
      "🛍️ Двенадцать идеально сложенных крепких пакетов",
      "🥟 Горячая самса в фольге, сияющая золотым светом",
      "📓 Потёртый блокнот с верными паролями от всех Wi-Fi",
      "🧦 Три верных носка, ждущих свои пары с 2021 года"
    ]
  },
  {
    "id": 2191,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "Hashamatli marmar mehmonxonaga {name} qaysi taxallus bilan yoziladi?",
    "textRu": "Под каким псевдонимом {name} селится в роскошные мраморные отели?",
    "optionsUz": [
      "🎩 «Graf Besh-Daqiqa-Kuting» — har doim viqor bilan",
      "🥐 «Bepul Nonushta Baroni» — birinchi qatorda turadi",
      "🪫 «Professor Bir-Foiz» — rozetkaga yaqin xona oladi",
      "🕶️ «Orqa O'rindiq Soyasi» — hech kimga bilinmay kiradi"
    ],
    "optionsRu": [
      "🎩 «Граф Пять-Минут» — с неизменной важной осанкой",
      "🥐 «Барон Шведского Стола» — с ранним пропуском в зал",
      "🪫 «Профессор Один Процент» — строго у главной розетки",
      "🕶️ «Лорд Дальнего Угла» — чтобы без лишнего шума"
    ]
  },
  {
    "id": 2192,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "Fotograflar tungi 2 da {name}ni sirli boy bilan tutib oldi. Mavzu nima?",
    "textRu": "Папарацци сняли ночной шёпот {name} с тайным магнатом. О чём речь?",
    "optionsUz": [
      "🥖 Nonning qarsildoq cheti zo'rmi yo yumshog'i — bahs",
      "🍢 Yashirin tungi shashlikxona manzilini almashishmoqda",
      "🏃 Raqibning sevimli yugurish yo'lagini sotib olish rejasi",
      "🔢 Hovli darvozasining yangi kodini sekin so'ramoqda"
    ],
    "optionsRu": [
      "🥖 Горячий спор: хрустящая корочка хлеба или мякиш",
      "🍢 Секретный обмен точкой скрытого ночного мангала",
      "🏃 План выкупить любимую беговую дорожку соперника",
      "🔢 Тихая просьба напомнить новый код от калитки двора"
    ]
  },
  {
    "id": 2193,
    "category": "mystery_rich",
    "difficulty": "hard",
    "textUz": "Katta boylik orttirgach, {name} $2 millionga qaysi jihozni buyurtiradi?",
    "textRu": "Какой гаджет за $2 миллиона {name} закажет на первом миллиарде?",
    "optionsUz": [
      "☂️ Boshi tepasida jimgina soyabon tutib uchuvchi dron",
      "🛏️ Yostiqni har 4 daqiqada ag'daradigan yumshoq kran",
      "🚪 Tonggi choygacha uyni bo'sh ko'rsatuvchi aqlli eshik",
      "🩴 Ovoz chaqirsa o'zi yugurib keladigan aqlli tapochka"
    ],
    "optionsRu": [
      "☂️ Бесшумный дрон, держащий идеальную тень над головой",
      "🛏️ Мягкий кран, крутящий подушку каждые четыре минуты",
      "🚪 Умную дверь, маскирующую свет до утренней кружки чая",
      "🩴 Тапочки на автопилоте, мчащиеся к ногам по хлопку"
    ]
  },
  {
    "id": 2194,
    "category": "mystery_rich",
    "difficulty": "easy",
    "textUz": "Tungi 3 da oshxonadan shirinlik olishda {name}ning bosh usuli qanday?",
    "textRu": "Какая главная тактика {name} в ночной вылазке к кухне в 3:00?",
    "optionsUz": [
      "🦶 G'ijirlaydigan aniq uchta taxtani yoddan aylanib o'tadi",
      "💡 Yorug'i chiqmasin deb eshikni millimetr bilan ochadi",
      "🧣 Shovqinli pechenye paketini uchta sochiqqa o'rab yirtadi",
      "🐈 Mushukni chalg'itish uchun orqasi bilan asta yuradi"
    ],
    "optionsRu": [
      "🦶 По памяти обходит ровно три предательские половицы",
      "💡 Тянет дверцу по миллиметру, глуша коварный луч света",
      "🧣 Заворачивает шуршащий пакет печенья в три полотенца",
      "🐈 Отходит спиной вперёд, запутывая бдительного кота"
    ]
  },
  {
    "id": 2195,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "{name}ning baland qasr derazasidagi eski teleskop nimani kuzatadi?",
    "textRu": "Куда круглосуточно направлен старинный телескоп в пентхаусе {name}?",
    "optionsUz": [
      "🥖 Novvoyxonada «issiq non» yozuvi chiqishini",
      "🕊️ Ikki balkondagi raqib kabutarlarning serialini",
      "📦 Kuryer kutib qolmasligi uchun katta ko'chani",
      "🌦️ Yomg'irdan oldin mashina yuvgan qo'shnilarni"
    ],
    "optionsRu": [
      "🥖 Не повесила ли пекарня за углом знак «свежая партия»",
      "🕊️ На ежедневную драму двух соперничающих голубей",
      "📦 На проспект, чтобы курьер не ждал ни лишней секунды",
      "🌦️ Кто из соседей успел помыть авто прямо перед грозой"
    ]
  },
  {
    "id": 2196,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "{name} tropik orol sotib olsa, sohilida qanday qoida osilib turadi?",
    "textRu": "Какое правило встретит яхты на личном тропическом острове {name}?",
    "optionsUz": [
      "📧 «Ish xatlari qirg'oq chizig'ida sehrli yo'qoladi»",
      "🌊 «Budilnik taqiq: faqat to'lqin yo choy hidi uyg'otadi»",
      "🥐 «Orol pul birligi: samimiy maqtov va issiq pishiriq»",
      "🥭 «Ogohlantirmay qo'ng'iroq qilgandan uchta shirin mango»"
    ],
    "optionsRu": [
      "📧 «Рабочие письма исчезают, не доплывая до рифа»",
      "🌊 «Будильники запрещены: подъём от волн и запаха чая»",
      "🥐 «Валюта острова: добрые шутки и свежая выпечка»",
      "🥭 «Звонок без предупреждения стоит три спелых манго»"
    ]
  },
  {
    "id": 2197,
    "category": "mystery_rich",
    "difficulty": "hard",
    "textUz": "{name} qaysi oddiy buyum ichida xazina xaritasi borligiga ishonadi?",
    "textRu": "Какую простую вещь {name} хранит как тайную карту сокровищ?",
    "optionsUz": [
      "☕ Yo'l bo'yi kafesidan qolgan kofe dog'li eski salfetkani",
      "🦆 To'rtburchak o'rdaklar chizilgan bolalik daftarini",
      "🫖 Buvining yengilmas cho'yan choynagining qirilgan tagini",
      "🚇 2014-yildan beri o'chmay kelayotgan metro kartasini"
    ],
    "optionsRu": [
      "☕ Салфетку с загадочным пятном кофе с трассы",
      "🦆 Детскую тетрадку с подозрительно квадратными утками",
      "🫖 Потёртое дно неубиваемого бабушкиного чайника",
      "🚇 Мятый билет 2014 года, упорно не желающий выцветать"
    ]
  },
  {
    "id": 2198,
    "category": "mystery_rich",
    "difficulty": "medium",
    "textUz": "G'oyib bo'lgan {name}ning telefon nuqtasi xaritada qayerda miltillaydi?",
    "textRu": "Где на карте мира мигает точка телефона исчезнувшего {name}?",
    "optionsUz": [
      "☕ Aeroportdagi shinam qahvaxona atrofida tinch aylanadi",
      "📚 Ko'hna kitob do'konida olti soatdan beri qimirlamaydi",
      "🍦 Mashhur ko'chma muzqaymoq mashinasi ortidan chopadi",
      "⛈️ Baland tepalikda choy ichib chaqmoq tomosha qilmoqda"
    ],
    "optionsRu": [
      "☕ Мирно кружит возле уютной кофейни в аэропорту",
      "📚 Шесть часов замерла в глубине старинной книжной лавки",
      "🍦 Загадочно петляет строго за фургоном с мороженым",
      "⛈️ Стоит на тихом холме с видом на далёкие молнии"
    ]
  },
  {
    "id": 2199,
    "category": "mystery_rich",
    "difficulty": "hard",
    "textUz": "Yopiq milliarderlar auksionida {name} nima uchun raqamini tez ko'tardi?",
    "textRu": "На какой лот {name} резко поднял табличку на тайном аукционе?",
    "optionsUz": [
      "👑 Bug'li manti shaklidagi yaltiroq o'rta asr toji",
      "🪑 Dushanbani butunlay davolovchi afsonaviy yumshoq kreslo",
      "🖼️ «Ertaga tongda boshlayman» nomli oppoq bo'sh kartina",
      "🔔 Chalinganda salqin bahor shabadasini chaqiruvchi qo'ng'iroq"
    ],
    "optionsRu": [
      "👑 Блестящая корона в форме идеального горячего манта",
      "🪑 Мифическое кресло, целиком отменяющее усталость дня",
      "🖼️ Белый холст в золотой раме «Начну завтра с утра»",
      "🔔 Бронзовый колокольчик, зовущий тёплый весенний ветер"
    ]
  },
  {
    "id": 2200,
    "category": "mystery_rich",
    "difficulty": "easy",
    "textUz": "{name} eng yaqin do'stiga qoldirgan qizil konvert qaysi gap bilan tugaydi?",
    "textRu": "Какой фразой кончается красный конверт, оставленный {name} другу?",
    "optionsUz": [
      "⛲ «Yana yo'qolsam, avval favvora yonidagi stoldan qara»",
      "📱 «Olimlar topmay turib 2017-yilgi xira rasmimni o'chir»",
      "🫖 «Choynakni issiq tut — yangi ertaklar bilan qaytaman»",
      "🍿 «Asl xazina orqa qatorga yashirgan yeguliklarimiz edi»"
    ],
    "optionsRu": [
      "⛲ «Если снова исчезну — сперва проверь столик у фонтана»",
      "📱 «Удали мои мутные черновики 2017 года до историков»",
      "🫖 «Держи чайник тёплым — скоро вернусь с историями»",
      "🍿 «Главным кладом были снеки, спрятанные на задний ряд»"
    ]
  },
  {
    "id": 2201,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "{name} krashi oldida qoqilib yiqilsa, o'zini qanday qutqaradi?",
    "textRu": "{name} эффектно падает перед крашем. Как выйдет из ситуации?",
    "optionsUz": [
      "🤸 «Yangi raqs trendini sinadim» deb turadi",
      "🔎 Yerga quloq tutib: «Zilzila yaqin» deydi",
      "😴 O'sha yerda uxlab qolgandek yotaveradi",
      "🎭 «Tushish ssenariyda bor edi» deb ta'zim qiladi"
    ],
    "optionsRu": [
      "🤸 Заявляет: «Это репетиция нового тренда»",
      "🔎 Слушает асфальт: «Кажется, дрожит плита»",
      "😴 Притворяется, что давно тут прилег поспать",
      "🎭 Кланяется: «Трюк выполнен без дублера»"
    ]
  },
  {
    "id": 2202,
    "category": "crush_chaos",
    "difficulty": "easy",
    "textUz": "Sevgi eliksirini adashib choydan ichsa, {name} kimga oshiq bo'ladi?",
    "textRu": "{name} случайно выпил любовное зелье из чайника. В кого влюбится?",
    "optionsUz": [
      "🪞 Oynadagi uyqusiragan o'zining aksiga",
      "🍞 Nonvoyxonadagi eng qarsildoq patirga",
      "🐈 O'zini mensimaydigan qo'shni mushukka",
      "🛋 Divandagi eng yumshoq eski yostiqqa"
    ],
    "optionsRu": [
      "🪞 В свое сонное отражение в микроволновке",
      "🍞 В самую хрустящую горячую лепешку",
      "🐈 В надменного дворового кота соседа",
      "🛋 В тот самый продавленный угол дивана"
    ]
  },
  {
    "id": 2203,
    "category": "crush_chaos",
    "difficulty": "hard",
    "textUz": "{name} uchun mutlaqo tushunarsiz, lekin kuchli «yashil bayroq» nima?",
    "textRu": "Самый абсурдный «зеленый флаг», от которого тает {name}?",
    "optionsUz": [
      "🦆 Kabutarlar bilan jiddiy salomlashishi",
      "🥟 Mantini qo'lda, lekin qirolcha yeyishi",
      "🔋 Telefoni quvvati doim 94% dan tushmasligi",
      "🔊 4 daqiqalik ovozlini zavq bilan eshitishi"
    ],
    "optionsRu": [
      "🦆 Уважительно здоровается с каждым голубем",
      "🥟 Ест манты руками, как королевская особа",
      "🔋 Зарядка телефона никогда не ниже 94%",
      "🔊 С радостью слушает голосовые по 4 минуты"
    ]
  },
  {
    "id": 2204,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "Krashi «o'qildi»da qoldirib stori qo'ysa, {name} nima qiladi?",
    "textRu": "Краш прочитал, не ответил и выложил сторис. Ход {name}?",
    "optionsUz": [
      "🌙 Tungi 03:00 da sirli qora osmon qo'yadi",
      "🫖 Choynak rasmiga chuqur falsafa yozadi",
      "🛸 Avatarni olib sirli rejimga o'tib ketadi",
      "🔥 O'sha storiga adashib olov bosib qo'yadi"
    ],
    "optionsRu": [
      "🌙 В 03:00 постит загадочное фото темного неба",
      "🫖 Ставит цитату про тишину на фоне чайника",
      "🛸 Удаляет аватарку и уходит в режим тайны",
      "🔥 Случайно лепит огонек и роняет телефон"
    ]
  },
  {
    "id": 2205,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "Ilk uchrashuvda ofitsiant {name}ga sirli konvert tutqazsa, ichida nima?",
    "textRu": "На первом свидании официант дает {name} секретный конверт. Что там?",
    "optionsUz": [
      "📜 Do'stlari yozgan 12 betlik yo'riqnoma",
      "🧾 Choyxonadan qolib ketgan eski hisob cheki",
      "🔮 «Ikkinchi salatni olma» degan bashorat",
      "🗺 Oshxona orqali chizilgan qochish xaritasi"
    ],
    "optionsRu": [
      "📜 Инструкция от друзей на двенадцать страниц",
      "🧾 Прошлогодний счет за три чайника чая",
      "🔮 Предсказание: «Второй салат не заказывай»",
      "🗺 План экстренного побега через кухню"
    ]
  },
  {
    "id": 2206,
    "category": "crush_chaos",
    "difficulty": "easy",
    "textUz": "{name} krashining sevimli krujkasini tasodifan sindirsa, bahonasi?",
    "textRu": "{name} случайно разбил любимую кружку краша. Какова легенда?",
    "optionsUz": [
      "👻 «Bu yerda qadimiy sharpa bor» deb pichirlaydi",
      "🧲 «Bugun kafeda gravitatsiya kuchayibdi» deydi",
      "🎨 Siniqlardan zamonaviy san'at asari yasaydi",
      "🛒 5 daqiqada xuddi shunisidan oltita topadi"
    ],
    "optionsRu": [
      "👻 Шепчет, что это проснулся местный полтергейст",
      "🧲 Винит аномальный скачок гравитации в кафе",
      "🎨 Выдает осколки за «модный перформанс»",
      "🛒 За пять минут находит шесть точно таких же"
    ]
  },
  {
    "id": 2207,
    "category": "crush_chaos",
    "difficulty": "hard",
    "textUz": "{name} sevgi izhori o'rniga adashib qanday xabar yuborib qo'yadi?",
    "textRu": "Какое сообщение {name} случайно отправит вместо признания в любви?",
    "optionsUz": [
      "🍞 «Qaytishda ikkita issiq non olvol, xo'pmi»",
      "🐸 Boshida toj kiygan xafa qurbaqa stikeri",
      "📋 Onasiga tayyorlagan bozorlik ro'yxatini",
      "🎙 3 daqiqalik chuqur xo'rsinish ovozlisini"
    ],
    "optionsRu": [
      "🍞 «Захвати по дороге две горячие лепешки»",
      "🐸 Стикер грустной лягушки в золотой короне",
      "📋 Список продуктов, скопированный у мамы",
      "🎙 Голосовое на три минуты с одним вздохом"
    ]
  },
  {
    "id": 2208,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "Romantik sayrda qo'shni it {name}ning tuflisini olib qochsa-chi?",
    "textRu": "На романтической прогулке пес утащил кроссовок {name}. Что дальше?",
    "optionsUz": [
      "👑 «Zolushka ertagimiz boshlandi» deb kuladi",
      "🤝 It bilan yarimta somsaga muzokara qiladi",
      "🩰 Bir oyoqda yulduzdek sakrab sayr qiladi",
      "🏃 Tufli uchun Olimpiada rekordi o'rnatadi"
    ],
    "optionsRu": [
      "👑 Заявляет: «Теперь мы в сказке про Золушку»",
      "🤝 Выменивает обувь на половину самсы",
      "🩰 Идет дальше на одной ноге как звезда",
      "🏃 Ставит мировой рекорд по спринту за псом"
    ]
  },
  {
    "id": 2209,
    "category": "crush_chaos",
    "difficulty": "easy",
    "textUz": "{name} uchun eng g'alati «qizil bayroq» qaysi biri bo'lardi?",
    "textRu": "Из-за какого странного «красного флага» {name} свернет свидание?",
    "optionsUz": [
      "☕ Choyni qoshiq bilan o'ta jim aralashtirsa",
      "📱 Har bir «ok» oxiriga jiddiy nuqta qo'ysa",
      "🍕 Pitsani qaychi bilan qirqib o'tirsa",
      "🌙 «Men umuman mem ko'rmayman» deb aytsa"
    ],
    "optionsRu": [
      "☕ Слишком бесшумно размешивает сахар в чае",
      "📱 Ставит суровую точку после каждого «ок»",
      "🍕 Аккуратно стрижет пиццу ножницами",
      "🌙 Серьезно говорит: «Я не смотрю мемы»"
    ]
  },
  {
    "id": 2210,
    "category": "crush_chaos",
    "difficulty": "hard",
    "textUz": "{name} eng uyatli eski flirtini o'chirish uchun nima berardi?",
    "textRu": "Что {name} готов отдать, чтобы стереть свой самый кринжовый флирт?",
    "optionsUz": [
      "🚀 Uch oylik uzilmaydigan tezkor internetini",
      "🧦 O'ng oyog'idagi barcha sevimli paypoqlarini",
      "🏆 Maktabda yutib olgan faxriy yorlig'ini",
      "🥟 Bir yillik eng mazali qovurma chuchvarani"
    ],
    "optionsRu": [
      "🚀 Три месяца идеального Wi-Fi без сбоев",
      "🧦 Все правые носки из домашней коллекции",
      "🏆 Грамоту за третье место по бегу в школе",
      "🥟 Годовой абонемент на домашние пельмени"
    ]
  },
  {
    "id": 2211,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "Krashi «bandman» deb xuddi shu kafega kirib kelsa, {name}?",
    "textRu": "Краш написал «я занят» и зашел в то же кафе. Реакция {name}?",
    "optionsUz": [
      "🪴 Kaktus orqasiga o'tib mebelga aylanadi",
      "🕶 «Adashdingiz, men egizagiman» deb ketadi",
      "📰 Menyuni teskari ushlab josusdek o'qiydi",
      "👋 «Sizni ham klonlashdimi?» deb qo'l siltaydi"
    ],
    "optionsRu": [
      "🪴 Сливается с фикусом и прикидывается декором",
      "🕶 Встает: «Не путайте, я из пары близнецов»",
      "📰 Прячется за меню, держа его вверх ногами",
      "👋 Машет: «О, тебя тоже сегодня клонировали?»"
    ]
  },
  {
    "id": 2212,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "{name} sirli muxlisdan guldasta emas, katta savat olsa, ichida nima?",
    "textRu": "Тайный поклонник прислал {name} не букет, а странную корзину. Там?",
    "optionsUz": [
      "🧅 Chiroyli lentaga o'ralgan beshta piyoz",
      "🔋 Har xil telefon uchun 14 ta zaryadchik",
      "🦝 «Menga qarab tur» degan xatli kichik yenot",
      "🍪 «Tungi 03:00 da och» yozuvli pechenyelar"
    ],
    "optionsRu": [
      "🧅 Пять луковиц, перевязанных атласной лентой",
      "🔋 Четырнадцать зарядок под любые разъемы",
      "🦝 Крошечный енот с запиской «присмотри»",
      "🍪 Набор печенья с пометкой «вскрыть в 03:00»"
    ]
  },
  {
    "id": 2213,
    "category": "crush_chaos",
    "difficulty": "easy",
    "textUz": "Uchrashuvda jimlik 15 soniya cho'zilsa, {name} qanday mavzu ochadi?",
    "textRu": "На свидании повисла пауза на 15 секунд. Чем {name} ее разобьет?",
    "optionsUz": [
      "🦖 «Dinozavrlar qaysi choyni ko'p ichardi?»",
      "🌙 «Senga ham xolodilnik tunda pichirlaydimi?»",
      "🐘 «Fillar sakray olmasligidan xafamikan?»",
      "🛸 «Domofoningni o'zga sayyoralikka tekshir»"
    ],
    "optionsRu": [
      "🦖 «Как думаешь, какой чай пили динозавры?»",
      "🌙 «Тебе тоже ночью холодильник что-то шепчет?»",
      "🐘 «Слоны грустят, что не умеют прыгать?»",
      "🛸 «Свой домофон на инопланетян проверял?»"
    ]
  },
  {
    "id": 2214,
    "category": "crush_chaos",
    "difficulty": "hard",
    "textUz": "Kupidon o'qi adashib {name}ning telefoniga tegsa nima bo'ladi?",
    "textRu": "Стрела Амура промахнулась и попала в телефон {name}. Что случится?",
    "optionsUz": [
      "📱 T9 har bir qisqa so'zni she'rga aylantiradi",
      "🔔 Budilnik tongda serenada kuylab uyg'otadi",
      "🧭 Navigator faqat krashining uyiga boshlaydi",
      "📸 Kamera yurakchasiz rasm olishdan bosh tortadi"
    ],
    "optionsRu": [
      "📱 Т9 начнет переписывать все чаты в стихи",
      "🔔 Будильник запоет серенаду вместо сирены",
      "🧭 Навигатор поведет только к дому краша",
      "📸 Камера откажется снимать без сердечек"
    ]
  },
  {
    "id": 2215,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "{name} o'zini o'ta sirli va jozibali ko'rsatmoqchi bo'lsa nima qiladi?",
    "textRu": "Как {name} включает режим загадочности перед своей симпатией?",
    "optionsUz": [
      "🪟 Yomg'irsiz jaziramada ham oynaga termuladi",
      "🧣 Xayoliy detektiv plashini to'g'rilab qo'yadi",
      "⏱ Har bir javobni atay 17 daqiqa kechiktiradi",
      "🧃 Sharbatni go'yo qadimiy eliksirdek ho'playdi"
    ],
    "optionsRu": [
      "🪟 Томно смотрит в окно даже в ясную жару",
      "🧣 Поправляет воображаемый плащ детектива",
      "⏱ Выдерживает ровно 17 минут перед ответом",
      "🧃 Пьет сок из трубочки с видом мыслителя"
    ]
  },
  {
    "id": 2216,
    "category": "crush_chaos",
    "difficulty": "easy",
    "textUz": "Krashi tonggi 06:00 da yugurishga chaqirsa, {name} qanday javob beradi?",
    "textRu": "Краш зовет на пробежку в 06:00 утра. Каков ответ {name}?",
    "optionsUz": [
      "🚕 «Men yoningda taksida chapak chalib boraman»",
      "⏰ «Albatta!» deb 11 ta budilnik qo'yib uxlaydi",
      "🧘 «Men ruhan marafon yuguraman» deb yozadi",
      "👟 Forma olib, bog' oldida bitta rasm tushadi"
    ],
    "optionsRu": [
      "🚕 «Я поеду рядом на такси и буду хлопать»",
      "⏰ Пишет «конечно!» и ставит 11 будильников",
      "🧘 Отвечает, что практикует бег во сне",
      "👟 Покупает форму ради одного фото у парка"
    ]
  },
  {
    "id": 2217,
    "category": "crush_chaos",
    "difficulty": "hard",
    "textUz": "Jimjit kafeda {name}ning qorni baland quldirasa, qanday bahona aytadi?",
    "textRu": "На тихом свидании у {name} громко заурчал живот. Какая версия?",
    "optionsUz": [
      "📱 «Yangi ringtonim — tumandagi yo'lbars»",
      "🌩 «Uzoqdan momaqaldiroq kelyapti shekilli»",
      "🐉 «Cho'ntagimda kichkina ajdarho uyg'ondi»",
      "🎻 «Kontrabaschi past notani zo'r chaldi-ya»"
    ],
    "optionsRu": [
      "📱 «Это новый рингтон — рык тигра в тумане»",
      "🌩 «Похоже, за окном начинается гроза»",
      "🐉 «Не пугайся, в кармане проснулся дракон»",
      "🎻 «Слышал, как низко взял контрабас?»"
    ]
  },
  {
    "id": 2218,
    "category": "crush_chaos",
    "difficulty": "medium",
    "textUz": "{name} romantik kinodagi qaysi mashhur sahnani albatta buzib qo'yardi?",
    "textRu": "Какую сцену из ромкома {name} гарантированно завалил бы в жизни?",
    "optionsUz": [
      "🌧 Yomg'irda yugurib, chuqur ko'lmakka tushadi",
      "🎸 Serenadani qo'shni podyezd tagida aytadi",
      "🌹 Gulni nafis uzatib, to'satdan aksiradi",
      "🚕 «To'xta!» deb begona taksini quvlab ketadi"
    ],
    "optionsRu": [
      "🌧 Эффектный бег под дождем ровно до лужи",
      "🎸 Серенада под окном не того подъезда",
      "🌹 Попытка галантно протянуть розу с чихом",
      "🚕 Драматичная погоня не за тем такси"
    ]
  },
  {
    "id": 2219,
    "category": "crush_chaos",
    "difficulty": "easy",
    "textUz": "{name} krashining 2021-yilgi rasmini adashib layklab qo'ysa-chi?",
    "textRu": "{name} случайно лайкнул фото краша за 2021 год. План спасения?",
    "optionsUz": [
      "✈️ Boshqa qit'aga chipta narxini izlaydi",
      "❤️ Hamma rasmini layklab «arxiv kuni» deydi",
      "🦝 «Uzr, mushugim tarix tekshirdi» deb yozadi",
      "🔌 Sahifani yopib tog'da choy damlaydi"
    ],
    "optionsRu": [
      "✈️ Сразу гуглит билеты на другой континент",
      "❤️ Лайкает все подряд под видом ревизии",
      "🦝 Пишет: «Извини, кот проверял историю»",
      "🔌 Удаляет страницу и уезжает в горы к чаю"
    ]
  },
  {
    "id": 2220,
    "category": "crush_chaos",
    "difficulty": "hard",
    "textUz": "{name}ning qalbini ochadigan maxfiy parol aslida qanday eshitiladi?",
    "textRu": "Как на самом деле звучит секретный пароль к сердцу {name}?",
    "optionsUz": [
      "🥟 «Senga ham bir porsiya issiq olib keldim»",
      "🔇 «Rejalarni bekor qilib, choy ichib dam ol»",
      "🔮 «O'tir, sendan yashirgan zo'r g'iybat bor»",
      "🔋 «Pauerbankimni ol, quvvati yuz foiz»"
    ],
    "optionsRu": [
      "🥟 «Я и на тебя порцию горячего захватил»",
      "🔇 «Давай отменим все планы и попьем чай»",
      "🔮 «Сядь, я узнал такую тайну — закачаешься»",
      "🔋 «Держи пауэрбанк, он заряжен до ста»"
    ]
  },
  {
    "id": 2221,
    "category": "friend_conspiracy",
    "difficulty": "easy",
    "textUz": "Tungi 03:00 da «chamadan ol, chiq!» desangiz, {name} nima so'raydi?",
    "textRu": "Вы звоните {name} в 03:00: «Бери чемодан, выходим!» Первый вопрос?",
    "optionsUz": [
      "🍞 «Yo'lga issiq non bilan termos olaymi?»",
      "🧥 «Qalin kurtka kiyaymi yoki shippakmi?»",
      "🎭 «Yangi hujjatda ismim kim bo'ladi?»",
      "😴 «Yana besh daqiqa uxlasam maylimi?»"
    ],
    "optionsRu": [
      "🍞 «Бутерброды и термос с чаем брать?»",
      "🧥 «Нам пуховики нужны или сразу шлепки?»",
      "🎭 «Как меня теперь зовут по документам?»",
      "😴 «А можно я еще пять минут посплю?»"
    ]
  },
  {
    "id": 2222,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "{name} uchun eng ishonchli soxta alibini do'stlari qanday to'qiydi?",
    "textRu": "Какое железное алиби друзья придумают для {name} за три секунды?",
    "optionsUz": [
      "🐈 «Besh soat mushukchani daraxtdan oldik»",
      "🎲 «Mahalla shaxmat finaliga hakamlik qildi»",
      "🛸 «Aloqasiz liftda vaqt ichida qolib ketdik»",
      "🫖 «Uch choynak choyda falsafa yuritdik»"
    ],
    "optionsRu": [
      "🐈 «Пять часов снимали котенка с тополя»",
      "🎲 «Судил районный турнир по шахматам»",
      "🛸 «Застряли в лифте без связи и времени»",
      "🫖 «Обсуждали философию за третьим чайником»"
    ]
  },
  {
    "id": 2223,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "Guruh chatida 247 ta o'qilmagan xabar to'plansa, {name} nima qiladi?",
    "textRu": "В общем чате накопилось 247 сообщений. Как поступит {name}?",
    "optionsUz": [
      "🤡 Oxiriga tavakkal «to'liq qo'shilaman» yozadi",
      "🍿 Choy damlab detektiv kitobdek o'qiydi",
      "🐸 Bitta sirli stiker tashlab yana yo'qoladi",
      "📢 «Serialni ikki qatorda aytib bering!» deydi"
    ],
    "optionsRu": [
      "🤡 Пишет в конце «полностью согласен» наугад",
      "🍿 Заваривает чай и читает как детектив",
      "🐸 Кидает странный стикер и снова исчезает",
      "📢 Требует пересказать сериал в двух словах"
    ]
  },
  {
    "id": 2224,
    "category": "friend_conspiracy",
    "difficulty": "easy",
    "textUz": "Jiddiy majlisda do'sti bilan ko'z urishtirsa, {name}ga nima bo'ladi?",
    "textRu": "{name} поймал взгляд друга на серьезной встрече. Что произойдет?",
    "optionsUz": [
      "🙊 Yo'tal bahonasida kulgisini yashiradi",
      "🗿 Qoshi bilan maxfiy telegraf yuboradi",
      "📝 Daftarga katta qilib «QARAMA!» deb yozadi",
      "🪑 Ruchkasini atay tushirib stol tagiga kiradi"
    ],
    "optionsRu": [
      "🙊 Маскирует приступ смеха под важный кашель",
      "🗿 Включает бровями секретный телеграф",
      "📝 Пишет огромными буквами «НЕ СМОТРИ»",
      "🪑 Срочно роняет ручку и живет под столом"
    ]
  },
  {
    "id": 2225,
    "category": "friend_conspiracy",
    "difficulty": "hard",
    "textUz": "Agar do'stlar chati muzeyga aylansa, {name} qaysi eksponat bo'ladi?",
    "textRu": "Если ваш чат станет музеем, каким экспонатом там будет {name}?",
    "optionsUz": [
      "🎙 «7 daqiqalik afsonaviy ovozli xabar»",
      "👻 «Doim chiqyapman deydigan sirli sharpa»",
      "🌙 «Tungi 04:00 dagi koinot faylasufi»",
      "🖼️ «Har qanday dardga tayyor memlar ombori»"
    ],
    "optionsRu": [
      "🎙 «Легендарное голосовое на семь минут»",
      "👻 «Призрак, который вечно почти вышел»",
      "🌙 «Ночной философ 04:00 утра в сети»",
      "🖼️ «Хранитель мемов на любой случай жизни»"
    ]
  },
  {
    "id": 2226,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "{name} «5 daqiqada chiqaman» deb yozsa, aslida u qayerda bo'ladi?",
    "textRu": "{name} написал «выхожу через 5 минут». Где находится на деле?",
    "optionsUz": [
      "🛏 Hali ko'rpada gravitatsiya bilan bahslashadi",
      "🧦 Yo'qolgan ikkinchi paypog'ini qidiryapti",
      "🚿 Hozirgina sochiq tomonga qarab turibdi",
      "☕ «Tezgina ichay» deb choynak qo'yib qo'ygan"
    ],
    "optionsRu": [
      "🛏 Лежит под одеялом и спорит с гравитацией",
      "🧦 Ведет розыск второго пропавшего носка",
      "🚿 Только смотрит в сторону полотенца",
      "☕ Решил «быстренько» вскипятить чайник"
    ]
  },
  {
    "id": 2227,
    "category": "friend_conspiracy",
    "difficulty": "hard",
    "textUz": "Maxfiy jamiyat tuzsangiz, {name}ga qaysi sirli lavozim tegardi?",
    "textRu": "Какую должность получил бы {name} в вашем тайном обществе?",
    "optionsUz": [
      "🫖 Bosh choy damlovchi va ruhiy maslahatchi",
      "🚨 Vahimani bir soniyada tarqatuvchi vazir",
      "🔑 Hamma parolni unutib qo'yuvchi xazinachi",
      "🔎 Qo'shni mahalla yangiliklari vaziri"
    ],
    "optionsRu": [
      "🫖 Главный хранитель чайника и мудрых пауз",
      "🚨 Министр паники за половину секунды",
      "🔑 Казначей, забывший пароль от сейфа",
      "🔎 Министр срочных сплетен и расследований"
    ]
  },
  {
    "id": 2228,
    "category": "friend_conspiracy",
    "difficulty": "easy",
    "textUz": "{name} sirni saqlay olishiga necha foiz kafolat berish mumkin?",
    "textRu": "Насколько надежно {name} хранит суперсекретную тайну друга?",
    "optionsUz": [
      "🔒 100%, chunki bir daqiqada unutib qo'yadi",
      "🤐 50%, hamma sir yuzidan o'qilib turadi",
      "📢 «Hech kimga aytma» deb yana birga aytadi",
      "🗿 Qadimiy sfinks haykalidek jim turaveradi"
    ],
    "optionsRu": [
      "🔒 На 100%, потому что забудет через минуту",
      "🤐 На 50%, все написано на лице бегущей строкой",
      "📢 Делится «строго по секрету» еще с одним",
      "🗿 Молчит крепче древнеегипетского сфинкса"
    ]
  },
  {
    "id": 2229,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "Do'stlar chatiga begona odam kirib qolsa, {name} nima deb yozadi?",
    "textRu": "В ваш секретный чат случайно попал незнакомец. Первая фраза {name}?",
    "optionsUz": [
      "🥟 «Kirganing yaxshi, pitsaga pul tashla»",
      "🛸 «Beshinchi agent, kod so'zini ayting!»",
      "👑 «Kirish faqat mushugingiz rasmi bilan»",
      "🚪 Vahimada o'zi chatdan chiqib ketib qoladi"
    ],
    "optionsRu": [
      "🥟 «Раз уж зашел, скидывайся на пиццу»",
      "🛸 «Агент Пять, назовите кодовое слово!»",
      "👑 «Вход строго с фото своего кота»",
      "🚪 В панике сам выходит из собственного чата"
    ]
  },
  {
    "id": 2230,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "Notanish shaharda yo'ldan adashsangiz, {name} o'zini qanday tutadi?",
    "textRu": "Компания заблудилась в незнакомом городе. Поведение {name}?",
    "optionsUz": [
      "🧭 «Qisqa yo'l bilaman» deb bog'ga burib ketadi",
      "📸 Kamera yoqib: «Zo'r vlog bo'ldi!» deydi",
      "🥐 Avval eng yaqin nonvoyxonani qidiradi",
      "👑 Shu mahallada o'sgandek ishonchli yuradi"
    ],
    "optionsRu": [
      "🧭 «Я знаю короткий путь» — и уводит в парк",
      "📸 Открывает камеру: «Ребят, шикарный влог!»",
      "🥐 Первым делом ищет ближайшую пекарню",
      "👑 Уверенно делает вид, что вырос в этом дворе"
    ]
  },
  {
    "id": 2231,
    "category": "friend_conspiracy",
    "difficulty": "hard",
    "textUz": "Qachon {name} «bularni tanimayman» deb narigi betga o'tib ketadi?",
    "textRu": "Когда {name} переходит дорогу со словами «я их не знаю»?",
    "optionsUz": [
      "🎤 Do'stlari metroda xor bo'lib kuylasa",
      "💃 Ko'cha domofoniga raqs tushib turishsa",
      "📢 Kimdir uning maktab laqabini baqirsa",
      "🦆 Do'sti kabutarlarga nutq so'zlab tursa"
    ],
    "optionsRu": [
      "🎤 Друзья хором запели песню прямо в метро",
      "💃 Компания танцует в камеру домофона",
      "📢 Кто-то крикнул его школьное прозвище",
      "🦆 Друг читает голубям речь про бюджет"
    ]
  },
  {
    "id": 2232,
    "category": "friend_conspiracy",
    "difficulty": "easy",
    "textUz": "Do'stlar bilan tushilgan har rasmda {name}ni qanday taniysiz?",
    "textRu": "Как безошибочно узнать {name} на любом общем фото друзей?",
    "optionsUz": [
      "😑 Eng ideal lahzada ko'zini yumib qolgan",
      "✌️ Orqada kimdirga yashirin shoxcha qo'ygan",
      "🍕 Qo'lida yarim tishlangan nimadir bor",
      "🏃 Kadr chetiga uchib ketayotgan xira soya"
    ],
    "optionsRu": [
      "😑 Единственный моргнул в идеальный момент",
      "✌️ Тайно ставит кому-то рожки на фоне",
      "🍕 Пойман с надкушенным куском в руке",
      "🏃 Размытый силуэт, бегущий в угол кадра"
    ]
  },
  {
    "id": 2233,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "Kafeda umumiy hisob kelsa, {name} darhol qaysi rolni oladi?",
    "textRu": "В кафе принесли общий счет. Какую роль мгновенно берет {name}?",
    "optionsUz": [
      "🧮 Kalkulyatorli NASA bosh muhandisi",
      "💸 «Hammasini kartamga tashlang» bankiri",
      "🧃 «Men faqat bitta salfetka oldim!» hakami",
      "🔎 Chekdagi ortiqcha choy egasini tergovchi"
    ],
    "optionsRu": [
      "🧮 Инженер НАСА с калькулятором до копейки",
      "💸 Щедрый банкир: «Кидайте все на мою карту»",
      "🧃 Судья: «Я вообще только салфетку брал!»",
      "🔎 Детектив, ищущий хозяина лишнего чая"
    ]
  },
  {
    "id": 2234,
    "category": "friend_conspiracy",
    "difficulty": "hard",
    "textUz": "{name} bir kunga do'stining telefonini olsa, birinchi nima qiladi?",
    "textRu": "{name} на день обменялся телефоном с другом. Его первый шаг?",
    "optionsUz": [
      "🤡 Hamma oboyini o'zining kulgili selfisi qiladi",
      "⏰ Tonggi 04:17 ga beshta budilnik qo'yadi",
      "📝 O'zini kontaktda «Chat qiroli» deb yozadi",
      "🔊 O'zining kulgisini baland rington qiladi"
    ],
    "optionsRu": [
      "🤡 Ставит свое смешное селфи на все обои",
      "⏰ Заводит пять будильников на 04:17 утра",
      "📝 Переименовывает себя в «Повелитель чата»",
      "🔊 Ставит свой смех на громкий рингтон"
    ]
  },
  {
    "id": 2235,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "Do'sti «sezdirmay orqangga qara» desa, {name} qanday qaraydi?",
    "textRu": "Друг шепчет: «Не оборачивайся сразу». Как обернется {name}?",
    "optionsUz": [
      "🦉 Boyqushdek bo'ynini bir soniyada buradi",
      "📱 Old kamerani yorqin chiroq bilan yoqadi",
      "🗣️ «Qayerda?! Anavi kishimi?!» deb so'raydi",
      "🩰 Butun tanasi bilan aylanib qotib qoladi"
    ],
    "optionsRu": [
      "🦉 Мгновенно поворачивает голову как сова",
      "📱 Включает фронталку с яркой вспышкой",
      "🗣️ Громко уточняет: «Где? Вон тот, что ли?»",
      "🩰 Разворачивается всем корпусом и замирает"
    ]
  },
  {
    "id": 2236,
    "category": "friend_conspiracy",
    "difficulty": "easy",
    "textUz": "{name} xafa bo'lib o'tirgan do'stini qanday sirli usulda yupatadi?",
    "textRu": "Какой фирменный способ у {name}, чтобы утешить грустного друга?",
    "optionsUz": [
      "🥟 Oldiga indamay issiq somsa va choy qo'yadi",
      "🤡 O'zining eng kulgili xatosini aytib beradi",
      "🚗 «Kiyin, muzqaymoqqa ketyapmiz» deb yozadi",
      "🐸 19 ta saralangan mem ketma-ket tashlaydi"
    ],
    "optionsRu": [
      "🥟 Молча протягивает горячую самсу и чай",
      "🤡 Рассказывает свой самый нелепый провал",
      "🚗 Пишет: «Одевайся, едем за мороженым»",
      "🐸 Сбрасывает залп из девятнадцати мемов"
    ]
  },
  {
    "id": 2237,
    "category": "friend_conspiracy",
    "difficulty": "hard",
    "textUz": "Kinodek hazil so'roqda {name} chat sirini nimaga ochib yuboradi?",
    "textRu": "В шуточном допросе из кино за что {name} сдаст секрет чата?",
    "optionsUz": [
      "🥐 Pechdan hozir chiqqan bitta shokoladli bulochka",
      "💡 Bepulga, faqat yorug' lampani o'chirishsin",
      "🔋 Rozetka bilan tezkor kabel berishsa bas",
      "🐉 Hech qachon — ertak to'qib hammani chalg'itadi"
    ],
    "optionsRu": [
      "🥐 За один свежий круассан с шоколадом",
      "💡 Бесплатно, лишь бы выключили яркую лампу",
      "🔋 В обмен на розетку и быстрый кабель",
      "🐉 Ни за что — запутает сыщика сказками"
    ]
  },
  {
    "id": 2238,
    "category": "friend_conspiracy",
    "difficulty": "medium",
    "textUz": "Do'stlar uchrashuvi to'satdan bekor bo'lsa, {name} nima qiladi?",
    "textRu": "Встречу друзей внезапно отменили. Что творится внутри {name}?",
    "optionsUz": [
      "🎉 Ichida kichkina orkestr mushak otadi",
      "🛋 Pled ichidan «eh, essiz» deb xabar yozadi",
      "😢 Rostdan xafa bo'lib ikki chashka choy ichadi",
      "🔍 «Mensiz yig'ilishdimi?» deb tekshiradi"
    ],
    "optionsRu": [
      "🎉 В душе взрывается праздничный салют",
      "🛋 Пишет «как жаль» уже внутри теплого пледа",
      "😢 Искренне грустит с двумя кружками чая",
      "🔍 Проверяет геометки, не ушли ли без него"
    ]
  },
  {
    "id": 2239,
    "category": "friend_conspiracy",
    "difficulty": "easy",
    "textUz": "{name} uyga yetib «kirdim» deb yozishni qachon eslab qoladi?",
    "textRu": "Когда {name} вспоминает написать друзьям «я добрался домой»?",
    "optionsUz": [
      "☀️ Ertasi kuni tushlikda osh yeyayotganda",
      "📆 Uch kundan keyin yangi mem tashlayotib",
      "🚨 Do'stlari qidiruv guruhi ochgan zahoti",
      "🚪 Eshik kalitini burashdan 2 soniya oldin"
    ],
    "optionsRu": [
      "☀️ На следующий день во время обеда",
      "📆 Через три дня, скидывая новый мем",
      "🚨 Когда друзья уже собрали отряд поиска",
      "🚪 Ровно за две секунды до поворота ключа"
    ]
  },
  {
    "id": 2240,
    "category": "friend_conspiracy",
    "difficulty": "hard",
    "textUz": "80 yoshda skameykada {name} do'stlari bilan nimani muhokama qiladi?",
    "textRu": "Что {name} будет обсуждать с друзьями в 80 лет на лавочке?",
    "optionsUz": [
      "💬 «2026-yilda menga nega faqat ok yozding?»",
      "🥟 «Oldingi somsalar bosh kiyimdek edi-ya»",
      "🛸 «O'sha tungi 03:00 dagi rejamiz zo'r edi»",
      "🔋 «Yoshlar telefon quvvatini asramay qo'ydi»"
    ],
    "optionsRu": [
      "💬 «Почему ты в 2026-м ответил одним ок?»",
      "🥟 «Вот раньше самса была размером с шапку»",
      "🛸 «А помнишь наш гениальный план в 03:00?»",
      "🔋 «Молодежь совсем не бережет батарейку»"
    ]
  },
  {
    "id": 2241,
    "category": "alt_universe",
    "difficulty": "easy",
    "textUz": "Xogvartsdagi Sehrli Shlyapa {name}ning boshida nima deb baqiradi?",
    "textRu": "Что крикнет Распределяющая шляпа, едва коснувшись головы {name}?",
    "optionsUz": [
      "🛋 «Darhol pled va shirin uyqu fakultetiga!»",
      "🍜 «Oshxonaga! Bu yerda issiq ovqat hidi bor»",
      "🌀 «Qoching, bu boshda yuzta oyna ochiq!»",
      "🦉 «Juda qiyin masala, ertaga kelinglar»"
    ],
    "optionsRu": [
      "🛋 «Срочно на факультет пледа и сна!»",
      "🍜 «Прямиком на кухню, тут пахнет ужином»",
      "🌀 «Спасите, в этой голове сто вкладок!»",
      "🦉 «Слишком сложно, приходите завтра»"
    ]
  },
  {
    "id": 2242,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Anime turnirida {name}ning maxfiy super zarbasi qanday nomlanardi?",
    "textRu": "Как называлась бы ульта {name} на главном аниме-турнире?",
    "optionsUz": [
      "⚡ «O'qildi va javob yo'q muhri!»",
      "🌀 «4 daqiqalik ovozli xabar quyuni!»",
      "🫖 «Tugamaydigan qaynoq choynak usuli!»",
      "😴 «Yana besh daqiqa uxlash qalqoni!»"
    ],
    "optionsRu": [
      "⚡ «Молниеносная печать: Прочитано!»",
      "🌀 «Вихрь голосового на четыре минуты!»",
      "🫖 «Техника бесконечного чайника!»",
      "😴 «Абсолютный щит: Еще пять минут!»"
    ]
  },
  {
    "id": 2243,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Mafiya kinosida {name} boss oldiga qanday g'alati taklif bilan kiradi?",
    "textRu": "В фильме про мафию с какой идеей {name} пришел бы к главному боссу?",
    "optionsUz": [
      "🍞 «Don, issiq non savdosini biz egallaylik»",
      "🐱 «Har bir qo'riqchiga bitta mushuk beraylik»",
      "🪑 «Kreslolar qattiq, yumshoq pled olaylik»",
      "☕ «Hamma ishlarni tushlik choyidan keyin qiling»"
    ],
    "optionsRu": [
      "🍞 «Дон, давайте держать монополию на выпечку»",
      "🐱 «Каждому охраннику нужен личный котик»",
      "🪑 «У вас жесткие стулья, закупим пледы»",
      "☕ «Перенесем все дела на после обеда?»"
    ]
  },
  {
    "id": 2244,
    "category": "alt_universe",
    "difficulty": "hard",
    "textUz": "Mishlen restoranida bosh oshpaz bo'lsa, {name}ning bosh taomi nima?",
    "textRu": "Если {name} станет шефом Мишлен, какое блюдо покорит весь мир?",
    "optionsUz": [
      "🍜 «Tungi 03:00 ilhomidagi qovurma lapsha»",
      "🍞 «Xolodilnik tubidan topilgan sirli tost»",
      "🍳 «Yengil vahima hidli qarsildoq tuxum»",
      "🫖 «Yalpiz soyasi tushgan elit qaynoq suv»"
    ],
    "optionsRu": [
      "🍜 «Ночная лапша под соусом из дедлайнов»",
      "🍞 «Тартар из находок с задней полки»",
      "🍳 «Яичница с дымком легкой паники»",
      "🫖 «Элитный кипяток с тенью листика мяты»"
    ]
  },
  {
    "id": 2245,
    "category": "alt_universe",
    "difficulty": "easy",
    "textUz": "Qirol saroyida {name} birinchi soatda qaysi qoidani buzib qo'yadi?",
    "textRu": "Какой закон королевского дворца {name} нарушит в первый же час?",
    "optionsUz": [
      "👑 Chiroyli selfi uchun tojni tushirib qo'yadi",
      "🧦 Marmar zalda paypoqda sirpanib uchadi",
      "🧁 Bazmdan oldin katta tort gilosini yeydi",
      "🎺 Qirol karnayini choyga chaqirishga chaladi"
    ],
    "optionsRu": [
      "👑 Уронит корону ради удачного селфи",
      "🧦 Устроит дрифт в носках по тронному залу",
      "🧁 Съест вишенку с главного торта до бала",
      "🎺 Протрубит в горн, чтобы позвали на чай"
    ]
  },
  {
    "id": 2246,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Kosmik stansiyada qizil tugma yonib-o'chsa, {name} nima qiladi?",
    "textRu": "На космической станции замигала красная кнопка. Действие {name}?",
    "optionsUz": [
      "🩹 Ko'zga tushmasin deb skotch yopishtiradi",
      "☕ «Bu kofemashinami?» deb bosib ko'radi",
      "🔌 Butun stansiyani qayta yoqishni aytadi",
      "👽 «Mendan oldin buzilgan» deb qog'oz iladi"
    ],
    "optionsRu": [
      "🩹 Заклеивает изолентой, чтобы не слепила",
      "☕ Нажимает с вопросом «это кофемашина?»",
      "🔌 Предлагает перезагрузить всю станцию",
      "👽 Вешает стикер: «Сломано до моей смены»"
    ]
  },
  {
    "id": 2247,
    "category": "alt_universe",
    "difficulty": "hard",
    "textUz": "Detektiv romanda {name}ni hamma bekorga gumon qiladi. Nima fosh qiladi?",
    "textRu": "В детективе все зря подозревают {name}. Что его выдает?",
    "optionsUz": [
      "🍪 Tunda oshxonadan yashirin pishloq olgani",
      "🕶 Uyda qora ko'zoynakda moychechak choy ichishi",
      "😅 Aybsiz bo'lsa ham asabiy kulaverishi",
      "🗺 Cho'ntagidan g'alati cheklar to'kilishi"
    ],
    "optionsRu": [
      "🍪 Ночью тайно пробирался на кухню за сыром",
      "🕶 Пьет ромашковый чай в темных очках",
      "😅 Нервно хихикает, даже когда не виноват",
      "🗺 В кармане найдены странные чеки и скрепка"
    ]
  },
  {
    "id": 2248,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Ertakdagi sehrli oyna ertalab {name}ni ko'rgach nima deydi?",
    "textRu": "Что скажет волшебное зеркало из сказки, увидев утром {name}?",
    "optionsUz": [
      "☕ «Avval yuzingni yuv, keyin maqtayman»",
      "✨ «Go'zalsan, faqat soching qo'zg'olonda»",
      "😴 «Yana bir soat uxlashga retsept yozaman»",
      "📸 «Chap yoning bilan tur, yorug'lik zo'r»"
    ],
    "optionsRu": [
      "☕ «Сначала умойся, потом будут комплименты»",
      "✨ «Ты прекрасен, но волосы устроили бунт»",
      "😴 «Выписываю рецепт еще на час сна»",
      "📸 «Повернись левым боком, свет лучше»"
    ]
  },
  {
    "id": 2249,
    "category": "alt_universe",
    "difficulty": "easy",
    "textUz": "{name} sehrli chiroqdan jin chiqarsa, uchinchi tilagi nima bo'ladi?",
    "textRu": "{name} потер лампу и вызвал джинна. Каким будет третье желание?",
    "optionsUz": [
      "🧦 «Umrimda yo'qolgan barcha paypoqni qaytar»",
      "🔋 «Telefon quvvati doim 100% tursin»",
      "🛏 «Yostiqning ikki tomoni ham salqin bo'lsin»",
      "🦟 «Chivinlarga mendan uzoq uchishni buyur»"
    ],
    "optionsRu": [
      "🧦 «Верни все потерянные за жизнь носки»",
      "🔋 «Пусть батарея вечно держит 100%»",
      "🛏 «Сделай обе стороны подушки прохладными»",
      "🦟 «Запрети комарам петь у моего уха»"
    ]
  },
  {
    "id": 2250,
    "category": "alt_universe",
    "difficulty": "hard",
    "textUz": "Qaroqchilar kemasiga kapitan bo'lsa, {name} bayroqqa nima chizadi?",
    "textRu": "{name} стал капитаном пиратов. Что нарисовано на его флаге?",
    "optionsUz": [
      "🥟 Kesishgan ikki sanchqi va ulkan manti",
      "🐈 Ko'ziga bog'ich taqqan uyquchi mushuk",
      "☕ Bug'i chiqib turgan sirli qora choynak",
      "🦆 Shlyapa kiygan o'ta jiddiy o'rdak"
    ],
    "optionsRu": [
      "🥟 Две скрещенные вилки и грозный пельмень",
      "🐈 Сонный кот в пиратской повязке",
      "☕ Дымящийся чайник вместо черепа",
      "🦆 Суровая утка в треуголке с пером"
    ]
  },
  {
    "id": 2251,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Qadimiy ajdarho {name}ning qishlog'iga kelsa, nima bilan to'xtatadi?",
    "textRu": "Древний дракон прилетел в деревню {name}. Чем он его остановит?",
    "optionsUz": [
      "🥟 Tandirdan chiqqan somsaning hidi bilan",
      "🛋 «Charchagandirsan, o'tir choy ich» deydi",
      "🗣️ Ikki soatlik ertagi bilan uxlata oladi",
      "🪞 Tangasini maqtab tish shifokori topadi"
    ],
    "optionsRu": [
      "🥟 Запахом свежеиспеченной самсы с дымком",
      "🛋 Зовет присесть: «Устал летать, попей чай»",
      "🗣️ Усыпляет двухчасовой байкой из жизни",
      "🪞 Хвалит чешую и берет номер стоматолога"
    ]
  },
  {
    "id": 2252,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Superqahramon bo'lsa, {name} qaysi kulgili narsadan kuchini yo'qotadi?",
    "textRu": "Какой нелепый криптонит лишал бы {name} всех суперсил?",
    "optionsUz": [
      "❄️ Ertalab yalang oyoqqa sovuq pol tegishi",
      "📶 Wi-Fi belgisidan bitta tayoqcha tushishi",
      "📞 Noma'lum raqamdan kutilmagan qo'ng'iroq",
      "🍞 Ikki ko'cha naridan issiq non hidi kelishi"
    ],
    "optionsRu": [
      "❄️ Холодный пол под босыми ногами утром",
      "📶 Падение Wi-Fi на одно деление из трех",
      "📞 Внезапный звонок с незнакомого номера",
      "🍞 Аромат свежей булочной за два квартала"
    ]
  },
  {
    "id": 2253,
    "category": "alt_universe",
    "difficulty": "easy",
    "textUz": "{name} o'zga sayyoraliklarni ilk kutib olsa, nima sovg'a qiladi?",
    "textRu": "{name} первым встретил пришельцев. Что подарит от имени Земли?",
    "optionsUz": [
      "🍉 Chertib tanlangan eng shirin tarvuzni",
      "🧲 Xolodilnikdan yechilgan eski magnitni",
      "🫖 Gulli choynak bilan ikkita sevimli piyola",
      "📱 O'nta eng sara mushuk videosi yozilgan fleshka"
    ],
    "optionsRu": [
      "🍉 Сладкий арбуз, лично выбранный по стуку",
      "🧲 Магнитик с курорта, снятый с холодильника",
      "🫖 Расписной чайник и две любимые пиалы",
      "📱 Флешку с десятью лучшими видео про котов"
    ]
  },
  {
    "id": 2254,
    "category": "alt_universe",
    "difficulty": "hard",
    "textUz": "Videoo'yinda NPC bo'lsa, {name} bosh qahramonga qaysi vazifani beradi?",
    "textRu": "Если бы {name} был NPC в игре, какой квест он дал бы герою?",
    "optionsUz": [
      "🔑 «Hozir qo'limda turgan kalitimni top»",
      "🍞 «Sovumasidan ikkita issiq non keltir»",
      "🐈 «Uchinchi hovlidagi uchala mushukni sila»",
      "📺 «Divan narigi chetidan pultni olib ber»"
    ],
    "optionsRu": [
      "🔑 «Найди ключи, которые я держал секунду назад»",
      "🍞 «Принеси две лепешки, пока они горячие»",
      "🐈 «Погладь всех трех котов у третьего двора»",
      "📺 «Добудь пульт с другого края дивана»"
    ]
  },
  {
    "id": 2255,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Vaqt mashinasida 1500-yilga tushsa, {name} nimasi bilan mashhur bo'ladi?",
    "textRu": "{name} попал в 1500 год на машине времени. Чем прославится?",
    "optionsUz": [
      "🕶 Telefon fonarini cho'ntak quyoshi deb sotadi",
      "🕺 Rilsdagi raqs bilan qirolni hayratlantiradi",
      "🍕 Pitsa yasayman deb issiq patir yopib qo'yadi",
      "🔮 Memlar orqali ob-havo maktabi ochadi"
    ],
    "optionsRu": [
      "🕶 Выдаст фонарик телефона за карманное солнце",
      "🕺 Покорит королевский бал танцем из рилсов",
      "🍕 Попытается вспомнить пиццу — выйдет лепешка",
      "🔮 Откроет школу мемного предсказания погоды"
    ]
  },
  {
    "id": 2256,
    "category": "alt_universe",
    "difficulty": "easy",
    "textUz": "{name} sehrgar kulbasida shishani adashtirsa, qaysi sehr ishlaydi?",
    "textRu": "{name} в хижине мага перепутал флакон. Какой получил эффект?",
    "optionsUz": [
      "🦆 Bir sutka faqat qofiyada gapira boshlaydi",
      "🎈 Har kulganida shiftgacha ko'tarilib uchadi",
      "🐈 Hovlidagi mushuklar g'iybatini tushunadi",
      "🌈 Qoshlari kayfiyatiga qarab rang almashtiradi"
    ],
    "optionsRu": [
      "🦆 Целые сутки говорит только белыми стихами",
      "🎈 Взлетает к потолку после каждого смешка",
      "🐈 Начинает понимать сплетни дворовых котов",
      "🌈 Брови меняют цвет строго по настроению"
    ]
  },
  {
    "id": 2257,
    "category": "alt_universe",
    "difficulty": "hard",
    "textUz": "Oskar mukofotini yutsa, {name} sahnada kimga birinchi rahmat aytadi?",
    "textRu": "{name} получил «Оскар». Кому первым делом скажет спасибо?",
    "optionsUz": [
      "⏰ «9-martada ham taslim bo'lmagan budilnikka»",
      "☕ «Litr-litr ilhom bergan eski choynakka»",
      "🛏 «Menga doim ishongan qadrdon divanga»",
      "📶 «Qiyin kunda uzilmagan Wi-Fi routerga»"
    ],
    "optionsRu": [
      "⏰ «Будильнику, который не сдался на девятый раз»",
      "☕ «Старому чайнику за литры вдохновения»",
      "🛏 «Любимому дивану, верившему в меня всегда»",
      "📶 «Роутеру, который выстоял в трудный час»"
    ]
  },
  {
    "id": 2258,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Sirli sirkda {name} qaysi noodatiy tomoshaning bosh yulduzi bo'ladi?",
    "textRu": "Какой номер сделал бы {name} главной звездой загадочного цирка?",
    "optionsUz": [
      "📱 Telefonni poldan bir millimetrda tutish",
      "⏰ Har qanday holatda 30 soniyada uxlash",
      "🎪 Hamma bozor paketini bir safarda ko'tarish",
      "🎭 Eng kulgili hazilni jiddiy yuzda aytish"
    ],
    "optionsRu": [
      "📱 Ловля телефона в миллиметре от асфальта",
      "⏰ Моментальный сон в любой позе за 30 секунд",
      "🎪 Доставка всех пакетов из магазина за раз",
      "🎭 Абсолютная серьезность во время дикой шутки"
    ]
  },
  {
    "id": 2259,
    "category": "alt_universe",
    "difficulty": "medium",
    "textUz": "Sehrli xat {name}ni maxfiy orolga chaqirsa, uning birinchi sharti?",
    "textRu": "{name} получил письмо-приглашение на тайный остров. Его условие?",
    "optionsUz": [
      "📶 «Rozetka bilan tezkor Wi-Fi aniq bormi?»",
      "🥟 «Nonushtaga issiq ovqat beriladimi?»",
      "🧳 «Uchta sevimli yostig'imni olsam maylimi?»",
      "🕒 «Uyg'onish soat 11 dan oldin bo'lmasin!»"
    ],
    "optionsRu": [
      "📶 «Уточните, у вас там розетки и Wi-Fi есть?»",
      "🥟 «А на завтрак горячее точно подают?»",
      "🧳 «Можно провезти три любимые подушки?»",
      "🕒 «Подъем строго не раньше одиннадцати!»"
    ]
  },
  {
    "id": 2260,
    "category": "alt_universe",
    "difficulty": "hard",
    "textUz": "Parallel olamdagi qaysar {name} dunyo qiroli bo'lsa, ilk farmoni?",
    "textRu": "Двойник {name} захватил параллельный мир. Какой его первый указ?",
    "optionsUz": [
      "🔇 «10 soniyadan uzun ovozli xabar taqiqlansin!»",
      "📅 «Dushanba taqvimdan butunlay o'chirilsin!»",
      "🧦 «Yolg'iz paypoqlarga afv e'lon qilinsin!»",
      "☕ «Soat 16:00 da butun sayyora choy ichsin!»"
    ],
    "optionsRu": [
      "🔇 «Запретить голосовые длиннее десяти секунд!»",
      "📅 «Вычеркнуть понедельник из календаря!»",
      "🧦 «Объявить амнистию всем одиноким носкам!»",
      "☕ «В 16:00 вся планета обязана пить чай!»"
    ]
  },
  {
    "id": 2261,
    "category": "wild_survival",
    "difficulty": "easy",
    "textUz": "Zombi apokalipsisi boshlansa, {name} birinchi bo'lib nimani ushlaydi?",
    "textRu": "Начался зомби-апокалипсис. Что {name} схватит первым делом?",
    "optionsUz": [
      "🔋 Pauerbank bilan ikki metrlik uzun kabelni",
      "🍳 Cho'yan tova — ham qalqon, ham nonushta",
      "👟 Eng yumshoq shippagini, qulaylik muhim",
      "🫖 Termosda issiq choy va pechenye paketini"
    ],
    "optionsRu": [
      "🔋 Пауэрбанк и самый длинный двухметровый шнур",
      "🍳 Чугунную сковороду — и щит, и завтрак",
      "👟 Любимые мягкие тапки, комфорт важнее",
      "🫖 Термос свежего чая и пакет с печеньем"
    ]
  },
  {
    "id": 2262,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "Sharpali qasrda eshik o'zidan-o'zi g'ichirlasa, {name} nima deydi?",
    "textRu": "В замке с призраками сама скрипнула дверь. Реплика {name}?",
    "optionsUz": [
      "🚪 «Kiring, faqat oyoq kiyimni yechib o'ting!»",
      "🔧 «Oshiq-moshig'i quruq, moylash kerak ekan»",
      "👻 «Salom sharpa, Wi-Fi parolini ayting-chi»",
      "🏃 Indamay yopiq derazadan teleport bo'ladi"
    ],
    "optionsRu": [
      "🚪 «Заходите, только обувь снимите у порога!»",
      "🔧 «Петли совсем сухие, смазать бы надо»",
      "👻 «Привет, призрак, пароль от Wi-Fi есть?»",
      "🏃 Молча телепортируется через закрытое окно"
    ]
  },
  {
    "id": 2263,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "72 soat Wi-Fi yo'qolib qolsa, {name} ikkinchi kuni nima qiladi?",
    "textRu": "Интернет пропал на 72 часа. Чем {name} займется на второй день?",
    "optionsUz": [
      "🧴 Uchta shampun tarkibini yodlab chiqadi",
      "🦖 Dinozavr o'yinida jahon rekordi o'rnatadi",
      "🪴 Kaktuslarga ism qo'yib majlis o'tkazadi",
      "📡 Balkonda jonli antenna bo'lib turadi"
    ],
    "optionsRu": [
      "🧴 Выучит наизусть состав трех шампуней",
      "🦖 Побьет мировой рекорд в игре с динозавром",
      "🪴 Даст имена кактусам и проведет собрание",
      "📡 Изображает на балконе живую антенну"
    ]
  },
  {
    "id": 2264,
    "category": "wild_survival",
    "difficulty": "hard",
    "textUz": "O'rdakdek keladigan 100 ta ot yugurib kelsa, {name}ning taktikasi?",
    "textRu": "На {name} бегут 100 лошадей размером с утку. Какова тактика?",
    "optionsUz": [
      "🥕 Sabzi sochib butun podaga qirol bo'ladi",
      "🪑 Stolga chiqib ularga tinchlik nutqi aytadi",
      "📸 «Yangi mini-ferma!» deb jonli efir ochadi",
      "🧺 Eng shirintoyini ryukzakka yashirib oladi"
    ],
    "optionsRu": [
      "🥕 Рассыпает морковь и возглавляет табун",
      "🪑 Залезает на стол и читает мирную речь",
      "📸 Врубает прямой эфир с новой мини-фермой",
      "🧺 Выбирает самую милую и прячет в рюкзак"
    ]
  },
  {
    "id": 2265,
    "category": "wild_survival",
    "difficulty": "easy",
    "textUz": "Kimsasiz orolda {name} birinchi soatdayoq nimadan noliydi?",
    "textRu": "{name} попал на необитаемый остров. Первая трагедия дня?",
    "optionsUz": [
      "☕ Qaynoq choy damlashga tuzuk piyola yo'q",
      "🦟 Chivinlar uni bosh restoran e'lon qilgan",
      "🥥 Kokos bilan yarim soat olishib yutqazgan",
      "📶 Bunday quyosh botishini storiga qo'yolmaydi"
    ],
    "optionsRu": [
      "☕ Не в чем заварить нормальный горячий чай",
      "🦟 Комары объявили его главным рестораном",
      "🥥 Полчаса проигрывает в схватке с кокосом",
      "📶 Нельзя выложить такой закат в сторис"
    ]
  },
  {
    "id": 2266,
    "category": "wild_survival",
    "difficulty": "hard",
    "textUz": "Gapiradigan labirint topishmoq bersa, {name} qanday chiqib ketadi?",
    "textRu": "Говорящий лабиринт загадал {name} загадку на выход. Как пройдет?",
    "optionsUz": [
      "🌀 Qiyinroq topishmoq aytib devorni qotiradi",
      "🤝 Labirintni tonggacha gapga solib chalg'itadi",
      "🎲 Ishonch bilan tavakkal «B varianti!» deydi",
      "🧱 Birinchi buta ortidan sirli eshik topadi"
    ],
    "optionsRu": [
      "🌀 Встречной загадкой вводит стены в ступор",
      "🤝 Заговаривает лабиринту зубы до рассвета",
      "🎲 Уверенно отвечает «вариант Б» наугад",
      "🧱 Находит служебную калитку за первым кустом"
    ]
  },
  {
    "id": 2267,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "Liftda begona kishi bilan 2 soat qolib ketsa, {name} nima qiladi?",
    "textRu": "{name} застрял в лифте с незнакомцем на 2 часа. Что случится?",
    "optionsUz": [
      "🤝 Bir soatda birga ta'til rejalab qo'yishadi",
      "🎵 Tinch musiqaga oyog'i bilan ritm chaladi",
      "🍫 Oxirgi konfetini tantanali ikkiga bo'ladi",
      "🧘 Indamay o'tgan yilgi skrinshotlarni tozalaydi"
    ],
    "optionsRu": [
      "🤝 Через час они уже планируют общий отпуск",
      "🎵 Отбивает ногой ритм под тихую музыку",
      "🍫 Торжественно делит пополам последнюю конфету",
      "🧘 Молча чистит скриншоты за прошлый год"
    ]
  },
  {
    "id": 2268,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "O'rmonda {name}ning palatkasi yoniga qiziquvchan ayiq kelsa-chi?",
    "textRu": "У палатки {name} в лесу появился любопытный медведь. Реакция?",
    "optionsUz": [
      "🍯 Pechenye otib: «Men bemazaman!» deydi",
      "😴 To'nka bo'lib yotib, to'satdan aksiradi",
      "🗣️ «Salom, siz shu yerda boshliqmisiz?» deydi",
      "🌳 Qarag'ayga olmaxondan uch baravar tez chiqadi"
    ],
    "optionsRu": [
      "🍯 Кидает печенье: «Я невкусный, честно!»",
      "😴 Притворяется бревном, но случайно чихает",
      "🗣️ Вежливо шепчет: «Вы здесь администратор?»",
      "🌳 Залетает на сосну быстрее местной белки"
    ]
  },
  {
    "id": 2269,
    "category": "wild_survival",
    "difficulty": "easy",
    "textUz": "Tunda qulog'i tagida bitta chivin vizillasa, {name} qachon to'xtaydi?",
    "textRu": "Ночью над ухом запищал один комар. Когда {name} остановится?",
    "optionsUz": [
      "🔦 Tonggi 05:00 da shippak bilan g'alabada",
      "🏳️ 5 daqiqada ko'rpaga kirib taslim bo'ladi",
      "👏 Qorong'ida peshonasiga o'n marta tars uradi",
      "🛋 Xonani chivinga berib divanga ko'chadi"
    ],
    "optionsRu": [
      "🔦 В 05:00 утра с тапком и видом победителя",
      "🏳️ Через пять минут сдается под одеялом",
      "👏 Десять раз хлопает себя по лбу в темноте",
      "🛋 Отдает комнату комару и уходит на диван"
    ]
  },
  {
    "id": 2270,
    "category": "wild_survival",
    "difficulty": "hard",
    "textUz": "Shaharda chiroq bir kunga o'chsa, {name}ning eng katta jasorati?",
    "textRu": "Во всем городе на сутки отключили свет. Главный подвиг {name}?",
    "optionsUz": [
      "🍦 Erimasin deb hamma muzqaymoqni yeb tugatadi",
      "👻 Shamda qo'rqinchli ertak aytib o'zi qo'rqadi",
      "🔋 Qo'shnilarga uchta pauerbankdan quvvat beradi",
      "🌙 «Nihoyat soat to'qqizda uxlayman!» deydi"
    ],
    "optionsRu": [
      "🍦 Спасает все мороженое, съев его за час",
      "👻 Рассказывает страшилки и пугается сам",
      "🔋 Раздает соседям заряд с трех пауэрбанков",
      "🌙 Радуется, что наконец ляжет спать в девять"
    ]
  },
  {
    "id": 2271,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "Tunda xolodilnik ochsa, qatiq {name} bilan salomlashsa-chi?",
    "textRu": "{name} открыл ночью холодильник, а кефир с ним заговорил. Ответ?",
    "optionsUz": [
      "🚪 Sekin eshikni yopib yana uxlashga ketadi",
      "🗣️ «Yangimisan yoki donishmandmisan?» deydi",
      "📸 «Bugun mashhur bo'lamiz!» deb suratga oladi",
      "🍞 Xotirjam yonidan kolbasani uzatishni so'raydi"
    ],
    "optionsRu": [
      "🚪 Плавно закрывает дверцу и идет досыпать",
      "🗣️ Уточняет: «Ты свежий или уже мудрец?»",
      "📸 Срочно снимает: «Мы проснемся звездами!»",
      "🍞 Спокойно просит заодно передать колбасу"
    ]
  },
  {
    "id": 2272,
    "category": "wild_survival",
    "difficulty": "easy",
    "textUz": "Kuchli jala quyib soyaboni bo'lmasa, {name} qanday yo'l tutadi?",
    "textRu": "Внезапно хлынул ливень, а зонта нет. Фирменный маневр {name}?",
    "optionsUz": [
      "🎬 Ma'yus klip qahramonidek mag'rur yuradi",
      "🎒 Paketdan dizaynercha zamonaviy shlyapa yasaydi",
      "🥐 Nonvoyxonaga «besh daqiqaga» kirib qoladi",
      "⚡ Tomchilardan chap berib zig-zag yuguradi"
    ],
    "optionsRu": [
      "🎬 Гордо идет медленно, как в грустном клипе",
      "🎒 Сооружает дизайнерскую шляпу из пакета",
      "🥐 Скрывается в пекарне «на пять минут»",
      "⚡ Бежит зигзагом, уворачиваясь от капель"
    ]
  },
  {
    "id": 2273,
    "category": "wild_survival",
    "difficulty": "hard",
    "textUz": "{name} omon qolish shousiga borsa, qaysi kuni uyni sog'inib ketadi?",
    "textRu": "На какой день {name} покинул бы реалити-шоу про выживание?",
    "optionsUz": [
      "🚁 1-kuni, menyuda issiq kofe yo'qligini bilgach",
      "🔥 3-kuni, gugurt bilan jangda yutqazgach",
      "🏆 G'olib bo'ladi — hakamlar ham kulib asraydi",
      "🛏 2-soatdayoq o'z yostig'ini sog'inib qoladi"
    ],
    "optionsRu": [
      "🚁 В первый день, узнав про отсутствие кофе",
      "🔥 На третий, проиграв битву со спичками",
      "🏆 Выиграет шоу, очаровав жюри и диких белок",
      "🛏 Через два часа — заскучает по своей подушке"
    ]
  },
  {
    "id": 2274,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "Tor ko'chada mushuklar to'dasi {name}ning yo'lini to'sib chiqsa?",
    "textRu": "В переулке дорогу {name} сурово перекрыла банда котов. Что сделает?",
    "optionsUz": [
      "🐟 Do'kondan yegulik olib o'tish haqi to'laydi",
      "🐈 Boshlig'iga bosh irg'ab «kis-kis» deydi",
      "📸 Hammasini oilaviy rasmga tizib chiqadi",
      "🔄 Hurmat bilan burilib aylanma yo'ldan ketadi"
    ],
    "optionsRu": [
      "🐟 Покупает пакетик корма как плату за проход",
      "🐈 Вежливо кивает главарю и шепчет «кис-кис»",
      "📸 Пытается усадить банду на общее фото",
      "🔄 С уважением разворачивается и идет в обход"
    ]
  },
  {
    "id": 2275,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "Qutqaruv qayig'ida bitta g'alati buyumga joy bor. {name}ning tanlovi?",
    "textRu": "В спасательной шлюпке место для одной странной вещи. Выбор {name}?",
    "optionsUz": [
      "🎸 Bir yarim akkord bilsa ham ilhom gitarasi",
      "🪞 Qirg'oqqa chiroyli tushish uchun oynacha",
      "🎲 Chaykalar bilan o'ynashga kichik shaxmat",
      "🧸 Har ehtimolga qarshi eski yumshoq ayiqcha"
    ],
    "optionsRu": [
      "🎸 Гитару, хотя знает всего полтора аккорда",
      "🪞 Зеркальце, чтобы эффектно сойти на берег",
      "🎲 Шахматы — вдруг чайки согласятся на партию",
      "🧸 Старого плюшевого мишку на всякий случай"
    ]
  },
  {
    "id": 2276,
    "category": "wild_survival",
    "difficulty": "easy",
    "textUz": "Tungi 02:00 da uyda g'alati shitirlash eshitilsa, {name} nima qiladi?",
    "textRu": "В 02:00 в квартире раздался странный шорох. Первое действие {name}?",
    "optionsUz": [
      "🛏 Tovonini bir chaqnashda ko'rpaga yashiradi",
      "🔊 «Men uchta usul bilaman!» deb baland aytadi",
      "🔦 Fonar va shippak bilan razvedkaga chiqadi",
      "🎧 Quloqchin taqib: «Bu ertangi muammo»"
    ],
    "optionsRu": [
      "🛏 Молниеносно прячет пятку под одеяло",
      "🔊 Громко объявляет, что знает три приема",
      "🔦 Идет на разведку с фонариком и тапком",
      "🎧 Надевает наушники: «Это проблемы утра»"
    ]
  },
  {
    "id": 2277,
    "category": "wild_survival",
    "difficulty": "hard",
    "textUz": "Qorda qolib ketgan uyda {name} uch kun nima bilan jon saqlaydi?",
    "textRu": "{name} замело снегом в домике на три дня. На чем продержится?",
    "optionsUz": [
      "🍪 Ryukzakdan chiqqan sirli pechenye qutisi",
      "🫖 Qor eritib damlangan qirq piyola choy",
      "😂 O'z memlariga kulib xonani isitib turadi",
      "😴 Oddiygina ayiqning qishki uyqusiga ketadi"
    ],
    "optionsRu": [
      "🍪 На загадочной пачке сушек из рюкзака",
      "🫖 На сорока кружках чая из талого снега",
      "😂 Обогреет комнату смехом над своими мемами",
      "😴 Просто включит режим медвежьей спячки"
    ]
  },
  {
    "id": 2278,
    "category": "wild_survival",
    "difficulty": "medium",
    "textUz": "Sehrli soat vaqtni 10 soniya qaytarsa, {name} nimaga sarflaydi?",
    "textRu": "Часы отматывают ровно 10 секунд назад. На что их потратит {name}?",
    "optionsUz": [
      "🧁 Tortning oxirgi bo'lagini qayta yeyishga",
      "💬 Ofitsiantga «sizga ham!» demaslik uchun",
      "☕ Choy to'kilmasidan krujkani tutib qolishga",
      "🦶 Kichik barmog'ini shkaf burchagidan asrashga"
    ],
    "optionsRu": [
      "🧁 Чтобы заново съесть последний кусочек торта",
      "💬 Не отвечать официанту «и вам приятного!»",
      "☕ Поймать кружку, пока чай еще в полете",
      "🦶 Спасти мизинец от коварного угла шкафа"
    ]
  },
  {
    "id": 2279,
    "category": "wild_survival",
    "difficulty": "easy",
    "textUz": "Zombi eshik qoqib «miya!» desa, {name} ichkaridan nima deb baqiradi?",
    "textRu": "Зомби стучит в дверь и стонет «мозгиии». Что крикнет ему {name}?",
    "optionsUz": [
      "😅 «Uzr, dushanbadan keyin umuman qolmagan!»",
      "⏰ «Tushlik tanaffusi, soat uchda kelinglar!»",
      "📦 «Pitsa kuryeri emasmisiz? Adashdingiz!»",
      "🫖 «Faqat pechenye qoldi, choy bilan ichasizmi?»"
    ],
    "optionsRu": [
      "😅 «Извините, после понедельника все кончилось!»",
      "⏰ «У нас обеденный перерыв, заходите к трем!»",
      "📦 «Вы не курьер с пиццей? Ошиблись дверью!»",
      "🫖 «Только печеньки остались, будете с чаем?»"
    ]
  },
  {
    "id": 2280,
    "category": "wild_survival",
    "difficulty": "hard",
    "textUz": "Yangi sayyorada suv o'rniga limonad oqsa, {name} qachon qaytadi?",
    "textRu": "На новой планете вместо рек течет лимонад. Когда вернется {name}?",
    "optionsUz": [
      "🏝 «Kutmang, dala hovli quryapman» deb yozadi",
      "🧊 Qo'shni muzli sayyorani izlashga uchadi",
      "🥐 Ertasi qaytadi — u yerda issiq patir yo'q",
      "🧴 Oltita katta idishni to'ldirib uyga uchadi"
    ],
    "optionsRu": [
      "🏝 Шлет открытку: «Не ждите, строю дачу»",
      "🧊 Летит искать соседнюю планету со льдом",
      "🥐 Вернется завтра — там нет горячих лепешек",
      "🧴 Наберет шесть полных канистр и полетит домой"
    ]
  },
  {
    "id": 2281,
    "category": "weird_confessions",
    "difficulty": "easy",
    "textUz": "{name} hammadan sir tutadigan eng kulgili tungi odati qaysi?",
    "textRu": "Какой странный ночной ритуал {name} тщательно скрывает от всех?",
    "optionsUz": [
      "🧊 Xolodilnikni ilhom uchun uch marta ochadi",
      "🎤 Dushda besh yil avvalgi bahsni yutib chiqadi",
      "🧮 «Roppa-rosa 5 soat 12 daqiqa uxlayman» sanovi",
      "📱 Tungi 03:00 da erta turish videosini ko'radi"
    ],
    "optionsRu": [
      "🧊 Трижды открывает холодильник ради вдохновения",
      "🎤 Выигрывает в душе спор пятилетней давности",
      "🧮 Считает сон до минуты: 5 часов 12 минут",
      "📱 Смотрит в 03:00 видео про ранний подъем"
    ]
  },
  {
    "id": 2282,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "{name}ning hamma ishonadigan eng mashhur mayda yolg'oni qaysi?",
    "textRu": "В какую маленькую ложь {name} до сих пор верят все вокруг?",
    "optionsUz": [
      "📱 «Voy, xabaringiz hozirgina kelib tushdi!»",
      "🛒 «Do'konga faqat bitta non uchun kirdim»",
      "📺 «Yana bitta qism — keyin aniq o'chiraman»",
      "📖 «Esimga keladi, tilimning uchida turibdi»"
    ],
    "optionsRu": [
      "📱 «Ой, уведомление только что пришло!»",
      "🛒 «Я в магазин буквально только за хлебом»",
      "📺 «Еще одна серия — и точно выключаю»",
      "📖 «Да, я помню, просто вылетело из головы»"
    ]
  },
  {
    "id": 2283,
    "category": "weird_confessions",
    "difficulty": "hard",
    "textUz": "{name} qaysi kulgili shaxsiy irimga yashirincha ishonadi?",
    "textRu": "В какую абсурдную личную примету тайно верит {name}?",
    "optionsUz": [
      "🔊 Ovoz balandligi faqat juft sonda tursin",
      "🧱 Asfaltdagi yoriq chiziqni bosmaslik kerak",
      "🧦 Muhim kunlarda faqat omadli paypoq kiyish",
      "🚪 Eshik tutqichini roppa-rosa uch marta tortish"
    ],
    "optionsRu": [
      "🔊 Громкость должна стоять строго на четном",
      "🧱 Нельзя наступать на трещины на асфальте",
      "🧦 На важные дела — только счастливые носки",
      "🚪 Ручку двери нужно дернуть ровно три раза"
    ]
  },
  {
    "id": 2284,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "Do'kondan xarid qilmay chiqayotganda {name} nima deb o'ylaydi?",
    "textRu": "О чем думает {name}, выходя из магазина без покупок?",
    "optionsUz": [
      "🚨 «Tabiiy yur, axir hech narsa olmading!»",
      "🎒 «Qo'riqchi nega ryukzagimga qarab qoldi?»",
      "🍭 «Odob yuzasidan bitta saqich olaymikan?»",
      "🕺 «Signal chalinsa darhol raqsga tushaman»"
    ],
    "optionsRu": [
      "🚨 «Иди естественно, ты ничего не брал!»",
      "🎒 «Почему охранник так смотрит на рюкзак?»",
      "🍭 «Может, купить жвачку для приличия?»",
      "🕺 «Если рамка запищит — перейду на танец»"
    ]
  },
  {
    "id": 2285,
    "category": "weird_confessions",
    "difficulty": "easy",
    "textUz": "Yangi yil kechasi soat 00:00 da {name} qanday sehrli tilak aytadi?",
    "textRu": "Какое чудо {name} тайно загадает ровно в полночь на Новый год?",
    "optionsUz": [
      "🥟 «Tunda chuchvara yesam ham o'zgarmayin»",
      "💸 «Kartam har tabassumimdan to'lib tursin»",
      "⏰ «Haftaga yana bitta yakshanba qo'shilsin»",
      "✈️ «Kurtkam cho'ntagidan dengiz chiptasi chiqsin»"
    ],
    "optionsRu": [
      "🥟 «Есть ночные пельмени без последствий»",
      "💸 «Чтобы карта пополнялась от моих улыбок»",
      "⏰ «Добавить в неделю еще одно воскресенье»",
      "✈️ «Найти в кармане куртки билет к морю»"
    ]
  },
  {
    "id": 2286,
    "category": "weird_confessions",
    "difficulty": "hard",
    "textUz": "Mikroto'lqinli pechni {name} nega aynan 0:01 qolganda to'xtatadi?",
    "textRu": "Зачем {name} останавливает микроволновку ровно на 0:01 секунде?",
    "optionsUz": [
      "💣 O'zini taymer o'chirgan qahramon his qiladi",
      "🔕 Tungi signal bilan uyni uyg'otishdan qo'rqadi",
      "🏆 Har kuni shaxsiy reaksiya rekordi qo'yadi",
      "👽 «Signal o'zga sayyoralik chaqiradi» deydi"
    ],
    "optionsRu": [
      "💣 Чувствует себя героем, обезвредившим таймер",
      "🔕 Боится разбудить писком весь подъезд",
      "🏆 Ставит ежедневный личный рекорд реакции",
      "👽 Считает, что писк вызывает инопланетян"
    ]
  },
  {
    "id": 2287,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "{name}da qaysi tushunarsiz yashirin fobiya bo'lishi mumkin?",
    "textRu": "Какая самая нелепая скрытая фобия могла бы быть у {name}?",
    "optionsUz": [
      "📞 «Jiddiy gaplashishimiz kerak» degan xabar",
      "🎤 O'zining ovozli xabarini tasodifan eshitish",
      "🎈 Qattiq shishgan pufakchaning g'ichirlashi",
      "🥫 Ochilishni istamaydigan murabbo bankasi"
    ],
    "optionsRu": [
      "📞 Сообщение «надо серьезно поговорить»",
      "🎤 Случайно включить свое же голосовое",
      "🎈 Скрип туго надутого воздушного шарика",
      "🥫 Банка варенья, которая не хочет открываться"
    ]
  },
  {
    "id": 2288,
    "category": "weird_confessions",
    "difficulty": "easy",
    "textUz": "Yomg'irda mashina oynasiga qarab {name} xayolida kim bo'ladi?",
    "textRu": "Кем {name} представляет себя, глядя в окно маршрутки в дождь?",
    "optionsUz": [
      "🎬 Ma'yus musiqali dramaning sirli qahramoni",
      "🥷 Tomlardan sakrab yurgan chaqqon parkurchi",
      "👑 Shaharga yashirin qaytgan qadimiy hukmdor",
      "🥟 Faqat kechki ovqatni o'ylayotgan inson"
    ],
    "optionsRu": [
      "🎬 Загадочным героем драмы под грустный саунд",
      "🥷 Ловким паркурщиком, прыгающим по крышам",
      "👑 Тайным правителем, вернувшимся в город",
      "🥟 Человеком, который думает только об ужине"
    ]
  },
  {
    "id": 2289,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "O'tgan yilgi kurtka cho'ntagidan {name} albatta nima topadi?",
    "textRu": "Что {name} гарантированно найдет в кармане прошлогодней куртки?",
    "optionsUz": [
      "💸 O'tmishdagi o'zidan g'ijimlangan pul sovg'asi",
      "🧾 Qadimiy papirusdek o'chib ketgan eski chek",
      "🍬 Ta'mi noma'lum, toshdek qotgan konfet",
      "🔑 Qaysi eshikniki ekani sir bo'lgan kalit"
    ],
    "optionsRu": [
      "💸 Помятую купюру — подарок от себя прошлого",
      "🧾 Выцветший чек, как папирус из древности",
      "🍬 Окаменелый леденец непонятного вкуса",
      "🔑 Загадочный ключ от неизвестной двери"
    ]
  },
  {
    "id": 2290,
    "category": "weird_confessions",
    "difficulty": "hard",
    "textUz": "Sartarosh sochni boshqacha kessa ham, {name} oynaga nima deydi?",
    "textRu": "Стрижка вышла совсем не та. Что {name} скажет мастеру в зеркало?",
    "optionsUz": [
      "🥹 «Juda yangicha, rahmat!» deb ichida kuladi",
      "🧢 «Zo'r, kapyushonda yurishni yaxshi ko'raman»",
      "💸 Rahmat aytib tezroq shapka olishga yuguradi",
      "🌱 «Ajoyib, soch tish emas — yana o'sadi!»"
    ],
    "optionsRu": [
      "🥹 «Очень свежо, спасибо!» — и грустит внутри",
      "🧢 «Супер, как раз люблю ходить в капюшоне»",
      "💸 Щедро благодарит и убегает за шапкой",
      "🌱 «Отлично, волосы не зубы — отрастут!»"
    ]
  },
  {
    "id": 2291,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "Birov {name}ning ortidagiga qo'l siltasa, u o'zini qanday oqlaydi?",
    "textRu": "Незнакомец помахал кому-то позади {name}. Как спасет ситуацию?",
    "optionsUz": [
      "💇 Qo'lini silliq soch to'g'rilashga o'tkazadi",
      "🦟 «Yopishqoq pashsha uchdi» deb haydaydi",
      "🏃 Bo'sh yo'lga qarab ishonchli taksi to'sadi",
      "👋 Yanada kengroq siltab hammani chalkashtiradi"
    ],
    "optionsRu": [
      "💇 Плавно переводит взмах в укладку волос",
      "🦟 Делает вид, что отгоняет наглую муху",
      "🏃 Уверенно голосует пустой дороге",
      "👋 Машет еще шире, чтобы запутать всех"
    ]
  },
  {
    "id": 2292,
    "category": "weird_confessions",
    "difficulty": "easy",
    "textUz": "{name} qo'lida ushlab turib nimani vahima bilan qidira oladi?",
    "textRu": "Что {name} способен в панике искать, держа прямо в руках?",
    "optionsUz": [
      "🔦 Telefon fonari bilan telefonning o'zini",
      "🕶 Peshonasida tinch o'tirgan ko'zoynagini",
      "🔑 Chap qo'lida shaqirlab turgan kalitlarini",
      "🎧 Qulog'ida allaqachon chalayotgan quloqchinni"
    ],
    "optionsRu": [
      "🔦 Сам телефон, подсвечивая им под диваном",
      "🕶 Очки, мирно сидящие прямо на лбу",
      "🔑 Связку ключей, звенящую в левой руке",
      "🎧 Наушник, который уже играет в ухе"
    ]
  },
  {
    "id": 2293,
    "category": "weird_confessions",
    "difficulty": "hard",
    "textUz": "{name} nega iliq ko'rpadan roppa-rosa bitta oyog'ini chiqarib yotadi?",
    "textRu": "Зачем {name} выставляет ровно одну ногу из-под теплого одеяла?",
    "optionsUz": [
      "🌀 Bu uning maxfiy tabiiy konditsioner tizimi",
      "🧭 Ideal harorat muvozanatini aniq sozlaydi",
      "👻 Tungi jasurlikni sinaydigan qaltis odat",
      "🚀 Eng yorqin tushlarni tutuvchi maxsus antenna"
    ],
    "optionsRu": [
      "🌀 Это секретный природный климат-контроль",
      "🧭 Настраивает идеальный баланс температуры",
      "👻 Рискованная проверка на смелость ночью",
      "🚀 Ловит антенной самые яркие сны"
    ]
  },
  {
    "id": 2294,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "1-yanvardan yangi hayot boshlagan {name}ning g'ayrati qanchaga yetadi?",
    "textRu": "{name} пообещал новую жизнь с 1 января. На сколько хватит?",
    "optionsUz": [
      "🥗 1-yanvar 00:15 gacha — olivye kosasi oldida",
      "📅 3-sanada startni bahorga ko'chirib qo'yadi",
      "🏃 Bir hafta yurib ilk issiq bulochkaga yutqazadi",
      "🏆 Rejani allaqachon kelasi yilga o'tkazib qo'ydi"
    ],
    "optionsRu": [
      "🥗 До 00:15 первого января у миски с оливье",
      "📅 Третьего числа переносит старт на весну",
      "🏃 Держится неделю до первой свежей булочки",
      "🏆 Уже перенес план сразу на следующий год"
    ]
  },
  {
    "id": 2295,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "Ortiqcha xarid oldidan ichki ovozi {name}ga nima deb pichirlaydi?",
    "textRu": "Что внутренний голос шепчет {name} перед лишней покупкой?",
    "optionsUz": [
      "👑 «Bir marta yashaysan, bunga loyiqsan!»",
      "🔖 «Chegirmada olmasang — zarar qilasan!»",
      "🎁 «Bu og'ir chorshanba uchun o'zimga sovg'a»",
      "🔮 «G'alati narsa, lekin birdan kerak bo'lsa-chi»"
    ],
    "optionsRu": [
      "👑 «Один раз живем, ты это честно заслужил!»",
      "🔖 «По скидке не купить — значит потерять!»",
      "🎁 «Это подарок себе за трудную среду»",
      "🔮 «Вещь странная, но вдруг пригодится»"
    ]
  },
  {
    "id": 2296,
    "category": "weird_confessions",
    "difficulty": "easy",
    "textUz": "Uyda hech kim yo'qligida {name} oynaga qarab nimani mashq qiladi?",
    "textRu": "Что {name} репетирует перед зеркалом, когда дома никого нет?",
    "optionsUz": [
      "🎤 Mashhur kechki shouga beradigan intervyusini",
      "😎 Kinodagi qahramonning afsonaviy nigohini",
      "🕺 Dunyo pop-yulduzining maxfiy raqsini",
      "🏆 Qizil gilamdagi tantanali g'alaba nutqini"
    ],
    "optionsRu": [
      "🎤 Искрометное интервью на вечернем шоу",
      "😎 Легендарный прищур героя из боевика",
      "🕺 Засекреченный танец мировой поп-звезды",
      "🏆 Торжественную речь на красной дорожке"
    ]
  },
  {
    "id": 2297,
    "category": "weird_confessions",
    "difficulty": "hard",
    "textUz": "{name}ning brauzerida nechta oyna doimiy ravishda ochiq turadi?",
    "textRu": "Сколько вкладок вечно открыто в браузере или телефоне {name}?",
    "optionsUz": [
      "🔥 89 ta, bittasidan sirli musiqa chalyapti",
      "😄 Sanagich charchab allaqachon smaylik chizgan",
      "🧼 Roppa-rosa ikkita, ortiqchasi stress beradi",
      "📜 34 ta — hammasi «keyin o'qiyman» shiorida"
    ],
    "optionsRu": [
      "🔥 89 штук, и из одной тайно играет музыка",
      "😄 Счетчик давно сдался и рисует смайлик",
      "🧼 Ровно две, лишняя вызывает легкий стресс",
      "📜 34 вкладки под девизом «прочту потом»"
    ]
  },
  {
    "id": 2298,
    "category": "weird_confessions",
    "difficulty": "medium",
    "textUz": "Ovqat kuryeri kelganda {name} eshikni necha soniyada ochib qo'yadi?",
    "textRu": "Через сколько секунд {name} открывает дверь курьеру с едой?",
    "optionsUz": [
      "⚡ Qo'ng'iroq bosilishidan 2 soniya oldin",
      "🏃 Narigi xonadan superqahramondek uchib keladi",
      "👀 Och ko'rinmaslik uchun bir oz kutib turadi",
      "🧢 Uy kiyimida allaqachon ostonada turibdi"
    ],
    "optionsRu": [
      "⚡ За две секунды до нажатия на звонок",
      "🏃 Долетает из дальней комнаты как супергерой",
      "👀 Ждет пару секунд, чтобы не казаться голодным",
      "🧢 Уже стоит у порога в домашнем, но гордый"
    ]
  },
  {
    "id": 2299,
    "category": "weird_confessions",
    "difficulty": "easy",
    "textUz": "{name} Qorboboga rostgo'y xat yozsa, ilk jumlasi qanday bo'ladi?",
    "textRu": "С какой честной фразы {name} начал бы письмо Деду Морозу сегодня?",
    "optionsUz": [
      "😇 «Avval eshit, hammasiga memlar aybdor»",
      "😴 «Sovg'a shartmas, menga tiniq uyqu ber»",
      "💸 «Harakat qildim, lekin chegirma kuchli chiqdi»",
      "🔮 «Kelasi yil keskin burilishlarsiz bo'lsin»"
    ],
    "optionsRu": [
      "😇 «Сначала выслушай, во всем виноваты мемы»",
      "😴 «Подарков не надо, подари крепкий сон»",
      "💸 «Я старался, но скидки оказались сильнее»",
      "🔮 «Можно следующий год без резких поворотов?»"
    ]
  },
  {
    "id": 2300,
    "category": "weird_confessions",
    "difficulty": "hard",
    "textUz": "{name} hayotining sirli shiorini oltin ramkada devorga ilsa, nima?",
    "textRu": "Какой тайный девиз своей жизни {name} повесил бы в золотой рамке?",
    "optionsUz": [
      "🫖 «Har qanday bo'ron bir piyola choyda tinadi»",
      "🌀 «Reja yo'q, lekin improvizatsiya Oskarga»",
      "🌙 «Ertaga qoldir — tongda intriga bilan uyg'on»",
      "🦆 «Tashqarida sokinlik, ichida tez panjalar»"
    ],
    "optionsRu": [
      "🫖 «Любая буря отступает перед кружкой чая»",
      "🌀 «Плана нет, но импровизация на Оскар»",
      "🌙 «Отложи на завтра — проснись с интригой»",
      "🦆 «Снаружи спокойствие, внутри быстрые лапки»"
    ]
  }
];

/**
 * 54 grammatically airtight surreal/mysterious comedy archetypes (810 unique prompts x 12 punchlines).
 * Total unique UZ/RU prompts with flagship: 1,110.
 * Combined unique question + 4-option cards: 401,250.
 */
export const SITUATIONAL_ARCHETYPES: SituationalArchetype[] = [
  {
    "id": 1,
    "category": "banned_forever",
    "prompts": [
      {
        "uz": "{name} Xogvartsdan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из Хогвартса?"
      },
      {
        "uz": "{name} Mars bazasidan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали с базы на Марсе?"
      },
      {
        "uz": "{name} maxfiy masonlar yig'inidan nima uchun haydaldi?",
        "ru": "За что {name} навсегда выгнали со встречи масонов?"
      },
      {
        "uz": "{name} vampirlar bazmidan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали с вечеринки вампиров?"
      },
      {
        "uz": "{name} Olimp tog'idan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали с горы Олимп?"
      },
      {
        "uz": "{name} Atlantidadan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из Атлантиды?"
      },
      {
        "uz": "{name} sehrgarlar bozoridan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали с рынка волшебников?"
      },
      {
        "uz": "{name} vaqt sayohatchilari klubidan nima uchun haydaldi?",
        "ru": "За что {name} навсегда выгнали из клуба времени?"
      },
      {
        "uz": "{name} ajdarholar vodiysidan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из долины драконов?"
      },
      {
        "uz": "{name} tushlar akademiyasidan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из академии снов?"
      },
      {
        "uz": "{name} sirli kutubxonadan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из тайной библиотеки?"
      },
      {
        "uz": "{name} yulduzlar kengashidan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из совета звёзд?"
      },
      {
        "uz": "{name} okean osti shahridan nima uchun umrbod haydaldi?",
        "ru": "За что {name} навсегда выгнали из подводного города?"
      },
      {
        "uz": "{name} kelajak metropolisidan nima uchun haydaldi?",
        "ru": "За что {name} навсегда выгнали из города будущего?"
      },
      {
        "uz": "{name} bulutlardagi mehmonxonadan nima uchun haydaldi?",
        "ru": "За что {name} навсегда выгнали из отеля в облаках?"
      }
    ],
    "options": [
      {
        "uz": "📡 Kirishi bilan bepul Wi-Fi parolini talab qilgani uchun",
        "ru": "📡 За скандал с порога из-за отсутствия бесплатного Wi-Fi"
      },
      {
        "uz": "🍵 «Choy yo'qmi?» deb hamma ishni to'xtatgani uchun",
        "ru": "🍵 За срыв процесса вопросом: «А бесплатный чай будет?»"
      },
      {
        "uz": "💸 Har narsaga «ozgina tushiring» deb savdolashgani uchun",
        "ru": "💸 За попытку выбить скидку буквально на каждую мелочь"
      },
      {
        "uz": "⏰ «Hozir kelaman» deb uch asrga kechikkani uchun",
        "ru": "⏰ За фразу «уже выхожу» и опоздание на три столетия"
      },
      {
        "uz": "🎙️ Mezbonlarga o'z ishini qanday qilishni o'rgatgani uchun",
        "ru": "🎙️ За попытку учить старожилов, как тут всё устроено"
      },
      {
        "uz": "📸 «Faqat bir rasm» deb yigirma marta qaytargani uchun",
        "ru": "📸 За просьбу «сфоткай нормально» двадцать раз подряд"
      },
      {
        "uz": "😴 Eng muhim paytda xurrak otib uxlab qolgani uchun",
        "ru": "😴 За громкий храп посреди самой важной минуты"
      },
      {
        "uz": "🔊 Telefonini baland qo'yib kulgili mem ko'rgani uchun",
        "ru": "🔊 За просмотр смешных видео на полной громкости"
      },
      {
        "uz": "🍿 Eng sirli sukunatda qarsillatib pista chaqqani uchun",
        "ru": "🍿 За громкий хруст сухариков в самой важной тишине"
      },
      {
        "uz": "📲 Barcha maxfiy sirlarni oilaviy guruhga yuborgani uchun",
        "ru": "📲 За пересылку главных секретов прямо в семейный чат"
      },
      {
        "uz": "⭐ «Xizmat sust» deb bitta yulduz qo'yib ketgani uchun",
        "ru": "⭐ За жалобу на сервис с оценкой «одна звезда из пяти»"
      },
      {
        "uz": "🚪 Uch daqiqada «bu yer zerikarli ekan» degani uchun",
        "ru": "🚪 За громкое заявление «скучно тут» через три минуты"
      }
    ]
  },
  {
    "id": 2,
    "category": "animal_instinct",
    "prompts": [
      {
        "uz": "{name} qora mushukka aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет чёрным котом, какая привычка останется?"
      },
      {
        "uz": "{name} ko'cha kabutariga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет уличным голубем, что не изменится?"
      },
      {
        "uz": "{name} tog' echkisiga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет горным козлом, какая привычка останется?"
      },
      {
        "uz": "{name} tungi yenotga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет ночным енотом, какая привычка останется?"
      },
      {
        "uz": "{name} semiz og'maxonga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет пухлым хомяком, что не изменится?"
      },
      {
        "uz": "{name} olifta tovusga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет важным павлином, что не изменится?"
      },
      {
        "uz": "{name} qaysar eshakka aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет упрямым ослом, какая привычка останется?"
      },
      {
        "uz": "{name} o'rmon ayig'iga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет лесным медведем, что не изменится?"
      },
      {
        "uz": "{name} quv tulkiga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет хитрой лисой, какая привычка останется?"
      },
      {
        "uz": "{name} uyquchi pandaga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет сонной пандой, какая привычка останется?"
      },
      {
        "uz": "{name} shoshqaloq olmaxonga aylansa, qaysi odati qoladi?",
        "ru": "Если {name} станет шустрой белкой, какая привычка останется?"
      },
      {
        "uz": "{name} xavfli timsohga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет грозным крокодилом, что не изменится?"
      },
      {
        "uz": "{name} qiziquvchan maymunga aylansa, qaysi odati qoladi?",
        "ru": "Если {name} станет обезьяной, какая привычка останется?"
      },
      {
        "uz": "{name} sirli boyqushga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет загадочной совой, что не изменится?"
      },
      {
        "uz": "{name} mag'rur pingvinga aylansa, qaysi odati o'zgarmaydi?",
        "ru": "Если {name} станет гордым пингвином, что не изменится?"
      }
    ],
    "options": [
      {
        "uz": "🌙 Soat 03:00 da yashirincha yegulik izlab chiqishi",
        "ru": "🌙 Ночная вылазка за вкусненьким ровно в 03:00"
      },
      {
        "uz": "😒 Uyg'otib yuborgan odamga yovuzona tikilib turishi",
        "ru": "😒 Тяжёлый осуждающий взгляд на того, кто разбудил"
      },
      {
        "uz": "🙈 Chaqirishsa ham eshitmagandek burilib ketishi",
        "ru": "🙈 Умение гордо не откликаться, когда зовут по имени"
      },
      {
        "uz": "🛋️ Eng issiq va yumshoq joyni darrov egallab olishi",
        "ru": "🛋️ Привычка молча занимать самое тёплое место в доме"
      },
      {
        "uz": "🍕 Birovning ovqatiga «menga ham ber» deb qarashi",
        "ru": "🍕 Гипноз чужой еды таким взглядом, что отдать проще"
      },
      {
        "uz": "👑 Hech narsa qilmasdan o'zini qirol his qilishi",
        "ru": "👑 Уверенность, что все вокруг обязаны обслуживать"
      },
      {
        "uz": "⚡ Kun bo'yi yotib, yarim tunda to'satdan yugurishi",
        "ru": "⚡ Полный покой днём и внезапная беготня после полуночи"
      },
      {
        "uz": "🚪 Yopiq eshikni ochdirib, ichkariga kirmay ketishi",
        "ru": "🚪 Манера просить открыть дверь и не заходить внутрь"
      },
      {
        "uz": "🤨 Notanish tovushga drama bilan sakrab tushishi",
        "ru": "🤨 Драматичный взгляд при любом подозрительном шорохе"
      },
      {
        "uz": "🛌 «Besh daqiqa» deb tushgacha qimirlamay uxlashi",
        "ru": "🛌 Способность спать до обеда с самым невинным видом"
      },
      {
        "uz": "👀 Atrofdagilar ishini soatlab kuzatib o'tirishi",
        "ru": "👀 Привычка часами следить за чужой суетой со стороны"
      },
      {
        "uz": "💢 Jahli chiqsa orqasini o'girib, jim arazlashi",
        "ru": "💢 Манера обидеться на пустяк и гордо отвернуться"
      }
    ]
  },
  {
    "id": 3,
    "category": "object_gossip",
    "prompts": [
      {
        "uz": "{name}ning yostig'i tunda tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если подушка {name} заговорит в полночь, какой секрет выдаст?"
      },
      {
        "uz": "{name}ning eski shippagi tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если тапок {name} заговорит в полночь, какой секрет выдаст?"
      },
      {
        "uz": "{name}ning zaryadchigi tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если зарядка {name} заговорит в полночь, что она выдаст?"
      },
      {
        "uz": "{name}ning xolodilniki tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если холодильник {name} заговорит в полночь, что выдаст?"
      },
      {
        "uz": "{name}ning hammom oynasi tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если зеркало в ванной {name} заговорит, какой секрет выдаст?"
      },
      {
        "uz": "{name}ning tish cho'tkasi tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если зубная щётка {name} заговорит ночью, что выдаст?"
      },
      {
        "uz": "{name}ning quloqchini tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если наушники {name} заговорят ночью, какой секрет выдадут?"
      },
      {
        "uz": "{name}ning kiyim shkafi tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если шкаф {name} заговорит в полночь, какой секрет выдаст?"
      },
      {
        "uz": "{name}ning ish stuli tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если рабочий стул {name} заговорит ночью, что выдаст?"
      },
      {
        "uz": "{name}ning uy kaliti tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если ключ от дома {name} заговорит ночью, что выдаст?"
      },
      {
        "uz": "{name}ning deraza pardasi tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если штора у окна {name} заговорит ночью, что выдаст?"
      },
      {
        "uz": "{name}ning sevimli krujkasi tilga kirsa, qaysi sirni ochadi?",
        "ru": "Если любимая кружка {name} заговорит ночью, что выдаст?"
      },
      {
        "uz": "{name}ning ko'rpasi tunda tilga kirsa, qaysi sirni aytadi?",
        "ru": "Если одеяло {name} заговорит в полночь, какой секрет выдаст?"
      },
      {
        "uz": "{name}ning kundalik sumkasi tilga kirsa, qaysi sirni ochadi?",
        "ru": "Если сумка {name} заговорит в полночь, какой секрет выдаст?"
      },
      {
        "uz": "{name}ning uyg'otkich soati tilga kirsa, qaysi sirni ochadi?",
        "ru": "Если будильник {name} заговорит в полночь, что выдаст?"
      }
    ],
    "options": [
      {
        "uz": "🎤 Uyda yolg'iz qolganda stadiondagidek ashula aytishini",
        "ru": "🎤 Как дома в одиночестве проходят сольные концерты"
      },
      {
        "uz": "🗣️ Uch yil oldingi bahs javoblarini mashq qilishini",
        "ru": "🗣️ Как вслух репетируются ответы на очень старый спор"
      },
      {
        "uz": "🌙 «Erta yotaman» deb soat 04:00 gacha uyg'oq yurishini",
        "ru": "🌙 Что клятва «лягу пораньше» ломается ровно в 04:00"
      },
      {
        "uz": "🎬 Xayoliy intervyuga jiddiy javob berib yurishini",
        "ru": "🎬 Как постоянно даётся интервью воображаемому ведущему"
      },
      {
        "uz": "🍕 «Dushanbadan parhez» gapini yuz marta buzganini",
        "ru": "🍕 Сколько раз подряд провалилась диета «с понедельника»"
      },
      {
        "uz": "⏰ Yetti marta uyg'otkichni o'chirib uxlab qolishini",
        "ru": "⏰ Как каждое утро выключаются семь будильников подряд"
      },
      {
        "uz": "🕵️ «Yo'ldaman» deb aslida uy kiyimida yurganini",
        "ru": "🕵️ Что «уже на полпути» звучит прямо в домашней одежде"
      },
      {
        "uz": "💃 Hech kim yo'qligida g'alati raqslar tushishini",
        "ru": "💃 Какие странные танцы случаются, когда все ушли"
      },
      {
        "uz": "📱 Bitta xabarni yozib, o'n marta o'chirib tashlashini",
        "ru": "📱 Как одно сообщение переписывается ровно десять раз"
      },
      {
        "uz": "😢 Multfilm ko'rib yashirincha ko'z yosh artishini",
        "ru": "😢 Что на добрых мультфильмах тайком блестят слёзы"
      },
      {
        "uz": "👑 O'zini kino bosh qahramonidek tutib yurishini",
        "ru": "👑 Как каждый поход по комнате разыгрывается как кино"
      },
      {
        "uz": "💸 «Endi tejayman» deb kechasi buyurtma berishini",
        "ru": "💸 Как после слов «экономлю» ночью летит новый заказ"
      }
    ]
  },
  {
    "id": 4,
    "category": "ghost_quit",
    "prompts": [
      {
        "uz": "Qadimiy arvoh {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Древний призрак хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Qorong'i soya {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Тёмная тень хотела напугать {name} — почему сбежала?"
      },
      {
        "uz": "Ko'zgu ruhi {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Дух из зеркала хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Chordoqdagi maxluq {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Монстр с чердака хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Qari vampir {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Старый вампир хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Bo'ri-odam {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Оборотень хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Gapiruvchi qo'g'irchoq {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Жуткая кукла хотела напугать {name} — почему сбежала?"
      },
      {
        "uz": "Jonli surat {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Ожившая картина хотела напугать {name} — почему сбежала?"
      },
      {
        "uz": "Sirli jodugar {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Тайная ведьма хотела напугать {name} — почему сбежала?"
      },
      {
        "uz": "Ko'rinmas mehmon {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Невидимый гость хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Tushlar qo'riqchisi {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Страж снов хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Uchar sharpalar {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Летучие силуэты хотели напугать {name} — почему сбежали?"
      },
      {
        "uz": "La'natlangan haykal {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Проклятая статуя хотела напугать {name} — почему сбежала?"
      },
      {
        "uz": "Eski qasr ruhi {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Призрак замка хотел напугать {name} — почему сбежал?"
      },
      {
        "uz": "Tungi kloun {name}ni qo'rqitmoqchi edi — nega qochdi?",
        "ru": "Ночной клоун хотел напугать {name} — почему сбежал?"
      }
    ],
    "options": [
      {
        "uz": "🛋️ «Kel, dardimni eshit» deb uch soat gapirgani uchun",
        "ru": "🛋️ Потому что в ответ начался долгий рассказ о жизни"
      },
      {
        "uz": "🧹 «Kelgan ekansan, uyni yig'ishtir» degani uchun",
        "ru": "🧹 Потому что сразу выдали веник и список дел по дому"
      },
      {
        "uz": "💵 «Bu yerda tekinmisan?» deb ijara so'ragani uchun",
        "ru": "💵 Потому что с порога попросили скинуться на свет и воду"
      },
      {
        "uz": "🥱 Esnab «uncha qo'rqinchli emas ekan» degani uchun",
        "ru": "🥱 Потому что в ответ прозвучало: «Слабовато, давай ещё»"
      },
      {
        "uz": "📱 «To'xta, suratga olaylik» deb quvlagani uchun",
        "ru": "📱 Потому что вместо крика сразу включили камеру для сторис"
      },
      {
        "uz": "☕ Majburlab choy ichirib, nasihat qilgani uchun",
        "ru": "☕ Потому что усадили пить чай с советами, как жить дальше"
      },
      {
        "uz": "😈 Ertalabki uyqusiz yuzini ko'rib o'zi qo'rqqani uchun",
        "ru": "😈 Потому что сонный взгляд в 07:00 оказался куда страшнее"
      },
      {
        "uz": "📋 «Rejalarimni ko'r» deb uzun ro'yxat ochgani uchun",
        "ru": "📋 Потому что показали список дел на неделю и стало жутко"
      },
      {
        "uz": "😂 Eng jiddiy paytda qahqaha otib kulgani uchun",
        "ru": "😂 Потому что вместо паники раздался обидный громкий смех"
      },
      {
        "uz": "💸 «Yaxshi kelding, qarz berib tur» degani uchun",
        "ru": "💸 Потому что на второй секунде попросили денег до зарплаты"
      },
      {
        "uz": "🎵 Baland musiqa qo'yib raqsga tortgani uchun",
        "ru": "🎵 Потому что включили громкие хиты и потащили танцевать"
      },
      {
        "uz": "🛌 «Chiroqni o'chirib ket» deb yuz burgani uchun",
        "ru": "🛌 Потому что в ответ раздалось: «Свет выключи на выходе»"
      }
    ]
  },
  {
    "id": 5,
    "category": "alien_review",
    "prompts": [
      {
        "uz": "O'zga sayyora miya skaneri {name}da qaysi yozuvni chiqardi?",
        "ru": "Пришельцы проверили {name} сканером мозга — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora yolg'on detektori {name}da nima yozdi?",
        "ru": "Пришельцы проверили {name} детектором лжи — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora xotira arxivi {name}da nima yozib qoldirdi?",
        "ru": "Пришельцы проверили {name} архивом памяти — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora uyqu radari {name} haqida nima yozdi?",
        "ru": "Пришельцы проверили {name} радаром сна — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora his o'lchagichi {name} haqida nima yozdi?",
        "ru": "Пришельцы проверили {name} датчиком эмоций — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora mantiq testi {name} haqida nima yozdi?",
        "ru": "Пришельцы проверили {name} тестом логики — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora jasorat kamerasi {name}da nima yozdi?",
        "ru": "Пришельцы проверили {name} камерой смелости — что в отчёте?"
      },
      {
        "uz": "Telepatiya dubulg'asi {name} haqida hisobotga nima yozdi?",
        "ru": "Пришельцы проверили {name} шлемом телепатии — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora DNK analizatori {name}da nima yozdi?",
        "ru": "Пришельцы проверили {name} анализатором ДНК — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora sabr sensori {name} haqida nima yozdi?",
        "ru": "Пришельцы проверили {name} сенсором терпения — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora hazil skaneri {name} haqida nima yozdi?",
        "ru": "Пришельцы проверили {name} сканером юмора — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora orzu proyektori {name}da nima yozdi?",
        "ru": "Пришельцы проверили {name} проектором желаний — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora aura kamerasi {name} haqida nima yozdi?",
        "ru": "Пришельцы проверили {name} камерой ауры — что в отчёте?"
      },
      {
        "uz": "Energiya hisoblagichi {name} haqida hisobotga nima yozdi?",
        "ru": "Пришельцы проверили {name} счётчиком энергии — что в отчёте?"
      },
      {
        "uz": "O'zga sayyora sirlar dekoderi {name}da nima yozdi?",
        "ru": "Пришельцы проверили {name} декодером секретов — что в отчёте?"
      }
    ],
    "options": [
      {
        "uz": "🛸 «Darhol uchinglar, bu mavjudot bizdan ham ayyor!»",
        "ru": "🛸 «Срочно улетаем, этот объект переиграет весь флот!»"
      },
      {
        "uz": "💥 «Asbob kuyib ketdi, izoh topishning iloji yo'q»",
        "ru": "💥 «Прибор сгорел на третьей секунде, данные безумны»"
      },
      {
        "uz": "☕ «Yarmi choy, qolgani bajarilmagan rejalardan iborat»",
        "ru": "☕ «Наполовину состоит из чая и громких обещаний»"
      },
      {
        "uz": "🚨 «Qo'yib yuboring, hozir o'zimizni boshqarib oladi!»",
        "ru": "🚨 «Верните обратно, пока нас всех не заставили работать»"
      },
      {
        "uz": "🤯 «Mantiq nolga teng, lekin negadir hammasi ishlayapti»",
        "ru": "🤯 «Логика не найдена, но каким-то чудом всё работает»"
      },
      {
        "uz": "📉 «Batareya 2% da, lekin o'jarlik 9000% ko'rsatyapti»",
        "ru": "📉 «Заряд на нуле, а уровень упрямства пробил потолок»"
      },
      {
        "uz": "🛑 «Tajriba bekor: obyekt bizni so'roq qila boshladi»",
        "ru": "🛑 «Опыт сорван: нас самих допрашивают уже сорок минут»"
      },
      {
        "uz": "🌀 «Ichkarida faqat bitta qo'shiq takrorlanib turibdi»",
        "ru": "🌀 «Внутри на повторе играет одна странная мелодия»"
      },
      {
        "uz": "🔒 «Sayyorani bosish bekor, biz bunga tayyor emasmiz»",
        "ru": "🔒 «Высадка на планету отменяется, мы к этому не готовы»"
      },
      {
        "uz": "🍕 «Har besh soniyada bitta signal: ovqat qayerda?»",
        "ru": "🍕 «Каждые пять секунд один сигнал: пора бы поесть»"
      },
      {
        "uz": "📡 «Uskuna buzilmadi, bu chindan ham shunaqa noyob tur»",
        "ru": "📡 «Ошибки нет, эта форма жизни реально так устроена»"
      },
      {
        "uz": "😂 «Hisobot maxfiy, lekin butun ekipaj kulib yiqildi»",
        "ru": "😂 «Отчёт засекречен, но весь экипаж лежит от смеха»"
      }
    ]
  },
  {
    "id": 6,
    "category": "time_freeze",
    "prompts": [
      {
        "uz": "{name} katta bankda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в банке время замрёт на 10 минут, что сделает {name}?"
      },
      {
        "uz": "{name} restoranda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в ресторане время замрёт на 10 минут, что сделает {name}?"
      },
      {
        "uz": "{name} to'yxonada turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если на свадьбе время замрёт на 10 минут, что сделает {name}?"
      },
      {
        "uz": "{name} aeroportda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в аэропорту время замрёт, что первым сделает {name}?"
      },
      {
        "uz": "{name} zargarlikda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в ювелирном время замрёт, что первым сделает {name}?"
      },
      {
        "uz": "{name} boshliq xonasida bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если в кабинете босса время замрёт, что сделает {name}?"
      },
      {
        "uz": "{name} gavjum metroda bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если в шумном метро время замрёт, что сделает {name}?"
      },
      {
        "uz": "{name} mashhur muzeyda bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если в главном музее время замрёт, что сделает {name}?"
      },
      {
        "uz": "{name} universitetda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в вузе время замрёт на 10 минут, что сделает {name}?"
      },
      {
        "uz": "{name} gipermarketda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в гипермаркете время замрёт, что сделает {name}?"
      },
      {
        "uz": "{name} kino maydonida bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если на съёмках время замрёт на 10 минут, что сделает {name}?"
      },
      {
        "uz": "{name} do'stining uyida bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если в гостях у друга время замрёт, что сделает {name}?"
      },
      {
        "uz": "{name} jonli efirda turganda vaqt to'xtasa, ilk ishi nima?",
        "ru": "Если в студии эфира время замрёт, что сделает {name}?"
      },
      {
        "uz": "{name} katta konsertda bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если на концерте время замрёт на 10 минут, что сделает {name}?"
      },
      {
        "uz": "{name} VIP mehmonxonada bo'lsa va vaqt to'xtasa, nima qiladi?",
        "ru": "Если в VIP-отеле время замрёт, что первым сделает {name}?"
      }
    ],
    "options": [
      {
        "uz": "📸 Eng kulgili va unutilmas selfilarni tushirib oladi",
        "ru": "📸 Наделает самых нелепых и легендарных селфи вокруг"
      },
      {
        "uz": "📐 Hamma narsaning o'rnini sal siljitib qo'yadi",
        "ru": "📐 Сдвинет все вещи рядом на пару сантиметров для хаоса"
      },
      {
        "uz": "🪑 Eng qulay va obro'li joyga o'tirib dam oladi",
        "ru": "🪑 Спокойно займёт самое лучшее место с важным видом"
      },
      {
        "uz": "🔄 Yaqindagilarni boshqa tomonga burib qo'yadi",
        "ru": "🔄 Развернёт всех вокруг лицом в противоположную сторону"
      },
      {
        "uz": "🕵️ «Nima yashiringan ekan?» deb atrofni ko'rib chiqadi",
        "ru": "🕵️ Проверит каждый загадочный угол из чистого любопытства"
      },
      {
        "uz": "✏️ Ko'rinarli joyga «Men hammasini ko'ryapman» deb yozadi",
        "ru": "✏️ Оставит на видном месте загадочную записку «Я всё вижу»"
      },
      {
        "uz": "😴 To'qqiz daqiqa shunchaki ideal jimlikdan zavqlanadi",
        "ru": "😴 Девять минут просто постоит в идеальной тишине"
      },
      {
        "uz": "🎭 Qahramonona poza olib, vaqt yurishini kutib turadi",
        "ru": "🎭 Встанет в героическую позу прямо перед всеми людьми"
      },
      {
        "uz": "🍭 Yaqindagi eng mazali yegulikni sezdirmay oladi",
        "ru": "🍭 Незаметно утащит самый вкусный перекус поблизости"
      },
      {
        "uz": "💃 Xona markazida g'alaba raqsini tushib oladi",
        "ru": "💃 Станцует победный танец прямо в центре помещения"
      },
      {
        "uz": "🫣 Nima qilishni o'ylab, o'n daqiqani boy beradi",
        "ru": "🫣 Все десять минут продумает план и ничего не успеет"
      },
      {
        "uz": "🗣️ Ichida to'plangan hamma gapni baralla aytib oladi",
        "ru": "🗣️ Выскажет вслух всё, что давно хотелось, без последствий"
      }
    ]
  },
  {
    "id": 7,
    "category": "villain_decree",
    "prompts": [
      {
        "uz": "{name} butun Yer sharini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит всю планету, каким будет первый указ?"
      },
      {
        "uz": "{name} Toshkent markazini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит центр Ташкента, что прикажет первым?"
      },
      {
        "uz": "{name} Oy koloniyasini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит колонию на Луне, какой будет указ?"
      },
      {
        "uz": "{name} sehrli qirollikni egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит сказочное царство, какой будет указ?"
      },
      {
        "uz": "{name} okean saltanatini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит царство океана, какой будет указ?"
      },
      {
        "uz": "{name} bulutlar shahrini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит город в облаках, какой будет указ?"
      },
      {
        "uz": "{name} tushlar imperiyasini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит империю снов, каким будет указ?"
      },
      {
        "uz": "{name} internet olamini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит весь интернет, каким будет первый указ?"
      },
      {
        "uz": "{name} qadimiy Misrni egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит Древний Египет, какой будет указ?"
      },
      {
        "uz": "{name} Rim imperiyasini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит Древний Рим, каким будет первый указ?"
      },
      {
        "uz": "{name} robotlar shahrini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит город роботов, какой будет первый указ?"
      },
      {
        "uz": "{name} ajdarholar qal'asini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит замок драконов, какой будет указ?"
      },
      {
        "uz": "{name} Mars bazasini egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит базу на Марсе, каким будет первый указ?"
      },
      {
        "uz": "{name} sirli orolni egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит тайный остров, каким будет первый указ?"
      },
      {
        "uz": "{name} parallel galaktikani egallasa, ilk farmoni nima?",
        "ru": "Если {name} возглавит целую галактику, какой будет указ?"
      }
    ],
    "options": [
      {
        "uz": "🚫 Dushanba kunini qonun bilan butunlay bekor qilish",
        "ru": "🚫 Официально отменить понедельники на вечные времена"
      },
      {
        "uz": "😴 Tushki ikki soatlik uyquni hammaga majburiy qilish",
        "ru": "😴 Ввести обязательный тихий час после каждого обеда"
      },
      {
        "uz": "☀️ Soat 11:00 dan oldin uyg'otishni qat'iy taqiqlash",
        "ru": "☀️ Запретить будить кого-либо раньше одиннадцати утра"
      },
      {
        "uz": "🍵 Har bir burchakda bepul issiq choy tarqatish",
        "ru": "🍵 Организовать бесплатный чай на каждом свободном шагу"
      },
      {
        "uz": "⏰ Bir soat kechikishni yuqori obro' belgisi deyish",
        "ru": "⏰ Считать опоздание на час признаком высокого статуса"
      },
      {
        "uz": "🐱 Mushuklarni rasman bosh maslahatchi etib tayinlash",
        "ru": "🐱 Назначить котиков главными советниками по важным делам"
      },
      {
        "uz": "🎭 Zerikarli uzun gaplarga hazil jarimasi qo'yish",
        "ru": "🎭 Штрафовать за скучные речи длиннее тридцати секунд"
      },
      {
        "uz": "🎉 Haftada besh kun dam, ikki kun hordiq e'lon qilish",
        "ru": "🎉 Сделать пять выходных и два дня отдыха после них"
      },
      {
        "uz": "👑 Har tongni besh daqiqa qarsak bilan boshlash",
        "ru": "👑 Начинать каждое утро с пяти минут громких аплодисментов"
      },
      {
        "uz": "🍰 Shirinliklarni eng foydali taom deb e'lon qilish",
        "ru": "🍰 Признать десерты главным и самым полезным блюдом"
      },
      {
        "uz": "🤐 «Tezroq bo'l» iborasini butunlay taqiqlab qo'yish",
        "ru": "🤐 Ввести строгий запрет на фразу «ну ты скоро там?»"
      },
      {
        "uz": "🛌 Barcha muhim uchrashuvlarga pijamada kelish",
        "ru": "🛌 Разрешить приходить на все важные встречи в пижаме"
      }
    ]
  },
  {
    "id": 8,
    "category": "secret_potion",
    "prompts": [
      {
        "uz": "Jodugar {name}dan sehrli damlama qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст зелье из характера {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan tungi eliksir qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст эликсир из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan elita atiri qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст элитные духи из {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan abadiy choy qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст вечный чай из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan sevgi iksiri qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст напиток любви из {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan haqiqat sharbati qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст сок правды из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan kuch kokteyli qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст коктейль силы из {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan omad tabletkasi qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст таблетку удачи из {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan uyqu tomchisi qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст капли сна из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan g'azab energetigi qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст энергетик из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan xotira yog'i qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст масло памяти из {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan sirli muzqaymoq qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст мороженое из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan ko'rinmaslik kukuni qilsa, tarkibi nima?",
        "ru": "Если создать порошок невидимости из {name}, что внутри?"
      },
      {
        "uz": "Jodugar {name}dan ilhom sharbati qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст нектар из {name}, что в составе?"
      },
      {
        "uz": "Jodugar {name}dan xarizma balzami qilsa, tarkibi nima?",
        "ru": "Если ведьма создаст бальзам из {name}, что в составе?"
      }
    ],
    "options": [
      {
        "uz": "🧪 80% «hozir chiqaman», 20% ikkinchi paypoq qidirish",
        "ru": "🧪 80% «уже выхожу», 20% поисков второго носка дома"
      },
      {
        "uz": "☕ 70% issiq choy va 30% tushunarsiz sirli sukunat",
        "ru": "☕ 70% крепкого чая и 30% загадочного молчания"
      },
      {
        "uz": "🎭 60% sof drama va 40% «menga umuman farqi yo'q»",
        "ru": "🎭 60% чистой драмы и 40% фразы «да мне всё равно»"
      },
      {
        "uz": "🌙 75% tungi daholik, 25% tonggi uyqusiz ko'zlar",
        "ru": "🌙 75% ночной гениальности и 25% сонного тумана утром"
      },
      {
        "uz": "🌶️ 50% o'tkir sarkazm, 50% oltindek yumshoq ko'ngil",
        "ru": "🌶️ 50% острого сарказма и 50% неожиданной доброты"
      },
      {
        "uz": "🍕 65% doimiy ochlik, 35% «nima yeyishni bilmayman»",
        "ru": "🍕 65% вечного голода и 35% «не знаю, чего хочу»"
      },
      {
        "uz": "⚡ 85% ulkan rejalar, 15% «ertaga albatta qilaman»",
        "ru": "⚡ 85% грандиозных планов и 15% «сделаю уже завтра»"
      },
      {
        "uz": "👑 90% mag'rur qadam, 10% yo'lni adashtirib yurish",
        "ru": "👑 90% гордой походки и 10% полного незнания пути"
      },
      {
        "uz": "🤣 70% kulgili hazillar, 30% jiddiy paytda kulish",
        "ru": "🤣 70% глупых шуток и 30% смеха в неловкий момент"
      },
      {
        "uz": "🛡️ 80% temir o'jarlik, 20% maqtovga tez erish",
        "ru": "🛡️ 80% стального упрямства и 20% любви к комплиментам"
      },
      {
        "uz": "💸 60% tejash orzusi, 40% «bu juda kerak-ku!»",
        "ru": "💸 60% планов экономить и 40% «ну это точно нужно»"
      },
      {
        "uz": "🔮 55% dono qarash, 45% boshda musiqa aylanishi",
        "ru": "🔮 55% мудрого взгляда и 45% песни на повторе в голове"
      }
    ]
  },
  {
    "id": 9,
    "category": "dream_court",
    "prompts": [
      {
        "uz": "Tushlar oliy sudi {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Верховный суд снов вызвал {name} — какое обвинение?"
      },
      {
        "uz": "Koinot tribunali {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Космический трибунал вызвал {name} — какое обвинение?"
      },
      {
        "uz": "Mushuklar sudi {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Суд котиков задержал {name} — какое обвинение огласили?"
      },
      {
        "uz": "Vaqt politsiyasi {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Полиция времени задержала {name} — какое обвинение?"
      },
      {
        "uz": "Sehrgarlar kengashi {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Совет магов вызвал {name} — какое обвинение огласили?"
      },
      {
        "uz": "Xolodilnik qo'riqchilari {name}ga qaysi aybni qo'ydi?",
        "ru": "Стража холодильника вызвала {name} — какое обвинение?"
      },
      {
        "uz": "Stikerlar akademiyasi {name}ga qaysi aybni qo'ydi?",
        "ru": "Академия стикеров вызвала {name} — какое обвинение?"
      },
      {
        "uz": "Wi-Fi tribunali {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Трибунал Wi-Fi задержал {name} — какое обвинение?"
      },
      {
        "uz": "Oynalar hakamlar hay'ati {name}ga qaysi aybni qo'ydi?",
        "ru": "Жюри всех зеркал вызвало {name} — какое обвинение?"
      },
      {
        "uz": "Yostiqlar ittifoqi {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Союз подушек задержал {name} — какое обвинение огласили?"
      },
      {
        "uz": "Tungi 03:00 sudi {name}ni ushladi — qaysi ayb o'qildi?",
        "ru": "Ночной суд 03:00 вызвал {name} — какое обвинение?"
      },
      {
        "uz": "Choyxona oqsoqollari {name}ga qaysi aybni qo'ydi?",
        "ru": "Совет чайханы вызвал {name} — какое обвинение огласили?"
      },
      {
        "uz": "O'zga sayyora politsiyasi {name}ga qaysi aybni qo'ydi?",
        "ru": "Полиция космоса задержала {name} — какое обвинение?"
      },
      {
        "uz": "Parallel koinot sudi {name}ga qaysi aybni qo'ydi?",
        "ru": "Суд параллельного мира вызвал {name} — какое обвинение?"
      },
      {
        "uz": "Eski xotiralar tribunali {name}ga qaysi aybni qo'ydi?",
        "ru": "Трибунал памяти вызвал {name} — какое обвинение огласили?"
      }
    ],
    "options": [
      {
        "uz": "⚖️ «Yana besh daqiqa deb ming marta vaqt cho'zish»",
        "ru": "⚖️ «Систематический обман фразой: ещё пять минут»"
      },
      {
        "uz": "📱 «Xabarni o'qib, uch kundan keyin javob berish»",
        "ru": "📱 «Чтение сообщений с ответом только через три дня»"
      },
      {
        "uz": "🌙 «Soat uchda hayot ma'nosini chuqur tahlil qilish»",
        "ru": "🌙 «Подозрительные размышления о жизни в три часа ночи»"
      },
      {
        "uz": "🍰 «Faqat bir bo'lak deb hammasini tugatib qo'yish»",
        "ru": "🍰 «Обещание взять один кусочек с пропажей всего торта»"
      },
      {
        "uz": "🎭 «Hammasi yaxshi deb uch soat qovoq solib yurish»",
        "ru": "🎭 «Фраза: всё нормально — с самым грозным лицом»"
      },
      {
        "uz": "🚗 «Yo'ldaman deya uyda xotirjam choy ichib o'tirish»",
        "ru": "🚗 «Отдых дома во время заявления: уже подъезжаю»"
      },
      {
        "uz": "🛒 «Faqat ko'raman deb to'la xalta bilan chiqish»",
        "ru": "🛒 «Нарушение клятвы: я только посмотреть, без покупок»"
      },
      {
        "uz": "😂 «Eng jiddiy daqiqada kulgidan o'zini tiyolmaslik»",
        "ru": "😂 «Незаконный смех в самой серьёзной обстановке»"
      },
      {
        "uz": "⏰ «O'nta uyg'otkich qo'yib, barini tinchitib yotish»",
        "ru": "⏰ «Жестокое обращение с десятью будильниками подряд»"
      },
      {
        "uz": "🗓️ «Yangi hayotni har hafta dushanbaga surib borish»",
        "ru": "🗓️ «Бесконечный перенос новой жизни на понедельник»"
      },
      {
        "uz": "🤫 «Maxfiy xabarni besh soniyada hammaga yetkazish»",
        "ru": "🤫 «Слишком быстрая передача новостей под грифом секретно»"
      },
      {
        "uz": "😎 «Ruxsatsiz ravishda me'yordan ortiq xarizma taratish»",
        "ru": "😎 «Превышение допустимого уровня загадочной харизмы»"
      }
    ]
  },
  {
    "id": 10,
    "category": "genie_wish",
    "prompts": [
      {
        "uz": "Oltin baliqcha {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Золотая рыбка дала {name} одно желание — какое удивило?"
      },
      {
        "uz": "Alovuddin jini {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Джинн из лампы дал {name} одно желание — какое удивило?"
      },
      {
        "uz": "Uchar yulduz {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Падающая звезда дала {name} желание — какое всех удивило?"
      },
      {
        "uz": "Qadimiy shamdon {name}ga tilak berdi — qaysini so'radi?",
        "ru": "Древний подсвечник дал {name} желание — какое удивило?"
      },
      {
        "uz": "Gapiruvchi eman {name}ga tilak berdi — qaysini so'radi?",
        "ru": "Говорящий дуб дал {name} одно желание — какое удивило?"
      },
      {
        "uz": "Sirli favvora {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Тайный фонтан дал {name} одно желание — какое удивило?"
      },
      {
        "uz": "Sehrli uzuk {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Волшебное кольцо дало {name} желание — какое удивило?"
      },
      {
        "uz": "Tog' donishmandi {name}ga tilak berdi — qaysini so'radi?",
        "ru": "Горный мудрец дал {name} одно желание — какое удивило?"
      },
      {
        "uz": "Ko'k kapalak {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Синяя бабочка дала {name} желание — какое всех удивило?"
      },
      {
        "uz": "Yangi yil mo'jizasi {name}ga tilak berdi — qaysini tanladi?",
        "ru": "Чудо Нового года дало {name} желание — какое удивило?"
      },
      {
        "uz": "Qadimiy kitob {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Древняя книга дала {name} одно желание — какое удивило?"
      },
      {
        "uz": "Sehrli mushuk {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Волшебный кот дал {name} одно желание — какое удивило?"
      },
      {
        "uz": "Kristall shar {name}ga tilak berdi — qaysi biri lol qildi?",
        "ru": "Хрустальный шар дал {name} желание — какое всех удивило?"
      },
      {
        "uz": "Sirli chig'anoq {name}ga tilak berdi — qaysini tanladi?",
        "ru": "Тайная ракушка дала {name} желание — какое всех удивило?"
      },
      {
        "uz": "Tushlar qo'riqchisi {name}ga tilak berdi — qaysini tanladi?",
        "ru": "Страж снов дал {name} одно желание — какое всех удивило?"
      }
    ],
    "options": [
      {
        "uz": "🍕 «Qancha yesam ham hech qachon vaznim oshmasin!»",
        "ru": "🍕 «Хочу есть ночью всё подряд и только худеть!»"
      },
      {
        "uz": "😴 «Besh daqiqa uxlasam, sakkiz soatga o'tib ketsin!»",
        "ru": "😴 «Пусть пять минут сна работают как десять часов!»"
      },
      {
        "uz": "🔋 «Telefon zaryadim umrbod 100% da qotib tursin!»",
        "ru": "🔋 «Пусть заряд телефона навечно застрянет на 100%!»"
      },
      {
        "uz": "🦆 «Yolg'on gapirgan odamning burni o'rdakdek sayrasin!»",
        "ru": "🦆 «Пусть у каждого лжеца рядом пищит нос, как у утки!»"
      },
      {
        "uz": "💸 «Har safar cho'ntakka qo'l solsam, yangi pul chiqsin!»",
        "ru": "💸 «Пусть в любом кармане всегда лежит новая купюра!»"
      },
      {
        "uz": "🚦 «Men chiqqan ko'chada tirbandlik o'zi erib ketsin!»",
        "ru": "🚦 «Пусть передо мной навсегда исчезнут все пробки!»"
      },
      {
        "uz": "🗣️ «Eski bahsga bir daqiqa qaytib, zo'r javob aytay!»",
        "ru": "🗣️ «Хочу на минуту назад, в тот самый старый спор!»"
      },
      {
        "uz": "🐱 «Dunyo mushuklari faqat menga ta'zim qilib o'tsin!»",
        "ru": "🐱 «Пусть все коты вокруг важно кланяются при встрече!»"
      },
      {
        "uz": "🧹 «Uyim musiqa ostida o'z-o'zidan top-toza bo'lsin!»",
        "ru": "🧹 «Пусть посуда и полы моются сами под весёлую музыку!»"
      },
      {
        "uz": "🎬 «Xonaga kirsam, orqamdan epik kino kuyi chalinsin!»",
        "ru": "🎬 «Пусть при каждом входе в комнату звучит крутой трек!»"
      },
      {
        "uz": "☕ «Choyim ichib bo'lgunimcha hech qachon sovimasin!»",
        "ru": "☕ «Пусть кружка чая никогда не остывает и не пустеет!»"
      },
      {
        "uz": "📋 «Avval o'ylab olay, hozircha yana ming tilak kerak!»",
        "ru": "📋 «Можно сначала ещё тысячу желаний и список меню?»"
      }
    ]
  },
  {
    "id": 11,
    "category": "museum_plaque",
    "prompts": [
      {
        "uz": "3026-yilda {name}ning eski telefonini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли телефон {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning oxirgi selfisini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли селфи {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning quloqchinini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли наушники {name} — что пишут в музее?"
      },
      {
        "uz": "3026-yilda {name}ning krujkasini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли кружку {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning eski shippagini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли тапок {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning daftarini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли блокнот {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning bo'sh hamyonini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли кошелёк {name} — что пишут в музее?"
      },
      {
        "uz": "3026-yilda {name}ning ko'zoynagini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли очки {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning kalit bog'lamini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли ключи {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning tungi cheklarini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли ночные чеки {name} — что пишут в музее?"
      },
      {
        "uz": "3026-yilda {name}ning uy yostig'ini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли подушку {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning qalpoqchasini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли кепку {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning qo'l soatini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли часы {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning eski sumkasini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли сумку {name} — какая табличка в музее?"
      },
      {
        "uz": "3026-yilda {name}ning qoshig'ini topishdi — nima yozilgan?",
        "ru": "В 3026 году нашли ложку {name} — какая табличка в музее?"
      }
    ],
    "options": [
      {
        "uz": "🏛️ «Noma'lum buyum. Taxminan qadimiy qudrat ramzi»",
        "ru": "🏛️ «Назначение загадка. Вероятно, главный символ власти»"
      },
      {
        "uz": "⚠️ «Tegmang! Hali ham egasining o'jarligi seziladi»",
        "ru": "⚠️ «Не трогать: до сих пор излучает чистое упрямство»"
      },
      {
        "uz": "🔍 «Olimlar yuz yildan beri buning ma'nosini tortishadi»",
        "ru": "🔍 «Учёные спорят об этом уже сто лет и дружно сдались»"
      },
      {
        "uz": "👑 «XXI asrning eng sirli afsonasiga tegishli yodgorlik»",
        "ru": "👑 «Реликвия самой загадочной легенды XXI века»"
      },
      {
        "uz": "💸 «Sug'urta narxi taxminan uchta kichik sayyoraga teng»",
        "ru": "💸 «Страховая стоимость: примерно три малые планеты»"
      },
      {
        "uz": "😂 «Qanday ishlagani sir, lekin egasi juda faxrlangan»",
        "ru": "😂 «Как этим пользовались, неясно, но гордости было море»"
      },
      {
        "uz": "🚨 «Diqqat: yonida uzoq tursangiz, choy ichgingiz keladi»",
        "ru": "🚨 «Осторожно: рядом внезапно хочется чая и поспать»"
      },
      {
        "uz": "📜 «Taxminan hamma ishlar aynan shuning yonida surilgan»",
        "ru": "📜 «Говорят, рядом вечно откладывали дела на завтра»"
      },
      {
        "uz": "🌟 «Tarixiy izlar: asosiy faollik yarim tundan keyin»",
        "ru": "🌟 «Следы эпохи: особая активность строго после полуночи»"
      },
      {
        "uz": "🧠 «Zamonaviy fan bu dadil uslubni hali izohlay olmadi»",
        "ru": "🧠 «Наука бессильна объяснить столь смелый стиль эпохи»"
      },
      {
        "uz": "🔒 «Alohida qo'riqlanadi: butun koinotda yagona nusxa»",
        "ru": "🔒 «Под особой охраной: аналогов во всей галактике нет»"
      },
      {
        "uz": "🏆 ««Bir kun kerak bo'lar» deya mo'jiza bilan saqlangan»",
        "ru": "🏆 «Чудо археологии: хранили ради «вдруг пригодится»»"
      }
    ]
  },
  {
    "id": 12,
    "category": "fbi_agent",
    "prompts": [
      {
        "uz": "Maxfiy agent {name}ni soat 03:17 da ko'rib nima pichirlaydi?",
        "ru": "Тайный агент видит {name} в 03:17 ночи — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name}ni dushanba tongida ko'rib nima deydi?",
        "ru": "Тайный агент видит {name} в понедельник утром — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name}ni oylik tushgan kechada ko'rib nima deydi?",
        "ru": "Тайный агент видит {name} в вечер зарплаты — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name}ni oyna oldida ko'rib nima pichirlaydi?",
        "ru": "Тайный агент видит {name} перед зеркалом — что шепчет?"
      },
      {
        "uz": "Agent {name} xabar yozib o'chirganda nima pichirlaydi?",
        "ru": "Тайный агент видит правку текста у {name} — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name} yolg'iz qolganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} в одиночестве — что шепчет?"
      },
      {
        "uz": "Agent {name} eski suratlarni ochganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} за старыми фото — что шепчет?"
      },
      {
        "uz": "Agent {name} yangi reja tuzganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} за новым планом — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name} musiqa qo'yganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} с громкой музыкой — что шепчет?"
      },
      {
        "uz": "Agent {name}da internet o'chganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} без интернета — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name} uxlashga yotganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} перед самым сном — что шепчет?"
      },
      {
        "uz": "Maxfiy agent {name} och qolganda nima pichirlaydi?",
        "ru": "Тайный агент видит {name} в момент голода — что шепчет?"
      },
      {
        "uz": "Agent {name} to'satdan jilmayganda nima pichirlaydi?",
        "ru": "Тайный агент видит улыбку {name} — что шепчет в шоке?"
      },
      {
        "uz": "Agent tashqarida yomg'ir yog'sa {name}ga qarab nima deydi?",
        "ru": "Тайный агент видит {name} в дождливый вечер — что шепчет?"
      },
      {
        "uz": "Agent begona raqam chiqqanda {name}ga qarab nima deydi?",
        "ru": "Тайный агент видит чужой звонок у {name} — что шепчет?"
      }
    ],
    "options": [
      {
        "uz": "🕵️ «Yo'q, to'xta, bu fikr yangi serial bilan tugaydi!»",
        "ru": "🕵️ «Нет, только не это, идея пахнет новым сериалом!»"
      },
      {
        "uz": "🍿 «Boshliq, popkorn oling, eng qizig'i boshlandi!»",
        "ru": "🍿 «Шеф, несите попкорн, сейчас начнётся лучший сезон!»"
      },
      {
        "uz": "☕ «Menga ustama yozing, asabim chidamay qoldi!»",
        "ru": "☕ «Выпишите мне премию за вредность, нервы на пределе»"
      },
      {
        "uz": "👏 «Qoyil, bunday keskin burilishni kutmagandim!»",
        "ru": "👏 «Браво, даже наш отдел не предсказал такой поворот!»"
      },
      {
        "uz": "🤦 «O'tgan safar ham xuddi shunday boshlangandi...»",
        "ru": "🤦 «В прошлый раз всё начиналось точно так же...»"
      },
      {
        "uz": "📝 «Yozib qo'ying: mantiq yana xonadan chiqib ketdi»",
        "ru": "📝 «Запишите в папку: логика снова вышла из чата»"
      },
      {
        "uz": "📞 «Zaxira guruhni uyg'oting, yana qiziq ish chiqyapti!»",
        "ru": "📞 «Будите сменщика, тут снова назревает мощный шаг!»"
      },
      {
        "uz": "😂 «Kechirasiz, xizmatdaman, lekin kulib yiqildim»",
        "ru": "😂 «Простите, я на службе, но сдержать смех невозможно»"
      },
      {
        "uz": "🙏 «Iltimos, shu safar tinchgina choy ichib o'tir!»",
        "ru": "🙏 «Пожалуйста, просто выпей чаю и ничего не затевай!»"
      },
      {
        "uz": "🏆 «Shu daqiqaning o'zidayoq «Oskar» berish kerak!»",
        "ru": "🏆 «Срочно выдайте этому кадру главный «Оскар» года!»"
      },
      {
        "uz": "😴 «Smenam tugaganiga bir soat bo'ldi, ketolmayapman»",
        "ru": "😴 «Моя смена кончилась час назад, но уйти невозможно»"
      },
      {
        "uz": "🚨 «Diqqat! Yuzida o'sha xavfli xotirjamlik paydo bo'ldi»",
        "ru": "🚨 «Внимание! На лице снова то самое хитрое спокойствие»"
      }
    ]
  },
  {
    "id": 13,
    "category": "past_life",
    "prompts": [
      {
        "uz": "O'tgan hayotida qadimiy Misrda {name}dan qaysi afsona qolgan?",
        "ru": "Из жизни в Древнем Египте: какая легенда ходит о {name}?"
      },
      {
        "uz": "O'rta asr qal'asida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в старом замке: какая легенда ходит о {name}?"
      },
      {
        "uz": "Buyuk Ipak yo'lida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни на Шёлковом пути: какая легенда ходит о {name}?"
      },
      {
        "uz": "Qaroqchilar kemasida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни на корабле пиратов: какая легенда о {name}?"
      },
      {
        "uz": "Qadimiy Rimda {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в Древнем Риме: какая легенда ходит о {name}?"
      },
      {
        "uz": "Imperator Xitoyida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в Древнем Китае: какая легенда ходит о {name}?"
      },
      {
        "uz": "Vikinglar qishlog'ida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни среди викингов: какая легенда ходит о {name}?"
      },
      {
        "uz": "Fransuz saroyida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни во дворце Франции: какая легенда о {name}?"
      },
      {
        "uz": "Samuraylar tog'ida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни среди самураев: какая легенда ходит о {name}?"
      },
      {
        "uz": "Yovvoyi G'arbda {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни на Диком Западе: какая легенда ходит о {name}?"
      },
      {
        "uz": "Sirli Venetsiyada {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в старой Венеции: какая легенда ходит о {name}?"
      },
      {
        "uz": "Qadimiy Samarqandda {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в старом Самарканде: какая легенда о {name}?"
      },
      {
        "uz": "Bobil bog'larida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в садах Вавилона: какая легенда ходит о {name}?"
      },
      {
        "uz": "Atlantida saroyida {name} haqida qaysi afsona qolgan?",
        "ru": "Из жизни в Атлантиде: какая легенда ходит о {name}?"
      },
      {
        "uz": "Afsonaviy Yunonistonda {name}dan qaysi afsona qolgan?",
        "ru": "Из жизни в Древней Греции: какая легенда ходит о {name}?"
      }
    ],
    "options": [
      {
        "uz": "🍖 «Bir sandiq oltinni issiq nonushtaga almashtirgan»",
        "ru": "🍖 «Обмен целого сундука золота на горячий вкусный обед»"
      },
      {
        "uz": "🏆 «Katta musobaqaga uxlab qolib, baribir g'olib bo'lgan»",
        "ru": "🏆 «Опоздание на главный турнир с неожиданной победой»"
      },
      {
        "uz": "👑 «Hazillashib taxtga o'tirib, uch oy tushmay qo'ygan»",
        "ru": "👑 «Шуточная посадка на трон длиной ровно в три месяца»"
      },
      {
        "uz": "📜 «Savdoda eng ayyor savdogarni ham hayron qoldirgan»",
        "ru": "📜 «Спор на рынке, после которого купец отдал всё даром»"
      },
      {
        "uz": "🗺️ «Xaritani teskari ushlab, yangi qisqa yo'l ochgan»",
        "ru": "🗺️ «Открытие великого пути из-за перевёрнутой карты»"
      },
      {
        "uz": "🍵 «Ikki raqibni bir choynak issiq choy bilan yarashtirgan»",
        "ru": "🍵 «Примирение двух врагов с помощью одного угощения»"
      },
      {
        "uz": "🎭 «Eng jiddiy kengashda asr hazilini aytib qo'ygan»",
        "ru": "🎭 «Главная шутка века посреди самого строгого совета»"
      },
      {
        "uz": "🛌 «Tushki uyqu huquqi uchun buyuk bitim tuzdirgan»",
        "ru": "🛌 «Великий договор о запрете подъёма раньше полудня»"
      },
      {
        "uz": "🐈 «Yigirmata mushukni shaxsiy qo'riqchi qilib olgan»",
        "ru": "🐈 «Тайный отряд из двадцати котов вместо обычной стражи»"
      },
      {
        "uz": "💎 «Xazinani yashirib, xaritasini uyda unutib qo'ygan»",
        "ru": "💎 «Спрятанный клад, карту к которому потом забыли дома»"
      },
      {
        "uz": "🍎 «Katta to'polon o'rtasida xotirjam meva yeb turgan»",
        "ru": "🍎 «Спокойный перекус в центре самого громкого шума»"
      },
      {
        "uz": "💃 «Tasodifiy raqs tushib, yangi an'ana boshlab bergan»",
        "ru": "💃 «Случайный танец, который стал известным обычаем»"
      }
    ]
  },
  {
    "id": 14,
    "category": "invisible_clue",
    "prompts": [
      {
        "uz": "{name} ko'rinmas bo'lib kutubxonaga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в библиотеке — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib ziyofatga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке на приёме — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib do'sti xonasida — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке у друга — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib sirli majlisda — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке на собрании — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib xazinaga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в казне — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib kinoteatrga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в кино — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib qorovul xonasida — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке у охраны — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib teatr sahnasida — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке на сцене — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib restoranga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в ресторане — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib muzeyga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в музее — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib tor liftga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в лифте — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib darsga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке на лекции — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib bunkerga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в бункере — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib VIP zalga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке в VIP-зале — что выдаст сразу?"
      },
      {
        "uz": "{name} ko'rinmas bo'lib to'yxonaga kirdi — nima fosh qildi?",
        "ru": "{name} в плаще-невидимке на свадьбе — что выдаст сразу?"
      }
    ],
    "options": [
      {
        "uz": "🤧 Eng sokin daqiqada uch marta ketma-ket aksirishi",
        "ru": "🤧 Тройное громкое чихание в самый неподходящий миг"
      },
      {
        "uz": "🤣 Birovning g'alati gapiga o'zini tiyolmay kulishi",
        "ru": "🤣 Неудержимый смешок над чужой глупой фразой рядом"
      },
      {
        "uz": "🦴 Birinchi sokin qadamdayoq tizzasi qarsillashi",
        "ru": "🦴 Предательский хруст коленей на первом же тихом шаге"
      },
      {
        "uz": "🍕 Qorni butun xonaga eshitilib g'uldirab qolishi",
        "ru": "🍕 Громкое урчание живота, слышное в соседнем углу"
      },
      {
        "uz": "🗣️ Havodan «aslida unaqa emas!» deb gap qo'shishi",
        "ru": "🗣️ Реплика из воздуха: «Вообще-то это было не так!»"
      },
      {
        "uz": "📱 Telefonidan to'satdan baland xabar ovozi chiqishi",
        "ru": "📱 Внезапный звук нового сообщения на полной громкости"
      },
      {
        "uz": "🦶 Kichik barmog'ini eng yaqin burchakka urib olishi",
        "ru": "🦶 Неловкий удар мизинцем о самый ближний угол рядом"
      },
      {
        "uz": "🎵 Sevimli qo'shiqni beixtiyor xirgoyi qila boshlashi",
        "ru": "🎵 Тихое напевание прилипчивого хита себе под нос"
      },
      {
        "uz": "🍬 Jimlikda konfet qog'ozini shaqirlatib ochishi",
        "ru": "🍬 Громкий шелест фантика от конфеты в полной тишине"
      },
      {
        "uz": "😤 Birovning gapidan keyin baland xo'rsinib qo'yishi",
        "ru": "😤 Слишком громкий и драматичный вздох осуждения"
      },
      {
        "uz": "💬 «Kim bor?» deyishsa, odatan «men!» deb yuborishi",
        "ru": "💬 На вопрос «кто здесь?» машинальный ответ: «Я!»"
      },
      {
        "uz": "🤫 O'ziga «jim bo'l, bilinib qolma!» deb shivirlashi",
        "ru": "🤫 Привычка громко шептать себе: «Тише, не пались!»"
      }
    ]
  },
  {
    "id": 15,
    "category": "magic_mirror",
    "prompts": [
      {
        "uz": "{name} Haqiqat oynasiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Зеркала правды, какая будет ошибка?"
      },
      {
        "uz": "{name} Aql o'lchagichga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Измерителя ума, какая будет ошибка?"
      },
      {
        "uz": "{name} Aura skaneriga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Сканера ауры, какая будет ошибка?"
      },
      {
        "uz": "{name} Taqdir kompasiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Компаса судьбы, какая будет ошибка?"
      },
      {
        "uz": "{name} Qalb tarozisiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Весов души, какая будет ошибка?"
      },
      {
        "uz": "{name} Kelajak kristaliga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Кристалла будущего, какая будет ошибка?"
      },
      {
        "uz": "{name} Yolg'on qo'ng'irog'iga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Колокола лжи, какая будет ошибка?"
      },
      {
        "uz": "{name} Jasorat qilichiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Меча смелости, какая будет ошибка?"
      },
      {
        "uz": "{name} Baxt termometriga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Термометра счастья, что покажет?"
      },
      {
        "uz": "{name} Sevgi radariga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Радара любви, какая будет ошибка?"
      },
      {
        "uz": "{name} Sehrli shlyapaga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Волшебной шляпы, какая будет ошибка?"
      },
      {
        "uz": "{name} Sirlar kalitiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Ключа тайн, какая будет ошибка?"
      },
      {
        "uz": "{name} Sabr soatiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Часов терпения, какая будет ошибка?"
      },
      {
        "uz": "{name} Xarizma chirog'iga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Лампы харизмы, какая будет ошибка?"
      },
      {
        "uz": "{name} Halollik uzugiga tegsa, qaysi xato chiqadi?",
        "ru": "Если {name} коснётся Кольца честности, какая будет ошибка?"
      }
    ],
    "options": [
      {
        "uz": "⚠️ «Xato 404: oddiy zerikarli odam topilmadi»",
        "ru": "⚠️ «Ошибка 404: скучная нормальность не обнаружена»"
      },
      {
        "uz": "🔄 «Hisoblanmoqda... taxminiy kutish: 99 yil»",
        "ru": "🔄 «Обработка данных... подождите примерно 99 лет»"
      },
      {
        "uz": "🔥 «Qizib ketdi: drama va xarizma me'yordan oshdi»",
        "ru": "🔥 «Перегрев системы: слишком много драмы и харизмы»"
      },
      {
        "uz": "🫖 «Davom etish uchun bir piyola issiq choy bering»",
        "ru": "🫖 «Сбой: для запуска требуется кружка горячего чая»"
      },
      {
        "uz": "😵 «O'lchov shkalasi tugadi, ustani chaqiring!»",
        "ru": "😵 «Шкала закончилась, срочно вызывайте мастера!»"
      },
      {
        "uz": "🛌 «Uyqu rejimi: tushlikdan keyin qayta urining»",
        "ru": "🛌 «Режим сна: попробуйте повторить после обеда»"
      },
      {
        "uz": "❓ «Aniqlashtiring: haqiqat kerakmi yoki maqtovmi?»",
        "ru": "❓ «Уточните запрос: показать правду или комплимент?»"
      },
      {
        "uz": "🔒 «Kirish yopiq: sirlilik darajasi juda yuqori»",
        "ru": "🔒 «Доступ закрыт: слишком высокий уровень загадки»"
      },
      {
        "uz": "🌀 «Qotib qoldi: bir vaqtda haddan ko'p o'y-xayol»",
        "ru": "🌀 «Зависание: слишком много мыслей одновременно»"
      },
      {
        "uz": "🍕 «Ogohlantirish: ochlik natijani buzib ko'rsatadi»",
        "ru": "🍕 «Предупреждение: голод искажает все показания»"
      },
      {
        "uz": "🎉 «Noyob hodisa: bunaqasi millionda bitta chiqadi!»",
        "ru": "🎉 «Редкий сбой: такой экземпляр один на миллион!»"
      },
      {
        "uz": "💤 «Kechirasiz, bugunga sehr dam olishga chiqdi»",
        "ru": "💤 «Извините, на сегодня магия берёт выходной»"
      }
    ]
  },
  {
    "id": 16,
    "category": "mind_reading",
    "prompts": [
      {
        "uz": "{name} uy mushugining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли кота, что услышит о себе?"
      },
      {
        "uz": "{name} qo'shni xolaning fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли соседки, что услышит о себе?"
      },
      {
        "uz": "{name} taksi haydovchisining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли таксиста, что услышит о себе?"
      },
      {
        "uz": "{name} eng yaqin do'stining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли лучшего друга, что услышит?"
      },
      {
        "uz": "{name} o'z boshlig'ining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли начальника, что услышит о себе?"
      },
      {
        "uz": "{name} ko'cha itining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли уличной собаки, что услышит?"
      },
      {
        "uz": "{name} ofitsiantning fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли официанта, что услышит о себе?"
      },
      {
        "uz": "{name} sevimli crushining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли своей симпатии, что услышит?"
      },
      {
        "uz": "{name} sartaroshining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли парикмахера, что услышит?"
      },
      {
        "uz": "{name} do'kon qorovulining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли охранника, что услышит о себе?"
      },
      {
        "uz": "{name} guruhdoshining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли одногруппника, что услышит?"
      },
      {
        "uz": "{name} liftdagi begonaning fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли попутчика в лифте, что услышит?"
      },
      {
        "uz": "{name} uy gullarining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли цветов дома, что услышит?"
      },
      {
        "uz": "{name} oynadagi aksining fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли отражения, что услышит о себе?"
      },
      {
        "uz": "{name} qari kabutarning fikrini o'qisa, nima eshitadi?",
        "ru": "Если {name} прочтёт мысли старого голубя, что услышит?"
      }
    ],
    "options": [
      {
        "uz": "👀 «Hammasi rejadek deb o'zini tutishiga qoyilman»",
        "ru": "👀 «Снова делает вид, что всё идёт строго по плану...»"
      },
      {
        "uz": "🤔 «Shu boshning ichida hozir nima ketyapti ekan?»",
        "ru": "🤔 «Интересно, что сейчас творится в этой голове?»"
      },
      {
        "uz": "☕ «Ko'zidan aniq: hali issiq choy ichib ulgurmagan»",
        "ru": "☕ «По глазам видно: срочно нужна кружка горячего чая»"
      },
      {
        "uz": "😎 «Tan olish kerak, bugun juda ajoyib ko'rinyapti!»",
        "ru": "😎 «Надо признать, сегодня выглядит просто потрясающе!»"
      },
      {
        "uz": "😂 «Yuzi jiddiy, lekin ko'zlarida faqat hazil bor»",
        "ru": "😂 «Лицо такое серьёзное, а в глазах сплошные шутки»"
      },
      {
        "uz": "👑 «Buncha ishonch qayerdan? Menga ham yarmi kerak!»",
        "ru": "👑 «Откуда столько уверенности? Мне бы хоть половину!»"
      },
      {
        "uz": "😴 «Yana yarim tungacha uxlamagan, lekin sir bermaydi»",
        "ru": "😴 «Снова ночь без сна, но вид невероятно гордый!»"
      },
      {
        "uz": "🕵️ «Aniq bir ayyor reja tuzilgan, sezib turibman»",
        "ru": "🕵️ «Точно затевается что-то хитрое, я это чувствую»"
      },
      {
        "uz": "🫶 «O'zini qattiqqo'l tutadi, lekin ko'ngli juda yumshoq»",
        "ru": "🫶 «Напускает строгость, хотя душа на самом деле добрая»"
      },
      {
        "uz": "🎬 «Xuddi orqasida kamera bordek viqor bilan kiradi!»",
        "ru": "🎬 «Заходит так эффектно, будто за спиной камеры!»"
      },
      {
        "uz": "🎭 «Bu inson bilan hech qachon zerikib bo'lmaydi!»",
        "ru": "🎭 «С этим человеком точно никогда не бывает скучно!»"
      },
      {
        "uz": "🫣 «Voy, tikilib qoldi — fikrimni eshityaptimi?!»",
        "ru": "🫣 «Ой, слишком пристальный взгляд — неужели слышит?!»"
      }
    ]
  },
  {
    "id": 17,
    "category": "secret_talent",
    "prompts": [
      {
        "uz": "{name}da faqat puli oxirlaganda qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила просыпается у {name}, когда нет денег?"
      },
      {
        "uz": "{name}da faqat soat 03:00 da qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name} ровно в 03:00 ночи?"
      },
      {
        "uz": "{name}da bepul ovqat hidida qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name} от бесплатной еды?"
      },
      {
        "uz": "{name}da qiziq g'iybat chiqsa qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name}, когда есть слухи?"
      },
      {
        "uz": "{name}da Wi-Fi o'chib qolsa qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name}, когда пропал Wi-Fi?"
      },
      {
        "uz": "{name}da dedlaynga 10 daqiqa qolsa qaysi kuch uyg'onadi?",
        "ru": "Какая суперсила у {name}, когда до дедлайна 10 минут?"
      },
      {
        "uz": "{name}da jala quyayotganda qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name} в сильный ливень?"
      },
      {
        "uz": "{name}da kutilmagan mehmon kelsa qaysi kuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name}, когда пришли гости?"
      },
      {
        "uz": "{name}da zaryad 1% ga tushsa qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила у {name}, когда на экране 1% заряда?"
      },
      {
        "uz": "{name}ning kimgadir jahli chiqsa qaysi kuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name} в момент злости?"
      },
      {
        "uz": "{name}ning qorni g'uldiraganda qaysi kuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name}, когда хочется есть?"
      },
      {
        "uz": "{name}da shubhali jimlik tushsa qaysi kuch uyg'onadi?",
        "ru": "Какая суперсила у {name}, когда наступает тишина?"
      },
      {
        "uz": "{name}ga crush «salom» desa qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила у {name}, когда симпатия шлёт «привет»?"
      },
      {
        "uz": "{name}da uyda chiroq o'chsa qaysi superkuch uyg'onadi?",
        "ru": "Какая суперсила включается у {name}, когда погас свет?"
      },
      {
        "uz": "{name}da chiqishga 2 daqiqa qolsa qaysi kuch uyg'onadi?",
        "ru": "Какая суперсила у {name}, когда до выхода две минуты?"
      }
    ],
    "options": [
      {
        "uz": "⚡ Uch soatlik ishni to'rt daqiqada a'lo bitirish",
        "ru": "⚡ Сделать трёхчасовое дело за четыре минуты идеально"
      },
      {
        "uz": "🧠 Bir soniyada kinodagidek daho reja o'ylab topish",
        "ru": "🧠 Придумать гениальный план уровня кино за секунду"
      },
      {
        "uz": "👂 Uch devor ortidagi pichirlashni ham aniq eshitish",
        "ru": "👂 Услышать самый тихий шёпот даже через три стены"
      },
      {
        "uz": "🏃 Har qanday navigatordan tezroq yetib borish",
        "ru": "🏃 Добраться куда угодно быстрее любого навигатора"
      },
      {
        "uz": "🧮 O'nta ehtimolni bir lahzada aniq hisoblab chiqish",
        "ru": "🧮 Мгновенно просчитать десять вариантов наперёд"
      },
      {
        "uz": "🕵️ Yo'qolgan narsani ko'zi yumuq holda topib olish",
        "ru": "🕵️ С закрытыми глазами найти любую потерянную вещь"
      },
      {
        "uz": "🎭 Bir soniyada mutlaq xotirjam qiyofaga kirish",
        "ru": "🎭 За секунду включить лицо абсолютного спокойствия"
      },
      {
        "uz": "🧰 Oddiy mayda narsalardan mo'jiza yasab qo'yish",
        "ru": "🧰 Собрать спасение из воздуха и подручных мелочей"
      },
      {
        "uz": "💬 Bitta o'tkir hazil bilan vaziyatdan chiqib ketish",
        "ru": "💬 Выкрутиться из любой ситуации одной меткой шуткой"
      },
      {
        "uz": "🔋 Charchoqni unutib, abadiy dvigateldek ishlash",
        "ru": "🔋 Забыть про усталость и включить режим турбомотора"
      },
      {
        "uz": "🧹 Choy qaynaguncha butun uyni yaltiratib qo'yish",
        "ru": "🧹 Навести идеальный порядок быстрее, чем закипит чай"
      },
      {
        "uz": "👑 Birgina qarash bilan hammani tartibga solish",
        "ru": "👑 Построить всех вокруг одним выразительным взглядом"
      }
    ]
  },
  {
    "id": 18,
    "category": "curse_sideeffect",
    "prompts": [
      {
        "uz": "Sehrgar {name}ga uchish qobiliyatini beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} умение летать — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga vaqtni to'xtatishni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} остановку времени — на какое проклятие пойдёт?"
      },
      {
        "uz": "Sehrgar {name}ga fikr o'qishni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} чтение мыслей — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga ko'rinmas bo'lishni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} невидимость — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga teleportatsiyani beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} телепортацию — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga abadiy yoshlikni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} вечную молодость — на какое проклятие пойдёт?"
      },
      {
        "uz": "Sehrgar {name}ga hayvonlar tilini beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} язык животных — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga kelajakni ko'rishni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} дар видеть будущее — на какое проклятие пойдёт?"
      },
      {
        "uz": "Sehrgar {name}ga cheksiz omadni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} вечную удачу — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga super tezlikni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} суперскорость — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga toshni oltinga burishni beradi — qaysi la'nat?",
        "ru": "Маг даёт {name} превращение камня в золото — какое проклятие?"
      },
      {
        "uz": "Sehrgar {name}ga tushlarga kirishni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} вход в чужие сны — на какое проклятие пойдёт?"
      },
      {
        "uz": "Sehrgar {name}ga ob-havo boshqaruvini beradi — qaysi la'nat?",
        "ru": "Маг даёт {name} власть над погодой — на какое проклятие пойдёт?"
      },
      {
        "uz": "Sehrgar {name}ga klon yaratishni beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} создание клонов — на какое проклятие согласится?"
      },
      {
        "uz": "Sehrgar {name}ga 10 tilni bir kunda beradi — qaysi la'natga rozi?",
        "ru": "Маг даёт {name} знание 10 языков за день — какое проклятие?"
      }
    ],
    "options": [
      {
        "uz": "🧦 Ikki paypoq hech qachon bir xil rangda tushmaydi",
        "ru": "🧦 Два носка больше никогда не будут одного цвета"
      },
      {
        "uz": "🦆 Har aksirganda baland o'rdak ovozi eshitiladi",
        "ru": "🦆 Каждый чих звучит ровно как громкое кряканье утки"
      },
      {
        "uz": "🎵 Qayerga bormasin, orqadan lift musiqasi chalinadi",
        "ru": "🎵 Всюду за спиной тихо играет весёлая музыка лифта"
      },
      {
        "uz": "🚪 Har bir eshik faqat ikkinchi urinishda ochiladi",
        "ru": "🚪 Любая дверь открывается только со второй попытки"
      },
      {
        "uz": "🍲 Issiq sho'rva doim o'n daqiqa kechroq soviydi",
        "ru": "🍲 Горячий суп всегда остывает на десять минут дольше"
      },
      {
        "uz": "🐱 Ko'chadagi barcha mushuklar ketidan ergashib yuradi",
        "ru": "🐱 Все уличные коты ходят следом и требуют отчёт"
      },
      {
        "uz": "🔔 Har jiddiy gapdan keyin g'oyibdan qo'ng'iroq chalinadi",
        "ru": "🔔 После любой серьёзной фразы откуда-то слышен звон"
      },
      {
        "uz": "🔌 Zaryad kabeli faqat beshinchi urinishda ulanadi",
        "ru": "🔌 Кабель зарядки вставляется только с пятой попытки"
      },
      {
        "uz": "🗣️ Har muhim suhbat «xullas» so'zi bilan boshlanadi",
        "ru": "🗣️ Любой важный диалог начинается со слова «короче»"
      },
      {
        "uz": "🛌 Yostiq uxlashdan oldin doim ozgina iliq turadi",
        "ru": "🛌 Подушка всегда чуть теплее, чем хочется перед сном"
      },
      {
        "uz": "📸 Har bir umumiy suratda ko'z yumilib qoladi",
        "ru": "📸 На каждом групповом фото всегда закрыты глаза"
      },
      {
        "uz": "🛒 Do'konda tanlangan navbat doim eng sekin yuradi",
        "ru": "🛒 Выбранная очередь в магазине всегда самая медленная"
      }
    ]
  },
  {
    "id": 19,
    "category": "millionaire_tell",
    "prompts": [
      {
        "uz": "{name} lotereya yutib 100 million yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет 100 миллионов из лотереи, что это выдаст?"
      },
      {
        "uz": "{name} sandiqdan oltin topib sir tutsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет сундук с золотом, что всё равно это выдаст?"
      },
      {
        "uz": "{name} kriptodan 100 million yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет 100 миллионов с крипты, что это выдаст?"
      },
      {
        "uz": "{name} sirli bobodan meros olib yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет тайное наследство, что всё равно это выдаст?"
      },
      {
        "uz": "{name} bitta memdan 100 million yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} тайно разбогатеет на одном меме, что это выдаст?"
      },
      {
        "uz": "{name} sirli sarmoyadan boyib yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет доход от тайного вклада, что это выдаст?"
      },
      {
        "uz": "{name} noyob tanga sotib boyib yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} тайно продаст редкую монету, что это выдаст?"
      },
      {
        "uz": "{name} olmos koni topib sir tutsa, uni baribir nima sotib qo'yadi?",
        "ru": "Если {name} скроет алмазную жилу, что всё равно это выдаст?"
      },
      {
        "uz": "{name} kosmik mukofot olib yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет космическую премию, что всё равно это выдаст?"
      },
      {
        "uz": "{name} tushidagi raqamda yutib sir tutsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} выиграет по числам из сна и скроет, что это выдаст?"
      },
      {
        "uz": "{name} eski rasm sotib 100 million yashirsa, uni nima fosh qiladi?",
        "ru": "Если {name} тайно продаст старую картину, что это выдаст?"
      },
      {
        "uz": "{name} yashirin patentdan boyib yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет 100 миллионов за патент, что это выдаст?"
      },
      {
        "uz": "{name} g'alati ixtirodan boyib sir tutsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} тайно разбогатеет на изобретении, что это выдаст?"
      },
      {
        "uz": "{name} orol sotib 100 million yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет деньги от продажи острова, что это выдаст?"
      },
      {
        "uz": "{name} sirli o'yinda yutib boyib yashirsa, uni nima sotib qo'yadi?",
        "ru": "Если {name} скроет приз из тайной игры, что всё равно это выдаст?"
      }
    ],
    "options": [
      {
        "uz": "🥑 Do'konda narxga qaramay eng qimmat avokadoni olishi",
        "ru": "🥑 Покупка самых дорогих авокадо не глядя на ценник"
      },
      {
        "uz": "🚕 Taksida biznes-klassni «tasodifan» bosib qo'yishi",
        "ru": "🚕 «Случайный» выбор бизнес-класса в обычном такси"
      },
      {
        "uz": "🥟 Oddiy somsani kumush sanchqi va pichoqda yeyishi",
        "ru": "🥟 Поедание обычной самсы серебряной вилкой и ножом"
      },
      {
        "uz": "🧦 Har kuni yangi paypoq kiyib, eskisini tashlashi",
        "ru": "🧦 Новые носки каждый день вместо обычной стирки"
      },
      {
        "uz": "✈️ «Havo almashishga» tushlikda boshqa yurtga uchishi",
        "ru": "✈️ Перелёт в другую страну чисто «сменить обстановку»"
      },
      {
        "uz": "🍵 Choyxonada choy puliga yangi smartfon qoldirishi",
        "ru": "🍵 Оставленный вместо чаевых новенький смартфон"
      },
      {
        "uz": "🗣️ «Pul baxt bermaydi» deb juda baxtli jilmayishi",
        "ru": "🗣️ Фраза «не в деньгах счастье» с хитрой улыбкой"
      },
      {
        "uz": "🪴 Uydagi bitta kaktusga shaxsiy bog'bon yollashi",
        "ru": "🪴 Личный садовник для единственного кактуса на окне"
      },
      {
        "uz": "📦 Kuryerga «qaytimini olavering» deb yirik pul berishi",
        "ru": "📦 Фраза курьеру «сдачи не надо» с крупной купюрой"
      },
      {
        "uz": "🛋️ Oddiy kulrang futbolkasi mashina narxida chiqishi",
        "ru": "🛋️ Обычная серая футболка по цене хорошей машины"
      },
      {
        "uz": "🎧 Quloqchinni uzilsa emas, chigallashsa tashlashi",
        "ru": "🎧 Выброшенные наушники просто потому, что запутались"
      },
      {
        "uz": "🧊 Oddiy suvni ham «tog' muzligidanmi?» deb so'rashi",
        "ru": "🧊 Вопрос официанту, точно ли лёд из альпийских гор"
      }
    ]
  },
  {
    "id": 20,
    "category": "matrix_glitch",
    "prompts": [
      {
        "uz": "Dunyo simulyatsiya bo'lsa, {name}da tongda qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} рано утром?"
      },
      {
        "uz": "Dunyo simulyatsiya bo'lsa, {name} lift kutishda qaysi bagga tushadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} в ожидании лифта?"
      },
      {
        "uz": "Simulyatsiyada {name} tanish ismni eslasa, qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, вспоминая имя?"
      },
      {
        "uz": "Simulyatsiyada {name} rasmga tushayotganda qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} перед камерой?"
      },
      {
        "uz": "Simulyatsiyada {name} choy quyayotganda qaysi bag sodir bo'ladi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, наливая чай?"
      },
      {
        "uz": "Simulyatsiyada {name} maqtov eshitganda qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, слыша похвалу?"
      },
      {
        "uz": "Simulyatsiyada {name} xayrlashayotganda qaysi bag sodir bo'ladi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} при прощании?"
      },
      {
        "uz": "Simulyatsiyada {name} zinadan chiqayotganda qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} на лестнице?"
      },
      {
        "uz": "Simulyatsiyada {name} xonaga kirganda qaysi g'alati bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, входя в комнату?"
      },
      {
        "uz": "Simulyatsiyada {name} musiqa qo'yganda qaysi bag sodir bo'ladi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, включая музыку?"
      },
      {
        "uz": "Simulyatsiyada {name} do'kon kassasida qaysi bagga tushib qoladi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} на кассе?"
      },
      {
        "uz": "Simulyatsiyada {name} tunda oyna oldida qaysi bagga tushadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name} ночью у зеркала?"
      },
      {
        "uz": "Simulyatsiyada {name} xabar o'qiyotganda qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, читая чат?"
      },
      {
        "uz": "Simulyatsiyada {name} narx eshitganda qaysi g'alati bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, увидев ценник?"
      },
      {
        "uz": "Simulyatsiyada {name} qarsak chalayotganda qaysi bag chiqadi?",
        "ru": "Если мир — симуляция, какой баг ловит {name}, когда хлопает?"
      }
    ],
    "options": [
      {
        "uz": "⏳ Besh soniya qotib, tepasida yuklanish doirasi yonishi",
        "ru": "⏳ Зависание на пять секунд со значком загрузки сверху"
      },
      {
        "uz": "🔁 Oxirgi so'zini eski plastinkadek uch marta aytishi",
        "ru": "🔁 Тройной повтор последнего слова, как на старом диске"
      },
      {
        "uz": "🗣️ Sababsiz bir daqiqaga sirli chet el urg'usiga o'tishi",
        "ru": "🗣️ Внезапное переключение речи на загадочный акцент"
      },
      {
        "uz": "🧍 Ikki qo'lini yoniga ochib, qotgan haykaldek turishi",
        "ru": "🧍 Случайный переход в ровную позу манекена без причины"
      },
      {
        "uz": "🔇 Og'zi gapiraverib, ovozi uch soniya kechikib chiqishi",
        "ru": "🔇 Рассинхрон: губы двигаются, а звук идёт с задержкой"
      },
      {
        "uz": "🖼️ Yuzining tasviri bir lahza xira kvadratga aylanishi",
        "ru": "🖼️ Мгновенная прогрузка лица в низком пиксельном качестве"
      },
      {
        "uz": "🎶 Hech qayerdan eski lift musiqasi baland yangrab ketishi",
        "ru": "🎶 Внезапная громкая музыка из лифта прямо из ниоткуда"
      },
      {
        "uz": "🚶 Joyida qadam bosib, bir metr orqaga sakrab qolishi",
        "ru": "🚶 Шаг на месте с резким телепортом на метр назад"
      },
      {
        "uz": "👀 Ko'zlarini galma-gal, singan qo'g'irchoqdek yumishi",
        "ru": "👀 Моргание глазами по очереди, как у старой куклы"
      },
      {
        "uz": "💬 Tepasida «Javob topilmadi, qayta urining» yozuvi yonishi",
        "ru": "💬 Всплывающее окно «Ошибка ответа, попробуйте позже»"
      },
      {
        "uz": "🔄 Burilmoqchi bo'lib, o'z atrofida to'liq aylanib ketishi",
        "ru": "🔄 Полный разворот на месте ради крошечного шага вбок"
      },
      {
        "uz": "📡 Oddiy reaksiya o'rniga eski modemdek signal chiqarishi",
        "ru": "📡 Короткий писк старого модема вместо обычной реакции"
      }
    ]
  },
  {
    "id": 21,
    "category": "zombie_role",
    "prompts": [
      {
        "uz": "Zombi apokalipsisining birinchi soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час зомби-апокалипсиса?"
      },
      {
        "uz": "Robotlar qo'zg'olonining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час восстания роботов?"
      },
      {
        "uz": "Dinozavrlar qaytganining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час эпохи динозавров?"
      },
      {
        "uz": "Mushuklar inqilobining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час революции котов?"
      },
      {
        "uz": "Internet abadiy o'chgan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час без интернета?"
      },
      {
        "uz": "O'zga sayyora hujumining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час визита пришельцев?"
      },
      {
        "uz": "Gravitatsiya yo'qolgan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час пропажи гравитации?"
      },
      {
        "uz": "Abadiy tun tushganining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час вечной ночи?"
      },
      {
        "uz": "O'yinchoqlar tirilgan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час бунта игрушек?"
      },
      {
        "uz": "Tushlar reallikka chiqqan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт, когда сны станут реальностью?"
      },
      {
        "uz": "Gigant hasharotlar kelgan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт при нашествии огромных жуков?"
      },
      {
        "uz": "Vaqt halqasi boshlangan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час временной петли?"
      },
      {
        "uz": "Yangi muzlik davrining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час ледникового периода?"
      },
      {
        "uz": "Soyalar tirilganining ilk soatida {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт в первый час бунта всех теней?"
      },
      {
        "uz": "Bulutlar yerga tushgan ilk soatda {name} qaysi rolni oladi?",
        "ru": "Какую роль {name} займёт, когда облака упадут на землю?"
      }
    ],
    "options": [
      {
        "uz": "📢 Hech kim tinglamaydigan «Bosh vahima tarqatuvchi»",
        "ru": "📢 «Главный эксперт по громкой панике и советам»"
      },
      {
        "uz": "☕ Avval choy damlab oladigan «Xotirjam faylasuf»",
        "ru": "☕ «Спокойный философ, который сначала ставит чайник»"
      },
      {
        "uz": "🗺️ Bo'sh qog'oz ushlagan «Soxta bosh strateg»",
        "ru": "🗺️ «Великий стратег с пустым блокнотом и умным видом»"
      },
      {
        "uz": "📋 Darrov qoida yozuvchi «Yangi tartib boshlig'i»",
        "ru": "📋 «Бюрократ, срочно пишущий правила нового мира»"
      },
      {
        "uz": "🍿 Balkondan baho beruvchi «Kino tanqidchisi»",
        "ru": "🍿 «Критик с балкона, оценивающий спецэффекты дня»"
      },
      {
        "uz": "🛒 Avval shokolad qutqaruvchi «Ta'minot vaziri»",
        "ru": "🛒 «Министр запасов, спасающий сначала печенье»"
      },
      {
        "uz": "📸 Tarixga qolaman deydigan «Bosh fotomuxbir»",
        "ru": "📸 «Храбрый репортёр ради одного эффектного кадра»"
      },
      {
        "uz": "👑 Bitta xitobda guruh tuzuvchi «O'zboshimcha sardor»",
        "ru": "👑 «Самопровозглашённый капитан случайного отряда»"
      },
      {
        "uz": "🎒 Yuzta g'alati buyum ko'targan «Sirli xazinabon»",
        "ru": "🎒 «Хранитель рюкзака со странными, но важными вещами»"
      },
      {
        "uz": "🕵️ «Bu aniq edi!» deydigan «Mahalliy bashoratchi»",
        "ru": "🕵️ «Местный пророк с фразой: это было очевидно»"
      },
      {
        "uz": "🎶 Jamoa ruhini ko'taruvchi «Favqulodda didjey»",
        "ru": "🎶 «Дежурный диджей для драматичной фоновой музыки»"
      },
      {
        "uz": "🚪 Eng qulay shkafni band qiluvchi «Kuzatuvchi»",
        "ru": "🚪 «Тайный наблюдатель из самого надёжного шкафа»"
      }
    ]
  },
  {
    "id": 22,
    "category": "warning_label",
    "prompts": [
      {
        "uz": "{name} peshonasida yorliq yonsa, yangi tanish nima o'qiydi?",
        "ru": "Какую надпись на лбу {name} увидит новый знакомый?"
      },
      {
        "uz": "{name} peshonasida yorliq yonsa, crushi qaysi gapni o'qiydi?",
        "ru": "Какую надпись на лбу {name} увидит тайная симпатия?"
      },
      {
        "uz": "{name}ni uyg'otuvchi odam peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит тот, кто разбудит?"
      },
      {
        "uz": "Qarz so'rovchi odam {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит проситель в долг?"
      },
      {
        "uz": "Birga safarga chiquvchi {name} peshonasida nima o'qiydi?",
        "ru": "Какую надпись на лбу {name} увидит попутчик в дороге?"
      },
      {
        "uz": "Yangi qo'shni {name} peshonasida qaysi ogohlantirishni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит новый сосед?"
      },
      {
        "uz": "Bo'lajak boshliq {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит будущий начальник?"
      },
      {
        "uz": "Eng yaqin do'st {name} peshonasida qaysi yorliqni o'qiydi?",
        "ru": "Какую надпись на лбу {name} увидит лучший друг?"
      },
      {
        "uz": "Sir aytmoqchi odam {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит рассказчик тайн?"
      },
      {
        "uz": "Bahslashmoqchi odam {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит любитель споров?"
      },
      {
        "uz": "Sovg'a tanlovchi odam {name} peshonasida nima o'qiydi?",
        "ru": "Какую надпись на лбу {name} увидит покупатель подарка?"
      },
      {
        "uz": "Oshxona sherigi {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит напарник на кухне?"
      },
      {
        "uz": "Tajribali psixolog {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит психолог на приёме?"
      },
      {
        "uz": "Taksi haydovchisi {name} peshonasida qaysi yorliqni ko'radi?",
        "ru": "Какую надпись на лбу {name} увидит водитель такси?"
      },
      {
        "uz": "Besh yil oldingi o'zi {name} peshonasida nima o'qiydi?",
        "ru": "Какую надпись на лбу {name} увидит копия из прошлого?"
      }
    ],
    "options": [
      {
        "uz": "⚠️ «Och qolganda xarakteri keskin o'zgaradi, ehtiyot!»",
        "ru": "⚠️ «Осторожно: в голодном состоянии характер меняется!»"
      },
      {
        "uz": "🔋 «Muloqot quvvati 12 foiz, tezda charchab qoladi!»",
        "ru": "🔋 «Социальная батарейка на 12%: долго не держится!»"
      },
      {
        "uz": "⏳ «Besh daqiqada degani — kamida bir soat kutish!»",
        "ru": "⏳ «Фраза про пять минут означает минимум один час!»"
      },
      {
        "uz": "🔇 «Ertalabki choydan oldin savol berish taqiqlanadi!»",
        "ru": "🔇 «До утреннего чая лишние вопросы строго запрещены!»"
      },
      {
        "uz": "🎭 «Jiddiy ko'rinsa ham, ichida hazil to'qib o'tiribdi!»",
        "ru": "🎭 «Серьёзный вид обманчив: в голове уже комедия!»"
      },
      {
        "uz": "⚡ «Diqqati uch soniyada boshqa narsaga chalg'iydi!»",
        "ru": "⚡ «Внимание переключается через три секунды без искры!»"
      },
      {
        "uz": "🧊 «Qisqa javob yozsa ham, aslida kayfiyati a'lo!»",
        "ru": "🧊 «Сухое сообщение ещё не значит, что случилась беда!»"
      },
      {
        "uz": "🌀 «Oddiy gapni zumda katta sarguzashtga aylantiradi!»",
        "ru": "🌀 «Легко превращает мелочь в сюжет на целый сезон!»"
      },
      {
        "uz": "🤫 «O'zgalar sirini asraydi, o'z rejasini aytib qo'yadi!»",
        "ru": "🤫 «Хранит чужие тайны, но случайно выдаёт свои планы!»"
      },
      {
        "uz": "🎁 «Kerak emas desa ham, syurprizdan juda quvonadi!»",
        "ru": "🎁 «Говорит, что ничего не надо, но обожает сюрпризы!»"
      },
      {
        "uz": "🔥 «Sevimli mavzusini ochmang — tonggacha to'xtamaydi!»",
        "ru": "🔥 «Не запускайте любимую тему — остановится к утру!»"
      },
      {
        "uz": "🧠 «Ajoyib maslahat beradi, lekin kalitini yo'qotadi!»",
        "ru": "🧠 «Даёт мудрые советы, но постоянно ищет свои ключи!»"
      }
    ]
  },
  {
    "id": 23,
    "category": "movie_chaos",
    "prompts": [
      {
        "uz": "{name} qo'rqinchli horrorga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет фильма ужасов за пять минут?"
      },
      {
        "uz": "{name} sirli detektivga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет детектива за пять минут?"
      },
      {
        "uz": "{name} hind melodramasiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет индийского кино за пять минут?"
      },
      {
        "uz": "{name} kosmik fantastikaga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет фантастики за пять минут?"
      },
      {
        "uz": "{name} josuslik jangarisiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет шпионского боевика за пять минут?"
      },
      {
        "uz": "{name} romantik komediyaga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет романтической комедии за пять минут?"
      },
      {
        "uz": "{name} sehrli fenteziga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет волшебного фэнтези за пять минут?"
      },
      {
        "uz": "{name} qaroqchilar filmiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет пиратского фильма за пять минут?"
      },
      {
        "uz": "{name} koreys doramasiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет корейской дорамы за пять минут?"
      },
      {
        "uz": "{name} Yovvoyi G'arb vesterniga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет вестерна за пять минут?"
      },
      {
        "uz": "{name} superqahramon filmiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет супергеройского кино за пять минут?"
      },
      {
        "uz": "{name} bank o'g'irlash filmiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет фильма об ограблении за пять минут?"
      },
      {
        "uz": "{name} omon qolish shousiga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет шоу на выживание за пять минут?"
      },
      {
        "uz": "{name} anime turniriga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет аниме-турнира за пять минут?"
      },
      {
        "uz": "{name} mistik trillerga tushsa, syujetni qanday buzadi?",
        "ru": "Как {name} сломает сюжет мистического триллера за пять минут?"
      }
    ],
    "options": [
      {
        "uz": "🚪 Eng xavfli joyga kirmay, uyiga qaytib ketadi",
        "ru": "🚪 Просто разворачивается и спокойно уходит домой"
      },
      {
        "uz": "💡 Bitta oddiy mantiqiy savol bilan muammoni yechadi",
        "ru": "💡 Решает главный конфликт одним спокойным вопросом"
      },
      {
        "uz": "🎥 Kameraga tik qarab, ssenariyni tanqid qila boshlaydi",
        "ru": "🎥 Смотрит прямо в камеру и критикует сценаристов"
      },
      {
        "uz": "📞 Intrigani cho'zmay, birinchi daqiqada yordam chaqiradi",
        "ru": "📞 Не тянет интригу и сразу зовёт помощь на старте"
      },
      {
        "uz": "🎵 Dramatik musiqa qayerdan chiqyapti deb qidiradi",
        "ru": "🎵 Уходит искать, откуда играет тревожная музыка"
      },
      {
        "uz": "🗣️ Muhim nutq o'rtasida qorni ochligini e'lon qiladi",
        "ru": "🗣️ Перебивает главный монолог вопросом про обед"
      },
      {
        "uz": "🤝 Raqiblarni besh daqiqada choy ustida yarashtiradi",
        "ru": "🤝 За пять минут мирит всех врагов за чашкой чая"
      },
      {
        "uz": "📖 Hamma burilishlarni oldindan aytib, zavqni buzadi",
        "ru": "📖 Заранее выкладывает все повороты и портит тайну"
      },
      {
        "uz": "🔦 Sirli qorong'ilikda oddiygina chiroqni yoqib qo'yadi",
        "ru": "🔦 Вместо красивой драмы просто включает яркий свет"
      },
      {
        "uz": "😴 Eng keskin burilish paytida divanda uxlab qoladi",
        "ru": "😴 Засыпает на самом напряжённом моменте истории"
      },
      {
        "uz": "🎬 Ikkilamchi qahramon bilan hazil liniya boshlab ketadi",
        "ru": "🎬 Уводит сюжет в дружбу с прохожим из массовки"
      },
      {
        "uz": "📱 «Qisqa qiling!» deb finalni darrov tezlashtiradi",
        "ru": "📱 Требует перемотать лишнее сразу к счастливому финалу"
      }
    ]
  },
  {
    "id": 24,
    "category": "secret_cult_rule",
    "prompts": [
      {
        "uz": "{name} sirli orden tuzsa, birinchi qat'iy qonuni nima bo'ladi?",
        "ru": "Создав тайный орден, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} maxfiy tungi klub tuzsa, birinchi qonuni nima bo'ladi?",
        "ru": "Создав тайный клуб, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} sehrgarlar gildiyasi tuzsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав гильдию магов, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} josuslar maktabi ochsa, birinchi qonuni nima bo'ladi?",
        "ru": "Создав школу шпионов, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} faylasuflar kengashi tuzsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав совет философов, какое правило введёт {name}?"
      },
      {
        "uz": "{name} sayohatchilar ittifoqi tuzsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав союз странников, какое правило введёт {name}?"
      },
      {
        "uz": "{name} qaroqchilar jamoasi tuzsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав отряд пиратов, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} yulduzlar akademiyasi ochsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав академию звёзд, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} xazina izlovchilar klubini ochsa, ilk qonuni nima?",
        "ru": "Создав клуб искателей, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} parallel shahar qursa, birinchi qonuni nima bo'ladi?",
        "ru": "Создав тайный город, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} sirli laboratoriya ochsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав лабораторию, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} hazilkashlar ligasini tuzsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав лигу шутников, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} maxfiy choyxona kengashi tuzsa, ilk qonuni nima?",
        "ru": "Создав совет чайханы, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} tushlar byurosini ochsa, birinchi qonuni nima bo'ladi?",
        "ru": "Создав бюро сновидений, какое строгое правило введёт {name}?"
      },
      {
        "uz": "{name} kelajak jamiyatini tuzsa, ilk qonuni nima bo'ladi?",
        "ru": "Создав общество будущего, какое правило введёт {name}?"
      }
    ],
    "options": [
      {
        "uz": "⏰ Soat o'ndan oldin yig'ilish chaqirish man etiladi",
        "ru": "⏰ Никаких срочных собраний раньше десяти часов утра"
      },
      {
        "uz": "🫖 Har bir muhim qaror faqat issiq choydan keyin olinadi",
        "ru": "🫖 Любое важное решение принимается только после чая"
      },
      {
        "uz": "🎙️ Ikki daqiqadan uzun ovozli xabar qat'iyan taqiqlanadi",
        "ru": "🎙️ Запрет на голосовые сообщения длиннее двух минут"
      },
      {
        "uz": "🧦 Maxfiy majlislarga eng qulay paypoqda kelish shart",
        "ru": "🧦 Вход на тайные встречи строго в самых уютных носках"
      },
      {
        "uz": "🍪 Kirish paroli har hafta shirinlik nomiga almashadi",
        "ru": "🍪 Секретный пароль меняется каждую неделю на десерт"
      },
      {
        "uz": "📵 «Muhim gap bor» deb cho'zib yurish taqiqlanadi",
        "ru": "📵 Запрещено писать «есть разговор» без самого вопроса"
      },
      {
        "uz": "👏 Sardor haziliga kamida uch soniya kulish majburiy",
        "ru": "👏 Смех над шуткой основателя обязателен три секунды"
      },
      {
        "uz": "🛋️ Har payshanba hech narsa qilmaslik soati bo'ladi",
        "ru": "🛋️ Обязательный час полного отдыха каждый четверг"
      },
      {
        "uz": "🧥 Hamma viqorli ko'rinish uchun uzun yopinchiq kiyadi",
        "ru": "🧥 Обязательный красивый плащ для эффектных появлений"
      },
      {
        "uz": "🤫 Bir-biriga «soat necha bo'ldi?» deyish man etiladi",
        "ru": "🤫 Нельзя напоминать друг другу, сколько сейчас времени"
      },
      {
        "uz": "📸 Yangi a'zo kulgili stiker yuborib qasamyod qiladi",
        "ru": "📸 Вступление в ряды только через один смешной стикер"
      },
      {
        "uz": "🚪 Xayrlashmasdan jimgina uyga ketish rasman mumkin",
        "ru": "🚪 Официальное право тихо уйти домой без прощаний"
      }
    ]
  },
  {
    "id": 25,
    "category": "excuse_legend",
    "prompts": [
      {
        "uz": "{name} ertalabki yig'ilishdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name}, чтобы сбежать с планёрки?"
      },
      {
        "uz": "{name} zerikarli ziyofatdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name}, чтобы уйти с вечеринки?"
      },
      {
        "uz": "{name} uzoq qarindosh to'yidan qochishga qaysi bahona topadi?",
        "ru": "Какую легенду придумает {name}, чтобы сбежать со свадьбы?"
      },
      {
        "uz": "{name} bergan eski va'dasidan qochishga qaysi bahona to'qiydi?",
        "ru": "Какую легенду придумает {name} вместо старого обещания?"
      },
      {
        "uz": "{name} ertalabki sport zalidan qochishga nima bahona qiladi?",
        "ru": "Какую легенду придумает {name}, чтобы прогулять зал?"
      },
      {
        "uz": "{name} noqulay uchrashuvdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name} для отмены встречи?"
      },
      {
        "uz": "{name} kutilmagan hashardan qochishga qaysi bahona topadi?",
        "ru": "Какую легенду придумает {name}, чтобы сбежать с уборки?"
      },
      {
        "uz": "{name} umumiy rasmga tushishdan qochishga nima bahona qiladi?",
        "ru": "Какую легенду придумает {name}, чтобы избежать фото?"
      },
      {
        "uz": "{name} oilaviy katta tushlikdan qochishga nima bahona to'qiydi?",
        "ru": "Какую легенду придумает {name}, чтобы сбежать с обеда?"
      },
      {
        "uz": "{name} kechki yugurishdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name} вместо вечерней пробежки?"
      },
      {
        "uz": "{name} qo'shniga yordamdan qochishga qaysi bahona topadi?",
        "ru": "Какую легенду придумает {name} вместо помощи соседу?"
      },
      {
        "uz": "{name} uzun mehmonlikdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name}, чтобы уйти из гостей?"
      },
      {
        "uz": "{name} qiyin suhbatdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name}, избегая разговора?"
      },
      {
        "uz": "{name} erta safardan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name} вместо ранней поездки?"
      },
      {
        "uz": "{name} jonli efirdan qochishga qaysi bahonani to'qiydi?",
        "ru": "Какую легенду придумает {name}, чтобы отменить эфир?"
      }
    ],
    "options": [
      {
        "uz": "🐟 «Shoshilinch! Baliqchamni sayrga olib chiqishim kerak!»",
        "ru": "🐟 «Срочно надо бежать — рыбка просится на прогулку!»"
      },
      {
        "uz": "🪴 «Kechiring, uydagi kaktusim bugun o'zini yomon sezyapti!»",
        "ru": "🪴 «Простите, домашний кактус сегодня в плохой форме!»"
      },
      {
        "uz": "🔌 «Uyda internet xafa bo'ldi, uni yupatib o'tirishim shart!»",
        "ru": "🔌 «Дома пропал интернет, нужно срочно его поддержать!»"
      },
      {
        "uz": "🐈 «Qo'shnining mushugi bir nima rejalayapti, borishim kerak!»",
        "ru": "🐈 «Соседский кот что-то задумал, нужно присмотреть!»"
      },
      {
        "uz": "🔮 «Munajjimlar menga bu soatda harakatni taqiqlagan!»",
        "ru": "🔮 «Гороскоп строго запретил мне появляться в этот час!»"
      },
      {
        "uz": "🧦 «Ikkala paypog'im har xil chiqdi, muvozanatim buzildi!»",
        "ru": "🧦 «Наделись разные носки — весь баланс дня нарушен!»"
      },
      {
        "uz": "📦 «Sirli va raqamsiz posilkam aynan hozir kelyapti!»",
        "ru": "📦 «Прямо сейчас едет таинственная посылка без номера!»"
      },
      {
        "uz": "🍵 «Choynagim o'zicha qaynab ketibdi, qutqarishim shart!»",
        "ru": "🍵 «Кажется, дома чайник решил проявить характер!»"
      },
      {
        "uz": "🔋 «Bugungi muloqot limitim rasman tugab qoldi!»",
        "ru": "🔋 «На сегодня мой лимит общения официально исчерпан!»"
      },
      {
        "uz": "🕊️ «Balkonda bir kabutar mendan muhim javob kutyapti!»",
        "ru": "🕊️ «На балконе голубь явно ждёт от меня важный ответ!»"
      },
      {
        "uz": "📞 «Uzr, menga zudlik bilan ichki ovozim qo'ng'iroq qilyapti!»",
        "ru": "📞 «Извините, мне срочно звонит внутренний голос!»"
      },
      {
        "uz": "🎭 «Hozir to'satdan katta ilhom kelib qolishi mumkin!»",
        "ru": "🎭 «Боюсь рискнуть — вдруг сейчас придёт вдохновение!»"
      }
    ]
  },
  {
    "id": 26,
    "category": "brain_tabs",
    "prompts": [
      {
        "uz": "{name} boshliq nutqini jiddiy tinglasa, miyasida nima aylanadi?",
        "ru": "Серьёзно кивая под речь босса, о чём думает {name}?"
      },
      {
        "uz": "{name} uzun ovozli xabarni tinglasa, miyasida nima aylanadi?",
        "ru": "Серьёзно слушая длинное голосовое, о чём думает {name}?"
      },
      {
        "uz": "{name} chuqur nasihatni jiddiy tinglasa, miyasida nima aylanadi?",
        "ru": "Кивая под глубокий совет о жизни, о чём думает {name}?"
      },
      {
        "uz": "{name} birovning tushini tinglasa, miyasida nima aylanadi?",
        "ru": "Слушая рассказ о чужом сне, о чём думает {name}?"
      },
      {
        "uz": "{name} uzun ma'ruzani jiddiy tinglasa, miyasida nima aylanadi?",
        "ru": "Серьёзно кивая на скучной лекции, о чём думает {name}?"
      },
      {
        "uz": "{name} do'stining dramasini tinglasa, miyasida nima aylanadi?",
        "ru": "Слушая новую драму друга, о чём думает {name}?"
      },
      {
        "uz": "{name} murakkab yo'riqnomani tinglasa, miyasida nima aylanadi?",
        "ru": "Кивая под сложную инструкцию, о чём думает {name}?"
      },
      {
        "uz": "{name} to'ydagi uzoq tilakni tinglasa, miyasida nima aylanadi?",
        "ru": "Серьёзно слушая бесконечный тост, о чём думает {name}?"
      },
      {
        "uz": "{name} bank shartnomasini tinglasa, miyasida nima aylanadi?",
        "ru": "Кивая под условия договора, о чём думает {name}?"
      },
      {
        "uz": "{name} qo'shni g'iybatini tinglasa, miyasida nima aylanadi?",
        "ru": "Серьёзно слушая свежие сплетни, о чём думает {name}?"
      },
      {
        "uz": "{name} uzun tarixiy voqeani tinglasa, miyasida nima aylanadi?",
        "ru": "Слушая длинную давнюю байку, о чём думает {name}?"
      },
      {
        "uz": "{name} parhez rejasini jiddiy tinglasa, miyasida nima aylanadi?",
        "ru": "Кивая под чужой план питания, о чём думает {name}?"
      },
      {
        "uz": "{name} loyiha taqdimotini tinglasa, miyasida nima aylanadi?",
        "ru": "Слушая презентацию проекта, о чём думает {name}?"
      },
      {
        "uz": "{name} eski maktab hikoyasini tinglasa, miyasida nima aylanadi?",
        "ru": "Слушая старую школьную историю, о чём думает {name}?"
      },
      {
        "uz": "{name} ob-havo tahlilini tinglasa, miyasida nima aylanadi?",
        "ru": "Слушая разбор прогноза погоды, о чём думает {name}?"
      }
    ],
    "options": [
      {
        "uz": "🐧 «Pingvinlarning tizzasi bormi yoki yashirinmikan?»",
        "ru": "🐧 «У пингвинов есть колени или это обман зрения?»"
      },
      {
        "uz": "🥟 «Kechqurun osh yesammi yoki issiq somsa olsammi?»",
        "ru": "🥟 «Что выбрать на ужин: горячую самсу или плов?»"
      },
      {
        "uz": "🎵 «Bolalikdagi qo'shiqning o'rta so'zi nima edi-ya?»",
        "ru": "🎵 «Какое там было слово в припеве песни из детства?»"
      },
      {
        "uz": "🚪 «Ertalab chiqayotganda eshikni aniq qulfladimmi?»",
        "ru": "🚪 «Дверь утром точно закрыта или пора переживать?»"
      },
      {
        "uz": "🐟 «Baliqlar suv ichida ham chanqab qolarmikan?»",
        "ru": "🐟 «Рыбы в воде вообще когда-нибудь хотят пить?»"
      },
      {
        "uz": "😬 «Besh yil oldin o'sha noqulay gapni nega aytganman?»",
        "ru": "😬 «Зачем была та неловкая фраза пять лет назад?»"
      },
      {
        "uz": "👀 «Hozir jilmayaymi yoki yana bir bosh irg'aymi?»",
        "ru": "👀 «Сейчас лучше умный кивок или лёгкая улыбка?»"
      },
      {
        "uz": "🛸 «O'zga sayyoraliklar bizning memlarni tushunarmikan?»",
        "ru": "🛸 «Пришельцы вообще смогли бы понять наши мемы?»"
      },
      {
        "uz": "🧦 «Kir mashinadagi juft paypoqlar qayerga ketadi?»",
        "ru": "🧦 «Куда исчезает второй носок после каждой стирки?»"
      },
      {
        "uz": "🏆 «Kelajak intervyusida qaysi aqlli gapni aytaman?»",
        "ru": "🏆 «Какую красивую фразу сказать в будущем интервью?»"
      },
      {
        "uz": "🐜 «Chumolilarning ham o'z ob-havo bashorati bormikan?»",
        "ru": "🐜 «У муравьёв есть прогноз погоды или на удачу?»"
      },
      {
        "uz": "🛌 «Uxlashimga roppa-rosa yana necha soat qoldi?»",
        "ru": "🛌 «Сколько ровно часов до момента, когда можно спать?»"
      }
    ]
  },
  {
    "id": 27,
    "category": "pet_thoughts",
    "prompts": [
      {
        "uz": "{name}ga 10 soniya tikilgan mushuk nima deb o'ylayapti?",
        "ru": "О чём думает кот, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan qari it nima deb o'ylayapti?",
        "ru": "О чём думает старый пёс, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan kabutar nima deb o'ylayapti?",
        "ru": "О чём думает голубь, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan baland ot nima deb o'ylayapti?",
        "ru": "О чём думает конь, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan qarg'a nima deb o'ylayapti?",
        "ru": "О чём думает ворона, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan xo'roz nima deb o'ylayapti?",
        "ru": "О чём думает петух, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan olmaxon nima deb o'ylayapti?",
        "ru": "О чём думает белка, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan baliqcha nima deb o'ylayapti?",
        "ru": "О чём думает рыбка, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan to'ti nima deb o'ylayapti?",
        "ru": "О чём думает попугай, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan echki nima deb o'ylayapti?",
        "ru": "О чём думает коза, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan qo'y nima deb o'ylayapti?",
        "ru": "О чём думает баран, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan kirpi nima deb o'ylayapti?",
        "ru": "О чём думает ёжик, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan o'rdak nima deb o'ylayapti?",
        "ru": "О чём думает утка, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan toshbaqa nima deb o'ylayapti?",
        "ru": "О чём думает черепаха, глядя на {name} десять секунд?"
      },
      {
        "uz": "{name}ga 10 soniya tikilgan boyqush nima deb o'ylayapti?",
        "ru": "О чём думает сова, глядя на {name} десять секунд?"
      }
    ],
    "options": [
      {
        "uz": "🧐 «Cho'ntagida biror yegulik bormi yoki bekor turibdimi?»",
        "ru": "🧐 «Есть ли в этом кармане еда или тратим время зря?»"
      },
      {
        "uz": "👑 «Mayli, bugun menga biroz tikilishga ruxsat beraman!»",
        "ru": "👑 «Ладно, сегодня разрешаю стоять в моём поле зрения!»"
      },
      {
        "uz": "🤨 «Buncha shoshadi, baribir kech qolishi aniq-ku!»",
        "ru": "🤨 «Куда столько спешки, если всё равно опоздает?»"
      },
      {
        "uz": "🎭 «Yaxshi odamga o'xshaydi, lekin uslubi sirliroq...»",
        "ru": "🎭 «Внешне доброе существо, но стиль загадочный...»"
      },
      {
        "uz": "🤫 «Kechagi g'alati raqsini ko'rganimni bilmasa kerak!»",
        "ru": "🤫 «Не подозревает, что вчерашний танец видели все!»"
      },
      {
        "uz": "📸 «Hozir telefonini chiqarib, rasmga olishni boshlaydi!»",
        "ru": "📸 «Сейчас точно достанет телефон ради фотосессии!»"
      },
      {
        "uz": "😴 «Bunga kamida ikki soat kunduzgi uyqu yetishmayapti!»",
        "ru": "😴 «Сразу видно: этому человеку нужен тихий час!»"
      },
      {
        "uz": "💼 «Nigohi buncha jiddiy, xayoli esa tushlikda ekan!»",
        "ru": "💼 «Такой серьёзный взгляд, а в голове одни мысли о еде!»"
      },
      {
        "uz": "🧠 «Hozir gapirsam, suhbatlasharmikan yoki qocharmikan?»",
        "ru": "🧠 «Если заговорю — поддержит беседу или убежит?»"
      },
      {
        "uz": "✨ «Ana, mening go'zalligimni qadrlaydigan yangi muxlis!»",
        "ru": "✨ «О, наконец идёт тот, кто оценит мою красоту!»"
      },
      {
        "uz": "🍪 «Bitta mazali luqma bersa, do'stlashib ketardik!»",
        "ru": "🍪 «За один вкусный кусочек можно и подружиться!»"
      },
      {
        "uz": "🏆 «Bugun ko'rganlarim ichida eng sirli qahramon shu!»",
        "ru": "🏆 «Самый загадочный персонаж из всех за сегодня!»"
      }
    ]
  },
  {
    "id": 28,
    "category": "body_swap",
    "prompts": [
      {
        "uz": "{name} Gollivud aktyori bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с актёром, что сделает {name}?"
      },
      {
        "uz": "{name} eng yaqin do'sti bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с другом, что сделает {name}?"
      },
      {
        "uz": "{name} o'z boshlig'i bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с боссом, что сделает {name}?"
      },
      {
        "uz": "{name} mashhur ixtirochi bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с изобретателем, что сделает {name}?"
      },
      {
        "uz": "{name} mashhur xonanda bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с певцом, что сделает {name}?"
      },
      {
        "uz": "{name} qo'shni xola bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с соседкой, что сделает {name}?"
      },
      {
        "uz": "{name} qadimiy qirol bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с королём, что сделает {name}?"
      },
      {
        "uz": "{name} top futbolchi bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с футболистом, что сделает {name}?"
      },
      {
        "uz": "{name} o'z crushi bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами со своей симпатией, что сделает {name}?"
      },
      {
        "uz": "{name} mashhur bloger bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с блогером, что сделает {name}?"
      },
      {
        "uz": "{name} elita oshpazi bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с шеф-поваром, что сделает {name}?"
      },
      {
        "uz": "{name} mashhur detektiv bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с детективом, что сделает {name}?"
      },
      {
        "uz": "{name} kosmonavt bilan tanasini almashsa, avval nima qiladi?",
        "ru": "Поменявшись телами с космонавтом, что сделает {name}?"
      },
      {
        "uz": "{name} bosh sehrgar bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с главным магом, что сделает {name}?"
      },
      {
        "uz": "{name} eng boy odam bilan tanasini almashsa, nima qiladi?",
        "ru": "Поменявшись телами с миллиардером, что сделает {name}?"
      }
    ],
    "options": [
      {
        "uz": "🪞 Oynaga qarab yarim soat kulgili yuzlar qilib ko'radi",
        "ru": "🪞 Полчаса строит смешные рожицы перед первым зеркалом"
      },
      {
        "uz": "🍽️ Eng mazali va tansiq taomdan ikki porsiya buyuradi",
        "ru": "🍽️ Сразу заказывает двойную порцию самого вкусного ужина"
      },
      {
        "uz": "💌 O'zining asl ismini maqtab, sirli xat qoldiradi",
        "ru": "💌 Оставляет записку с громкой похвалой настоящему себе"
      },
      {
        "uz": "🗣️ Hammaga «Bugun dam olish kuni!» deb e'lon qiladi",
        "ru": "🗣️ Громко объявляет всем вокруг внезапный выходной"
      },
      {
        "uz": "🕵️ Atrofdagilarning hamma sirlarini birma-bir bilib oladi",
        "ru": "🕵️ Осторожно выведывает у окружающих все главные тайны"
      },
      {
        "uz": "👕 Eng dabdabali libosni kiyib, tantanali sayr qiladi",
        "ru": "👕 Надевает самый эффектный наряд просто ради прогулки"
      },
      {
        "uz": "💃 Eng jiddiy joyda g'alati g'alaba raqsiga tushadi",
        "ru": "💃 Устраивает странный победный танец в серьёзный миг"
      },
      {
        "uz": "🎙️ Yangi ovozi bilan sevimli qo'shig'ini baland aytadi",
        "ru": "🎙️ Проверяет новый голос громкой песней на всю комнату"
      },
      {
        "uz": "🤝 Ertani o'ylamay hammaga katta va'dalar berib chiqadi",
        "ru": "🤝 Раздаёт щедрые обещания, не думая о завтрашнем дне"
      },
      {
        "uz": "🛏️ Hamma muhim ishlarni bekor qilib, miriqib uxlaydi",
        "ru": "🛏️ Отменяет все великие дела ради дневного сна"
      },
      {
        "uz": "✍️ Muhim kundaligiga sirli va kulgili rasm chizadi",
        "ru": "✍️ Рисует загадочный мем в самом важном дневнике"
      },
      {
        "uz": "🎁 O'zining haqiqiy manziliga ulkan sovg'a yuboradi",
        "ru": "🎁 Отправляет на свой настоящий адрес огромный подарок"
      }
    ]
  },
  {
    "id": 29,
    "category": "haunted_item",
    "prompts": [
      {
        "uz": "{name} gapiruvchi oyna sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит говорящее зеркало, что с покупкой не так?"
      },
      {
        "uz": "{name} uchar gilam sotib olsa, unda qaysi muammo chiqadi?",
        "ru": "Если {name} купит ковёр-самолёт, что с покупкой не так?"
      },
      {
        "uz": "{name} la'natlangan soat olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит старинные часы, что с покупкой не так?"
      },
      {
        "uz": "{name} o'zi yuradigan kreslo olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит шагающее кресло, что с покупкой не так?"
      },
      {
        "uz": "{name} qadimiy qilich sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит древний меч, что с покупкой не так?"
      },
      {
        "uz": "{name} sehrli shlyapa sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит волшебную шляпу, что с покупкой не так?"
      },
      {
        "uz": "{name} sirli sandiq sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит тайный сундук, что с покупкой не так?"
      },
      {
        "uz": "{name} shivirlaydigan sham olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит шепчущую свечу, что с покупкой не так?"
      },
      {
        "uz": "{name} abadiy choynak sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит вечный чайник, что с покупкой не так?"
      },
      {
        "uz": "{name} ko'rinmas ko'zoynak olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит чудо-очки, что с покупкой не так?"
      },
      {
        "uz": "{name} qadimiy xarita sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит древнюю карту, что с покупкой не так?"
      },
      {
        "uz": "{name} jonli surat sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит живой портрет, что с покупкой не так?"
      },
      {
        "uz": "{name} sehrli qalam sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит волшебное перо, что с покупкой не так?"
      },
      {
        "uz": "{name} o'chmas fonus sotib olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит вечный фонарь, что с покупкой не так?"
      },
      {
        "uz": "{name} qadimiy qo'ng'iroq olsa, unda nima nojo'ya chiqadi?",
        "ru": "Если {name} купит древний колокол, что с покупкой не так?"
      }
    ],
    "options": [
      {
        "uz": "😤 Har tong egasining kiyim tanlovini qattiq tanqid qiladi",
        "ru": "😤 Громко критикует каждый ваш выбор одежды по утрам"
      },
      {
        "uz": "🌙 Faqat tungi soat uchda ishlaydi, kunduzi «uxlab» yotadi",
        "ru": "🌙 Работает ровно в три часа ночи, а днём крепко «спит»"
      },
      {
        "uz": "👏 Ishlashdan oldin uchta samimiy maqtov talab qiladi",
        "ru": "👏 Отказывается работать без трёх искренних комплиментов"
      },
      {
        "uz": "🎵 To'xtovsiz eski sho'x qo'shiqlarni xirgoyi qiladi",
        "ru": "🎵 Постоянно напевает бодрые ретро-хиты без перерыва"
      },
      {
        "uz": "📅 Har dushanba va juma rasmiy dam olish kuni oladi",
        "ru": "📅 Берёт официальный выходной по понедельникам и пятницам"
      },
      {
        "uz": "🍪 Yonida yangi pishiriq bo'lmasa umuman uyg'onmaydi",
        "ru": "🍪 Включается только в обмен на свежую булочку рядом"
      },
      {
        "uz": "🏃 Mehmon kelganda ataylab oddiy buyumdek jim turadi",
        "ru": "🏃 При гостях притворяется обычным хламом без искры"
      },
      {
        "uz": "🗣️ Tinch daqiqalarda eski uyatli xatolarni eslatib turadi",
        "ru": "🗣️ В тихие минуты вспоминает ваши старые неловкости"
      },
      {
        "uz": "😒 Ovoz ohangidan xafa bo'lib, hammasini teskari qiladi",
        "ru": "😒 Обижается на тон и целую неделю делает всё наоборот"
      },
      {
        "uz": "✨ Tasodifiy paytda atrofga tantanali konfetti sochadi",
        "ru": "✨ В случайный момент торжественно стреляет конфетти"
      },
      {
        "uz": "📡 Har tunda sekin xonaning boshqa burchagiga ko'chadi",
        "ru": "📡 Каждую ночь незаметно перебирается в другой угол"
      },
      {
        "uz": "🔔 Qat'iy ohangda suv ichish va tik o'tirishni buyuradi",
        "ru": "🔔 Строго требует пить воду и держать спину ровно"
      }
    ]
  },
  {
    "id": 30,
    "category": "heist_fail",
    "prompts": [
      {
        "uz": "{name} bilan Luvr muzeyi o'g'irligini nima barbod qiladi?",
        "ru": "Что в финале сорвёт ограбление Лувра вместе с {name}?"
      },
      {
        "uz": "{name} bilan Shveytsariya banki rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление главного банка вместе с {name}?"
      },
      {
        "uz": "{name} bilan piramida xazinasi rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление пирамиды вместе с {name}?"
      },
      {
        "uz": "{name} bilan ajdarho xazinasi rejasini nima barbod qiladi?",
        "ru": "Что сорвёт налёт на логово дракона вместе с {name}?"
      },
      {
        "uz": "{name} bilan kosmik stansiya rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление космостанции вместе с {name}?"
      },
      {
        "uz": "{name} bilan qaroqchilar oroli rejasini nima barbod qiladi?",
        "ru": "Что сорвёт налёт на остров пиратов вместе с {name}?"
      },
      {
        "uz": "{name} bilan qirol qasri o'g'irligini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление дворца короля вместе с {name}?"
      },
      {
        "uz": "{name} bilan milliarder yaxtasi rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление элитной яхты вместе с {name}?"
      },
      {
        "uz": "{name} bilan sehrgarlar ombori rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление склада магов вместе с {name}?"
      },
      {
        "uz": "{name} bilan sirli laboratoriya rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление лаборатории вместе с {name}?"
      },
      {
        "uz": "{name} bilan kelajak muzeyi o'g'irligini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление музея будущего вместе с {name}?"
      },
      {
        "uz": "{name} bilan olmos zavodi o'g'irligini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление алмазного завода вместе с {name}?"
      },
      {
        "uz": "{name} bilan vampirlar qal'asi rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление замка вампиров вместе с {name}?"
      },
      {
        "uz": "{name} bilan suv osti seyfi rejasini nima barbod qiladi?",
        "ru": "Что сорвёт вскрытие подводного сейфа вместе с {name}?"
      },
      {
        "uz": "{name} bilan osmono'par minora rejasini nima barbod qiladi?",
        "ru": "Что сорвёт ограбление небоскрёба вместе с {name}?"
      }
    ],
    "options": [
      {
        "uz": "🤧 Eng jim daqiqada baland ovozda uch marta aksirishi",
        "ru": "🤧 Громкий тройной чих в самый тихий момент операции"
      },
      {
        "uz": "📸 «Esdalik bo'lsin» deb chaqnoqli rasm tushib qo'yishi",
        "ru": "📸 Случайная яркая вспышка ради одного фото на память"
      },
      {
        "uz": "🍟 Jimjitlikda qarsildoq chips ochib yeyishga tushishi",
        "ru": "🍟 Невыносимо громкий хруст чипсов посреди тишины"
      },
      {
        "uz": "🔊 Kutilmaganda sho'x qo'ng'iroq ohangi yangrab ketishi",
        "ru": "🔊 Внезапный весёлый рингтон на полной громкости"
      },
      {
        "uz": "🗺️ Asosiy xaritani uyida, stol ustida unutib qoldirishi",
        "ru": "🗺️ Главный план операции, забытый дома на столе"
      },
      {
        "uz": "😂 Sherigining niqobiga qarab kulgidan to'xtolmasligi",
        "ru": "😂 Приступ смеха из-за забавной маски напарника"
      },
      {
        "uz": "🚪 «Qisqa yo'l» deb ishonch bilan boshi berk joyga kirishi",
        "ru": "🚪 Уверенный шаг в тупик со словами «тут короче»"
      },
      {
        "uz": "✨ Asosiy o'ljani qoldirib, chiroyli suvenir tanlashi",
        "ru": "✨ Спор о том, что блестящий сувенир намного лучше"
      },
      {
        "uz": "🗣️ Shivirlab aytgan gapi butun zalga aks-sado berishi",
        "ru": "🗣️ Громкий шёпот, который слышно на соседнем этаже"
      },
      {
        "uz": "👟 Chiqishga bir qadamda bog'ichiga qoqilib tushishi",
        "ru": "👟 Развязанный шнурок ровно в шаге от выхода"
      },
      {
        "uz": "📝 «Qabul uchun rahmat!» deb stolga xat qoldirishi",
        "ru": "📝 Вежливая записка на столе с благодарностью за приём"
      },
      {
        "uz": "🏃 Shoshib noto'g'ri eshikdan omborxonaga kirib qolishi",
        "ru": "🏃 Эффектный побег не в тот выход — прямо в кладовку"
      }
    ]
  },
  {
    "id": 31,
    "category": "parallel_self",
    "prompts": [
      {
        "uz": "Parallel olamdagi {name} shkafdan chiqdi — ilk vahimali gapi?",
        "ru": "Двойник {name} выпрыгнул из шкафа — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} oynadan chiqdi — ilk vahimali gapi?",
        "ru": "Двойник {name} выпрыгнул из зеркала — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} xolodilnikdan chiqdi — ilk gapi?",
        "ru": "Двойник {name} вылез из холодильника — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} kir mashinadan chiqdi — ilk gapi?",
        "ru": "Двойник {name} вылез из стиральной машины — что крикнет?"
      },
      {
        "uz": "Parallel olamdagi {name} liftdan yugurib chiqdi — ilk gapi?",
        "ru": "Двойник {name} выбежал из лифта — первая фраза в панике?"
      },
      {
        "uz": "Parallel olamdagi {name} yostiq ostidan chiqdi — ilk gapi?",
        "ru": "Двойник {name} вылез из-под подушки — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} eski garajdan chiqdi — ilk gapi?",
        "ru": "Двойник {name} выбежал из гаража — первая фраза в панике?"
      },
      {
        "uz": "Parallel olamdagi {name} metro vagonidan chiqdi — ilk gapi?",
        "ru": "Двойник {name} выскочил из вагона метро — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} kitob tokchasidan chiqdi — ilk gapi?",
        "ru": "Двойник {name} вышел из книжной полки — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} parda ortidan chiqdi — ilk gapi?",
        "ru": "Двойник {name} выскочил из-за шторы — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} pech eshigidan chiqdi — ilk gapi?",
        "ru": "Двойник {name} вылез из духовки — первая фраза в панике?"
      },
      {
        "uz": "Parallel olamdagi {name} park daraxtidan chiqdi — ilk gapi?",
        "ru": "Двойник {name} вылез из дупла в парке — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} chordoqdan tushib keldi — ilk gapi?",
        "ru": "Двойник {name} спрыгнул с чердака — первая фраза в панике?"
      },
      {
        "uz": "Parallel olamdagi {name} choyxonadan chiqdi — ilk gapi?",
        "ru": "Двойник {name} выбежал из чайханы — первая фраза?"
      },
      {
        "uz": "Parallel olamdagi {name} bo'sh sandiqdan chiqdi — ilk gapi?",
        "ru": "Двойник {name} выпрыгнул из сундука — первая фраза?"
      }
    ],
    "options": [
      {
        "uz": "🦆 «Tez eshit: payshanba kuni o'rdaklarga aslo ishonma!»",
        "ru": "🦆 «Слушай быстро: в четверг ни за что не верь уткам!»"
      },
      {
        "uz": "✂️ «Qaychini tashla! O'sha jasur soch turmagini qilma!»",
        "ru": "✂️ «Брось идею! Не делай эту смелую стрижку сейчас!»"
      },
      {
        "uz": "📱 «O'sha xabarga javob yozma, keyin rahmat aytasan!»",
        "ru": "📱 «Не отправляй то сообщение — потом скажешь спасибо!»"
      },
      {
        "uz": "🥟 «Oxirgi somsani yema, hamma voqea shundan boshlandi!»",
        "ru": "🥟 «Не ешь последнюю самсу — вся история началась с неё!»"
      },
      {
        "uz": "📅 «Hozir qaysi yil? Mushuklar hali boshqarmayaptimi?»",
        "ru": "📅 «Какой сейчас год? Коты ещё не захватили планету?»"
      },
      {
        "uz": "🧦 «Yo'qolgan paypog'ing topildi, lekin u endi xavfli!»",
        "ru": "🧦 «Пропавший носок найден, но теперь он очень опасен!»"
      },
      {
        "uz": "☕ «Bugun uchinchi qahvani ichma, vaqt sinib ketadi!»",
        "ru": "☕ «Не пей третью чашку кофе — разорвёшь ткань времени!»"
      },
      {
        "uz": "🔑 «Kaliting qayerdaligini bilaman, avval choy damla!»",
        "ru": "🔑 «Знаю, где ключи, но сначала срочно ставь чайник!»"
      },
      {
        "uz": "🛒 «Tungi buyurtmani bekor qil, u narsa kerak emas!»",
        "ru": "🛒 «Закрой корзину! Та ночная покупка сломает бюджет!»"
      },
      {
        "uz": "🎵 «U qo'shiqni qo'yma, uch yil miyangdan chiqmaydi!»",
        "ru": "🎵 «Не включай этот трек — не выйдет из головы три года!»"
      },
      {
        "uz": "🛌 «Kunduzi besh daqiqa uxlayman dema — bu tuzoq!»",
        "ru": "🛌 «Не ложись на «пять минут» днём — это ловушка!»"
      },
      {
        "uz": "🚪 «Joy almashamiz! Men tarafda dushanba uch kun!»",
        "ru": "🚪 «Меняемся срочно — в моём мире три понедельника!»"
      }
    ]
  },
  {
    "id": 32,
    "category": "truth_serum",
    "prompts": [
      {
        "uz": "Haqiqat eliksiridan {name} do'stlar davrasida nima deydi?",
        "ru": "Выпив эликсир правды, в чём {name} признается друзьям?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} oilaviy dasturxonda nima deydi?",
        "ru": "Выпив эликсир правды, что {name} выдаст за семейным столом?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} ishxona majlisida nima deydi?",
        "ru": "Выпив эликсир правды, в чём {name} признается на работе?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} to'y mikrofonida nima deydi?",
        "ru": "Выпив эликсир правды, что {name} скажет в тосте на свадьбе?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} crush oldida qaysi sirni ochadi?",
        "ru": "Выпив эликсир правды, в чём {name} признается на свидании?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} tor lift ichida nima aytadi?",
        "ru": "Выпив эликсир правды, в чём {name} признается в лифте?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} taksi ichida qaysi sirni ochadi?",
        "ru": "Выпив эликсир правды, в чём {name} признается в такси?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} jonli efirda qaysi sirni aytadi?",
        "ru": "Выпив эликсир правды, что {name} выдаст в прямом эфире?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} tug'ilgan kunida nima aytadi?",
        "ru": "Выпив эликсир правды, что {name} выдаст в день рождения?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} choyxona so'risida nima deydi?",
        "ru": "Выпив эликсир правды, что {name} выдаст в шумной чайхане?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} umumiy chatga nima yozib yuboradi?",
        "ru": "Выпив эликсир правды, что {name} напишет в общий чат?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} qo'shnilar oldida nima deydi?",
        "ru": "Выпив эликсир правды, в чём {name} признается соседям?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} aeroport navbatida nima deydi?",
        "ru": "Выпив эликсир правды, что {name} выдаст в аэропорту?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} hashamatli restoranda nima deydi?",
        "ru": "Выпив эликсир правды, что {name} выдаст в ресторане?"
      },
      {
        "uz": "Haqiqat eliksiridan {name} universitet zalida nima deydi?",
        "ru": "Выпив эликсир правды, в чём {name} признается в зале?"
      }
    ],
    "options": [
      {
        "uz": "🚿 «Hammomda har kuni katta stadionga konsert beraman!»",
        "ru": "🚿 «В душе каждый день даю концерты для стадиона!»"
      },
      {
        "uz": "👀 «Xabarni darrov o'qib, uch soat ataylab kuttiraman!»",
        "ru": "👀 «Часто читаю сообщения сразу, а отвечаю через три часа!»"
      },
      {
        "uz": "📱 «Birovning ismini unutsam, tabassum bilan gapni buraman!»",
        "ru": "📱 «Когда забываю имя, просто улыбаюсь и тяну диалог!»"
      },
      {
        "uz": "🎭 «Hozir chiqyapman deganimda, hali yotoqda bo'laman!»",
        "ru": "🎭 «Фраза «уже выхожу» обычно пишется прямо из кровати!»"
      },
      {
        "uz": "🎤 «Oyna oldida mashhur mehmondek intervyu berib turaman!»",
        "ru": "🎤 «Дома перед зеркалом регулярно раздаю умные интервью!»"
      },
      {
        "uz": "😂 «Hazilni eshitmasam ham, mulozamat uchun kulaman!»",
        "ru": "😂 «В половине случаев смеюсь над шуткой, не расслышав её!»"
      },
      {
        "uz": "🛒 «Har yakshanba yangi hayot boshlashga qasam ichaman!»",
        "ru": "🛒 «Каждое воскресенье твёрдо обещаю начать новую жизнь!»"
      },
      {
        "uz": "👻 «Chiroqni o'chirsam, karavotga yugurib sakrayman!»",
        "ru": "👻 «После выключения света бегом прыгаю под одеяло!»"
      },
      {
        "uz": "🐾 «Mushuklarga ba'zan tanishlardan ko'proq salom beraman!»",
        "ru": "🐾 «На улице здороваюсь с котами чаще, чем со знакомыми!»"
      },
      {
        "uz": "📺 «Ikki soat kino tanlab, oxiri yana eskisini ko'raman!»",
        "ru": "📺 «Два часа выбираю новый фильм, а смотрю снова старый!»"
      },
      {
        "uz": "🍪 «Eng zo'r shirinliklarni baland tokchaga berkitaman!»",
        "ru": "🍪 «Прячу лучшие сладости на самой верхней полке от всех!»"
      },
      {
        "uz": "🔔 «Yetti marta uyg'otkich qo'yib, hammasini yengaman!»",
        "ru": "🔔 «Ставлю семь будильников подряд и каждый раз побеждаю!»"
      }
    ]
  },
  {
    "id": 33,
    "category": "island_priority",
    "prompts": [
      {
        "uz": "Kimsasiz orolda {name} kulba qurish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо постройки шалаша?"
      },
      {
        "uz": "Kimsasiz orolda {name} olov yoqish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо разведения костра?"
      },
      {
        "uz": "Kimsasiz orolda {name} ovqat topish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо поиска еды?"
      },
      {
        "uz": "Kimsasiz orolda {name} yordam yozish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо надписи о помощи?"
      },
      {
        "uz": "Kimsasiz orolda {name} suv izlash o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо поиска воды?"
      },
      {
        "uz": "Kimsasiz orolda {name} nayza yasash o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо создания копья?"
      },
      {
        "uz": "Kimsasiz orolda {name} xarita chizish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо рисования карты?"
      },
      {
        "uz": "Kimsasiz orolda {name} sol yasash o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо постройки плота?"
      },
      {
        "uz": "Kimsasiz orolda {name} baliq tutish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо ловли рыбы?"
      },
      {
        "uz": "Kimsasiz orolda {name} g'or tekshirish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо осмотра пещеры?"
      },
      {
        "uz": "Kimsasiz orolda {name} meva terish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо сбора фруктов?"
      },
      {
        "uz": "Kimsasiz orolda {name} qo'riq qo'yish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо ночного дозора?"
      },
      {
        "uz": "Kimsasiz orolda {name} kiyim quritish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо сушки одежды?"
      },
      {
        "uz": "Kimsasiz orolda {name} signal berish o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо подачи сигнала?"
      },
      {
        "uz": "Kimsasiz orolda {name} tunash joyi o'rniga nima qiladi?",
        "ru": "На острове что {name} сделает вместо поиска ночлега?"
      }
    ],
    "options": [
      {
        "uz": "🥥 Kokosga yuz chizib, uni bosh maslahatchi tayinlaydi",
        "ru": "🥥 Нарисует лицо на кокосе и назначит его советником"
      },
      {
        "uz": "📸 Quyosh botishini ko'rishga eng zo'r burchak tanlaydi",
        "ru": "📸 Выберет лучший ракурс для встречи красивого заката"
      },
      {
        "uz": "👑 O'zini orol qiroli deb e'lon qilib, bayroq tikadi",
        "ru": "👑 Объявит себя правителем острова и сделает яркий флаг"
      },
      {
        "uz": "🏖️ Qumdan shohona taxt yasab, dengizga qarab o'tiradi",
        "ru": "🏖️ Построит из песка огромный трон с видом на океан"
      },
      {
        "uz": "🐚 Eng tekis va yaltiroq chig'anoqlarni saralab yig'adi",
        "ru": "🐚 Соберёт идеальную коллекцию блестящих ракушек"
      },
      {
        "uz": "📜 Orolning rasmiy nomi, madhiyasi va tartibini tuzadi",
        "ru": "📜 Придумает острову гордое название, гимн и расписание"
      },
      {
        "uz": "🦀 Qisqichbaqalar bilan tanishib, ularga ism qo'yadi",
        "ru": "🦀 Познакомится со всеми крабами и раздаст им имена"
      },
      {
        "uz": "🌴 Palma barglaridan zamonaviy shlyapa to'qib kiyadi",
        "ru": "🌴 Сплетёт стильную шляпу из пальмовых листьев"
      },
      {
        "uz": "🎤 Bo'sh sohilga qarab, qutulish nutqini mashq qiladi",
        "ru": "🎤 Отрепетирует вдохновляющую речь для дня спасения"
      },
      {
        "uz": "🎨 Tayoq bilan qumga ulkan kulgili smaylik chizadi",
        "ru": "🎨 Нарисует палкой на пляже гигантский весёлый смайлик"
      },
      {
        "uz": "🧘 «Nihoyat tinchlik!» deb ikki soat to'lqin tinglaydi",
        "ru": "🧘 Устроит двухчасовой отдых под девизом «тишина!»"
      },
      {
        "uz": "⚖️ Sohilni tayoqlar bilan hovli va mehmonxonaga bo'ladi",
        "ru": "⚖️ Поделит пляж палочками на уютный двор и гостиную"
      }
    ]
  },
  {
    "id": 34,
    "category": "secret_folder",
    "prompts": [
      {
        "uz": "{name} telefonida «Mutlaqo maxfiy» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Совершенно секретно» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Ish hujjatlari» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Рабочие документы» — что внутри?"
      },
      {
        "uz": "{name} telefonida «O'qish 2026» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Учёба 2026» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Teginma!» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Не трогать!» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Boshliq ko'rmasin» papkasida nima bor?",
        "ru": "В телефоне {name} папка «Боссу не видеть» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Reja Iks» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «План Икс» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Bank cheklari» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Банковские чеки» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Zaxira nusxa» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Резервная копия» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Muhim fayllar» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Важные бумаги» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Parollarim» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Мои пароли» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Kelajak loyiha» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Проект будущего» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Sport rejasi» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «План тренировок» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Jiddiy arxiv» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Серьёзный архив» — что внутри?"
      },
      {
        "uz": "{name} telefonida «O'chirish kerak» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Удалить позже» — что внутри?"
      },
      {
        "uz": "{name} telefonida «Sirli fayl» papkasidan nima chiqadi?",
        "ru": "В телефоне {name} папка «Тайные файлы» — что внутри?"
      }
    ],
    "options": [
      {
        "uz": "🐱 Ikki yuzta mushuk rasmi va bitta xira kabutar",
        "ru": "🐱 Двести фото чужих котов и один размытый голубь"
      },
      {
        "uz": "🛒 Hech olinmaydigan g'alati narsalar skrinshoti",
        "ru": "🛒 Скриншоты странных товаров, которые не купятся"
      },
      {
        "uz": "😂 Uch yil oldingi eng sevimli memlar to'plami",
        "ru": "😂 Золотая коллекция глупых мемов прошлых лет"
      },
      {
        "uz": "🍲 «Bir kuni pishiraman» degan to'rt yuzta retsept",
        "ru": "🍲 Четыреста рецептов с надеждой «как-нибудь потом»"
      },
      {
        "uz": "📝 «Dushanbadan yangi hayot» degan bo'sh qaydnoma",
        "ru": "📝 Пустая заметка с громким названием «С понедельника»"
      },
      {
        "uz": "🤳 Cho'ntakda tasodifan olingan to'qson qora rasm",
        "ru": "🤳 Девяносто случайных тёмных фото потолка и кармана"
      },
      {
        "uz": "🌅 Bir xil quyosh botishining oltmishta kadri",
        "ru": "🌅 Шестьдесят почти одинаковых снимков одного заката"
      },
      {
        "uz": "💬 Bahsdan keyin xayolga kelgan aqlli javoblar",
        "ru": "💬 Идеальные остроумные ответы, придуманные после спора"
      },
      {
        "uz": "🎶 Yarim tunda xirgoyi qilingan sirli ovozlar",
        "ru": "🎶 Загадочные ночные записи мычания любимой мелодии"
      },
      {
        "uz": "🧠 Tushda yozilgan, tongda tushunarsiz uchta so'z",
        "ru": "🧠 Гениальные ночные идеи, которые утром теряют смысл"
      },
      {
        "uz": "📂 Ichida yana beshta bo'sh «Maxfiy» papkasi",
        "ru": "📂 Ещё пять пустых папок с более грозными названиями"
      },
      {
        "uz": "📸 Do'stlarning eng omadsiz, ammo qimmat kadrlari",
        "ru": "📸 Архив самых неудачных, но бесценных кадров друзей"
      }
    ]
  },
  {
    "id": 35,
    "category": "rpg_build",
    "prompts": [
      {
        "uz": "O'yinda {name} qorong'i sehrgar — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — тёмный маг. Какой навык прокачан до 999?"
      },
      {
        "uz": "O'yinda {name} oltin ritsar — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — золотой рыцарь. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} tungi ninja — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — ночной ниндзя. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} olov ajdarhosi — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — огненный дракон. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} sirli kimyogar — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — тайный алхимик. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} o'rmon kamonchisi — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — лесной лучник. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} qaroqchi kapitani — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — капитан пиратов. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} vaqt qo'riqchisi — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — страж времени. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} temir jangchi — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — железный воин. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} soyalar josusi — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — шпион теней. Какой навык прокачан до 999?"
      },
      {
        "uz": "O'yinda {name} yulduz folbini — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — звёздный мудрец. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} dengiz hukmdori — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — владыка морей. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} tog' pahlavoni — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — горный великан. Какой навык до 999?"
      },
      {
        "uz": "O'yinda {name} shamol chopari — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — гонец ветра. Какой навык прокачан до 999?"
      },
      {
        "uz": "O'yinda {name} qirollik tabibi — qaysi ko'nikmasi 999?",
        "ru": "В игре {name} — лекарь дворца. Какой навык до 999?"
      }
    ],
    "options": [
      {
        "uz": "😴 999 daraja: istalgan toshda uch soniyada uxlash",
        "ru": "😴 Уровень 999: сон за три секунды на любом камне"
      },
      {
        "uz": "🎭 999 daraja: tushunmay ham jiddiy bosh irg'ash",
        "ru": "🎭 Уровень 999: умный кивок без понимания смысла"
      },
      {
        "uz": "🍵 999 daraja: issiq choyni uzoqdan hididan topish",
        "ru": "🍵 Уровень 999: поиск горячего чая по запаху за милю"
      },
      {
        "uz": "💨 999 daraja: noqulay suhbatdan sharpadek qochish",
        "ru": "💨 Уровень 999: тихий побег от неловкого разговора"
      },
      {
        "uz": "💰 999 daraja: bozorda yarim narxigacha savdolashish",
        "ru": "💰 Уровень 999: легендарный торг за любую мелочь"
      },
      {
        "uz": "⏳ 999 daraja: muhim vazifani so'nggi onga cho'zish",
        "ru": "⏳ Уровень 999: откладывание квеста на последний миг"
      },
      {
        "uz": "🎲 999 daraja: hech bir rejasiz tasodifan yutish",
        "ru": "🎲 Уровень 999: случайная победа вообще без плана"
      },
      {
        "uz": "🏃 999 daraja: kechikib kelib, mag'rur kirib olish",
        "ru": "🏃 Уровень 999: гордый вход с опозданием на час"
      },
      {
        "uz": "📦 999 daraja: bo'sh sumkadan g'alati buyum topish",
        "ru": "📦 Уровень 999: поиск странной вещи в пустом рюкзаке"
      },
      {
        "uz": "😒 999 daraja: bitta qarash bilan bahsni yopish",
        "ru": "😒 Уровень 999: отмена любого спора одним взглядом"
      },
      {
        "uz": "🗺️ 999 daraja: tekis yo'lda ham adashib ketish",
        "ru": "🗺️ Уровень 999: талант заблудиться на прямой дороге"
      },
      {
        "uz": "🍪 999 daraja: devor ortidan issiq pishiriq sezish",
        "ru": "🍪 Уровень 999: чутьё на свежую выпечку сквозь стены"
      }
    ]
  },
  {
    "id": 36,
    "category": "biopic_scene",
    "prompts": [
      {
        "uz": "{name}ning «Oskar»lik kinosida treylerda nima zalni kuldiradi?",
        "ru": "В фильме про {name} на «Оскар» что рассмешит в трейлере?"
      },
      {
        "uz": "{name}ning «Oskar»lik kinosida ilk soniyada nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит зал на первой минуте?"
      },
      {
        "uz": "{name}ning kinosida yomg'ir ostida nima zalni kuldiradi?",
        "ru": "В фильме про {name} что рассмешит под сильным дождём?"
      },
      {
        "uz": "{name}ning kinosida sekin yurishda nima zalni kuldiradi?",
        "ru": "В фильме про {name} что рассмешит в замедленном шаге?"
      },
      {
        "uz": "{name}ning kinosida bosh nutqda nima zalni kuldiradi?",
        "ru": "В фильме про {name} что рассмешит посреди главной речи?"
      },
      {
        "uz": "{name}ning kinosida katta qaror onida nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит в момент выбора?"
      },
      {
        "uz": "{name}ning kinosida sirli uchrashuvda nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит на тайной встрече?"
      },
      {
        "uz": "{name}ning kinosida xavfli qochishda nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит во время погони?"
      },
      {
        "uz": "{name}ning kinosida tungi monologda nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит в ночном монологе?"
      },
      {
        "uz": "{name}ning kinosida do'stga va'da berishda nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит при клятве другу?"
      },
      {
        "uz": "{name}ning kinosida oshxona bahsida nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит в споре на кухне?"
      },
      {
        "uz": "{name}ning kinosida final jangi oldidan nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит перед финалом?"
      },
      {
        "uz": "{name}ning kinosida katta sir ochilganda nima kuldiradi?",
        "ru": "В фильме про {name} что рассмешит при раскрытии тайны?"
      },
      {
        "uz": "{name}ning kinosida yakuniy kadrda nima zalni kuldiradi?",
        "ru": "В фильме про {name} что рассмешит в последнем кадре?"
      },
      {
        "uz": "{name}ning kinosida titrdan keyin nima zalni kuldiradi?",
        "ru": "В фильме про {name} что рассмешит после титров?"
      }
    ],
    "options": [
      {
        "uz": "👟 Eng mag'rur qadamda tekis joyda sirpanib ketishi",
        "ru": "👟 Эффектное скольжение на абсолютно ровном месте"
      },
      {
        "uz": "🔊 Eng jim soniyada qornining baland quldirashi",
        "ru": "🔊 Громкое урчание живота ровно в секунду тишины"
      },
      {
        "uz": "📱 Cho'ntagidan telefoni uchib, kadr o'rtasiga tushishi",
        "ru": "📱 Телефон, громко вылетевший прямо на середину кадра"
      },
      {
        "uz": "🗣️ Balandparvoz gap o'rtasida asosiy so'zni unutishi",
        "ru": "🗣️ Потеря главной мысли посреди пафосной фразы"
      },
      {
        "uz": "🐱 Kadrga begona mushuk kirib, e'tiborni tortishi",
        "ru": "🐱 Важный кот в кадре, забравший всё внимание"
      },
      {
        "uz": "🔔 Dramatik pauzani sho'x uyg'otkich tovushi buzishi",
        "ru": "🔔 Весёлый сигнал будильника посреди глубокой паузы"
      },
      {
        "uz": "🥤 Eng jiddiy qarash paytida choydan qalqib ketishi",
        "ru": "🥤 Попытка красиво глотнуть чай, перешедшая в кашель"
      },
      {
        "uz": "🧢 Ko'zoynagini izlab, o'z peshonasidan topib olishi",
        "ru": "🧢 Панические поиски очков, сидящих прямо на лбу"
      },
      {
        "uz": "🪰 Burun uchiga kelib qo'ngan jasur kichik pashsha",
        "ru": "🪰 Смелая муха, торжественно севшая на кончик носа"
      },
      {
        "uz": "🤦 «Bu safar jiddiy» deb turib yana kulib yuborishi",
        "ru": "🤦 Обещание быть серьёзным и мгновенный смешок"
      },
      {
        "uz": "🎙️ Eng baland so'zda ovozining kulgili xirillashi",
        "ru": "🎙️ Предательский писк голоса на самом пафосном слове"
      },
      {
        "uz": "🍞 «Yo'lda non olib kel!» degan shoshilinch qo'ng'iroq",
        "ru": "🍞 Срочный звонок с просьбой не забыть купить хлеб"
      }
    ]
  },
  {
    "id": 37,
    "category": "detective_suspect",
    "prompts": [
      {
        "uz": "Sirli qasrda qirol toji yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропала королевская корона — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda ko'k olmos yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал синий алмаз — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda qadimiy xarita yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропала древняя карта — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda oltin mushuk yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал золотой кот — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda sirli kundalik yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал тайный дневник — почему детектив подозревает {name}?"
      },
      {
        "uz": "Qasrda oxirgi tort bo'lagi yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал последний кусок торта — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda sehrli uzuk yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропало волшебное кольцо — почему детектив подозревает {name}?"
      },
      {
        "uz": "Qasrda 1000 yillik rasm yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропала тысячелетняя картина — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda seyf kaliti yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал ключ от сейфа — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda kristal qadah yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал хрустальный кубок — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda nodir tanga yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропала редкая монета — почему детектив подозревает {name}?"
      },
      {
        "uz": "Qasrda imperator qilichi yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропал меч императора — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda oltin soat yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропали золотые часы — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda qimmat atir yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропали дорогие духи — почему детектив подозревает {name}?"
      },
      {
        "uz": "Sirli qasrda maxfiy maktub yo'qoldi — detektiv nega {name}dan shubhalanadi?",
        "ru": "В замке пропало секретное письмо — почему детектив подозревает {name}?"
      }
    ],
    "options": [
      {
        "uz": "😅 So'ramasdan «Men olmaganman!» deb qichqirib yubordi",
        "ru": "😅 С порога громко заявляет: «У меня есть алиби!»"
      },
      {
        "uz": "🕶️ Kechasi qasrda qora ko'zoynakda hushtak chalib yuribdi",
        "ru": "🕶️ Ночью в замке ходит в тёмных очках и насвистывает"
      },
      {
        "uz": "🧾 Buning qora bozor narxini darhol qidirib o'tiribdi",
        "ru": "🧾 Прямо при всех гуглит, где это выгодно продать"
      },
      {
        "uz": "🧳 Eshik yonida ikkita shishgan chamadoni tayyor turibdi",
        "ru": "🧳 У выхода уже стоят два подозрительно полных чемодана"
      },
      {
        "uz": "😂 Hamma vahimada, u esa choy ichib ayyorona kulmoqda",
        "ru": "😂 Все в панике, а тут спокойный чай и хитрая улыбка"
      },
      {
        "uz": "📸 Bir daqiqa oldin kameraga qarab qo'l siltagan ekan",
        "ru": "📸 За минуту до пропажи машет прямо в камеру охраны"
      },
      {
        "uz": "🤫 Jinoyat joyidan faqat uning shaxsiy stikerlari chiqqan",
        "ru": "🤫 На месте пропажи лежат личные стикеры и свежий чек"
      },
      {
        "uz": "🏃 «Hozir qaytaman» deb aeroportga taksi chaqiryapti",
        "ru": "🏃 Со словами «сейчас вернусь» вызывает такси в аэропорт"
      },
      {
        "uz": "🎭 Detektivdan oldin bechora mushukni ayblashga tushdi",
        "ru": "🎭 Громче всех требует немедленно арестовать кота"
      },
      {
        "uz": "🧤 Issiq yozda ham qo'lidan qora qo'lqopini yechmayapti",
        "ru": "🧤 Даже в летнюю жару не снимает чёрные перчатки"
      },
      {
        "uz": "🗺️ Sumkasidan qasrning markerda chizilgan rejasi tushdi",
        "ru": "🗺️ Из сумки выпадает план замка, обведённый маркером"
      },
      {
        "uz": "🤥 Hali hech kim aytmagan aniq vaqtni bilib qo'ygan",
        "ru": "🤥 Случайно называет точное время пропажи до секунды"
      }
    ]
  },
  {
    "id": 38,
    "category": "last_search",
    "prompts": [
      {
        "uz": "Internet o'chishiga 60 soniya: {name} qaltiroq qo'l bilan nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет дрожащими руками?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} ko'rpa ostida nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет прячась под одеялом?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} 2% zaryad bilan nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет на 2% заряда?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} sham yorug'ida nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет при свете свечи?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} choy ho'plab turib nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет за горячим чаем?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} vahimada baqirib nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет в полной панике?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} qo'shni Wi-Fi dan nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет с соседского Wi-Fi?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} mushugini quchoqlab nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет обнимая кота?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} oshxona polida nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет сидя на полу кухни?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} lift ichida qolib nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет застряв в лифте?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} tungi 03:59 da nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет ровно в 03:59 ночи?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} ikki telefon bilan nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет с двух телефонов?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} deraza oldida turib nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет глядя в тёмное окно?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} kulib-yig'lab turib nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет смеясь сквозь слёзы?"
      },
      {
        "uz": "Internet o'chishiga 60 soniya: {name} sovuqqon yuz bilan nimani qidiradi?",
        "ru": "До отключения сети 60 секунд: что {name} ищет с каменным лицом?"
      }
    ],
    "options": [
      {
        "uz": "🔍 «Butun internetni fleshkaga qanday yuklab olaman?»",
        "ru": "🔍 «Как скачать весь интернет на одну флешку?»"
      },
      {
        "uz": "🔍 «Wi-Fi siz qo'shni bilan qanday gaplashiladi?»",
        "ru": "🔍 «О чём разговаривать с людьми без интернета?»"
      },
      {
        "uz": "🔍 «O'sha 2016-yildagi qulog'imdagi ashula nomi nima?»",
        "ru": "🔍 «Как называется та песня с мотивом ту-ту-тууу?»"
      },
      {
        "uz": "🔍 «Kaptar orqali ovozli xabar yuborsa bo'ladimi?»",
        "ru": "🔍 «Как отправить голосовое сообщение голубем?»"
      },
      {
        "uz": "🔍 «Google siz tuxumni necha daqiqa qaynatish kerak?»",
        "ru": "🔍 «Сколько минут варить яйцо всмятку без гугла?»"
      },
      {
        "uz": "🔍 «Qog'oz xaritani qanday qilib kattalashtiriladi?»",
        "ru": "🔍 «Как приблизить бумажную карту двумя пальцами?»"
      },
      {
        "uz": "🔍 «Navigatorsiz uyga qaytish yo'li qaysi edi?»",
        "ru": "🔍 «Как дойти до соседней улицы без навигатора?»"
      },
      {
        "uz": "🔍 «Real hayotda “orqaga qaytarish” tugmasi qayerda?»",
        "ru": "🔍 «Где в реальной жизни кнопка отмены действий?»"
      },
      {
        "uz": "🔍 «Memlarni daftarga chizib sotib boyisa bo'ladimi?»",
        "ru": "🔍 «Как разбогатеть, рисуя старые мемы в тетради?»"
      },
      {
        "uz": "🔍 «Nega xonaga kirgach, nima uchun kirganimni unutaman?»",
        "ru": "🔍 «Почему я захожу в комнату и забываю зачем?»"
      },
      {
        "uz": "🔍 «Odamlar 1995-yilda kechqurun bekor qolib nima qilgan?»",
        "ru": "🔍 «Чем люди вообще занимались вечерами в 1995 году?»"
      },
      {
        "uz": "🔍 «Internet qachon qayta yonadi, aniq sana va soat?»",
        "ru": "🔍 «Когда точно вернут интернет, секретная дата»"
      }
    ]
  },
  {
    "id": 39,
    "category": "holiday_anomaly",
    "prompts": [
      {
        "uz": "Yangi yilga 10 soniya: chiroq o'chsa — {name} birinchi nima qiladi?",
        "ru": "До Нового года 10 секунд: гаснет свет — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: archa gapirsa — {name} birinchi nima qiladi?",
        "ru": "До Нового года 10 секунд: ёлка заговорила — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: vaqt orqaga yursa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: время идёт назад — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: osmondan oltin yog'sa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: сыплется золото — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: Qorbobo derazadan kirsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: Дед Мороз в окне — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: sovg'alar uchib ketsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: подарки улетают — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: qor yuqoriga yog'sa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: снег летит в небо — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: sirli maktub tushsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: падает письмо — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: devorda portal ochilsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: в стене портал — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: stoldagi olivye tirilsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: оливье оживает — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: telefonlar kuylasa — {name} birinchi nima qiladi?",
        "ru": "До Нового года 10 секунд: телефоны поют — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: mushuk tabrik aytsa — {name} birinchi nima qiladi?",
        "ru": "До Нового года 10 секунд: кот говорит тост — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: soat 13:00 ni ko'rsatsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: на часах 13:00 — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: oy ikki baravar kattarsa — {name} nima qiladi?",
        "ru": "До Нового года 10 секунд: луна вдвое больше — что сделает {name}?"
      },
      {
        "uz": "Yangi yilga 10 soniya: muzqaymoq yog'sa — {name} birinchi nima qiladi?",
        "ru": "До Нового года 10 секунд: дождь из пломбира — что сделает {name}?"
      }
    ],
    "options": [
      {
        "uz": "📱 Vahima o'rniga darhol stori olib, filtr tanlaydi",
        "ru": "📱 Вместо паники снимет сторис и выберет фильтр"
      },
      {
        "uz": "🍊 Qolgan mandarinlarni bag'riga bosib chetga qochadi",
        "ru": "🍊 Обнимет таз мандаринов и тихо отойдёт в угол"
      },
      {
        "uz": "📝 «Shu ham rejada bor edi» deb jiddiy belgi qo'yadi",
        "ru": "📝 С умным видом скажет: «Так и было задумано»"
      },
      {
        "uz": "🔊 Kolonkani baland qilib, raqsni davom ettiradi",
        "ru": "🔊 Врубит музыку погромче и продолжит танцевать"
      },
      {
        "uz": "💼 Bundan bir million ishlash rejasini tuza boshlaydi",
        "ru": "💼 Тут же придумает, как на этом заработать миллион"
      },
      {
        "uz": "😴 «Ertaga hal qilamiz» deb ko'rpaga o'ranib yotadi",
        "ru": "😴 Скажет «разберёмся завтра» и пойдёт спать"
      },
      {
        "uz": "📸 Yonida chiroyli turib, yilning zo'r rasmini oladi",
        "ru": "📸 Попросит сделать с этим эффектное фото на память"
      },
      {
        "uz": "🍵 Hech narsa bo'lmagandek yana piyola choy quyadi",
        "ru": "🍵 С невозмутимым лицом спокойно нальёт себе чаю"
      },
      {
        "uz": "🎙️ Umumiy chatga besh daqiqalik ovozli xabar tashlaydi",
        "ru": "🎙️ Сразу запишет голосовое в общий чат на пять минут"
      },
      {
        "uz": "🌟 Shu zahoti o'nta qo'shimcha tilak aytishga ulguradi",
        "ru": "🌟 Пользуясь случаем, загадает ещё десять желаний"
      },
      {
        "uz": "👏 «Nihoyat zerikarli bayram tugadi!» deb qarsak chaladi",
        "ru": "👏 Захлопает в ладоши: «Наконец-то веселье началось!»"
      },
      {
        "uz": "🔍 Sifat sertifikati va kafolat xatini talab qiladi",
        "ru": "🔍 Потребует сертификат качества и объяснительную"
      }
    ]
  },
  {
    "id": 40,
    "category": "auction_reason",
    "prompts": [
      {
        "uz": "Auksionda {name}ning ertalabki sovuq nigohi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили ледяной взгляд {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning «hozir chiqaman» va'dasi 1 million$ ga ketdi — nega?",
        "ru": "За миллион$ на аукционе купили фразу «уже выхожу» {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning maxfiy memlar papkasi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили папку мемов {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning chala qolgan 50 rejasi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили 50 планов {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning 03:00 dagi falsafasi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили философию в 03:00 {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning g'oyib bo'lish mahorati 1 million$ ga ketdi — nega?",
        "ru": "За миллион$ на аукционе купили талант исчезать {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning kulgili ovozli xabari 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили смешное голосовое {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning dramatik xo'rsinishi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили драматичный вздох {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning noqulay jimlik qarashi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили неловкое молчание {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning tasodifiy omadi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили случайную удачу {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning eski sevimli shippagi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили старый тапочек {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning yolg'on aytishdagi yuzi 1 million$ ga ketdi — nega?",
        "ru": "За миллион$ на аукционе купили лицо при вранье {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning bir kunlik sabri 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили один день терпения {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning telefon qoralamalari 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили черновики заметок {name} — зачем?"
      },
      {
        "uz": "Auksionda {name}ning shubhali tabassumi 1 million$ ga sotildi — nega?",
        "ru": "За миллион$ на аукционе купили хитрую улыбку {name} — зачем?"
      }
    ],
    "options": [
      {
        "uz": "🏛️ Zamonaviy san'at muzeyida bosh eksponat qilish uchun",
        "ru": "🏛️ Чтобы выставить в музее как шедевр современности"
      },
      {
        "uz": "🛸 O'zga sayyoraliklarga insoniyatni tushuntirish uchun",
        "ru": "🛸 Чтобы показать пришельцам, как устроены люди"
      },
      {
        "uz": "🔬 Olimlar o'n yil laboratoriyada o'rganishi uchun",
        "ru": "🔬 Чтобы учёные десять лет изучали этот феномен"
      },
      {
        "uz": "⚡ Butun shaharni bir yil quvvat bilan boqish uchun",
        "ru": "⚡ Чтобы питать энергией целый мегаполис целый год"
      },
      {
        "uz": "🎬 Gollivudda shov-shuvli trilogiya suratga olish uchun",
        "ru": "🎬 Чтобы снять по этому сюжету трилогию на «Оскар»"
      },
      {
        "uz": "💎 Dunyoda yagona nusxa o'zida turishi uchun",
        "ru": "💎 Чтобы владеть единственным экземпляром в мире"
      },
      {
        "uz": "🔐 Kelajak avlodga vaqt kapsulasida qoldirish uchun",
        "ru": "🔐 Чтобы запечатать в капсулу времени на тысячу лет"
      },
      {
        "uz": "👑 Qolgan milliarderlarning ichini kuydirish uchun",
        "ru": "👑 Чтобы остальные миллиардеры лопнули от зависти"
      },
      {
        "uz": "🛡️ Muzokaralarda maxfiy ustunlik sifatida ishlatish uchun",
        "ru": "🛡️ Чтобы использовать как секретный козырь на торгах"
      },
      {
        "uz": "📚 Universitetda alohida fan qilib o'qitish uchun",
        "ru": "📚 Чтобы открыть по этому поводу кафедру в Гарварде"
      },
      {
        "uz": "🤖 Sun'iy intellektga haqiqiy xarakter o'rgatish uchun",
        "ru": "🤖 Чтобы научить нейросети настоящей харизме"
      },
      {
        "uz": "📈 Kelasi yili o'n baravar qimmatga qayta sotish uchun",
        "ru": "📈 Чтобы через год перепродать в десять раз дороже"
      }
    ]
  },
  {
    "id": 41,
    "category": "neighbor_myth",
    "prompts": [
      {
        "uz": "Qo'shnilar {name}ni tunda qora xaltada ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} ночью с чёрным пакетом — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni tunda ko'zoynakda ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} в полночь в тёмных очках — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni ulkan quti bilan ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} с огромной коробкой — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni o'zicha kulganda ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} со смехом без причины — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni qimmat mashinada ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} у дорогого лимузина — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni tonggi 05:00 da ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} на пороге в 05:00 утра — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni durbin tutganda ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} с биноклем у окна — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni og'ir chamadon bilan ko'rib, qanday gap tarqatdi?",
        "ru": "Соседи увидели {name} с тяжёлым чемоданом — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni mushukka gapirganda ko'rib, qanday gap tarqatdi?",
        "ru": "Соседи увидели {name} в споре с котом — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni shivirlab turganda ko'rib, qanday gap tarqatdi?",
        "ru": "Соседи увидели {name} с загадочным шёпотом — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni ulkan gul bilan ko'rib, qanday mish-mish tarqatdi?",
        "ru": "Соседи увидели {name} с гигантским букетом — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni chiroq o'ynatganda ko'rib, qanday gap tarqatdi?",
        "ru": "Соседи увидели {name} при мигающем свете — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name} uyidan opera eshitib, qanday mish-mish tarqatdi?",
        "ru": "Соседи услышали у {name} громкую оперу — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni begona itlar bilan ko'rib, qanday gap tarqatdi?",
        "ru": "Соседи увидели {name} в окружении чужих собак — какой пошёл слух?"
      },
      {
        "uz": "Qo'shnilar {name}ni jalada soyabonsiz ko'rib, qanday gap tarqatdi?",
        "ru": "Соседи увидели {name} под ливнем без зонта — какой пошёл слух?"
      }
    ],
    "options": [
      {
        "uz": "🕵️ «Aslida uchta qit'aning maxfiy josusi ekan!»",
        "ru": "🕵️ «На самом деле это тайный агент под прикрытием!»"
      },
      {
        "uz": "💰 «O'tgan oyda yashirincha oltin koni topgan emish!»",
        "ru": "💰 «Говорят, в шкафу прячет выигранный миллион!»"
      },
      {
        "uz": "👽 «Kechasi tomda uchar likopcha kutib o'tirarmish!»",
        "ru": "👽 «По ночам на крыше ловит сигналы с самого Марса!»"
      },
      {
        "uz": "🎬 «Mashhur kino yulduzi ekan, bizdan yashirinyapti!»",
        "ru": "🎬 «Это звезда кино, просто скрывается от фанатов!»"
      },
      {
        "uz": "⏳ «Kelajakdan kelgan, ertangi narxlarni bilarmish!»",
        "ru": "⏳ «Говорят, это гость из будущего с секретами!»"
      },
      {
        "uz": "👑 «Yashirin merosxo'r, tezda saroyga ko'charmish!»",
        "ru": "👑 «Тайный наследник замка, скоро уедет на остров!»"
      },
      {
        "uz": "🧲 «Bir qarab butun yo'lak domofonini o'chirarmish!»",
        "ru": "🧲 «Умеет одним взглядом выключать домофон во дворе!»"
      },
      {
        "uz": "🏎️ «Tunda bo'sh shaharda maxfiy poygaga chiqarmish!»",
        "ru": "🏎️ «Ночью участвует в тайных гонках по пустым улицам!»"
      },
      {
        "uz": "🐱 «Butun mahalla mushuklarining boshlig'i shu ekan!»",
        "ru": "🐱 «Управляет всеми котами в районе по расписанию!»"
      },
      {
        "uz": "🏦 «Uydagi barcha xonalarni sotib olib kafe ocharmish!»",
        "ru": "🏦 «Планирует выкупить весь подъезд и открыть кафе!»"
      },
      {
        "uz": "🔋 «Umuman uxlamas ekan, kechasi rozetkadan quvvat olar!»",
        "ru": "🔋 «Вообще не спит — заряжается ночью от розетки!»"
      },
      {
        "uz": "📡 «Bir aksirsa, uch qavatda Wi-Fi to'xtab qolarmish!»",
        "ru": "📡 «Одним чихом глушит Wi-Fi на три этажа вокруг!»"
      }
    ]
  },
  {
    "id": 42,
    "category": "spirit_curse",
    "prompts": [
      {
        "uz": "Hazilkash jin {name}ga 1 haftaga qaysi g'alati la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на целую неделю — как именно?"
      },
      {
        "uz": "Hazilkash jin {name}ga butun oyga qaysi g'alati la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на весь месяц — как именно?"
      },
      {
        "uz": "Sandiqdagi jin {name}ga Yangi yil kechasiga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на новогоднюю ночь — как именно?"
      },
      {
        "uz": "Hazilkash jin {name}ga 1 yilga qaysi g'alati la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на целый год — как именно?"
      },
      {
        "uz": "Hazilkash jin {name}ga har dushanbaga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждый понедельник — как?"
      },
      {
        "uz": "Hazilkash jin {name}ga har tungi 03:00 ga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждое 03:00 ночи — как?"
      },
      {
        "uz": "Hazilkash jin {name}ga 48 soatga qaysi g'alati la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} ровно на 48 часов — как именно?"
      },
      {
        "uz": "Sandiqdagi jin {name}ga har muhim uchrashuvga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на все важные встречи — как?"
      },
      {
        "uz": "Hazilkash jin {name}ga har fotosessiyaga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждое фото — как именно?"
      },
      {
        "uz": "Hazilkash jin {name}ga har bahona paytiga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждое враньё — как именно?"
      },
      {
        "uz": "Hazilkash jin {name}ga har tushlik paytiga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждый обед — как именно?"
      },
      {
        "uz": "Hazilkash jin {name}ga har maqtov oniga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждый комплимент — как?"
      },
      {
        "uz": "Hazilkash jin {name}ga har lift safariga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на поездки в лифте — как именно?"
      },
      {
        "uz": "Sandiqdagi jin {name}ga har yangi tanishuvga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на новые знакомства — как?"
      },
      {
        "uz": "Sandiqdagi jin {name}ga har dam olish kuniga qaysi la'natni qo'ydi?",
        "ru": "Озорной джинн проклял {name} на каждые выходные — как именно?"
      }
    ],
    "options": [
      {
        "uz": "🦆 Har gapining oxirida beixtiyor «g'aq!» deb qo'yadi",
        "ru": "🦆 В конце любой фразы звучит громкое утиное «кря»"
      },
      {
        "uz": "✨ Boshi ustida «Diqqat, drama!» yozuvi yonib turadi",
        "ru": "✨ Над головой мигает неоновая табличка «Драма!»"
      },
      {
        "uz": "🎈 Jiddiy gapirsa, ovozi sharikdek ingichka chiqadi",
        "ru": "🎈 Любая серьёзная фраза звучит голосом бурундука"
      },
      {
        "uz": "🧦 Bitta paypog'i sirli tarzda darhol nam bo'lib qoladi",
        "ru": "🧦 Один носок мгновенно становится загадочно мокрым"
      },
      {
        "uz": "🎺 Orqasidan tinmay quvnoq sirk musiqasi chalinib turadi",
        "ru": "🎺 Повсюду за спиной играет весёлая цирковая музыка"
      },
      {
        "uz": "🦋 Burnining uchiga darhol bitta befarq kapalak qo'nadi",
        "ru": "🦋 На кончик носа тут же садится наглая бабочка"
      },
      {
        "uz": "🌬️ Sochi shamolsiz joyda ham kinodagidek uchib turadi",
        "ru": "🌬️ Волосы без ветра пафосно развеваются в сторону"
      },
      {
        "uz": "🫧 Har tabassumida og'zidan sovun pufaklari uchib chiqadi",
        "ru": "🫧 При каждой улыбке изо рта летят мыльные пузыри"
      },
      {
        "uz": "🐈 Atrofdagi barcha mushuklar qarab boshini chayqaydi",
        "ru": "🐈 Все коты вокруг осуждающе качают головами"
      },
      {
        "uz": "👞 Poyabzali har qadamda o'yinchoqdek chiyillaydi",
        "ru": "👞 Обувь при каждом движении пищит как игрушка"
      },
      {
        "uz": "😏 Chiroyli tabassumi birdan ayyor qisiq ko'zga aylanadi",
        "ru": "😏 Любая улыбка сама превращается в хитрый прищур"
      },
      {
        "uz": "🎭 Ichki fikrlari birdan baland ovozda diktordek chiqadi",
        "ru": "🎭 Внутренний голос включается на полную громкость"
      }
    ]
  },
  {
    "id": 43,
    "category": "robot_clone",
    "prompts": [
      {
        "uz": "{name}ning robot-klonini eng yaqin do'sti 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл лучший друг — как?"
      },
      {
        "uz": "{name}ning robot-klonini o'z onasi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыла родная мама — как?"
      },
      {
        "uz": "{name}ning robot-klonini kichik ukasi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл младший брат — как?"
      },
      {
        "uz": "{name}ning robot-klonini guruhdoshlari 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыли одногруппники — как?"
      },
      {
        "uz": "{name}ning robot-klonini qo'shni xola 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыла соседка — как?"
      },
      {
        "uz": "{name}ning robot-klonini uy mushugi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл домашний кот — как?"
      },
      {
        "uz": "{name}ning robot-klonini uning crushi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл тайный краш — как?"
      },
      {
        "uz": "{name}ning robot-klonini ish boshlig'i 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл строгий босс — как?"
      },
      {
        "uz": "{name}ning robot-klonini choyxona ofitsianti qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл официант — как?"
      },
      {
        "uz": "{name}ning robot-klonini sartaroshi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл барбер — как?"
      },
      {
        "uz": "{name}ning robot-klonini do'kon sotuvchisi qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл продавец — как?"
      },
      {
        "uz": "{name}ning robot-klonini eski sinfdoshi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл одноклассник — как?"
      },
      {
        "uz": "{name}ning robot-klonini katta opasi 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыла старшая сестра — как?"
      },
      {
        "uz": "{name}ning robot-klonini hamkasblari 3 soniyada qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыли коллеги — как?"
      },
      {
        "uz": "{name}ning robot-klonini taksi haydovchisi qanday fosh qildi?",
        "ru": "Клона-робота {name} за 3 секунды раскрыл таксист — как?"
      }
    ],
    "options": [
      {
        "uz": "⏰ Klon kechikmasdan, bir daqiqa oldin kirib keldi",
        "ru": "⏰ Робот появился точно по графику и без оправданий"
      },
      {
        "uz": "📱 Xabarga 2 soat emas, 1 soniyada muloyim javob yozdi",
        "ru": "📱 Робот ответил на сообщение за секунду и без мемов"
      },
      {
        "uz": "🥗 Klon bepul mazali taomdan «rahmat, to'qman» dedi",
        "ru": "🥗 Робот вежливо отказался от бесплатной вкусной еды"
      },
      {
        "uz": "🧘 Klon biror marta ham dramatik xo'rsinib qo'ymadi",
        "ru": "🧘 Робот спокойно промолчал и даже не закатил глаза"
      },
      {
        "uz": "🔋 Kechqurun telefonining zaryadi 98% turganini ko'rishdi",
        "ru": "🔋 У робота вечером на телефоне оказалось 98% заряда"
      },
      {
        "uz": "☀️ Ertalab 07:00 da kulib, g'ayrat bilan salom berdi",
        "ru": "☀️ Робот бодро улыбнулся в семь утра без глотка кофе"
      },
      {
        "uz": "💬 Biror marta ham «keyin hal qilamiz» demay qo'ydi",
        "ru": "💬 Робот ни разу не сказал: «Ладно, потом разберёмся»"
      },
      {
        "uz": "🧥 Eshikdan chiqib, hech narsani unutib qaytmadi",
        "ru": "🧥 Робот вышел из дома и не вернулся за ключами"
      },
      {
        "uz": "💰 Chegirmadagi keraksiz buyumni sotib olmay o'tib ketdi",
        "ru": "💰 Робот трезво оценил цену и не купил ерунду по акции"
      },
      {
        "uz": "😴 Kun bo'yi «uyqum kelyapti» deb bir og'iz shikoyat qilmadi",
        "ru": "😴 Робот весь день не жаловался, что хочет спать"
      },
      {
        "uz": "🤝 «Hozir chiqaman» dedi — va rostdan darhol chiqdi",
        "ru": "🤝 Робот сказал «сейчас выйду» — и правда сразу вышел"
      },
      {
        "uz": "👀 «Yangi gap bor» deganda ko'zi umuman yonib ketmadi",
        "ru": "👀 При слове «секрет» у робота даже глаза не загорелись"
      }
    ]
  },
  {
    "id": 44,
    "category": "fortune_cookie",
    "prompts": [
      {
        "uz": "{name} eski restoranda sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в старом ресторане — что там?"
      },
      {
        "uz": "{name} bayram pechenyesida sehrli bashorat topdi — nima yozilgan?",
        "ru": "{name} находит предсказание в новогоднем печенье — что там?"
      },
      {
        "uz": "{name} tungi bozorda sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание на ночном базаре — что там?"
      },
      {
        "uz": "{name} dengizdagi shishada bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в бутылке у моря — что там?"
      },
      {
        "uz": "{name} qadimiy kitobda sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в древней книге — что там?"
      },
      {
        "uz": "{name} pochta qutisida sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в почтовом ящике — что там?"
      },
      {
        "uz": "{name} choyxona choynagida bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание под крышкой чайника — что там?"
      },
      {
        "uz": "{name} qog'oz samolyotda bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в бумажном самолётике — что там?"
      },
      {
        "uz": "{name} muzey eshigida sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание у входа в музей — что там?"
      },
      {
        "uz": "{name} eski cho'ntagida sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в старом кармане — что там?"
      },
      {
        "uz": "{name} sovg'a qutisida sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание на дне подарка — что там?"
      },
      {
        "uz": "{name} lift devorida sehrli bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание на стене лифта — что там?"
      },
      {
        "uz": "{name} park o'rindig'ida bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание на скамейке в парке — что там?"
      },
      {
        "uz": "{name} sehrli avtomatda bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание в странном автомате — что там?"
      },
      {
        "uz": "{name} aeroport chiptasida bashorat topdi — qaysi haqiqat chiqdi?",
        "ru": "{name} находит предсказание на билете в аэропорту — что там?"
      }
    ],
    "options": [
      {
        "uz": "🥠 «Dushanbadan boshlayman degan rejang qarib qoldi»",
        "ru": "🥠 «Твой план “начну с понедельника” вышел на пенсию»"
      },
      {
        "uz": "🥠 «Onlayn do'konni yopsang, yaqinda albatta boyiysan»",
        "ru": "🥠 «Скоро разбогатеешь, если закроешь маркетплейсы»"
      },
      {
        "uz": "🥠 «Aybdor yulduzlar emas — 02:00 dan oldin uxlash kerak»",
        "ru": "🥠 «Дело не в звёздах — просто ложись спать до двух ночи»"
      },
      {
        "uz": "🥠 «Hamma seni jiddiy odam deb o'ylaydi — sirni ochma»",
        "ru": "🥠 «Все считают тебя серьёзным человеком — не пались»"
      },
      {
        "uz": "🥠 «Telefonni qo'y, bir daqiqada mo'jiza chiqib qolmadi»",
        "ru": "🥠 «Отложи телефон: новых чудес там за минуту не вышло»"
      },
      {
        "uz": "🥠 «Katta sarguzasht kutyapti: yana qayergadir kechikasan»",
        "ru": "🥠 «Ждёт приключение: ты снова куда-то опоздаешь»"
      },
      {
        "uz": "🥠 «Bu qog'ozdan belgi kutma, suv ichib yaxshilab dam ol»",
        "ru": "🥠 «Хватит искать знаки судьбы — выпей воды и отдохни»"
      },
      {
        "uz": "🥠 «Iste'doding — besh daqiqalik ishni uch soat cho'zish»",
        "ru": "🥠 «Твой скрытый талант — делать мелочь по три часа»"
      },
      {
        "uz": "🥠 «Omad qo'ng'iroq qildi, telefoning ovozsizda ekan»",
        "ru": "🥠 «Удача стучала в дверь, но был включён беззвучный»"
      },
      {
        "uz": "🥠 «O'sha eski xabarga javob ber, uch oy o'tib ketdi-ku!»",
        "ru": "🥠 «Ответь наконец на то сообщение — прошла вечность»"
      },
      {
        "uz": "🥠 «Ruhiy inqiroz emas, qorning och — borib ovqatlan!»",
        "ru": "🥠 «У тебя нет кризиса смысла, просто пора пообедать»"
      },
      {
        "uz": "🥠 «Buyuk “reja B” ham faqat sof omadga tayanib turibdi»",
        "ru": "🥠 «Твой “великий план Б” держится на чистом везении»"
      }
    ]
  },
  {
    "id": 45,
    "category": "secret_door",
    "prompts": [
      {
        "uz": "Shkaf ortidan {name} qorli sehrli o'rmonni ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в снежный лес — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} oltin to'la g'orni ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в пещеру золота — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} 2099-yil ko'chasini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в 2099 год — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} bulutli osmon shahrini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в облачный город — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} shirinlik vodiysini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в долину сладостей — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} qadimiy kutubxonani ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в древнюю библиотеку — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} qahva daryosini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт к реке из кофе — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} dinozavrlar bog'ini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в парк динозавров — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} uchuvchi mashinalarni ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт к летающим машинам — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} kristal saroyni ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в хрустальный дворец — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} gapiruvchi mushuklarni ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в город котов — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} tungi chiroqlar orolini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт на остров огней — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} yo'qolgan narsalar olamini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт в мир пропавших вещей — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} tinch oy yuzasini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт прямо на Луну — что сделает {name}?"
      },
      {
        "uz": "Shkaf ortidan {name} ajdarholar cho'qqisini ko'rdi — nima qiladi?",
        "ru": "Дверь в шкафу ведёт к вершине драконов — что сделает {name}?"
      }
    ],
    "options": [
      {
        "uz": "📶 Eng avval «bu yerda Wi-Fi bormi?» deb tekshiradi",
        "ru": "📶 Первым делом проверит, ловит ли там Wi-Fi"
      },
      {
        "uz": "🚪 «Bugun charchadim» deb eshikni sekin qayta yopadi",
        "ru": "🚪 Вздохнёт «нет сил на квесты» и тихо закроет дверь"
      },
      {
        "uz": "🏠 Kirishga chipta sotish narxini hisoblay boshlaydi",
        "ru": "🏠 Прикинет, за сколько можно сдавать туда вход"
      },
      {
        "uz": "🧦 Yo'qolgan ikkinchi paypog'i shu yerdami deb qaraydi",
        "ru": "🧦 Поищет там свой пропавший второй носок"
      },
      {
        "uz": "🧥 Kurtka, zaryadnik va ozgina yegulik olib qaytadi",
        "ru": "🧥 Вернётся за курткой, повербанком и перекусом"
      },
      {
        "uz": "🎥 Jonli efir ochib: «Do'stlar, ishonmaysiz!» deydi",
        "ru": "🎥 Запустит прямой эфир: «Ребята, вы не поверите!»"
      },
      {
        "uz": "🗣️ Eshikni taqillatib: «Uzr, kirsam maylimi?» deydi",
        "ru": "🗣️ Вежливо постучит по шкафу: «Извините, можно войти?»"
      },
      {
        "uz": "📦 Uydagi hamma keraksiz mebelni o'sha yoqqa suradi",
        "ru": "📦 Аккуратно задвинет туда всю ненужную мебель"
      },
      {
        "uz": "💰 Kommunal to'lov bormi-yo'qmi darhol aniqlaydi",
        "ru": "💰 Уточнит, нужно ли там платить за коммуналку"
      },
      {
        "uz": "☕ Ostonaga stul qo'yib, choy ichib tomosha qiladi",
        "ru": "☕ Поставит у порога стул и будет смотреть с чаем"
      },
      {
        "uz": "🏃 Dushanbadan qochish uchun darhol ko'chib o'tadi",
        "ru": "🏃 Сразу переедет туда, чтобы не идти в понедельник"
      },
      {
        "uz": "📸 Zo'r yorug'lik topib, profil rasmini yangilaydi",
        "ru": "📸 Найдёт идеальный свет и обновит фото профиля"
      }
    ]
  },
  {
    "id": 46,
    "category": "witness_id",
    "prompts": [
      {
        "uz": "Maxfiy dastur {name}ni Shveytsariya tog'iga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в горах Швейцарии — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Tokio chekkasiga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите на окраине Токио — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Italiya qishlog'iga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в деревне Италии — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Bali sohiliga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите на пляже Бали — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Parij ko'chasiga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите на улочке Парижа — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Misr cho'liga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в пустыне Египта — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Islandiya muzligiga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите у ледника Исландии — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Istanbul bozoriga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите на базаре Стамбула — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Seul kafesiga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в кофейне Сеула — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Braziliya sohiliga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите на берегу Бразилии — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni London tumaniga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в тумане Лондона — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Dubay osmono'pariga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в небоскрёбе Дубая — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Gretsiya oroliga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите на острове Греции — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Meksika shaharchasiga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в городке Мексики — под каким видом?"
      },
      {
        "uz": "Maxfiy dastur {name}ni Norvegiya o'rmoniga yubordi — qaysi niqobda?",
        "ru": "{name} прячут по защите в лесах Норвегии — под каким видом?"
      }
    ],
    "options": [
      {
        "uz": "🕶️ Atrofga alanglab yuruvchi «oddiy sayyoh» sifatida",
        "ru": "🕶️ В роли «обычного туриста», смотрящего по сторонам"
      },
      {
        "uz": "🍵 Kun bo'yi jim choy ichuvchi «sirli donishmand» sifatida",
        "ru": "🍵 Под видом загадочного мудреца с вечной чашкой чая"
      },
      {
        "uz": "🎨 Faqat kvadrat chizuvchi «daho rassom» sifatida",
        "ru": "🎨 В образе гения живописи, рисующего одни квадраты"
      },
      {
        "uz": "🐈 Mahalliy mushuklarni suratga oluvchi «bloger» sifatida",
        "ru": "🐈 В роли тихого блогера, снимающего только котов"
      },
      {
        "uz": "🗺️ Xaritasini yo'qotgan «parishon mehmon» sifatida",
        "ru": "🗺️ Под видом рассеянного гостя, потерявшего свою карту"
      },
      {
        "uz": "🎻 G'ilofiga ovqat solgan «sozanda» sifatida",
        "ru": "🎻 В образе музыканта с футляром, полным перекусов"
      },
      {
        "uz": "📸 Har bir oddiy ustunni oluvchi «fotograf» sifatida",
        "ru": "📸 В роли важного фотографа, снимающего каждый столб"
      },
      {
        "uz": "🧘 Bekorchilikdan saboq beruvchi «mashhur trener» sifatida",
        "ru": "🧘 Под видом модного коуча по искусству отдыха"
      },
      {
        "uz": "🧁 Barcha shirinlikni tatib ko'ruvchi «tanqidchi» sifatida",
        "ru": "🧁 В роли тайного критика, пробующего все десерты"
      },
      {
        "uz": "📖 Gazetani teskari tutgan «professor» sifatida",
        "ru": "📖 В образе профессора с газетой вверх ногами"
      },
      {
        "uz": "👒 Katta shlyapali «g'alati boyvachcha» sifatida",
        "ru": "👒 Под видом эксцентричного богача в огромной шляпе"
      },
      {
        "uz": "🕊️ Kaptar kayfiyatini o'rganuvchi «olim» sifatida",
        "ru": "🕊️ В роли учёного, изучающего настроение голубей"
      }
    ]
  },
  {
    "id": 47,
    "category": "soul_price",
    "prompts": [
      {
        "uz": "Sehrli bozorda {name} abadiy tiniq uyqu uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за вечный крепкий сон?"
      },
      {
        "uz": "Sehrli bozorda {name} semirtirmaydigan somsa uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за самсу без калорий?"
      },
      {
        "uz": "Sehrli bozorda {name} bir tugmada teleport uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за кнопку телепорта?"
      },
      {
        "uz": "Sehrli bozorda {name} tugamaydigan zaryad uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за бесконечный заряд?"
      },
      {
        "uz": "Sehrli bozorda {name} istalgan tilni bilish uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за знание всех языков?"
      },
      {
        "uz": "Sehrli bozorda {name} hech kechikmaslik uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за жизнь без опозданий?"
      },
      {
        "uz": "Sehrli bozorda {name} barcha sirlarni bilish uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за доступ ко всем тайнам?"
      },
      {
        "uz": "Sehrli bozorda {name} mukammal xotira uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за идеальную память?"
      },
      {
        "uz": "Sehrli bozorda {name} issiqda salqin aura uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за личную прохладу?"
      },
      {
        "uz": "Sehrli bozorda {name} istalgan taomni chaqirish uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за вызов любой еды?"
      },
      {
        "uz": "Sehrli bozorda {name} vaqtni 5 daqiqa qaytarish uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за отмотку на 5 минут?"
      },
      {
        "uz": "Sehrli bozorda {name} cheksiz samolyot bileti uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за вечные авиабилеты?"
      },
      {
        "uz": "Sehrli bozorda {name} tushni tanlab ko'rish uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за выбор любых снов?"
      },
      {
        "uz": "Sehrli bozorda {name} bir kunda boyish uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за миллион за день?"
      },
      {
        "uz": "Sehrli bozorda {name} doim yashil svetofor uchun nimani beradi?",
        "ru": "На волшебном рынке что {name} отдаст за зелёный светофор?"
      }
    ],
    "options": [
      {
        "uz": "🧦 Toq qolib ketgan barcha 17 ta eski paypog'ini",
        "ru": "🧦 Коллекцию из семнадцати одиноких носков"
      },
      {
        "uz": "📅 Butun umrining barcha dushanba tonglarini",
        "ru": "📅 Все утра понедельников на сто лет вперёд"
      },
      {
        "uz": "📱 Uch yildan beri o'qilmagan 4000 ta xabarini",
        "ru": "📱 Четыре тысячи непрочитанных писем и чатов"
      },
      {
        "uz": "🧠 7-sinfda yodlagan, hech ishlatmagan formulasini",
        "ru": "🧠 Школьные формулы, которые ни разу не пригодились"
      },
      {
        "uz": "😬 Hayotidagi eng noqulay salomlashuv xotirasini",
        "ru": "😬 Воспоминание о самом неловком моменте в жизни"
      },
      {
        "uz": "🔑 Nima ochishini bilmay yurgan eski kalitini",
        "ru": "🔑 Старый ключ, неизвестно от какой двери"
      },
      {
        "uz": "📸 Telefondagi bir xil chiqqan 800 ta xira rasmini",
        "ru": "📸 Восемьсот одинаковых смазанных фото в галерее"
      },
      {
        "uz": "🏃 «Ertadan yuguraman» degan uch yillik va'dasini",
        "ru": "🏃 Клятву начать бегать по утрам с первого числа"
      },
      {
        "uz": "🔌 Hech narsaga tushmaydigan butun quti simini",
        "ru": "🔌 Целый пакет запутанных проводов непонятно от чего"
      },
      {
        "uz": "🦟 Barcha chivinlarni va qo'shnining shovqinli drelini",
        "ru": "🦟 Всех комаров мира вместе с соседской дрелью"
      },
      {
        "uz": "💬 Bir yildan beri jim yotgan 20 ta guruh chatini",
        "ru": "💬 Двадцать тихих групповых чатов без смысла"
      },
      {
        "uz": "🛍️ Ichida yuzta paket bor mashhur katta paketini",
        "ru": "🛍️ Легендарный большой пакет с сотней пакетов внутри"
      }
    ]
  },
  {
    "id": 48,
    "category": "npc_dialogue",
    "prompts": [
      {
        "uz": "{name} o'yindagi sirli donishmand — yangi boshlovchiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит робкий новичок?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — yarador ritsarga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит раненый рыцарь?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — boy savdogarga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит богатый купец?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — yovuz bossga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит главный злодей?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — adashgan sehrgarga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит заблудившийся маг?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — shoshilgan choparga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит спешащий гонец?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — tungi o'g'riga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит ночной воришка?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — qiziquvchan sayyohga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит любопытный турист?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — qirol elchisiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит посол короля?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — eski jangchiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит старый воин?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — sirli ayg'oqchiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит тайный шпион?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — och sayohatchiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит голодный путник?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — g'olib chempionga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит великий чемпион?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — yosh kamonchiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит юный лучник?"
      },
      {
        "uz": "{name} o'yindagi sirli donishmand — tungi qo'riqchiga nima deydi?",
        "ru": "{name} — мудрец в игре. Какой совет услышит ночной стражник?"
      }
    ],
    "options": [
      {
        "uz": "🧙 «Avval saqlab qo'y, keyin menga rahmat aytasan»",
        "ru": "🧙 «Сначала сохранись, потом скажешь мне спасибо»"
      },
      {
        "uz": "🧙 «Chapga bursang muammo, o'ngga bursang ikki baravar»",
        "ru": "🧙 «Налево пойдёшь — беда, направо — ещё интереснее»"
      },
      {
        "uz": "🧙 «Bugun qabul tugadi, ertaga tushlikdan keyin kel»",
        "ru": "🧙 «Приём закончен, подходи завтра после обеда»"
      },
      {
        "uz": "🧙 «Katta sir yuz oltin turadi, lekin qaytimim yo'q»",
        "ru": "🧙 «Великая тайна стоит сто золотых, но сдачи нет»"
      },
      {
        "uz": "🧙 «Eng aqlli yo'l — uyga qaytib issiq choy ichish»",
        "ru": "🧙 «Самый мудрый путь — вернуться домой и поспать»"
      },
      {
        "uz": "🧙 «O'xshamasa, hamma tugmani birga bosib ko'r»",
        "ru": "🧙 «Если ничего не выходит — просто жми всё подряд»"
      },
      {
        "uz": "🧙 «Hali erta, borib yana yuzta daraja to'plab kel»",
        "ru": "🧙 «Рано тебе сюда, сначала набери ещё сто уровней»"
      },
      {
        "uz": "🧙 «Qo'rqma… yo'q, sening o'rningda biroz qo'rqardim»",
        "ru": "🧙 «Не бойся… хотя на твоём месте стоит бояться»"
      },
      {
        "uz": "🧙 «Men faqat bezak uchun turibman, yo'lingdan qolma»",
        "ru": "🧙 «Я просто для атмосферы тут стою, иди дальше»"
      },
      {
        "uz": "🧙 «Buyuk ishlarga hech qachon och qoringa chiqma»",
        "ru": "🧙 «Никогда не ходи на великие дела на пустой желудок»"
      },
      {
        "uz": "🧙 «Javob qalbingda… yoki burchakdagi quti ichida»",
        "ru": "🧙 «Ответ внутри тебя… ну или в сундуке за углом»"
      },
      {
        "uz": "🧙 «Juda aqlli yuz qilib ol — hamma ishonaveradi»",
        "ru": "🧙 «Делай очень умное лицо — здесь все на это ведутся»"
      }
    ]
  },
  {
    "id": 49,
    "category": "conspiracy_theory",
    "prompts": [
      {
        "uz": "02:40 da {name} ko'k choy damlab qaysi telba nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} за зелёным чаем доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} qorong'i oshxonada qaysi telba nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в тёмной кухне доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} gulxan atrofida qaysi telba nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} у тихого костра доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} tom chetida shamolda qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} на ветреной крыше доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} uzoq poyezd safarida qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в ночном поезде доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} chiroq o'chgan xonada qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в комнате без света доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} mashinada yomg'irda qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в машине под дождём доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} choyxona so'risida qaysi telba nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} на топчане в чайхане доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} balkonda qahva bilan qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} на балконе с кофе доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} do'stining oshxonasida qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} на кухне у друзей доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} aeroportda reys kutib qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в аэропорту доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} tog'dagi chodirda qaysi telba nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в палатке в горах доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} bo'sh kafeda kechasi qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в пустом ночном кафе доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} dengiz bo'yida tunda qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} на ночном берегу моря доказывает теорию — какую?"
      },
      {
        "uz": "02:40 da {name} lift qotib qolganda qaysi nazariyani isbotlaydi?",
        "ru": "В 02:40 {name} в застрявшем лифте доказывает теорию — какую?"
      }
    ],
    "options": [
      {
        "uz": "🕊️ Kaptarlar aslida simdan quvvat oluvchi kameralar ekan",
        "ru": "🕊️ Что голуби — это дроны, заряжающиеся на проводах"
      },
      {
        "uz": "🧦 Kir mashinalari paypoq yeydigan maxfiy portal ekan",
        "ru": "🧦 Что стиральные машины — порталы в страну носков"
      },
      {
        "uz": "🐱 Mushuklar tunda ob-havo va narxlarni boshqarar ekan",
        "ru": "🐱 Что коты ночами управляют погодой и курсом валют"
      },
      {
        "uz": "⏰ Dushanbaga yashirincha yana uch soat qo'shib qo'yilgan",
        "ru": "⏰ Что в понедельнике тайно спрятаны лишние три часа"
      },
      {
        "uz": "🛒 Do'kon aravachasining bitta g'ildiragi ataylab qiyshiq",
        "ru": "🛒 Что кривое колесо тележки — мировой эксперимент"
      },
      {
        "uz": "🔋 Shoshilganingda telefon zaryadi ikki baravar tez ketadi",
        "ru": "🔋 Что заряд тает вдвое быстрее, если ты опаздываешь"
      },
      {
        "uz": "🌙 Oy aslida taymerga qo'yilgan ulkan tungi fonar ekan",
        "ru": "🌙 Что Луна — это гигантский фонарь на таймере"
      },
      {
        "uz": "🔌 Quloqchin simi cho'ntakda ataylab tugilib qolar ekan",
        "ru": "🔌 Что флешку физически нельзя вставить с первого раза"
      },
      {
        "uz": "🌧️ Yomg'ir faqat mashina yuvilgandan keyin ataylab yog'adi",
        "ru": "🌧️ Что дождь включают сразу после мойки машины"
      },
      {
        "uz": "🪴 Xona gullari biz yo'qligimizda uyda raqs tushar ekan",
        "ru": "🪴 Что комнатные растения танцуют, пока нас нет дома"
      },
      {
        "uz": "❄️ Muzlatkich yopilganda ham ichidagi chiroq o'chmas ekan",
        "ru": "❄️ Что свет в холодильнике на самом деле не гаснет"
      },
      {
        "uz": "🖊️ Yo'qolgan ruchkalar boshqa sayyoraga uchib ketar ekan",
        "ru": "🖊️ Что все пропавшие ручки улетают на другую планету"
      }
    ]
  },
  {
    "id": 50,
    "category": "superhero_weakness",
    "prompts": [
      {
        "uz": "{name} — «Tungi Soya» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Ночная Тень»)?"
      },
      {
        "uz": "{name} — «Temir Xotirjamlik» qahramoni, uni nima bilan yengishadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Стальной Покой»)?"
      },
      {
        "uz": "{name} — «Oltin Chaqmoq» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Золотая Молния»)?"
      },
      {
        "uz": "{name} — «Sirli Shamol» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Тайный Ветер»)?"
      },
      {
        "uz": "{name} — «Buyuk Drama» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Великая Драма»)?"
      },
      {
        "uz": "{name} — «Ko'rinmas Qalqon» qahramoni, uni nima bilan yengishadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Невидимый Щит»)?"
      },
      {
        "uz": "{name} — «Kosmik Sher» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Космический Лев»)?"
      },
      {
        "uz": "{name} — «Muzdek Nigoh» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Ледяной Взгляд»)?"
      },
      {
        "uz": "{name} — «Yulduz Qo'riqchisi» qahramoni, uni nima bilan yengishadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Страж Звёзд»)?"
      },
      {
        "uz": "{name} — «Vaqt Hukmdori» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Повелитель Времени»)?"
      },
      {
        "uz": "{name} — «Qora Qanot» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Чёрное Крыло»)?"
      },
      {
        "uz": "{name} — «Kumush Bo'ron» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Серебряная Буря»)?"
      },
      {
        "uz": "{name} — «Sehrli Uchqun» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Волшебная Искра»)?"
      },
      {
        "uz": "{name} — «Abadiy Zafar» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Вечный Триумф»)?"
      },
      {
        "uz": "{name} — «Yovvoyi Quvvat» qahramoni, yovuzlar uni nima bilan yengadi?",
        "ru": "Чем злодеи остановят супергероя {name} («Дикая Мощь»)?"
      }
    ],
    "options": [
      {
        "uz": "📞 «Gaplashib olishimiz kerak» degan bitta xabar bilan",
        "ru": "📞 Одним сообщением: «Нам нужно серьёзно поговорить»"
      },
      {
        "uz": "🥟 Yangi pishgan issiq somsa hidi bilan",
        "ru": "🥟 Ароматом свежей горячей выпечки из-за угла"
      },
      {
        "uz": "⏰ Jangni ertalab soat 06:30 ga ko'chirish bilan",
        "ru": "⏰ Переносом финальной битвы на 06:30 утра"
      },
      {
        "uz": "📶 Jang paytida Wi-Fi ni o'chirib qo'yish bilan",
        "ru": "📶 Внезапным отключением Wi-Fi прямо во время боя"
      },
      {
        "uz": "🐱 Oyoq tagiga uchta momiq mushukcha qo'yish bilan",
        "ru": "🐱 Тремя пушистыми котятами, бегущими навстречу"
      },
      {
        "uz": "🏷️ «Faqat bugun 90% chegirma!» degan yozuv bilan",
        "ru": "🏷️ Яркой вывеской «Только сегодня скидка 90%!»"
      },
      {
        "uz": "🗣️ Notanish odamga qo'ng'iroq qilish sharti bilan",
        "ru": "🗣️ Просьбой позвонить по телефону незнакомцу"
      },
      {
        "uz": "🎙️ To'qqiz daqiqalik ovozli xabar yuborish bilan",
        "ru": "🎙️ Голосовым сообщением длиной ровно девять минут"
      },
      {
        "uz": "🛋️ Maydonga yumshoq divan va ko'rpa qo'yish bilan",
        "ru": "🛋️ Мягким диваном, пледом и предложением полежать"
      },
      {
        "uz": "🔢 Kalkulyatorsiz tez hisob-kitob so'rash bilan",
        "ru": "🔢 Просьбой быстро разделить общий счёт в уме"
      },
      {
        "uz": "👀 «Soching sal qiyshiq turibdi» degan gap bilan",
        "ru": "👀 Случайной фразой: «У тебя что-то с причёской»"
      },
      {
        "uz": "⏳ Rozetkasiz uzun navbatda qoldirish bilan",
        "ru": "⏳ Обычной длинной очередью без розетки и стульев"
      }
    ]
  },
  {
    "id": 51,
    "category": "dream_job",
    "prompts": [
      {
        "uz": "Maoshi 50 000$: {name} Tushlar vazirligida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Министерство снов?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Mushuklar akademiyasida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Академию котиков?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Bulutlar fabrikasida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится на Фабрику облаков?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Sehrli choyxonada kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Волшебную чайхану?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Ajdarholar bog'ida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Парк драконов?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Vaqt politsiyasida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Полицию времени?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Arvohlar mehmonxonasida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Отель привидений?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Sirlar arxivida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Архив всех тайн?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Yulduzlar bekatida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится на Вокзал звёзд?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Xotiralar do'konida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Магазин воспоминаний?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Shamol portida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Порт всех ветров?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Kulgi laboratoriyasida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Лабораторию смеха?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Sehrli pochtada kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится на Волшебную почту?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Oy observatoriyasida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Обсерваторию Луны?"
      },
      {
        "uz": "Maoshi 50 000$: {name} Parallel koinot bankida kim bo'lib kiradi?",
        "ru": "Оклад 50 000$: кем {name} устроится в Банк миров?"
      }
    ],
    "options": [
      {
        "uz": "👑 «Jiddiy yuz bilan o'tirish» bo'limi boshlig'i",
        "ru": "👑 Директором по очень серьёзному выражению лица"
      },
      {
        "uz": "🍵 «Choy haroratini tekshirish» bosh eksperti",
        "ru": "🍵 Главным дегустатором чая и вкусных печенек"
      },
      {
        "uz": "🛋️ «Tushlikdan keyingi mizg'ish» maslahatchisi",
        "ru": "🛋️ Ведущим специалистом по дневной дрёме на диване"
      },
      {
        "uz": "🎭 «Kichik gapdan drama yasash» direktori",
        "ru": "🎭 Начальником отдела внезапной офисной драмы"
      },
      {
        "uz": "📱 «Yangi memlarni tez tarqatish» menejeri",
        "ru": "📱 Руководителем по срочной рассылке свежих мемов"
      },
      {
        "uz": "⏰ «Majlisni ertaga ko'chirish» mutaxassisi",
        "ru": "⏰ Мастером по переносу любых встреч на завтра"
      },
      {
        "uz": "🎶 «Koridor va pauzalarga musiqa qo'yish» rahbari",
        "ru": "🎶 Главным диджеем коридоров, пауз и тишины"
      },
      {
        "uz": "👏 «Majlisda aqlli bosh irg'ash» vakili",
        "ru": "👏 Экспертом по одобрительным кивкам на совещаниях"
      },
      {
        "uz": "🚪 «Juma kuni 15:00 da g'oyib bo'lish» ustasi",
        "ru": "🚪 Инженером по раннему уходу домой по пятницам"
      },
      {
        "uz": "🕵️ «Barcha shivir-shivirni yig'ish» tahlilchisi",
        "ru": "🕵️ Старшим аналитиком всех тайн и перешёптываний"
      },
      {
        "uz": "✨ «Muhitga sirli aura berish» koordinatori",
        "ru": "✨ Дизайнером загадочной атмосферы и умных пауз"
      },
      {
        "uz": "📁 «Bo'sh papka bilan tez yurish» professori",
        "ru": "📁 Профессором быстрой ходьбы с пустой папкой"
      }
    ]
  },
  {
    "id": 52,
    "category": "caught_redhanded",
    "prompts": [
      {
        "uz": "03:30 da {name} xolodilnik bilan gaplashish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за беседой с холодильником — что скажет?"
      },
      {
        "uz": "03:30 da {name} ko'zguga rol o'ynash ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за игрой перед зеркалом — что скажет?"
      },
      {
        "uz": "03:30 da {name} qozondan sovuq osh yeyish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 у холодного плова — что скажет?"
      },
      {
        "uz": "03:30 da {name} mushukka dars o'tish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за лекцией для кота — что скажет?"
      },
      {
        "uz": "03:30 da {name} qora ko'zoynak taqib turish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 в тёмных очках — что скажет?"
      },
      {
        "uz": "03:30 da {name} eski xatni yashirish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 со старым письмом в руках — что скажет?"
      },
      {
        "uz": "03:30 da {name} shoshib sumka yig'ish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за сборкой чемодана — что скажет?"
      },
      {
        "uz": "03:30 da {name} ovozsiz raqs tushish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за беззвучным танцем — что скажет?"
      },
      {
        "uz": "03:30 da {name} shiftga qarab kulish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 со смехом в потолок — что скажет?"
      },
      {
        "uz": "03:30 da {name} uy guliga shikoyat qilish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за жалобой цветку — что скажет?"
      },
      {
        "uz": "03:30 da {name} qorong'ida polga yotish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за отдыхом на полу — что скажет?"
      },
      {
        "uz": "03:30 da {name} durbin bilan qarash ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 с биноклем у окна — что скажет?"
      },
      {
        "uz": "03:30 da {name} pichirlab reja chizish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за тайной схемой — что скажет?"
      },
      {
        "uz": "03:30 da {name} quruq choy chaynash ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за жеванием заварки — что скажет?"
      },
      {
        "uz": "03:30 da {name} o'ziga qarsak chalish ustida ushlandi — nima deydi?",
        "ru": "{name} застали в 03:30 за аплодисментами себе — что скажет?"
      }
    ],
    "options": [
      {
        "uz": "😐 «Senga shunday ko'rinyapti, qaytib bemalol uxla»",
        "ru": "😐 «Тебе это всё снится, спокойно ложись обратно»"
      },
      {
        "uz": "😐 «Olimlar aytgan, 03:30 da bu asabga juda foydali»",
        "ru": "😐 «Учёные доказали, в 03:30 это полезно для нервов»"
      },
      {
        "uz": "😐 «Ertaga muhim kun, oldindan mashq qilyapman»",
        "ru": "😐 «Завтра важный день, это генеральная репетиция»"
      },
      {
        "uz": "😐 «O'zing-chi? Yarim kechasi nega uxlamay yuribsan?»",
        "ru": "😐 «А почему ты не спишь в половине четвёртого?»"
      },
      {
        "uz": "😐 «Yangi foydali odatim, senga tushunish hali erta»",
        "ru": "😐 «Это новая полезная привычка, тебе пока не понять»"
      },
      {
        "uz": "😐 «Uyquda yuryapman, uyg'otma — juda xavfli bo'ladi»",
        "ru": "😐 «Я вообще-то луначу, будить меня крайне опасно»"
      },
      {
        "uz": "😐 «Bir millionlik bahs bu, eshikni sekin yopib ket»",
        "ru": "😐 «Это секретный спор на миллион, закрой дверь»"
      },
      {
        "uz": "😐 «Shunchaki uyda hamma narsa joyidami deb tekshirdim»",
        "ru": "😐 «Просто проверяю безопасность дома перед сном»"
      },
      {
        "uz": "😐 «Xalaqit berma, daho rejamning uchinchi bosqichi»",
        "ru": "😐 «Не мешай, это третий этап моего великого плана»"
      },
      {
        "uz": "😐 «Chiroqni o'chir, butun ijodiy muhitni buzding!»",
        "ru": "😐 «Выключи свет, ты сбиваешь мне творческий настрой»"
      },
      {
        "uz": "😐 «Yaxshiki kelding, yarim soatdan beri seni kutyapman»",
        "ru": "😐 «Отлично! Я как раз уже полчаса тебя тут жду»"
      },
      {
        "uz": "😐 «Ikkalamiz ham bu uchrashuvni ko'rmadik, kelishdikmi?»",
        "ru": "😐 «Мы оба делаем вид, что этой встречи не было»"
      }
    ]
  },
  {
    "id": 53,
    "category": "diary_page",
    "prompts": [
      {
        "uz": "{name} kundaligi: «Hech kimga aytma» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Никому не говори» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Men urinmadim demang» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Зато попытка была» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Reja B ishladi» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «План Б сработал» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Tungi 03:12 siri» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Тайна в 03:12 ночи» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Mushuk hammasini ko'rdi» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Кот всё видел» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Ikkinchi marta qilmayman» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Больше так не буду» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Kutilmagan burilish» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Неожиданный поворот» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Yaxshiki kamera o'chiq edi» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Хорошо, камеры нет» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Oxirgi bahonam» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Последнее оправдание» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Sirli kod 777» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Секретный код 777» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Hammasi hazildan boshlandi» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Всё началось с шутки» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Meni Marsdan izlang» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Ищите меня на Марсе» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Xatoni kech angladim» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Поздно дошло» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Qo'shni shubhalanyapti» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «Сосед что-то знает» — какая фраза там?"
      },
      {
        "uz": "{name} kundaligi: «Tarix meni tushunadi» — tagida qaysi jumla?",
        "ru": "В дневнике {name} глава «История меня поймёт» — какая фраза там?"
      }
    ],
    "options": [
      {
        "uz": "📓 «Agar yo'qolsam, eng avval muzlatkichdan qidiring»",
        "ru": "📓 «Если пропаду, первым делом ищите у холодильника»"
      },
      {
        "uz": "📓 «Faqat choy ichmoqchi edim, lekin tarix o'zgardi»",
        "ru": "📓 «Просто хотелось попить чаю, но всё вышло из рук»"
      },
      {
        "uz": "📓 «Yaxshiki hech kim qanday bo'lganini so'ramadi»",
        "ru": "📓 «К счастью, никто не спросил, как это получилось»"
      },
      {
        "uz": "📓 «Aqlim “to'xta” dedi, qiziqishim tugmani bosdi»",
        "ru": "📓 «Разум кричал “стой”, но рука уже нажала кнопку»"
      },
      {
        "uz": "📓 «“Tort” deb yozilgan eshikni yana uch marta itardim»",
        "ru": "📓 «Снова с умным видом толкаю дверь с надписью “на себя”»"
      },
      {
        "uz": "📓 «Buni hatto qitiqlab so'rashsa ham tushuntirolmayman»",
        "ru": "📓 «Объяснять это вслух не буду даже под щекоткой»"
      },
      {
        "uz": "📓 «Hamma shunday rejalangan deb o'yladi — ajoyib!»",
        "ru": "📓 «Кажется, все поверили, что так и задумывалось»"
      },
      {
        "uz": "📓 «Kelasi safar avval albatta qo'llanmani o'qiyman»",
        "ru": "📓 «В следующий раз точно сначала прочитаю инструкцию»"
      },
      {
        "uz": "📓 «Video yo'q ekan, demak bu kun umuman bo'lmagan»",
        "ru": "📓 «Раз нет видео, официально этого дня не было»"
      },
      {
        "uz": "📓 «Har ehtimolga qarshi brauzer tarixini ham o'chirdim»",
        "ru": "📓 «Заодно на всякий случай очищаю историю браузера»"
      },
      {
        "uz": "📓 «Hech afsuslanmayman… lekin ikki narsani yashiraman»",
        "ru": "📓 «Ни о чём не жалею, но пару вещей лучше спрятать»"
      },
      {
        "uz": "📓 «Buni o'qiyotgan odam: iltimos, jimgina yopib qo'y»",
        "ru": "📓 «Кто это читает — тихо закрой и без лишних вопросов»"
      }
    ]
  },
  {
    "id": 54,
    "category": "final_boss",
    "prompts": [
      {
        "uz": "{name} dahshatli final boss — uni qorong'i qasrda yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в тёмном замке?"
      },
      {
        "uz": "{name} dahshatli final boss — uni tungi choyxonada yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в ночной чайхане?"
      },
      {
        "uz": "{name} dahshatli final boss — uni muz saroyida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в ледяном дворце?"
      },
      {
        "uz": "{name} dahshatli final boss — uni vulqon ustida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на краю вулкана?"
      },
      {
        "uz": "{name} dahshatli final boss — uni cheksiz labirintda yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в вечном лабиринте?"
      },
      {
        "uz": "{name} dahshatli final boss — uni osmon ko'prigida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на небесном мосту?"
      },
      {
        "uz": "{name} dahshatli final boss — uni tushlar taxtida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на троне из снов?"
      },
      {
        "uz": "{name} dahshatli final boss — qadimiy soat minorasida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в башне часов?"
      },
      {
        "uz": "{name} dahshatli final boss — uni sehrli bozorda yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на волшебном базаре?"
      },
      {
        "uz": "{name} dahshatli final boss — uni sirli poyezdda yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в тайном поезде?"
      },
      {
        "uz": "{name} dahshatli final boss — uni oy maydonida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на лунной площади?"
      },
      {
        "uz": "{name} dahshatli final boss — uni uchuvchi kemada yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на летучем корабле?"
      },
      {
        "uz": "{name} dahshatli final boss — uni oltin zalda yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в золотом зале?"
      },
      {
        "uz": "{name} dahshatli final boss — uni oynali xonada yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить в зеркальной комнате?"
      },
      {
        "uz": "{name} dahshatli final boss — bulutlar cho'qqisida yengish yo'li?",
        "ru": "{name} — главный босс года. Как победить на вершине облаков?"
      }
    ],
    "options": [
      {
        "uz": "🍵 Issiq choy quyib, charchog'ini chin dildan tinglash",
        "ru": "🍵 Налить тёплого чаю и искренне выслушать про усталость"
      },
      {
        "uz": "🎂 To'satdan «Tug'ilgan kuning bilan!» deb tort uzatish",
        "ru": "🎂 Внезапно запеть «С днём рождения» и вручить торт"
      },
      {
        "uz": "📸 «Kameraga tabassum!» deb umumiy selfiga chaqirish",
        "ru": "📸 Попросить попозировать для общего эпичного селфи"
      },
      {
        "uz": "🔋 Uzoq burchakka yagona zaryadnikni uloqtirib yuborish",
        "ru": "🔋 Бросить в дальний угол единственную зарядку с проводом"
      },
      {
        "uz": "😂 Katta ekranda eski kulgili maktab rasmini ochish",
        "ru": "😂 Показать на большом экране неловкое школьное фото"
      },
      {
        "uz": "🎁 Bo'sh qutini tutib: «Ichida nima bor, top!» deyish",
        "ru": "🎁 Протянуть пустую коробку: «Угадай, что внутри!»"
      },
      {
        "uz": "🤫 «To'xta, senga dahshatli yangilik bor» deb pichirlash",
        "ru": "🤫 Шепнуть: «Стой, у меня есть невероятная новость!»"
      },
      {
        "uz": "👏 «Libosing zo'r ekan, qayerdan olding?» deb maqtash",
        "ru": "👏 Искренне похвалить стиль и спросить, где куплен плащ"
      },
      {
        "uz": "🍕 Eng oxirgi pitsa bo'lagini hurmat bilan uzatish",
        "ru": "🍕 Торжественно уступить самый последний кусок пиццы"
      },
      {
        "uz": "⏸️ Pauza bosib, darhol tushlik tanaffusi e'lon qilish",
        "ru": "⏸️ Нажать паузу и объявить внезапный обеденный перерыв"
      },
      {
        "uz": "🕺 Jang o'rniga kulgili raqs bellashuvini boshlash",
        "ru": "🕺 Вместо боя резко начать нелепый танцевальный баттл"
      },
      {
        "uz": "❓ «Kechqurun nima yeymiz?» degan savolga qotirish",
        "ru": "❓ Задать роковой вопрос: «Ну и что закажем на ужин?»"
      }
    ]
  }
];

function choose4(n: number): number {
  return n < 4 ? 0 : Math.round((n * (n - 1) * (n - 2) * (n - 3)) / 24);
}

/**
 * Total unique cringe question + 4-option combinations across flagship + situational matrix.
 */
export const TOTAL_UNIQUE_QUESTION_COMBINATIONS: number =
  FLAGSHIP_QUESTIONS.length +
  SITUATIONAL_ARCHETYPES.reduce((sum, arch) => sum + arch.prompts.length * choose4(arch.options.length), 0);

function mulberry32(seed: number): () => number {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: readonly T[], rng: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function shuffleFlagshipOptions(q: QuizQuestionItem, rng: () => number): QuizQuestionItem {
  const order = shuffleWithRng([0, 1, 2, 3] as const, rng);
  return {
    ...q,
    optionsUz: [
      q.optionsUz[order[0]!],
      q.optionsUz[order[1]!],
      q.optionsUz[order[2]!],
      q.optionsUz[order[3]!],
    ],
    optionsRu: [
      q.optionsRu[order[0]!],
      q.optionsRu[order[1]!],
      q.optionsRu[order[2]!],
      q.optionsRu[order[3]!],
    ],
  };
}

function buildMatrixQuestion(
  arch: SituationalArchetype,
  promptIdx: number,
  rng: () => number,
): QuizQuestionItem {
  const safePromptIdx = promptIdx % arch.prompts.length;
  const prompt = arch.prompts[safePromptIdx]!;
  const picked = shuffleWithRng(arch.options, rng).slice(0, 4);
  return {
    id: 20000 + arch.id * 100 + safePromptIdx,
    category: arch.category,
    difficulty: prompt.difficulty ?? "medium",
    textUz: prompt.uz,
    textRu: prompt.ru,
    optionsUz: [picked[0]!.uz, picked[1]!.uz, picked[2]!.uz, picked[3]!.uz],
    optionsRu: [picked[0]!.ru, picked[1]!.ru, picked[2]!.ru, picked[3]!.ru],
  };
}

/**
 * Generates a deterministic, pure-cringe, non-repeating deck of questions
 * for any integer deckSeed (0..65535) and count (1..30).
 * Creator and friend always receive the exact same questions & option text for the same seed.
 */
export function generateViralDeck(deckSeed: number, count = 8): QuizQuestionItem[] {
  const safeCount = Math.max(1, Math.min(30, Math.floor(count)));
  const normalizedSeed = ((Math.floor(deckSeed) % 65536) + 65536) % 65536;
  const rng = mulberry32(Math.imul(normalizedSeed + 1, 2654435761) ^ 0x9e3779b9);

  const matrixTarget = Math.min(
    SITUATIONAL_ARCHETYPES.length,
    Math.max(1, Math.round(safeCount * 0.625)),
  );
  const flagshipTarget = Math.min(FLAGSHIP_QUESTIONS.length, Math.max(0, safeCount - matrixTarget));

  const shuffledFlagship = shuffleWithRng(FLAGSHIP_QUESTIONS, rng);
  const pickedFlagship: QuizQuestionItem[] = [];
  const usedCats = new Set<string>();
  const usedFlagshipIds = new Set<number>();
  for (const q of shuffledFlagship) {
    if (pickedFlagship.length >= flagshipTarget) break;
    if (!usedCats.has(q.category)) {
      usedCats.add(q.category);
      usedFlagshipIds.add(q.id);
      pickedFlagship.push(shuffleFlagshipOptions(q, rng));
    }
  }
  for (const q of shuffledFlagship) {
    if (pickedFlagship.length >= flagshipTarget) break;
    if (!usedFlagshipIds.has(q.id)) {
      usedFlagshipIds.add(q.id);
      pickedFlagship.push(shuffleFlagshipOptions(q, rng));
    }
  }

  const archOrder = shuffleWithRng(SITUATIONAL_ARCHETYPES, rng);
  const matrixQuestions: QuizQuestionItem[] = [];
  const usedIds = new Set<number>(pickedFlagship.map((q) => q.id));

  for (let i = 0; i < matrixTarget; i++) {
    const arch = archOrder[i % archOrder.length]!;
    let promptIdx = Math.floor(rng() * arch.prompts.length);
    for (let tries = 0; tries < arch.prompts.length; tries++) {
      const candidateId = 20000 + arch.id * 100 + promptIdx;
      if (!usedIds.has(candidateId)) {
        usedIds.add(candidateId);
        break;
      }
      promptIdx = (promptIdx + 1) % arch.prompts.length;
    }
    matrixQuestions.push(buildMatrixQuestion(arch, promptIdx, rng));
  }

  // Shuffle the entire deck (including Q1!) so every new seed opens with a fresh surprise
  return shuffleWithRng([...pickedFlagship, ...matrixQuestions], rng).slice(0, safeCount);
}

/**
 * Picks a new random 16-bit deckSeed (0..65535) with zero (or minimum possible) overlap
 * against recently viewed question IDs while keeping every seed 100% deterministic.
 */
export function pickFreshDeckSeed(
  recentQuestionIds: ReadonlySet<number>,
  count: number,
  currentSeed: number,
  rng: () => number = Math.random,
): number {
  let bestSeed = (((Math.floor(currentSeed) + 997) % 65536) + 65536) % 65536;
  let bestOverlap = Number.POSITIVE_INFINITY;

  for (let attempt = 0; attempt < 96; attempt++) {
    const candidate = Math.floor(rng() * 65536);
    if (candidate === currentSeed) continue;
    const deck = generateViralDeck(candidate, count);
    let overlap = 0;
    for (const q of deck) {
      if (recentQuestionIds.has(q.id)) overlap += 1;
    }
    if (overlap === 0) return candidate;
    if (overlap < bestOverlap) {
      bestOverlap = overlap;
      bestSeed = candidate;
    }
  }
  return bestSeed;
}

export interface FriendDisplayOption {
  label: string;
  originalIdx: number; // 0..3 preset or 4 custom 5th option
}

/**
 * Builds STRICTLY 4 display options for a friend solving a quiz!
 * If creator entered a custom 5th option, ALWAYS includes it (originalIdx: 4)
 * and the creator's correct answer, replacing 1 deterministic distractor and
 * shuffling the custom option's position (0..3) to prevent spoilers.
 */
export function buildFriendDisplayOptions(
  baseOpts: readonly [string, string, string, string] | readonly string[],
  customFifth: string | undefined,
  correctIdx: number,
  seed: number,
  step: number,
): FriendDisplayOption[] {
  const presets: FriendDisplayOption[] = [0, 1, 2, 3].map((i) => ({
    label: baseOpts[i] ?? "",
    originalIdx: i,
  }));

  const cleanCustom = (customFifth ?? "").trim();
  if (!cleanCustom) {
    return presets;
  }

  const safeCorrect = Number.isInteger(correctIdx) && correctIdx >= 0 && correctIdx <= 4 ? correctIdx : 0;
  const mix = (((Math.floor(seed) * 31 + Math.floor(step) * 17 + 7) % 4) + 4) % 4;
  const dropIdx = mix === safeCorrect ? (mix + 1) % 4 : mix;

  const kept = presets.filter((item) => item.originalIdx !== dropIdx);
  const customItem: FriendDisplayOption = { label: cleanCustom, originalIdx: 4 };

  const insertPos = (((Math.floor(seed) * 13 + Math.floor(step) * 29 + 3) % 4) + 4) % 4;
  kept.splice(insertPos, 0, customItem);
  return kept.slice(0, 4);
}
