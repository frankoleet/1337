import type { Artwork, ArtworkStatus, GalleryFrame } from "@/types/artwork";

export const SITE = {
  name: "Artbufin",
  telegramContact: "https://t.me/artbufin",
  telegramChannel: "https://t.me/mylportfolio",
  telegramHandle: "@artbufin",
  channelHandle: "@mylportfolio",
  defaultSiteUrl: "https://artbufin.vercel.app",
} as const;

export const contact = SITE.telegramContact;
export const channel = SITE.telegramChannel;

function makeDigitalFrame(
  file: string,
  alt: string,
  width = 800,
  height = 800,
): GalleryFrame {
  return { src: `/portfolio/tg-${file}.jpg`, alt, width, height };
}

function makeDigital(
  item: Omit<Artwork, "type" | "frames" | "image" | "featured" | "sortOrder" | "technique"> & {
    technique?: string;
    featured?: boolean;
    sortOrder: number;
  },
): Artwork {
  return {
    ...item,
    type: "digital",
    tone: item.paletteColor,
    image: item.gallery[0].src,
    frames: item.gallery,
    technique: item.technique ?? "Цифровая графика",
    featured: item.featured ?? false,
    sortOrder: item.sortOrder,
  };
}

function makePainting(
  item: Omit<Artwork, "type" | "category" | "frames" | "image" | "currency"> & {
    currency?: "RUB";
  },
): Artwork {
  return {
    ...item,
    type: "painting",
    category: "Живопись",
    tone: item.paletteColor,
    image: item.gallery[0].src,
    frames: item.gallery,
    currency: item.currency ?? "RUB",
  };
}

/**
 * Physical oil paintings on canvas.
 * Order matches the interactive impasto palette:
 * 1. Red — Ветры Востока
 * 2. Golden Ochre — Нас ждут перемены
 * 3. Indigo — Под снос
 * 4. Olive — В мастерской
 * 5. Terracotta — Самарканд
 * 6. Blue-grey — После дождя
 */
export const paintings: Artwork[] = [
  makePainting({
    id: "paint-001",
    slug: "krasnyy-zont",
    title: "Ветры Востока",
    titleLines: ["Ветры", "Востока"],
    description:
      "Портрет с ярким красным зонтом и веером на фоне цветущих ветвей. Спокойная, собранная работа с тонким восточным настроением.",
    gallery: [
      {
        src: "/img/pic5.jpg",
        alt: "Картина «Ветры Востока» в деревянной раме — портрет с красным зонтом и веером",
        width: 806,
        height: 931,
        label: "Полный вид",
      },
      {
        src: "/paintings/details/pic5-detail-1.jpg",
        alt: "Фрагмент картины «Ветры Востока» — портрет на фоне красного зонта",
        width: 455,
        height: 440,
        label: "Портрет",
      },
      {
        src: "/paintings/details/pic5-detail-2.jpg",
        alt: "Фрагмент картины «Ветры Востока» — расписной веер и рука",
        width: 395,
        height: 480,
        label: "Веер",
      },
    ],
    technique: "Холст, масло",
    width: 60,
    height: 70,
    year: 2026,
    price: 25000,
    status: "В наличии",
    paletteColor: "#D83B1D",
    paintSwatch: "/assets/swatches/swatch-red.png",
    sketch: "fan",
    featured: true,
    sortOrder: 1,
  }),
  makePainting({
    id: "paint-002",
    slug: "svet-u-okna",
    title: "Нас ждут перемены",
    titleLines: ["Нас ждут", "перемены"],
    description:
      "Портрет в мягком вечернем свете, с предметами мастерской на переднем плане. Спокойная работа о тишине, ожидании и тепле комнаты.",
    gallery: [
      {
        src: "/img/pic3.jpg",
        alt: "Картина «Нас ждут перемены» в деревянной раме — портрет у светлого окна",
        width: 1339,
        height: 932,
        label: "Полный вид",
      },
      {
        src: "/paintings/details/pic3-detail-1.jpg",
        alt: "Фрагмент картины «Нас ждут перемены» — яблоко, бутылка и баночка с кистями",
        width: 685,
        height: 475,
        label: "Натюрморт",
      },
      {
        src: "/paintings/details/pic3-detail-2.jpg",
        alt: "Фрагмент картины «Нас ждут перемены» — лицо в тёплом свете окна",
        width: 525,
        height: 415,
        label: "Портрет",
      },
    ],
    technique: "Холст, масло",
    width: 80,
    height: 55,
    year: 2026,
    price: 25000,
    status: "В наличии",
    paletteColor: "#CB9444",
    paintSwatch: "/assets/swatches/swatch-ochre.png",
    sketch: "jar",
    featured: true,
    sortOrder: 2,
  }),
  makePainting({
    id: "paint-003",
    slug: "gorodskaya-tishina",
    title: "Под снос",
    titleLines: ["Под", "снос"],
    description:
      "Фигура на фоне холодного городского пространства и светлой стены. Работа звучит сдержанно, почти монохромно, с одной яркой деталью в руке.",
    gallery: [
      {
        src: "/img/pic6.jpg",
        alt: "Картина «Под снос» — фигура с красной каской среди старых стен",
        width: 1235,
        height: 937,
        label: "Полный вид",
      },
      {
        src: "/paintings/details/pic6-detail-1.jpg",
        alt: "Фрагмент картины «Под снос» — фигура с красной каской в руке",
        width: 440,
        height: 645,
        label: "Фигура",
      },
      {
        src: "/paintings/details/pic6-detail-2.jpg",
        alt: "Фрагмент картины «Под снос» — фактура стены и обломков",
        width: 620,
        height: 565,
        label: "Стена",
      },
    ],
    technique: "Холст, масло",
    width: 60,
    height: 80,
    year: 2025,
    price: 35000,
    status: "В наличии",
    paletteColor: "#596584",
    paintSwatch: "/assets/swatches/swatch-indigo.png",
    sketch: "building",
    featured: true,
    sortOrder: 3,
  }),
  makePainting({
    id: "paint-004",
    slug: "pozdniy-svet-v-masterskoy",
    title: "В мастерской",
    singleItalic: true,
    description:
      "Тихая сцена в мастерской, где тёплый свет собирает пространство вокруг стола и рисунков. Работа держится на мягкой паузе и ощущении сосредоточенности.",
    gallery: [
      {
        src: "/img/pic1.jpg",
        alt: "Картина «В мастерской» — художник за столом под тёплым светом лампы",
        width: 688,
        height: 931,
        label: "Полный вид",
      },
      {
        src: "/paintings/details/pic1-detail-1.jpg",
        alt: "Фрагмент картины «В мастерской» — рабочий стол и фигура",
        width: 400,
        height: 415,
        label: "За столом",
      },
      {
        src: "/paintings/details/pic1-detail-2.jpg",
        alt: "Фрагмент картины «В мастерской» — лампа и учебные рисунки на стене",
        width: 318,
        height: 385,
        label: "Лампа",
      },
    ],
    technique: "Холст, масло",
    width: 50,
    height: 70,
    year: 2026,
    price: 35000,
    status: "В наличии",
    paletteColor: "#87865F",
    paintSwatch: "/assets/swatches/swatch-olive.png",
    sketch: "lamp",
    featured: true,
    sortOrder: 4,
  }),
  makePainting({
    id: "paint-005",
    slug: "vnutrenniy-dvor",
    title: "Самарканд",
    singleItalic: true,
    description:
      "Интерьер с высокой аркой, посудой на стенах и небольшой группой людей в глубине. В работе есть ощущение места, куда хочется войти не спеша.",
    gallery: [
      {
        src: "/img/pic2.jpg",
        alt: "Картина «Самарканд» — интерьер с аркой, настенными блюдами и фигурами",
        width: 679,
        height: 935,
        label: "Полный вид",
      },
      {
        src: "/paintings/details/pic2-detail-1.jpg",
        alt: "Фрагмент картины «Самарканд» — керамические блюда, самовар и кувшин",
        width: 345,
        height: 415,
        label: "Посуда",
      },
      {
        src: "/paintings/details/pic2-detail-2.jpg",
        alt: "Фрагмент картины «Самарканд» — группа людей под аркой",
        width: 340,
        height: 380,
        label: "Под аркой",
      },
    ],
    technique: "Холст, масло",
    width: 70,
    height: 90,
    year: 2026,
    price: 35000,
    status: "В наличии",
    paletteColor: "#A85D3E",
    paintSwatch: "/assets/swatches/swatch-terracotta.png",
    sketch: "pitcher",
    featured: true,
    sortOrder: 5,
  }),
  makePainting({
    id: "paint-006",
    slug: "posle-dozhdya",
    title: "После дождя",
    titleLines: ["После", "дождя"],
    description:
      "Городской фрагмент с отражением в мокром асфальте и холодной синей палитрой. В нём много воздуха, движения и тихой вечерней прохлады.",
    gallery: [
      {
        src: "/img/pic4.jpg",
        alt: "Картина «После дождя» — отражение человека с портфелем в мокрой луже",
        width: 702,
        height: 934,
        label: "Полный вид",
      },
      {
        src: "/paintings/details/pic4-detail-1.jpg",
        alt: "Фрагмент картины «После дождя» — отражение с портфелем в воде",
        width: 400,
        height: 465,
        label: "Отражение",
      },
      {
        src: "/paintings/details/pic4-detail-2.jpg",
        alt: "Фрагмент картины «После дождя» — пастозные мазки тающего снега",
        width: 560,
        height: 344,
        label: "Фактура",
      },
    ],
    technique: "Холст, масло",
    width: 45,
    height: 60,
    year: 2025,
    price: 25000,
    status: "В наличии",
    paletteColor: "#58616A",
    paintSwatch: "/assets/swatches/swatch-slate.png",
    sketch: "briefcase",
    featured: true,
    sortOrder: 6,
  }),
];

/**
 * Digital artworks sourced from the artist's Telegram portfolio (https://t.me/mylportfolio)
 * and recent works from https://t.me/pak_ginger_wind.
 * Displayed without decorative frames. Commissions are delivered electronically.
 */
export const digitalArtworks: Artwork[] = [
  makeDigital({
    id: "dig-019",
    slug: "ten-v-rukah",
    title: "Тень в руках",
    titleLines: ["Тень", "в руках"],
    category: "Иллюстрации",
    paletteColor: "#5E6B85",
    sketch: "hand",
    year: 2026,
    featured: true,
    sortOrder: 1,
    telegramPostUrl: "https://t.me/pak_ginger_wind/256",
    description:
      "Светлая фигура держит тёмный полупрозрачный силуэт на фоне бутылок и рукописной надписи «Смерть в алкоголизме». Резкий контраст света и чёрного фона.",
    gallery: [
      {
        src: "/portfolio/pw-256-1.jpg",
        alt: "Светлая фигура с видимыми рёбрами держит тёмный силуэт на чёрном фоне с надписью «Смерть в алкоголизме»",
        width: 2000,
        height: 2000,
      },
    ],
  }),
  makeDigital({
    id: "dig-020",
    slug: "bez-lica",
    title: "Без лица",
    titleLines: ["Без", "лица"],
    category: "Портреты",
    paletteColor: "#737A82",
    sketch: "mask",
    year: 2026,
    featured: true,
    sortOrder: 2,
    telegramPostUrl: "https://t.me/pak_ginger_wind/223",
    description:
      "Безликий светящийся силуэт в темноте с единственным ярким акцентом — тёмной улыбкой, растянутой металлическими расширителями.",
    gallery: [
      {
        src: "/portfolio/pw-223-1.jpg",
        alt: "Безликая белая светящаяся голова на чёрном фоне с красным ртом, растянутым металлическими расширителями",
        width: 1067,
        height: 1280,
      },
    ],
  }),
  makeDigital({
    id: "dig-021",
    slug: "nochnoe-okno",
    title: "Ночное окно",
    titleLines: ["Ночное", "окно"],
    category: "Персонажи",
    paletteColor: "#B8241C",
    sketch: "window",
    year: 2026,
    featured: true,
    sortOrder: 3,
    telegramPostUrl: "https://t.me/pak_ginger_wind/222",
    description:
      "Рыжеволосый персонаж у тёмного окна в окружении обрывков надписей. Насыщенный красный цвет волос собирает на себе весь свет сцены.",
    gallery: [
      {
        src: "/portfolio/pw-222-1.jpg",
        alt: "Рыжеволосый персонаж в коричневой куртке у ночного окна с рукописными надписями",
        width: 1280,
        height: 960,
      },
    ],
  }),
  makeDigital({
    id: "dig-022",
    slug: "na-yazyke",
    title: "На языке",
    titleLines: ["На", "языке"],
    category: "Иллюстрации",
    paletteColor: "#B3429E",
    sketch: "profile",
    year: 2025,
    featured: true,
    sortOrder: 4,
    telegramPostUrl: "https://t.me/pak_ginger_wind/191",
    description:
      "Холодный синий профиль на чёрном фоне и маленькая неоново-розовая фигурка, светящаяся прямо на языке.",
    gallery: [
      {
        src: "/portfolio/pw-191-1.jpg",
        alt: "Профиль синего лица с открытым ртом и светящейся розовой фигуркой на языке",
        width: 1280,
        height: 1280,
      },
    ],
  }),
  makeDigital({
    id: "dig-001",
    slug: "posledniy-luch",
    title: "Последний луч",
    titleLines: ["Последний", "луч"],
    category: "Портреты",
    paletteColor: "#B8422E",
    sketch: "sunset",
    sortOrder: 5,
    telegramPostUrl: "https://t.me/mylportfolio/13",
    description:
      "Солнце почти скрылось за горизонтом, последний свет задержался в прядях волос. На втором кадре — первый линейный набросок портрета.",
    gallery: [
      makeDigitalFrame("13-1", "Рыжеволосая девушка на фоне заката у моря"),
      makeDigitalFrame("13-2", "Линейный набросок девушки с развевающимися волосами"),
    ],
  }),
  makeDigital({
    id: "dig-002",
    slug: "na-glubine",
    title: "На глубине",
    titleLines: ["На", "глубине"],
    category: "Иллюстрации",
    paletteColor: "#2B6478",
    sketch: "jellyfish",
    sortOrder: 6,
    telegramPostUrl: "https://t.me/mylportfolio/35",
    description:
      "Лучи света пробиваются сквозь толщу воды. Вокруг пловца замыкается круг морских обитателей.",
    gallery: [
      makeDigitalFrame("35-1", "Подводная сцена с пловцом, медузами и морскими змеями"),
    ],
  }),
  makeDigital({
    id: "dig-003",
    slug: "daleko-ot-doma",
    title: "Далеко от дома",
    titleLines: ["Далеко", "от дома"],
    category: "Иллюстрации",
    paletteColor: "#B46927",
    sketch: "guitar",
    sortOrder: 7,
    telegramPostUrl: "https://t.me/mylportfolio/36",
    description:
      "Три остановки в пути маленького героя: закат над горами, огни городских улиц и тихая поляна в лесу.",
    gallery: [
      makeDigitalFrame("36-1", "Щенок на вершине горы в закатном свете"),
      makeDigitalFrame("36-2", "Щенок идёт по проводам между домами"),
      makeDigitalFrame("36-3", "Щенок играет на гитаре у дерева в лесу"),
    ],
  }),
  makeDigital({
    id: "dig-004",
    slug: "lunnaya-tishina",
    title: "Лунная тишина",
    titleLines: ["Лунная", "тишина"],
    category: "Персонажи",
    paletteColor: "#6F537B",
    sketch: "moon",
    sortOrder: 8,
    telegramPostUrl: "https://t.me/mylportfolio/32",
    description:
      "Луна за спиной образует ровный круг, в её холодном свете выделяется красный бант.",
    gallery: [
      makeDigitalFrame("32-1", "Персонаж с голубыми волосами на фоне огромной сиреневой луны"),
    ],
  }),
  makeDigital({
    id: "dig-005",
    slug: "po-spirali",
    title: "По спирали",
    category: "Иллюстрации",
    paletteColor: "#1E6B74",
    sketch: "spiral",
    sortOrder: 9,
    telegramPostUrl: "https://t.me/mylportfolio/29",
    description:
      "Вид на стаю дельфинов сверху. С высоты волны собираются в узор, а движение стаи — в спираль.",
    gallery: [
      makeDigitalFrame("29-1", "Дельфины плывут по спирали в бирюзовой воде"),
    ],
  }),
  makeDigital({
    id: "dig-006",
    slug: "kukla",
    title: "Кукла",
    category: "Персонажи",
    paletteColor: "#4C5E78",
    sketch: "doll",
    sortOrder: 10,
    telegramPostUrl: "https://t.me/mylportfolio/27",
    description:
      "В тёмной комнате едва читаются старые обои. Свет падает только на светлые локоны и ткань платья.",
    gallery: [
      makeDigitalFrame("27-1", "Кукла со светлыми кудрями в синем платье с заплаткой"),
    ],
  }),
  makeDigital({
    id: "dig-007",
    slug: "chudesa-vody",
    title: "Чудеса воды",
    category: "Иллюстрации",
    paletteColor: "#6B4D7A",
    sketch: "squid",
    sortOrder: 11,
    telegramPostUrl: "https://t.me/mylportfolio/28",
    description:
      "Изгибы щупалец повторяют движение воды. На синем фоне цвет уходит в фиолетовый и розовый.",
    gallery: [
      makeDigitalFrame("28-1", "Фиолетовый кальмар среди водоворотов"),
    ],
  }),
  makeDigital({
    id: "dig-008",
    slug: "syurpriz",
    title: "Сюрприз",
    category: "Персонажи",
    paletteColor: "#A84A2C",
    sortOrder: 12,
    telegramPostUrl: "https://t.me/mylportfolio/33",
    description: "Коробка с игрушками глазами того, кто только что открыл крышку.",
    gallery: [
      makeDigitalFrame("33-1", "Улыбающийся клоун в разноцветном колпаке среди игрушек"),
    ],
  }),
  makeDigital({
    id: "dig-009",
    slug: "za-gorizont",
    title: "За горизонт",
    category: "Иллюстрации",
    paletteColor: "#3A4982",
    sortOrder: 13,
    telegramPostUrl: "https://t.me/mylportfolio/7",
    description:
      "Один и тот же вид с носа корабля в разное время суток: днём и в сумерках.",
    gallery: [
      makeDigitalFrame("7-3", "Путешественник в соломенной шляпе на носу корабля в сумерках"),
      makeDigitalFrame("7-2", "Тот же корабль в открытом море днём"),
      makeDigitalFrame("7-1", "Путешественник смотрит вдаль, крупный план"),
    ],
  }),
  makeDigital({
    id: "dig-010",
    slug: "ne-otvodi-vzglyad",
    title: "Не отводи взгляд",
    category: "Портреты",
    paletteColor: "#3B5B7C",
    sortOrder: 14,
    telegramPostUrl: "https://t.me/mylportfolio/10",
    description:
      "Тёмные волосы и ладони обрамляют лицо. У портрета два кадра — общий план и крупный акцент на глазах.",
    gallery: [
      makeDigitalFrame("10-1", "Темноволосая девушка обхватила голову ладонями", 640, 800),
      makeDigitalFrame("10-2", "Крупный план лица с большими голубыми глазами", 640, 800),
    ],
  }),
  makeDigital({
    id: "dig-011",
    slug: "sekret",
    title: "Секрет",
    category: "Персонажи",
    paletteColor: "#3E5C80",
    sortOrder: 15,
    telegramPostUrl: "https://t.me/mylportfolio/34",
    description: "Два профиля почти соприкасаются в паузе перед коротким шёпотом.",
    gallery: [
      makeDigitalFrame("34-1", "Светловолосая героиня наклонилась к синему существу", 648, 800),
    ],
  }),
  makeDigital({
    id: "dig-012",
    slug: "ravnovesie",
    title: "Равновесие",
    category: "Персонажи",
    paletteColor: "#6A5A4D",
    sortOrder: 16,
    telegramPostUrl: "https://t.me/mylportfolio/31",
    description:
      "Точка опоры — одна ладонь. Свободная рубашка продолжает движение, хотя фигура уже застыла.",
    gallery: [
      makeDigitalFrame("31-1", "Танцор в шляпе балансирует на одной руке", 591, 800),
    ],
  }),
  makeDigital({
    id: "dig-013",
    slug: "dva-silueta",
    title: "Два силуэта",
    category: "Персонажи",
    paletteColor: "#456B52",
    sortOrder: 17,
    telegramPostUrl: "https://t.me/mylportfolio/15",
    description:
      "Два разных костюма: многоярусная юбка и пышные рукава против плавных линий и высокого воротника.",
    gallery: [
      makeDigitalFrame("15-1", "Эскиз персонажа в зелёном платье с оборками", 533, 800),
      makeDigitalFrame("15-2", "Эскиз персонажа в белом платье с голубым узором", 533, 800),
    ],
  }),
  makeDigital({
    id: "dig-014",
    slug: "otrazhenie",
    title: "Отражение",
    category: "Портреты",
    paletteColor: "#7C2A2A",
    sortOrder: 18,
    telegramPostUrl: "https://t.me/mylportfolio/17",
    description:
      "Второй силуэт повторяет жест героини с опозданием. Две цветовые версии — бордовая и графитовая.",
    gallery: [
      makeDigitalFrame("17-1", "Девушка в чёрном платье и её двойник на бордовом фоне", 533, 800),
      makeDigitalFrame("17-2", "Вариант того же портрета на сером фоне", 533, 800),
    ],
  }),
  makeDigital({
    id: "dig-015",
    slug: "lica",
    title: "Лица",
    category: "Скетчи",
    paletteColor: "#5C5750",
    technique: "Карандаш, бумага",
    sortOrder: 19,
    telegramPostUrl: "https://t.me/mylportfolio/20",
    description:
      "Пять карандашных портретов из скетчбука с разными поворотами головы и характером штриха.",
    gallery: [
      makeDigitalFrame("20-3", "Карандашный портрет с поднятым подбородком", 577, 800),
      makeDigitalFrame("20-1", "Портрет с опущенным взглядом", 577, 800),
      makeDigitalFrame("20-2", "Зарисовка улыбающегося лица", 731, 800),
      makeDigitalFrame("20-4", "Портрет анфас с выразительными глазами", 601, 800),
      makeDigitalFrame("20-5", "Портрет в три четверти с лёгкой штриховкой", 575, 800),
    ],
  }),
  makeDigital({
    id: "dig-016",
    slug: "plitochnaya-stena",
    title: "По ту сторону",
    category: "Портреты",
    paletteColor: "#4A4E69",
    sortOrder: 20,
    telegramPostUrl: "https://t.me/mylportfolio/2",
    description:
      "Холодная плитка и мягкий синий свет. На втором кадре крупно видны блики и тонкие пряди волос.",
    gallery: [
      makeDigitalFrame("2-1", "Темноволосая девушка у лиловой кафельной стены", 800, 532),
      makeDigitalFrame("2-2", "Портрет девушки у кафельной стены крупным планом", 800, 533),
    ],
  }),
  makeDigital({
    id: "dig-017",
    slug: "krugi",
    title: "Круги",
    category: "Иллюстрации",
    paletteColor: "#7A455A",
    sortOrder: 21,
    telegramPostUrl: "https://t.me/mylportfolio/30",
    description:
      "Пустые качели над водой. По расходящимся кругам заметно, что здесь недавно кто-то был.",
    gallery: [
      makeDigitalFrame("30-1", "Качели на красных верёвках над водой", 794, 800),
    ],
  }),
  makeDigital({
    id: "dig-018",
    slug: "ritm",
    title: "Ритм",
    category: "Иллюстрации",
    paletteColor: "#2E6F5E",
    sortOrder: 22,
    telegramPostUrl: "https://t.me/mylportfolio/39",
    description:
      "Ударная установка в свете прожекторов — перед ударом и в самом движении.",
    gallery: [
      makeDigitalFrame("39-1", "Барабаны в сиреневом свете"),
      makeDigitalFrame("39-2", "Барабанные палочки в движении"),
    ],
  }),
];

/** Featured digital slides for quick spotlight */
export const digitalSlides = digitalArtworks.filter((w) => w.featured);

/** Backwards-compatible exports */
export const sunset = digitalArtworks[0];
export const artworks = digitalArtworks;
export const slides = digitalSlides;
export const allArtworks: Artwork[] = [...paintings, ...digitalArtworks];

export function formatDimensions(artwork: Artwork): string | undefined {
  if (artwork.width && artwork.height && artwork.type === "painting") {
    return `${artwork.width} × ${artwork.height} см`;
  }
  return undefined;
}

export function formatPrice(price?: number, currency: "RUB" = "RUB"): string | undefined {
  if (typeof price !== "number") return undefined;
  const formatted = price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return currency === "RUB" ? `${formatted}\u00A0₽` : `${formatted} ${currency}`;
}

export function getStatusDotLabel(status?: ArtworkStatus): string {
  return status ?? "В наличии";
}

export function getArtworkUrl(slug: string, siteOrigin?: string): string {
  const base = (siteOrigin || process.env.NEXT_PUBLIC_SITE_URL || SITE.defaultSiteUrl).replace(/\/$/, "");
  return `${base}/artwork/${encodeURIComponent(slug)}`;
}

/**
 * Generates an HTTPS Telegram link with a pre-filled, editable draft message.
 * Never auto-sends; works across desktop and mobile browsers.
 */
export function buildTelegramOrderUrl(artwork?: Artwork, siteOrigin?: string): string {
  if (!artwork) {
    return SITE.telegramContact;
  }

  const pageUrl = getArtworkUrl(artwork.slug, siteOrigin);
  let text: string;

  if (artwork.type === "painting") {
    const sizePart = formatDimensions(artwork);
    const pricePart = formatPrice(artwork.price, artwork.currency);

    if (artwork.status === "Продано") {
      text = `Здравствуйте! Мне понравилась картина «${artwork.title}». Хотелось бы заказать похожую работу.\n\n${pageUrl}`;
    } else if (artwork.status === "Забронировано") {
      text = `Здравствуйте! Меня заинтересовала картина «${artwork.title}»${sizePart ? `, ${sizePart}` : ""}. Подскажите, доступна ли она или можно ли обсудить похожую работу.\n\n${pageUrl}`;
    } else {
      const details = [
        sizePart ? `, ${sizePart}` : "",
        pricePart ? `, стоимостью ${pricePart}` : "",
      ].join("");
      text = `Здравствуйте! Меня заинтересовала картина «${artwork.title}»${details}. Хотелось бы уточнить условия приобретения и доставки.\n\n${pageUrl}`;
    }
  } else {
    text = `Здравствуйте! Хочу заказать иллюстрацию в стиле этой работы («${artwork.title}»). Подскажите стоимость и сроки выполнения.\n\n${pageUrl}`;
  }

  return `${SITE.telegramContact}?text=${encodeURIComponent(text)}`;
}
