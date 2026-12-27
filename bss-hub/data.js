// Даты проверки гайдов: поле verifiedAt (например, "2026-12" или "декабрь 2026").
// Если оставить "" — подпись «Проверено: месяц год» на сайте не показывается.

// Быстрые ссылки в шапке
const QUICK_LINKS = [
  { title: "📖 BSS Wiki", url: "https://bee-swarm-simulator.fandom.com/wiki/Bee_Swarm_Simulator_Wiki" },
  { title: "🤖 Revolution Macro", url: "https://github.com/nosyliam/revolution-macro/releases" }
];

// Картинки-шпаргалки
const GUIDES = [
  {
    title: "Таблица плантаторов",
    category: "Плантаторы",
    description: "Время роста, вместимость, бонусы нектаров, лучшие поля, дроп и шанс пафшрумов.",
    image: "img/planters.webp",
    verifiedAt: ""
  },
  {
    title: "Воск с плантаторов (Caustic & Swirled)",
    category: "Воск",
    description: "Связки «плантатор + поле» для гарантированного и частого дропа воска (КД ~36 дней).",
    image: "img/wax.webp",
    verifiedAt: ""
  },
  {
    title: "Типы нектаров и поля",
    category: "Нектары",
    description: "Баффы всех 5 нектаров (Refreshing, Comforting, Satisfying, Motivating, Invigorating) и поля.",
    image: "img/nectars.webp",
    verifiedAt: ""
  },
  {
    title: "Любимые угощения пчёл (Favorite Treats)",
    category: "Пчёлы",
    description: "Каким пчёлам какие фрукты/семечки давать для шанса на одарённость (семечки, клубника, ананас, черника).",
    image: "img/favorite-treats.webp",
    verifiedAt: ""
  },
  {
    title: "Маршруты пафшрумов (Puffshroom Path Guide)",
    category: "Пафшрумы",
    description: "Карта переходов пафшрумов между полями (By JillyFesh).",
    image: "img/puffshroom-path.webp",
    verifiedAt: ""
  },
  {
    title: "Таблица пыльцы пафшрумов (1–30 ур.)",
    category: "Пафшрумы",
    description: "Сколько пыльцы (HP) нужно собрать, чтобы сломать гриб 1–30 уровня каждой редкости (Common → Mythic).",
    image: "img/puffshroom-hp.webp",
    verifiedAt: ""
  },
  {
    title: "Настроение пчёл и поля (Bee Moods)",
    category: "Пчёлы",
    description: "Любимые и нелюбимые поля всех пчёл (Common, Rare, Epic, Legendary, Mythic, Event).",
    image: "img/bee-moods.webp",
    verifiedAt: ""
  },
  {
    title: "Калькулятор прокачки пчёл (Bee Bond)",
    category: "Пчёлы",
    description: "Сколько бонда и мёда нужно на прокачку до 2–25 уровня (обычно, с Moon Amulet, Puppy Bee и с обоими).",
    image: "img/bee-bond.webp",
    verifiedAt: ""
  }
];

// Ульи по цветам пыльцы (Синий, Красный, Белый)
const HIVES = [
  {
    id: "blue",
    label: "🔵 Синий улей",
    title: "Синий улей (Blue Hive)",
    verifiedAt: "",
    image: "img/hive-blue.webp",
    bees: [
      "<strong>16 Buoyant Bee (Баянтов)</strong> — шары",
      "<strong>12 Diamond Bee (Даймондов)</strong> — дюп мёда с шаров",
      "<strong>7 Tadpole Bee (Тадполов)</strong> — бейби лав, блю буст токен, жабы и пузыри, забитие шаров, набитие Bubble Bloat, Pop Star и Tide Blessing",
      "<strong>3 Music Bee (Музыки)</strong> — фокус, мьюзик, линк токены",
      "<strong>1 Exhausted Bee (Эксхаустед)</strong> — капасити на полях с большим содержанием белых цветков (НУЖНА ТОЛЬКО С СИНХРОНИЗАЦИЕЙ ТАДПОЛ АЛЬТА)",
      "<strong>1 Bucko Bee (Бако)</strong> — капасити на синих полях",
      "<strong>1 Bubble Bee (Бабл)</strong> — бафф пузырей",
      "<strong>1 Stubborn Bee (Стаборн)</strong> — больше жизнь токенов (можно убрать, если сервер совсем не лагает)",
      "<strong>1 Cool Bee (Кул)</strong> — бафф к Blue Pollen",
      "<strong>1 Bumble Bee (Бамбл)</strong> — капасити",
      "<strong>1 Gummy Bee (Гамми)</strong> — +5% дюп мёда (Honey Per Pollen) (можете заменить на даймонда и проверить изменения)",
      "<strong>1 Festive Bee (Фестив)</strong> — быстрее конверт в улей",
      "<strong>1 Puppy Bee (Собака пчела)</strong> — рога (фокус токен, 0–1.1x капасити)",
      "<strong>1 Bear Bee (Беар би)</strong> — Bear Morph (2x поллен)",
      "<strong>1 Windy Bee (Винди би)</strong> — (добавьте вместо даймонда, если вы на Natro Macro) лут токенов, лопание пузырей"
    ],
    beeNotes: [
      "<strong>Фокус и мутации:</strong> если фокус токен нестабилен и часто дропается — добавьте <strong>Looker Bee</strong> (также накиньте на Music Bee мутацию <strong>4–5 Movespeed</strong>).",
      "<strong>Забитие пыльцы в шарах:</strong> шары должны почти полностью заполняться (<strong>на 75%+</strong>) за 1 действие Pop Star. Если шары плохо забиваются — добавьте <strong>Tabby Bee</strong>; если ничего не изменилось — добавьте <strong>Commander</strong> и/или <strong>Looker Bee</strong>. Если забива слишком много — убирайте <strong>Cool Bee</strong>."
    ],
    beequips: [
      "<strong>2x Elf Cap</strong> — Honey At Hive, Convert Rate, Convert Rate (на пчелу)",
      "<strong>2x Pinecone</strong> — Pine Tree Capacity, Pine Tree Pollen, Ability Rate (на пчелу)",
      "<strong>1x Bead Lizard</strong> — Token Link, Bubble Gather (ради дейли топа)",
      "<strong>1x Reindeer Antlers</strong> — Capacity, Focus",
      "<strong>1x Camphor Lip Balm</strong> — Bubble Pollen",
      "<strong>1x Festive Wreath</strong> — Honey At Hive, Festive Mark",
      "<strong>1x Charm Bracelet</strong> — Honey At Hive, Convert Rate (на пчелу); <strong>ПРИ ВОЗМОЖНОСТИ:</strong> Convert Rate, Melody",
      "<strong>1x Autumn Sunhat</strong> — White Field Capacity, Convert Rate (на пчелу)",
      "<strong>1x Snow Tiara</strong> — Blue Field Capacity, White Field Capacity, Convert Rate (на пчелу)",
      "<strong>1x Candy Ring</strong> — Honey At Hive, Convert Rate (на пчелу)"
    ],
    extraBeequipsTitle: "При 12+ слотах",
    extraBeequips: [
      "<strong>1x Whistle</strong> — Скорость, Bee Movespeed (<strong>на Commander</strong>)",
      "<strong>1x Toy Drum</strong> — Скорость, Bee Ability Pollen (<strong>4+ онли</strong>) (<strong>на Bucko</strong>, шишку ставим на Bumble)",
      "<strong>1x Beret</strong> — Blue Field Capacity (<strong>2+ онли</strong>), Capacity, Convert Rate (на пчелу) (<strong>на Diamond</strong>)"
    ],
    amulets: [
      {
        name: "SSA (Supreme Star)",
        stats: [
          "+70% Blue Pollen",
          "+20% Pollen",
          "+7% Critical Chance",
          "x1.25 Convert Rate",
          "+7% Bee Ability Rate",
          "★ Pop + Guiding = Pop + Shower > Pop"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+50% Critical Power",
          "+3% Critical Chance",
          "+5% Pollen",
          "+30% Blue Pollen",
          "+30% Red Pollen"
        ]
      },
      {
        name: "Stick Bug",
        stats: [
          "+300,000 Capacity",
          "x1.25 Convert Rate",
          "+1 Bee Attack",
          "+2 Blue Bee Attack",
          "+30% Blue Pollen",
          "+30% Blue Bomb Pollen"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+250,000 Capacity",
          "+10% Bond From Treats",
          "+8% Honey Per Pollen"
        ]
      },
      {
        name: "Shell Amulet",
        stats: [
          "+15% Goo",
          "+25 Convert Amount",
          "+5% Pollen",
          "Остальное не имеет значения"
        ]
      },
      {
        name: "Cog Amulet",
        stats: [
          "+250,000 Capacity",
          "+15% Bee Attack",
          "+30% Blue Pollen",
          "+30% Bubble Pollen",
          "+10% Ability Token Lifespan",
          "+5% Instant Blue Conversion"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "+100% Blue Flower Field Pollen",
          "+100% Bamboo Field Pollen"
        ]
      }
    ],
    mutations: [
      "<strong>Bear Bee</strong> — обязательно выбиваем <strong>Bee Ability Rate (BAR)</strong>",
      "<strong>Diamond Bee</strong> — <strong>ВСЕГДА % Convert Amount</strong> (обязательно процентный!)",
      "<strong>Остальные пчёлы</strong> — <strong>Ability Rate / Movespeed → Convert Amount → любая другая</strong>"
    ]
  },
  {
    id: "red",
    label: "🔴 Красный улей",
    title: "Красный улей (Red Hive)",
    verifiedAt: "",
    image: "img/hive-red.webp",
    bees: [
      "<strong>10 Precise Bee</strong> — марки, супер криты, мейн фарм от них",
      "<strong>10–11 Spicy Bee</strong> — огонь",
      "<strong>10 Vector Bee</strong> — марки, марк сёрдж",
      "<strong>0–2 Tadpole Bee</strong> — бейби лав, плюсом блю буст и жабки как приятный бонус",
      "<strong>2–4 Baby Bee</strong> — бейби лав",
      "<strong>1 Music Bee</strong> — токен линк, фокус, мелодия, хайв бонус",
      "<strong>2–3 Carpenter Bee</strong> — марки",
      "<strong>1 Shy Bee</strong> — хайв бонус, Paper Angel",
      "<strong>1 Riley Bee</strong> — Toy Drum, ред буст, капасити",
      "<strong>0–1 Brave Bee</strong> — Toy Drum, атака для Precise и Digital",
      "<strong>0–1 Hasty Bee</strong> — скорость, Paperclip",
      "<strong>1 Rad Bee</strong> — хайв бонус, ред буст + Bead Lizard с токен линком",
      "<strong>1 Shocked Bee</strong> — хаста, токен линк, Kazoo",
      "<strong>0–1 Buoyant Bee</strong> — капасити, Kazoo",
      "<strong>1 Stubborn Bee</strong> — хайв бонус, марка, бальзам",
      "<strong>1 Crimson Bee</strong> — Red Instant Conversion (HB), Red Bomb Sync, Melody",
      "<strong>1 Photon Bee</strong> — скорость, инстант, Paper Angel",
      "<strong>1 Tabby Bee</strong> — Crit Power, полезная абилка",
      "<strong>1 Bear Bee</strong> — морф (можно поставить антенны вместо варежки, но если у них плохие статы — лучше не надо)",
      "<strong>1 Digital Bee</strong> — смайлик, дюп абилок",
      "<strong>1 Basic Bee</strong> — хайв бонус, + очки"
    ],
    beeNotes: [
      "<strong>Tadpole или Baby Bee?</strong> Baby даёт больше Baby Love токенов (больше суммарного поллена) и на неё можно надеть варежки с Red Pollen (дешевле пуансеттий). Tadpole даёт Blue Boost (помогает набить Scorching) и жаб (помогает набить X-Flame). Выбор между полленом и набивом пассивок.",
      "<strong>Carpenter или Spicy Bee?</strong> На практике 10 Vector + 2 Carpenter без ханимарок хватает, поэтому лучше доп. Spicy. Если есть ханимарки — лучше использовать другую композицию хайва.",
      "<strong>Brave или Hasty Bee?</strong> Hasty ставить только если нужна доп. скорость и есть Paperclip с Token Link. Иначе ставим Brave с Toy Drum.",
      "<strong>Shocked или Buoyant Bee?</strong> Меняя Shocked на Buoyant, получаешь лишнее капасити, но теряешь Haste и Token Link. Shocked лучше при активном сборе петалов, для неопытного игрока Buoyant может быть даже лучше."
    ],
    beequips: [
      "<strong>1–2x Toy Drums</strong> — Bee Ability Pollen, Haste",
      "<strong>0–2x Poinsettias</strong> — Red Pollen, Bee Gather Pollen",
      "<strong>1x Bead Lizard</strong> — Token Link",
      "<strong>1x Pink Shades</strong> — <strong>Super Crit Power</strong> в приоритете, Super Crit Chance, Focus (1 SCC > 5.5± SCP)",
      "<strong>1x Kazoo</strong> — Melody, Crit Power, Super Crit Power",
      "<strong>1x Sweatband</strong> — Red Gather Amount, Red Pollen",
      "<strong>1x Camphor Lip Balm</strong> — x Pepper Patch Pollen",
      "<strong>2x Paper Angel</strong> — Bee Ability Pollen, Token Link",
      "<strong>0–1x Paperclip</strong> — <strong>Token Link</strong>, Token Lifespan",
      "<strong>1x Toy Horn</strong> — Melody, Bee Ability Pollen",
      "<strong>0–3x Single Mittens</strong> — Red Pollen HB (стоят дешевле, чем Poinsettias)",
      "<strong>0–1x Peppermint Antennas</strong> — AR + BAR HB (если плохие статы, лучше поставить другой квип)"
    ],
    mutationsIntro: "Вместо MS/BAR ставьте <strong>Attack %</strong> на всех пчёл. Также можно оставить Crit Chance на Precise и Instant Convert на Spicy, но высокая атака в % всегда будет лучше.",
    mutations: [
      "<strong>Gather в %</strong> на Digital Bee",
      "<strong>BAR (Bee Ability Rate)</strong> на Bear Bee и Tabby Bee",
      "<strong>MS (Movespeed)</strong> на обычных пчёл (легко и дёшево выбить через Royal Jelly)",
      "На мификов в приоритете выбить <strong>MS на Precise Bee</strong>, потом на <strong>Vector Bee</strong>. На <strong>Spicy Bee</strong> можно просто выбить <strong>Attack %</strong>."
    ],
    amulets: [
      {
        name: "SSA (Supreme Star)",
        stats: [
          "x2.5 Capacity",
          "+70% Red Pollen",
          "+20% Pollen",
          "+7% Critical Chance",
          "+12% Instant Conversion",
          "+70% Bee Gather Amount (желательно Digital с 500 White Drives)",
          "★ Scorching Star + Star Saw"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+Convert Rate",
          "+5% Pollen",
          "+3% Critical Chance",
          "+50% Critical Power",
          "+30% Red Pollen",
          "+Blue Pollen"
        ]
      },
      {
        name: "Cog Amulet",
        stats: [
          "+250,000 Capacity",
          "+15% Bee Attack",
          "+30% Red Pollen",
          "+20% Event Bee Pollen > Bee Gather Pollen",
          "+25% Super Crit Power",
          "+5% Red Instant Conversion"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+10% Bond From Treats",
          "+8% Honey Per Pollen"
        ]
      },
      {
        name: "Stick Bug",
        stats: [
          "+300,000 Capacity",
          "+1 Bee Attack",
          "+2 Red Bee Attack",
          "+30% Red Pollen",
          "+10% Bee Attack"
        ]
      },
      {
        name: "Shell Amulet",
        stats: [
          "+10% Goo Conversion",
          "+5% Pollen",
          "Остальное не имеет значения"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "+100% Strawberry Field Pollen",
          "+100% Mushroom Field Pollen"
        ]
      }
    ]
  },
  {
    id: "white",
    label: "⚪ Белый улей",
    title: "Белый улей (White Hive)",
    verifiedAt: "",
    image: "img/hive-white.webp",
    bees: [
      "<strong>19 Vector Bee</strong> — марки, трианглы, сбор хоней токенов с Gummy Star",
      "<strong>8 Precise Bee</strong> — супер крит, марки",
      "<strong>3 Tadpole Bee</strong> — бейби лав",
      "<strong>1 Baby Bee</strong> — бейби лав, больше токенов с Gummy Star",
      "<strong>1 Lion Bee</strong> — Gifted Bee Pollen",
      "<strong>1 Carpenter Bee</strong> — марки, больше токенов с Gummy Star",
      "<strong>1 Music Bee</strong> — токен линк, фокус, музыка",
      "<strong>1 Honey Bee</strong> — HFT (Honey From Tokens)",
      "<strong>1 Shocked Bee</strong> — скорость, токен линк, White Pollen",
      "<strong>1 Commander Bee</strong> — Crit Chance, скорость (биквип)",
      "<strong>1 Demo Bee</strong> — Movespeed, больше токенов с Gummy Star",
      "<strong>1 Hasty Bee</strong> — скорость",
      "<strong>1 Stubborn Bee</strong> — Token Ability Lifespan",
      "<strong>1 Looker Bee</strong> — Crit Power, фокус",
      "<strong>1 Brave Bee</strong> — скорость (биквип)",
      "<strong>1 Digital Bee</strong> — смайлик, дюп токены",
      "<strong>1 Photon Bee</strong> — токен линк, хасти, инстант",
      "<strong>1 Tabby Bee</strong> — Crit Power, табби+",
      "<strong>1 Bear Bee</strong> — Bear Morph",
      "<strong>1 Gummy Bee</strong> — HPP (Honey Per Pollen), быстрее набивается Gummy Star",
      "<strong>1 Windy Bee</strong> — торнадо, вайт буст",
      "<strong>1 Puppy Bee</strong> — Puppy Love, больше токенов с Gummy Star",
      "<strong>1 Basic Bee</strong> — 1.2x поллен"
    ],
    beequips: [
      "<strong>2x Toy Drums</strong> — Bee Ability Pollen (желательно 4+)",
      "<strong>1x Toy Horn</strong> — Bee Ability Pollen (желательно 2+)",
      "<strong>2x Smiley Stickers</strong> — Honey Mark обязательно, Mark Duration",
      "<strong>1x Pink Shades</strong> — Super Crit Power, Super Crit Chance (1 Super Crit Chance = 4.5 Super Crit Power)",
      "<strong>1x Whistle</strong> — Super Crit Power (желательно 4+), Melody",
      "<strong>1x Kazoo</strong> — Crit Power, Super Crit Power",
      "<strong>1x Sweatband</strong> — White Gather Amount (желательно 25+), 1–2% White Pollen (White Pollen не важен)",
      "<strong>1x Paperclip</strong> — Bee Ability Pollen (желательно 2+), Token Link, Token Lifespan",
      "<strong>1x Paper Angel</strong> — Bee Ability Pollen 2+, Token Link",
      "<strong>1x Charm Bracelet</strong> — Melody обязательно"
    ],
    extraBeequipsTitle: "Доп. биквипы (если позволяют слоты)",
    extraBeequips: [
      "<strong>1x Paperclip</strong> — Bee Ability Pollen (желательно 2+), Token Link, Token Lifespan",
      "<strong>1x Candy Ring</strong> — Honey Per Goo"
    ],
    amulets: [
      {
        name: "SSA (Supreme Star)",
        stats: [
          "x2.5 Capacity",
          "+70% Bee Gather Pollen",
          "+70% White Pollen",
          "+7% Critical Chance",
          "+20% Pollen",
          "+7% Bee Ability Rate",
          "★ Star Saw + Gummy Star"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+110% Convert Rate",
          "+50% Critical Power",
          "+3% Critical Chance",
          "+3 Player Movespeed",
          "+30% White Pollen",
          "Другое не имеет значения"
        ]
      },
      {
        name: "Stick Bug",
        stats: [
          "+225,000 Capacity",
          "x1.25 Convert Rate",
          "+1 Bee Attack",
          "+2 Red Bee Attack",
          "+30% White Pollen",
          "+100% Honey From Tokens"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+250,000 Capacity",
          "+50% White Pollen",
          "+5% Pollen"
        ]
      },
      {
        name: "Shell Amulet",
        stats: [
          "+15% Goo",
          "+50% Honey From Tokens",
          "+10% Goo Conversion",
          "+30% Spider Pollen",
          "Другое не имеет значения"
        ]
      },
      {
        name: "Cog Amulet",
        stats: [
          "+250,000 Capacity",
          "+15% Bee Attack",
          "+30% White Pollen",
          "+20% Mark Ability Pollen",
          "+75% Honey From Tokens",
          "+5% Instant White Conversion"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "Другое не имеет значения"
        ]
      }
    ]
  }
];



// === Объединённый гайд прогрессии: от новичка (0 пчёл) до синего мид/лейт-гейма ===
const PROGRESSION_GUIDE = {
  verifiedAt: "",
  whyBlue: [
    "<strong>Разноплан больше не нужен:</strong> раньше в нём сидели до SSA и 30 квестов Spirit Bear, но сейчас квесты не в приоритете — для Diamond Egg хватает Black Bear, а первые 10–20 квестов Spirit Bear спокойно закрываются и в синем.",
    "<strong>Универсальный старт:</strong> <strong>Frosty</strong> и <strong>Ninja Bee</strong> дают сразу Blue Bomb+, Blue Boost и Haste — в красной и белой таких универсальных стартовых пчёл нет.",
    "<strong>Макрос и ресурсы в плюс:</strong> синий улей идеально фармит с макроса без постоянной траты дорогих расходников, позволяя быстро копить мёд и ресурсы (в красной/белой без активных бустов фарма почти нет).",
    "<strong>Простой фарм от конверта:</strong> синяя пыльца наименее требовательна к статам на ранних этапах."
  ],
  gearOrder: "Bubble Mask → Honey Belt → Diamond Mask → Cobalt Guard → Petal Belt → Crimson Guard → Coconut Canister → Coconut Clogs → Tide Popper → Hydroponic Planter",
  gearNotes: [
    "<strong>До 25-й зоны:</strong> покупай полный сет с Mountain Top и лучшие наплечники из синего/красного магазинов, затем иди строго по цепочке выше.",
    "<strong>Плантаторы Tacky и Pesticide:</strong> покупай при первой возможности — они обязательны для поддержания нектаров.",
    "<strong>Нюанс по маскам:</strong> если ресурсов хватает сразу на <strong>Diamond Mask</strong> — бери её первой, а потом докупай Bubble Mask. Если уже купил Honey или Fire Mask — копи на Bubble Mask и всё равно переходи в синюю."
  ],
  petalsAndTranslators: [
    "<strong>1-й лепесток (Spirit Petal):</strong> обязательно тратим на <strong>Petal Belt</strong> (после Diamond Mask).",
    "<strong>2-й лепесток:</strong> донатим в Wind Shrine для выбивания <strong>Windy Bee</strong>.",
    "<strong>Совет по Favor:</strong> периодически убивай Wild Windy Bee и донать <strong>Cloud Vials</strong> в храм заранее — благосклонность (Favor) копится даже <strong>до</strong> доната лепестка, так Windy выпадет намного быстрее.",
    "<strong>Переводчики (Translators):</strong> 1-й отдаём <strong>Bucko Bee</strong>, 2-й — <strong>Stick Bug</strong>."
  ],
  quests: [
    "<strong>Panda Bear и Mother Bear</strong> — делаем <strong>обязательно</strong> (дают 2 Star Eggs).",
    "<strong>Black Bear</strong> — делаем до получения <strong>Diamond Egg</strong>.",
    "<strong>Science Bear</strong> — активно делаем; если попались тяжёлые квесты на красные бусты, можно временно поставить пару красных пчёл и потом вернуть обратно.",
    "<strong>Polar Bear</strong> — чем больше вилок (Polar Power), тем лучше. <strong>Лимита нет</strong>, фарми постоянно.",
    "<strong>Dapper Bear</strong> — обязателен ради слотов под биквипы (на более позднем этапе без них не обойтись).",
    "<strong>Spirit Bear</strong> — делаем минимум до <strong>двух лепестков</strong>.",
    "<strong>Onett</strong> — можно пропустить, его квесты занимают слишком много времени."
  ],
  nectars: [
    "<strong>Набор плантаторов:</strong> минимум 3 плантатора — <strong>Pesticide, Tacky, Blue Clay</strong> (плюс <strong>Red Clay</strong> для всех 5 нектаров).",
    "<strong>Минимум:</strong> держи хотя бы <strong>3 полных нектара</strong> (если не стоишь на макросе 24/7 — можно 3–4, в идеале 5). Бафф от нектаров колоссальный на любом этапе.",
    "<strong>Приоритет нектаров:</strong> <strong>Comforting → Motivating / Satisfying → Refreshing → Invigorating</strong>."
  ],
  giftedBasic: [
    "<strong>Главная ошибка новичков:</strong> никогда не трать семечки (Sunflower Seeds) и тем более Star Treat на одарение Basic Bee!",
    "<strong>Правильный способ:</strong> выбиваем через <strong>Basic Eggs</strong> (шанс <strong>1 к 287</strong>, в среднем нужно около <strong>5B мёда</strong>).",
    "<strong>Как крутить:</strong> кидаешь Basic Egg в слот → если выпал обычный Basic, заменяешь его Royal Jelly → снова кидаешь Basic Egg (в макросе есть функция авто-выбивания Basic Bee)."
  ],
  starEggs: [
    "<strong>Золотое правило:</strong> вообще <strong>не трать Star Eggs</strong> (с Mother и Panda Bear) и <strong>Diamond Eggs</strong> на раннем этапе!",
    "<strong>Подготовка:</strong> когда 5–10B мёда перестанут быть проблемой, скупай Royal Jelly и крути с настройкой <strong>Until Gifted</strong> — выбивай нужные одарённые типы, а <strong>каждую выпавшую одарённую легендарку</strong> (даже ненужную) сохраняй по 1 виду.",
    "<strong>Как вытащить 2 одарённых мифика под SSA:</strong> когда соберёшь все одарённые легендарки, накопи мёда и временно выбей в улей <strong>ВСЕ виды одарённых пчёл от Basic до Legendary включительно</strong>. Они обязаны <strong>одновременно стоять в улье</strong> в момент использования яиц.",
    "<strong>Использование:</strong> кидай оба Star Eggs в лишние слоты (<strong>НЕ поверх единственного одарённого вида</strong>, иначе выпадет она же!) → получишь 2 новых одарённых мифика для SSA, после чего сразу возвращаешь обычный улей."
  ],
  eventBees: [
    "<strong>Покупка (если сразу идёшь в синюю):</strong> <strong>Tabby → Cobalt → Festive</strong> (Gummy, Vicious и Bear Bee — при первой возможности; Crimson можно не покупать, если уже в синей на 35–40+ слотах).",
    "<strong>Покупка (если хочешь ускорить ранние квесты):</strong> <strong>Cobalt → Crimson → Tabby → Festive → Gummy → Puppy</strong> (Cobalt + Crimson ускоряют квесты, а Tabby всё равно купится раньше первой Star Treat; Crimson убираем после 10 квестов Spirit Bear).",
    "<strong>Порядок одарения:</strong> <strong>Tabby → Bear → Cobalt* → Festive → Gummy → Vicious → Puppy → Windy</strong>.",
    "<strong>*Про Cobalt Bee:</strong> его +15% Blue Instant Conversion сильнее 1.2x Convert Rate до SSA и спасает от забития рюкзака; если забития нет, можно одарить Festive раньше. После получения SSA Кобальта обычно убирают.",
    "<strong>ВАЖНО про Photon Bee:</strong> если уже купил, но не одарил — <strong>убирай</strong>. Если уже одарил — оставь до получения SSA."
  ],

  // Вкладка 2: Ульи 0–45 пчёл (до SSA)
  stage0to35: [
    "<strong>Не сливай все Royal Jelly в улей:</strong> на 0–35 пчёлах RJ критически нужны для крафтов — погоня за «идеальным» ульем сильно затормозит прогресс.",
    "<strong>Основа фарма — бомбы и баланс токенов:</strong> держи баланс Red/Blue Boost, любых бомб, Focus (если стакаются до 6–7x+ — уже хорошо), Baby Love, Haste и Token Link.",
    "<strong>Лучшие пчёлы этапа:</strong> <strong>Frosty, Shy, Music, Ninja, Baby</strong> (дают по несколько полезных токенов или x2 пыльцы от Baby Love). Обычные пчёлы вроде Bumble, Riley, Looker тоже полезны на старте.",
    "<strong>Одарённые пчёлы:</strong> оставляй по <strong>1 виду любой одарённой пчелы</strong> ради хайв-бонуса, а дубли без полезных токенов убирай."
  ],
  stage35to45: [
    "<strong>После Bubble Mask — обязательный переход в синюю:</strong> строй улей вокруг <strong>4 Music Bee</strong>, <strong>4 Baby Bee</strong>, минимум <strong>6+ Frosty</strong> (под Blue Boost) и <strong>3+ Ninja</strong> (под Haste) + нужные одарённые.",
    "<strong>Нет нужной одарённой?</strong> Пока не выбил нужную редкую/эпик/легу (например, Gifted Commander) — просто ставь на её место любую полезную синюю пчелу.",
    "<strong>Только в одарённом виде:</strong> пчёлы со звёздочкой на схемах нужны именно одарёнными (исключение — ивентовые, а также Looker и Commander, которые нужны ради Focus на любом этапе).",
    "<strong>Про «Ниндзя-мету» и 40+ слотов:</strong> гнаться за чистой Ниндзя-метой не обязательно — микс Frosty + Ninja отлично держит баланс бустов/бомб/хаста. На <strong>40+ слотах</strong> можно перейти на вариант с <strong>5 Diamond Bee + Ninja</strong> (правая схема).",
    "<strong>Hasty и Exhausted:</strong> Hasty полезна на макросе ради скорости (можно убрать, если нужно больше забива); Exhausted даёт немного капасити и Token Link — заменить её на синюю пчелу не будет ошибкой."
  ],
  earlyMythics: [
    "<strong>Buoyant и Tadpole:</strong> всегда в приоритете — ставь их вместо Frosty / Ninja (условно <em>Buoyant ≈ Ninja</em>, <em>Tadpole ≈ Frosty / Gifted Diamond</em>).",
    "<strong>Fuzzy Bee:</strong> оставляй <strong>1 штуку</strong> (одарённую или обычную) в любом случае и постарайся одарить.",
    "<strong>Vector / Spicy / Precise:</strong> на 35–40 пчёлах их лучше убирать (понадобятся позже только для SSA; 1–2 неодарённых Precise можно временно подержать под квесты, но на макросе лучше убрать).",
    "<strong>Исключение для Star Eggs:</strong> если выпал ненужный <em>одарённый</em> мифик, держи его до использования 2 Star Eggs, чтобы не словить дубль."
  ],
  earlyAmulets: [
    {
      name: "Moon Amulet",
      stats: [
        "Скипай до 250,000 Capacity",
        "1. Honey Per Pollen",
        "2. White Pollen / Bond From Treats"
      ]
    },
    {
      name: "Ant Amulet",
      stats: [
        "1. Convert Rate",
        "2. Crit Chance",
        "3. Crit Power",
        "4. Pollen / Bee Attack",
        "5. Blue Pollen + White/Red"
      ]
    },
    {
      name: "King Beetle",
      stats: [
        "Чем больше Convert Rate — тем лучше",
        "Бонусы на синие поля — всегда плюс"
      ]
    },
    {
      name: "Star Amulet (до SSA)",
      stats: [
        "Blue Pollen или обычный Pollen",
        "Много не крути: 1–2 ролла для нормальных статов",
        "Не сливай мёд до Supreme Star Amulet"
      ]
    },
    {
      name: "Stick Bug",
      stats: [
        "Blue Pollen",
        "Bomb Pollen / синие бомбы"
      ]
    }
  ],
  earlyBeequips: [
    "<strong>Pinecones (2 шт.)</strong> — Pine Tree Capacity и Pollen (лучший ранний биквип).",
    "<strong>Candy Ring</strong> — Honey At Hive (нужен 14-й ур. пчелы, ставь на Diamond Bee).",
    "<strong>Elf Caps (2 шт.)</strong> — Honey At Hive.",
    "<strong>Snow Tiara</strong> — Blue Field Capacity, White Field Capacity.",
    "<strong>Kazoo / Toy Horn</strong> — мелодия.",
    "<strong>Icicles</strong> — Blue Bomb Pollen.",
    "<strong>Beesmas Top</strong> — Crit Power.",
    "<strong>Reindeer Antlers (на Puppy Bee):</strong> если держишь Псину — антенны <strong>обязательны</strong>, без них она бесполезна. Не зацикливайся на идеальных биквипах в самом начале, но постепенно открывай слоты квестами Dapper Bear."
  ],
  earlySchemas: [
    {
      img: "img/prog-good-vs-bad.webp",
      title: "0–35 пчёл: хороший vs плохой улей",
      sub: "Баланс бомб, бустов, Focus, Music и Baby против случайного набора"
    },
    {
      img: "img/prog-35-45.webp",
      title: "35–45 пчёл (после Bubble Mask)",
      sub: "Переходный синий улей: 4 Music, 4 Baby, Frosty + Ninja"
    },
    {
      img: "img/prog-starter-frosty-40.webp",
      title: "Стартовый Frosty vs 40+ слотов (5 Diamond + Ninja)",
      sub: "Слева база на Frosty, справа вариант от 40 слотов"
    },
    {
      img: "img/prog-45-ssa.webp",
      title: "45 пчёл (перед получением SSA)",
      sub: "Финальная сборка перед открытием Supreme Star Amulet"
    }
  ],

  // Вкладка 3: Мид-гейм и Лейт-гейм (SSA → Diamond-мета)
  midGameIntro: "Как только получил SSA и появилась возможность роллить синих мификов — перестраивайся в мид-гейм синий улей (~15 ур.). К этому моменту найди любые <strong>Reindeer Antlers</strong> на Puppy Bee (500 тикетов) и по возможности выбей <strong>Windy Bee</strong> (пока её нет — ставь дополнительного Buoyant; можно оставить Gifted Vicious).",
  midGameBees: [
    "<strong>18 Buoyant Bee</strong> — шарики, синие бомбы",
    "<strong>10 Tadpole Bee</strong> — Baby Love, пузыри, Blue Boost",
    "<strong>4 Music Bee</strong> — Focus, Melody, Token Link",
    "<strong>1 Basic Bee</strong> — 1.2x Pollen",
    "<strong>1 Stubborn Bee</strong> — Token Lifespan",
    "<strong>1 Looker Bee</strong> — Focus, Crit Power",
    "<strong>1 Cool Bee</strong> — больше Blue Pollen",
    "<strong>1 Bumble Bee</strong> — Capacity, Blue Bomb",
    "<strong>1 Commander Bee</strong> — Focus, Crit Chance",
    "<strong>1 Frosty Bee</strong> — больше забива с синих бомб",
    "<strong>1 Bucko Bee</strong> — Capacity",
    "<strong>1 Bubble Bee</strong> — Blue Bomb, пузыри",
    "<strong>1 Ninja Bee</strong> — скорость пчёл, Haste, Blue Bomb+",
    "<strong>1 Diamond Bee</strong> — быстрый конверт",
    "<strong>1 Fuzzy Bee</strong> — опыление поля, больше забива с бомб и сильнее Pop Star",
    "<strong>1 Bear Bee</strong> — Bear Morph, +10% Pollen хайв-бонус",
    "<strong>1 Tabby Bee</strong> — Crit Power хайв-бонус, высокий конверт",
    "<strong>1 Festive Bee</strong> — конверт, подарки",
    "<strong>1 Gummy Bee</strong> — HPP хайв-бонус (больше мёда с конверта)",
    "<strong>1 Puppy Bee</strong> — Focus, Capacity, благословение рогов и Bond From Treats",
    "<strong>1 Windy Bee</strong> — торнадо, White Boost, сбор ресурсов"
  ],
  midGameGifting: [
    "<strong>Первые мифики:</strong> сначала одаряй <strong>1 Buoyant Bee</strong>, затем минимум <strong>4 Tadpole Bee</strong> — каждый одарённый Tadpole заменяет 1 Baby Bee.",
    "<strong>Дальше после 6 Gifted Tadpole:</strong> одаряй Buoyant и Tadpole в пропорции <strong>4 Buoyant к 1 Tadpole</strong>, пока не дойдёшь до <strong>8/10 Gifted Tadpole</strong> и <strong>9/20 Gifted Buoyant</strong>.",
    "<strong>Если не хватает забива</strong> (полоска на часовом отчёте почти всегда зелёная) — добавь <strong>Bomber Bee</strong> и поставь на него <strong>Paper Angel</strong> (в идеале с Bee Ability Pollen).",
    "<strong>Хелпер-альт:</strong> на этом этапе уже пора заводить и качать <strong>Тапко-альт (Tadpole Alt)</strong> по этому же гайду — он даст огромный буст фарма (готовый билд смотри в разделе «Хелпер-ульи»)."
  ],
  midGameBeequips: [
    "<strong>2x Pinecones</strong> — Pine Tree Capacity, Pollen",
    "<strong>2x Elf Caps</strong> — Honey At Hive, конверт на улье",
    "<strong>1x Candy Ring</strong> — Honey At Hive",
    "<strong>1x Reindeer Antlers</strong> — Focus, Capacity, блесс на Capacity",
    "<strong>1x Snow Tiara</strong> — Blue Field Capacity, White Field Capacity",
    "<strong>1x Camphor Lip Balm</strong> — Bubble Pollen, Gold Bubble Pollen",
    "<strong>1x Toy Drum</strong> — Haste, Bee Ability Pollen",
    "<strong>1x Kazoo</strong> — Melody, Crit Power",
    "<strong>1x Autumn Sunhat</strong> — Capacity, White Field Capacity (можно заменить на <strong>Festive Wreath</strong> с 2+ HAH)",
    "<strong>1x Bead Lizard</strong> — Token Link, Bubble Pollen"
  ],
  midGameMutations: [
    "<strong>Bear Bee:</strong> обязательно выбивай <strong>Bee Ability Rate (BAR)</strong>.",
    "<strong>Diamond Bee:</strong> <strong>ВСЕГДА % Convert Amount</strong> (обязательно процентный!).",
    "<strong>Остальные пчёлы:</strong> <strong>Ability Rate / Movespeed → Convert Amount → любая</strong>."
  ],
  lateGameIntro: "Когда в улье уже есть <strong>6+ Gifted Tadpole Bee</strong> и <strong>8+ Gifted Buoyant Bee</strong>, можно плавно переходить в <strong>Diamond-мету</strong> (~17 ур.), параллельно доодаряя оставшихся Buoyant Bee.",
  lateGameBees: [
    "<strong>17 Buoyant Bee</strong> — шарики",
    "<strong>8 Tadpole Bee</strong> — Baby Love, пузыри, Blue Boost",
    "<strong>6 Diamond Bee</strong> — быстрый конверт и огромный доп. мёд с шаров за счёт пассивки",
    "<strong>4 Music Bee</strong> — Focus, Melody, Token Link",
    "<strong>1 Basic, 1 Stubborn, 1 Looker, 1 Cool, 1 Bumble, 1 Commander, 1 Bucko, 1 Bubble, 1 Ninja</strong>",
    "<strong>1 Bear, 1 Tabby, 1 Festive, 1 Gummy, 1 Puppy, 1 Windy</strong>"
  ],
  lateGameNotes: [
    "<strong>Подстройка под забив:</strong> если забива не хватает — вместо одного Buoyant добавь <strong>Gifted Frosty / Fuzzy</strong>; если забива хватает с запасом — можно добавить <strong>ещё 2 Diamond Bee</strong>.",
    "<strong>Критично по биквипам:</strong> набор биквипов остаётся тем же, но <strong>все биквипы, увеличивающие конверт, ставим на Diamond Bee</strong>."
  ]
};


// === Гайд по смене цвета улья (Blue -> Red / White, Red <-> White, возврат в Blue) ===
const HIVE_SWITCHING_GUIDE = {
  verifiedAt: "",
  intro: "Смена цвета улья — один из самых дорогих шагов в Bee Swarm Simulator. Главное правило: <strong>нафарми весь бюджет мёда, эндгейм-гир, уровень улья и биквипы ещё в текущем улье</strong> (обычно в Синем), и только потом начинай перестройку.",
  goldenOrder: [
    "<strong>1. Уровень улья (19–20+):</strong> качать пчёл в Синем в разы проще и дешевле — сначала подними уровень, пока стоишь на макросе.",
    "<strong>2. Эндгейм-инструмент и маска:</strong> скрафти <strong>Dark Scythe + Demon Mask</strong> (для Красного) или <strong>Gummyballer + Gummy Mask + Gummy Boots</strong> (для Белого) ещё до перекрутки пчёл.",
    "<strong>3. Сначала SSA, потом пчёлы:</strong> выбей рабочую 4/5–5/5 двойную пассивку (<strong>Scorching + Saw</strong> или <strong>Gummy + Saw</strong>) <strong>до</strong> замены улья — иначе можно слить весь мёд на роллы и застрять без рабочего улья.",
    "<strong>4. Запас ресурсов и биквипов:</strong> заранее собери биквипы, <strong>Stingers</strong> (под Star Saw), <strong>Gumdrops</strong> (для Белого), фрукты/Star Treats на <strong>100% одарение</strong> и по возможности <strong>Fuzzy-альт</strong>.",
    "<strong>5. Перекрутка, одарение и амулеты:</strong> только когда всё готово — меняй пчёл, сразу одаряй мификов, докручивай мутации и обновляй амулеты (Ant, Stick Bug, Shell, Cog, Moon)."
  ],
  summaryRows: [
    {
      route: "🔵 Синий → 🔴 Красный",
      minLvl: "19–20 ур. (мин. 18)",
      budget: "500T – 1 Qd+",
      req: "Dark Scythe, Demon Mask, Scorching+Saw SSA (4/5+), 100% одарение, 1 000+ Stingers, красные биквипы",
      note: "Оптимальный первый переход и лучший улей для RBC / Drives"
    },
    {
      route: "🔵 Синий → ⚪ Белый",
      minLvl: "Строго 20+ ур.",
      budget: "1 – 2+ Qd",
      req: "Gummyballer, Gummy Mask/Boots, Gummy+Saw SSA (4/5+), Digital 500 White Drives, много Gumdrops + Fuzzy-альт",
      note: "Самый дорогой переход; часто выгоднее идти Blue → Red → White"
    },
    {
      route: "🔴 Красный → ⚪ Белый",
      minLvl: "20+ ур.",
      budget: "500T – 1 Qd",
      req: "Gummyballer, 500 White Drives на Digital, Gummy+Saw SSA, Smiley Stickers + Fuzzy-альт",
      note: "Классический маршрут: диски на Digital набиваются в Красном (RBC)"
    },
    {
      route: "⚪ Белый → 🔴 Красный",
      minLvl: "20 ур.",
      budget: "300T – 700T",
      req: "Dark Scythe, Demon Mask, Scorching+Saw SSA, Poinsettias / Sweatband Red / Single Mittens",
      note: "Дешёвый переход (Precise, Vector и Digital уже стоят и одарены)"
    },
    {
      route: "🔴 / ⚪ → 🔵 Синий",
      minLvl: "Любой (15–20+)",
      budget: "10T – 50T+",
      req: "Diamond Mask, соло Pop Star SSA (4/5+) на старт (Pop+Shower позже), Tide Popper желателен",
      note: "Самый дешёвый откат ради АФК-макроса и дешёвой прокачки уровня"
    }
  ],
  routes: [
    {
      id: "blue_to_red",
      label: "🔵 → 🔴 Синий → Красный",
      theme: "red",
      title: "Переход: 🔵 Синий → 🔴 Красный улей",
      verifiedAt: "",
      summary: "Самый популярный эндгейм-переход. Красный улей фармит короткими мощными бустами (15–30 мин), лучше всех закрывает Robo Bear Challenge (25 раунд и фарм Drives на Digital Bee), Stick Bug и паф-раны, но почти не приносит мёд с обычного АФК-макроса.",
      requirements: [
        "<strong>Уровень улья:</strong> <strong>19–20 ур.</strong> (на 18-м переходить можно только при большом запасе мёда и Dark Scythe, но на 20-м всё намного комфортнее).",
        "<strong>Бюджет мёда:</strong> <strong>500T – 1 Qd+</strong> (на двойную пассивку SSA, перекрутку в Spicy/Precise/Vector, билеты/клубнику на одарение и мутации). Если рабочий SSA и запас клубники/Star Treats уже есть — можно стартовать от ~300–500T.",
        "<strong>Обязательный гир:</strong> <strong>Dark Scythe</strong> (без него красный не раскрывается) и <strong>Demon Mask</strong>. Очень желателен <strong>Heat-Treated Planter</strong> под нектары.",
        "<strong>SSA:</strong> двойная пассивка <strong>Scorching Star + Star Saw</strong> минимум <strong>4/5</strong> (Red Pollen, Crit Chance, Instant Conversion, BAR / Pollen). Соло Scorching без Star Saw быстро упирается в переполнение рюкзака.",
        "<strong>100% одарённый улей:</strong> в отличие от Синего, <strong>неодарённые Spicy, Precise и Vector почти не работают</strong> — заранее копи Strawberries, Sunflower Seeds, Star Treats или мёд на билеты.",
        "<strong>Расходники и биквипы:</strong> запас <strong>Stingers (1 000+)</strong> под Star Saw, <strong>Loaded Dice / Super Smoothies / Red Extracts</strong>, а также биквипы (<strong>Poinsettias, Sweatband Red, Single Mittens, Toy Drum, Paper Angel</strong>). Для топ-бустов желателен <strong>Фуззи-альт для Красных</strong>."
      ],
      steps: [
        "<strong>Шаг 1 (ещё в Синем):</strong> докачай улей до 20-го уровня, скрафти <strong>Dark Scythe</strong> и <strong>Demon Mask</strong>, собери красные биквипы и запас Stingers/фруктов.",
        "<strong>Шаг 2 (SSA):</strong> не ломая Синий улей, выбей <strong>Scorching Star + Star Saw</strong> (4/5–5/5) и сохрани его только тогда, когда готов к перестройке.",
        "<strong>Шаг 3 (Замена пчёл):</strong> перекрути Buoyant/Tadpole/синих пчёл в состав Красного улья (ориентир: ~10–12 Precise, ~8–10 Spicy, ~7–9 Vector + саппорты и Digital Bee).",
        "<strong>Шаг 4 (Одарение и мутации):</strong> сразу одари весь улей (приоритет: <strong>Precise → Spicy → Vector</strong>), затем выбей мутации — <strong>Attack %</strong> на Precise/Spicy/Vector и <strong>BAR</strong> на Digital/Bear/Carpenter/Tabby.",
        "<strong>Шаг 5 (Амулеты и Drives):</strong> обнови Ant, Stick Bug, Cog, Moon и King Beetle под Red, после чего фарми <strong>500 Red + 500 White Drives</strong> на Digital Bee через RBC."
      ],
      tips: [
        "Не продавай и не удаляй синие биквипы (Pinecones, Elf Caps и др.) — они пригодятся, если решишь вернуться в Синий или качать альт.",
        "Если в красном улье у тебя ещё нет Digital Bee или мало Drives — начни именно с RBC, Красный закрывает его быстрее всех."
      ],
      actions: [
        { type: "hive", target: "red", label: "🔴 Билд Красного улья" },
        { type: "helper", target: "fuzzy_red", label: "🤝 Фуззи-альт для Красных" },
        { type: "craft", target: "dark_scythe", label: "🛠️ Трекер: Dark Scythe" }
      ]
    },
    {
      id: "blue_to_white",
      label: "🔵 → ⚪ Синий → Белый",
      theme: "white",
      title: "Переход: 🔵 Синий → ⚪ Белый улей",
      verifiedAt: "",
      summary: "Самый дорогой и требовательный переход в игре. Белый улей выдаёт рекордные бусты по триллионам и квадриллионам, но критически зависит от <strong>Gummyballer</strong>, <strong>500 White Drives на Digital Bee</strong>, запаса <strong>Gumdrops/Stingers</strong>, биквипов на марки и <strong>Фуззи-альта / пати</strong>.",
      requirements: [
        "<strong>Уровень улья:</strong> строго <strong>20+ уровень</strong> (в идеале 20–21).",
        "<strong>Бюджет мёда:</strong> <strong>1 – 2+ Qd</strong> (4/5–5/5 <strong>Gummy Star + Star Saw</strong> SSA, перекрут в Vector/Precise/Carpenter, полное одарение и мутации).",
        "<strong>Обязательный гир:</strong> <strong>Gummyballer</strong>, <strong>Gummy Mask</strong>, <strong>Gummy Boots</strong>. Очень желателен <strong>Petal Planter</strong>.",
        "<strong>Digital Bee (КРИТИЧНО):</strong> минимум <strong>500 White Drives</strong> (и желательно прокачанные Glitched Drives). Без прокачанного Digital Белый теряет огромную долю фарма.",
        "<strong>Лайфхак с маршрутом:</strong> набивать 500 White Drives в Синем очень тяжело — поэтому большинство игроков делают промежуточный переход <strong>Blue → Red</strong> (фармят диски в RBC) и уже потом переходят <strong>Red → White</strong>.",
        "<strong>Поддержка и расходники:</strong> огромный запас <strong>Gumdrops</strong> (Gummy Star жжёт тысячи за буст), <strong>Stingers</strong> (Star Saw), <strong>Smiley Stickers / Sweatband (White Gather 25+) / Honey Wreath / Candy Ring</strong> и обязательно <strong>Фуззи-альт для Белой</strong> + друзья с Jelly Beans."
      ],
      steps: [
        "<strong>Шаг 1 (Гир и Drives):</strong> скрафти <strong>Gummyballer</strong>, <strong>Gummy Mask</strong> и <strong>Gummy Boots</strong>, докачай улей до 20 ур. и добей <strong>500 White Drives</strong> на Digital Bee.",
        "<strong>Шаг 2 (Подготовка):</strong> накопи 1–2+ Qd мёда, подготовь запас Gumdrops, Stingers, биквипы на марки (Smiley Stickers и др.) и прокачай <strong>Фуззи-альт для Белой</strong>.",
        "<strong>Шаг 3 (SSA):</strong> выбей двойную пассивку <strong>Gummy Star + Star Saw</strong> (4/5–5/5: White Pollen, Goo, Crit Chance, BAR, Pollen / Convert Rate).",
        "<strong>Шаг 4 (Перекрутка и 100% одарение):</strong> собери состав Белого улья (~16–18 Vector, ~9–11 Precise, ~4–6 Carpenter + саппорты и Digital) и <strong>одари абсолютно всех пчёл</strong>.",
        "<strong>Шаг 5 (Амулеты и мутации):</strong> обнови Shell (White Pollen + Goo), Ant, Stick Bug, Cog и Moon под Белый, расставь биквипы на марки и докрути мутации (Gather % / Attack % / BAR)."
      ],
      tips: [
        "Если у тебя нет Фуззи-альта, 500 White Drives или Gummyballer — <strong>не переходи в Белый</strong>: на этом этапе даже Синий с макросом будет обгонять его по мёду.",
        "Перед каждым бустом в Белом обязательно договаривайся с альтом/друзьями на опыление поля и Jelly Beans — в соло Белый теряет большую часть потенциала."
      ],
      actions: [
        { type: "hive", target: "white", label: "⚪ Билд Белого улья" },
        { type: "helper", target: "fuzzy_white", label: "🤝 Фуззи-альт для Белой" },
        { type: "craft", target: "gummyballer", label: "🛠️ Трекер: Gummyballer" }
      ]
    },
    {
      id: "red_white",
      label: "🔴 ↔ ⚪ Красный ↔ Белый",
      theme: "purple",
      title: "Переход между 🔴 Красным и ⚪ Белым ульями",
      verifiedAt: "",
      summary: "Самый логичный и выгодный переход в глубоком лейт-гейме: у Красного и Белого много общих одарённых пчёл (<strong>Precise Bee</strong>, <strong>Vector Bee</strong>, <strong>Digital Bee</strong>, ивентовые и саппорты), общий 20-й уровень и уже налаженный фарм Stingers/нектаров.",
      requirements: [
        "<strong>Красный → Белый (классика):</strong> закрытый 25-й раунд RBC и <strong>500 White Drives</strong> на Digital Bee, готовый <strong>Gummyballer</strong>, <strong>500T – 1 Qd мёда</strong> на SSA (<strong>Gummy + Saw</strong>) и замену Spicy → Vector/Carpenter, белые биквипы (Smiley Stickers, Sweatband White) + <strong>Фуззи-альт для Белой</strong>.",
        "<strong>Белый → Красный:</strong> готовый <strong>Dark Scythe</strong> и <strong>Demon Mask</strong>, <strong>300T – 700T мёда</strong> на SSA (<strong>Scorching + Saw</strong>) и замену части Vector/Carpenter → Spicy Bee, красные биквипы (Poinsettias, Sweatband Red, Single Mittens) + желательно 500 Red Drives на Digital."
      ],
      steps: [
        "<strong>Шаг 1 (Не трогай общих мификов):</strong> оставь всех одарённых <strong>Precise Bee</strong>, <strong>Vector Bee</strong> (сколько нужно новому билду), <strong>Digital Bee</strong> и общих саппортов — меняй только различающиеся слоты (Spicy ↔ Vector/Carpenter).",
        "<strong>Шаг 2 (SSA):</strong> сначала выбей нужную 4/5–5/5 двойную пассивку (Gummy+Saw или Scorching+Saw), и только затем трать остаток мёда на замену пчёл и одарение новых слотов.",
        "<strong>Шаг 3 (Амулеты и биквипы):</strong> переролли Ant, Stick Bug, Cog и Shell под новый цвет и поменяй набор биквипов (марки/White Gather ↔ Red Pollen/Flame)."
      ],
      tips: [
        "<strong>Золотой маршрут эндгейма:</strong> 🔵 Синий (до 20 ур. и 1 Qd) → 🔴 Красный (фарм 500 Red + 500 White Drives в RBC и копим на Gummyballer) → ⚪ Белый (рекордные бусты).",
        "Переход <strong>White → Red</strong> часто делают, если хочется более комфортной соло-игры, меньше зависеть от Gumdrops и быстрее фармить RBC / пафшрумы."
      ],
      actions: [
        { type: "hive", target: "red", label: "🔴 Билд Красного улья" },
        { type: "hive", target: "white", label: "⚪ Билд Белого улья" },
        { type: "challenge", target: "rbc", label: "🤖 Гайд по RBC (Drives)" }
      ]
    },
    {
      id: "to_blue",
      label: "🔴 / ⚪ → 🔵 Возврат в Синий",
      theme: "blue",
      title: "Возврат в 🔵 Синий улей (из Красного / Белого)",
      verifiedAt: "",
      summary: "Имеет смысл, если ты перешёл в Красный или Белый слишком рано (16–18 ур., без эндгейм-инструмента или без 100% одарения), хочешь дёшево докачать улей до 20–21 уровня на макросе или просто отдохнуть от постоянных бустов и траты Stingers/Gumdrops.",
      requirements: [
        "<strong>Бюджет мёда:</strong> всего <strong>10T – 50T+</strong> (самый дешёвый переход в игре).",
        "<strong>Обязательный гир:</strong> <strong>Diamond Mask</strong> (Tide Popper желателен, но Синий спокойно фармит и с Petal Wand / Bubble Wand, пока ты копишь ресурсы).",
        "<strong>SSA:</strong> для старта хватает даже <strong>соло Pop Star</strong> (4/5–5/5: Blue Pollen, Convert Rate, Bee Ability Rate, Crit Chance, Pollen) — двойную пассивку <strong>Pop + Star Shower</strong> докрутишь уже с синего фарма.",
        "<strong>Одарение:</strong> Синий начинает стабильно приносить мёд сразу даже с частично неодарёнными Buoyant и Tadpole — одаришь их черникой с макроса на Pine Tree."
      ],
      steps: [
        "<strong>Шаг 1 (SSA):</strong> выбей хороший соло <strong>Pop Star</strong> (или сразу <strong>Pop + Shower</strong>, если есть 100T+ запаса).",
        "<strong>Шаг 2 (Пчёлы):</strong> замени Spicy/Precise/Vector на <strong>17–19 Buoyant Bee</strong> и <strong>8–10 Tadpole Bee</strong> + синие саппорты (оставив 1 Fuzzy, 4 Music, базовые одарённые и ивентовых).",
        "<strong>Шаг 3 (Биквипы и мутации):</strong> поставь синие биквипы (2 Pinecones, 2 Elf Caps, Candy Ring, Snow Tiara, Camphor Lip Balm) и не забудь про <strong>% Convert Amount</strong> на Diamond Bee и <strong>BAR</strong> на Bear Bee.",
        "<strong>Шаг 4 (Макрос и альт):</strong> поставь нектары (Comforting + Motivating + Satisfying) и при наличии подключи <strong>Тапко-альт</strong>."
      ],
      tips: [
        "Если ты ушёл в Красный/Белый на 16–17 уровне и застрял без мёда — откат в Синий почти всегда окупается за несколько дней макроса и экономит недели гринда.",
        "При возврате в Синий проверь, чтобы на <strong>Diamond Bee</strong> стояли все биквипы на конверт и процентная мутация Convert Amount."
      ],
      actions: [
        { type: "hive", target: "blue", label: "🔵 Билд Синего улья" },
        { type: "helper", target: "tadpole_alt", label: "🐸 Тапко-альт (Tadpole Alt)" },
        { type: "craft", target: "tide_popper", label: "🛠️ Трекер: Tide Popper" }
      ]
    }
  ]
};

// === Хелпер-ульи (Альты и саппорт-аккаунты) ===
const HELPER_HIVES = [
  {
    id: "fuzzy_white",
    label: "⚪ Фуззи-хайв для Белой",
    title: "Фуззи-хайв для Белой (Fuzzy Alt)",
    verifiedAt: "",
    theme: "helper",
    image: "img/helper-fuzzy-white.webp",
    note: "Основная задача — постоянное опыление поля (Fuzzy Bee), генерация буст-токенов, лягушек, марк/подарков и Map Corruption для белого мейна.",
    bees: [
      "<strong>23 Fuzzy Bee</strong> — улучшение поля (опыление)",
      "<strong>10 Riley Bee</strong> — буст-токены",
      "<strong>6 Tadpole Bee</strong> — буст-токены, лягушки",
      "<strong>4 Rage Bee</strong> — токен линк",
      "<strong>2 Shy Bee</strong> — буст-токены, токен линк",
      "<strong>1 Stubborn Bee</strong> — Token Lifespan",
      "<strong>1 Buoyant Bee</strong> — Surprise Party",
      "<strong>1 Gummy Bee</strong> — Gumdrops",
      "<strong>1 Digital Bee</strong> — Map Corruption",
      "<strong>1 Festive Bee</strong> — подарок, Festive Mark"
    ],
    beequips: [
      "<strong>3x Peppermint Antennas</strong> — Bee Ability Rate",
      "<strong>2x Paperclip</strong> — Ability Token Lifespan",
      "<strong>2x Paper Angel</strong> — Token Link",
      "<strong>1x Festive Wreath</strong> — Festive Mark",
      "<strong>1x Bead Lizard</strong> — Token Link"
    ],
    amulets: [
      {
        name: "SSA (Supreme Star)",
        stats: [
          "x2.5 Capacity",
          "+15% Red Pollen",
          "x1.25 Convert Rate",
          "+15% Blue Pollen",
          "+7% Bee Ability Rate",
          "+12% Instant Conversion",
          "★ Guiding Star + Scorching Star"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+110% Convert Rate",
          "+1% Pollen",
          "+3 Player Movespeed",
          "+1 Bee Attack",
          "+20% Red Pollen",
          "+20% Blue Pollen"
        ]
      },
      {
        name: "Stick Bug",
        stats: [
          "+300,000 Capacity",
          "x1.25 Convert Rate",
          "+1 Bee Attack",
          "+2 Red Bee Attack",
          "+25% Blue Pollen",
          "+10% Bee Attack"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "+20% Blue Flower Field Pollen",
          "+20% Bamboo Field Pollen"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+250,000 Capacity",
          "+10% Bond From Treats",
          "+8% Honey Per Pollen"
        ]
      },
      {
        name: "Shell Amulet",
        stats: [
          "+15% Goo",
          "+5% Defense",
          "Остальное не имеет значения"
        ]
      },
      {
        name: "Cog Amulet",
        stats: [
          "+250,000 Capacity",
          "+15% Bee Attack",
          "+25% Blue Pollen",
          "+15% Flame Pollen",
          "+10% Ability Token Lifespan",
          "+5% Instant White Conversion"
        ]
      }
    ]
  },
  {
    id: "fuzzy_red",
    label: "🔴 Фуззи-хайв для Красных (3 альта)",
    title: "Фуззи-хайв для Красных (3 альта)",
    verifiedAt: "",
    theme: "red",
    image: "img/helper-fuzzy-red.webp",
    note: "Рассчитан на связку с 3 альтами: даёт опыление поля (Fuzzy), шарики (Buoyant), буст-токены, Snowglobe, Mark Duration и Map Corruption для красного мейна.",
    bees: [
      "<strong>15 Riley Bee</strong> — буст-токены",
      "<strong>11 Buoyant Bee</strong> — шарики",
      "<strong>11 Fuzzy Bee</strong> — улучшение поля (опыление)",
      "<strong>4 Rage Bee</strong> — токен линк",
      "<strong>2 Bucko Bee</strong> — буст-токены, Snowglobe",
      "<strong>2 Shy Bee</strong> — буст-токены, токен линк",
      "<strong>1 Stubborn Bee</strong> — Token Lifespan",
      "<strong>1 Vector Bee</strong> — Mark Duration",
      "<strong>1 Gummy Bee</strong> — Gumdrops",
      "<strong>1 Digital Bee</strong> — Map Corruption",
      "<strong>1 Festive Bee</strong> — подарок, Festive Mark"
    ],
    beequips: [
      "<strong>2x Peppermint Antennas</strong> — Bee Ability Rate",
      "<strong>2x Smiley Sticker</strong> — Mark Duration",
      "<strong>2x Snowglobe</strong> — снежинка",
      "<strong>2x Paperclip</strong> — Ability Token Lifespan",
      "<strong>2x Paper Angel</strong> — Token Link",
      "<strong>1x Festive Wreath</strong> — Festive Mark",
      "<strong>1x Bead Lizard</strong> — Token Link"
    ],
    amulets: [
      {
        name: "SSA (Supreme Star)",
        stats: [
          "x2.5 Capacity",
          "+15% White Pollen",
          "x1.25 Convert Rate",
          "+15% Blue Pollen",
          "+7% Bee Ability Rate",
          "+12% Instant Conversion",
          "★ Guiding Star + Scorching Star"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+110% Convert Rate",
          "+1% Pollen",
          "+3 Player Movespeed",
          "+1 Bee Attack",
          "+20% White Pollen",
          "+20% Blue Pollen"
        ]
      },
      {
        name: "Stick Bug",
        stats: [
          "+300,000 Capacity",
          "x1.25 Convert Rate",
          "+1 Bee Attack",
          "+2 Red Bee Attack",
          "+25% Blue Pollen",
          "+10% Bee Attack"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "+20% Blue Flower Field Pollen",
          "+20% Bamboo Field Pollen"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+250,000 Capacity",
          "+10% Bond From Treats",
          "+8% Honey Per Pollen"
        ]
      },
      {
        name: "Shell Amulet",
        stats: [
          "+15% Goo",
          "+5% Defense",
          "Остальное не имеет значения"
        ]
      },
      {
        name: "Cog Amulet",
        stats: [
          "+250,000 Capacity",
          "+15% Bee Attack",
          "+25% Blue Pollen",
          "+15% Flame Pollen",
          "+10% Ability Token Lifespan",
          "+5% Instant Red Conversion"
        ]
      }
    ]
  },
  {
    id: "guiding_blue",
    label: "🔵 Гвид-альт для Синих",
    title: "Гвид-альт для Синих (Guiding Alt)",
    verifiedAt: "",
    theme: "blue",
    image: "img/helper-guiding-blue.webp",
    note: "Бюджетный 45-пчёльный альт (15 ур., хватает DSA с Guiding Star): спамит буст-токены через 33 Riley Bee для быстрого заряда Guiding Star, а также даёт Snowglobe, скорость, облачка и подарки для синего мейна.",
    bees: [
      "<strong>33 Riley Bee</strong> — буст-токены",
      "<strong>5 Shocked Bee</strong> — скорость, токен линк",
      "<strong>1 Hasty Bee</strong> — скорость",
      "<strong>1 Buoyant Bee</strong> — Surprise Party, капасити",
      "<strong>1 Stubborn Bee</strong> — Token Lifespan",
      "<strong>1 Bucko Bee</strong> — Snowglobe, буст-токены",
      "<strong>1 Bumble Bee</strong> — капасити, Snowglobe",
      "<strong>1 Festive Bee</strong> — подарок, буст-токены",
      "<strong>1 Windy Bee</strong> — торнадо, облачко"
    ],
    beequips: [
      "<strong>2x Peppermint Antennas</strong> — Bee Ability Rate",
      "<strong>2x Snowglobe</strong> — снежинка",
      "<strong>2x Paperclip</strong> — Ability Token Lifespan",
      "<strong>1x Festive Wreath</strong> — буст-токены",
      "<strong>1x Bead Lizard</strong> — Token Link",
      "<strong>1x Toy Drum</strong> — скорость"
    ],
    amulets: [
      {
        name: "DSA (Diamond Star)",
        stats: [
          "x2 Capacity",
          "+15% White Pollen",
          "x1.15 Convert Rate",
          "+15% Blue Pollen",
          "+5% Bee Ability Rate",
          "+10% Instant Conversion",
          "★ Guiding Star"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+110% Convert Rate",
          "+1% Pollen",
          "+3 Player Movespeed",
          "+1 Bee Attack",
          "+20% White Pollen",
          "+20% Blue Pollen"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "+100% Blue Flower Field Pollen",
          "+100% Bamboo Field Pollen"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+250,000 Capacity",
          "+10% Bond From Treats",
          "+8% Honey Per Pollen"
        ]
      }
    ]
  },
  {
    id: "tadpole_alt",
    label: "🐸 Тапко-хайв (Tadpole Alt)",
    title: "Тапко-хайв (Tadpole Alt)",
    verifiedAt: "",
    theme: "blue",
    image: "img/helper-tadpole.webp",
    note: "Основной саппорт-альт для синего мейна: 33 Tadpole Bee непрерывно спавнят лягушек и пузыри для быстрого разгона Bubble Bloat и наполнения Pop Star, плюс Fuzzy Bee для опыления поля и Snowglobe/Surprise Party.",
    bees: [
      "<strong>33 Tadpole Bee</strong> — лягушки (пузыри и Bubble Bloat)",
      "<strong>5 Fuzzy Bee</strong> — улучшение поля (опыление)",
      "<strong>4 Shocked Bee</strong> — скорость, токен линк",
      "<strong>2 Bucko Bee</strong> — Snowglobe",
      "<strong>2 Buoyant Bee</strong> — Surprise Party",
      "<strong>1 Ninja Bee</strong> — скорость, скорость пчёл",
      "<strong>1 Hasty Bee</strong> — скорость",
      "<strong>1 Stubborn Bee</strong> — Token Lifespan",
      "<strong>1 Festive Bee</strong> — подарок, Festive Mark"
    ],
    beequips: [
      "<strong>3x Peppermint Antennas</strong> — Bee Ability Rate",
      "<strong>2x Snowglobe</strong> — снежинка, капасити",
      "<strong>2x Paperclip</strong> — Ability Token Lifespan",
      "<strong>1x Festive Wreath</strong> — Festive Mark",
      "<strong>1x Bead Lizard</strong> — Token Link"
    ],
    amulets: [
      {
        name: "SSA (Supreme Star)",
        stats: [
          "x2.5 Capacity",
          "+15% White Pollen",
          "x1.25 Convert Rate",
          "+15% Red Pollen",
          "+7% Bee Ability Rate",
          "+12% Instant Conversion",
          "★ Pop Star + Scorching Star"
        ]
      },
      {
        name: "Ant Amulet",
        stats: [
          "+110% Convert Rate",
          "+1% Pollen",
          "+3 Player Movespeed",
          "+1 Bee Attack",
          "+20% White Pollen",
          "+20% Red Pollen"
        ]
      },
      {
        name: "Stick Bug",
        stats: [
          "+300,000 Capacity",
          "x1.25 Convert Rate",
          "+1 Bee Attack",
          "+2 Blue Bee Attack",
          "+25% Red Pollen",
          "+10% Bee Attack"
        ]
      },
      {
        name: "King Beetle",
        stats: [
          "+100% Convert Rate",
          "+1 Bee Attack",
          "Остальное не имеет значения"
        ]
      },
      {
        name: "Moon Amulet",
        stats: [
          "+250,000 Capacity",
          "+10% Bond From Treats",
          "+8% Honey Per Pollen"
        ]
      },
      {
        name: "Shell Amulet",
        stats: [
          "+15% Goo",
          "+5% Defense",
          "Остальное не имеет значения"
        ]
      },
      {
        name: "Cog Amulet",
        stats: [
          "+250,000 Capacity",
          "+15% Bee Attack",
          "+25% Red Pollen",
          "+15% Flame Pollen",
          "+10% Ability Token Lifespan",
          "+5% Instant Blue Conversion"
        ]
      }
    ]
  }
];

// Подраздел: Hive Combos (правила системы; каталог комбо хранится в combos-data.js)
const HIVE_COMBOS = {
  verifiedAt: "",
  rules: [
    "Чтобы активировать комбо, нужно расставить нужных пчёл в соседних слотах в <strong>определённой геометрической фигуре</strong> — важно, кто с кем соседствует, а не конкретное место в улье.",
    "Звезда (<strong>★</strong>) в соте означает, что нужна одарённая (<strong>Gifted</strong>) пчела; часть комбо также требует конкретные мутации.",
    "Одна пчела может входить только в одно комбо, но в улье можно собрать сразу несколько комбо одновременно.",
    "Активные комбо подсвечиваются контуром на улье, а при попытке заменить нужную пчелу игра выдаёт предупреждение.",
    "<strong>Slot Swapper</strong> позволяет переставлять двух пчёл в улье без потери уровня и мутаций."
  ]
};

// Ротация буста по цветам пыльцы
const BOOST_ROTATIONS = [
  {
    id: "blue",
    label: "🔵 Синий буст",
    title: "Ротация буста — Синий улей",
    verifiedAt: "",
    fields: "Pine Tree Forest (основное поле)",
    nectars: "Comforting → Motivating → Satisfying → Refreshing",
    shrine: "Diamond Egg / Purple Potion / Blue Extract (КД 1 час)",
    shrineGuide: [
      {
        title: "💎 Топ на Pine Tree",
        tag: "Макс. шанс + сила",
        items: [
          "<strong>1x Diamond Egg</strong> — лучший целевой донат под синий улей: высокий шанс на сильные ветры именно для <strong>Pine Tree Forest</strong> (а также Stump / Bamboo / Blue Flower).",
          "<strong>1x Gifted Diamond Egg / Mythic Egg / Atomic Treat</strong> — под рекордные мега-бусты (мощные ветры на пул хай-тир полей)."
        ]
      },
      {
        title: "⚗️ Оптимальный выбор",
        tag: "Обычный буст",
        items: [
          "<strong>1x Purple Potion</strong> — главный стандартный донат: даёт ветры сразу на несколько полей (часто x5–x9) с хорошим шансом зацепить <strong>Pine Tree</strong>.",
          "<strong>1–5x Blue Extract</strong> — бьёт строго в пул синих полей (Pine Tree, Stump, Bamboo, Blue Flower).",
          "<strong>1–3x Star Jelly</strong> — хороший запасной вариант на хай-тир поля, включая Pine Tree."
        ]
      },
      {
        title: "🫐 Бюджет и реролл",
        tag: "Эконом",
        items: [
          "<strong>Blueberries (500+ шт.)</strong> — дешёвый целевой вариант строго в синие поля, но уровень ветров заметно ниже.",
          "<strong>1x Super Smoothie</strong> — если нужен максимум ветров без траты яиц (дорого, но даёт сильные ветры на много полей)."
        ]
      }
    ],
    shrineTip: "<strong>Правило Wind Shrine:</strong> сначала донать в храм и лови ветер на <strong>Pine Tree</strong>, и только потом жги Dice, Glitter и Smoothie. Уровень ветров (x) напрямую зависит от твоего <strong>Favor</strong> — быстрее всего его поднимают <strong>Cloud Vials</strong> и лишние яйца.",
    prepChecklist: [
      { id: "nectars", text: "Проверить нектары (минимум Comforting + Motivating)" },
      { id: "winds", text: "Поймать Winds из Wind Shrine на Pine Tree (ДО траты Dice и Smoothie)" },
      { id: "bloat", text: "Набить Bubble Bloat (желательно близко к 6x)" },
      { id: "blessing", text: "Подготовить Balloon Blessing (от самого большого шара)" },
      { id: "beequips", text: "Проверить, что в слотах стоят нужные биквипы (Pinecone, Elf Cap и др.)" },
      { id: "saturator", text: "Поставить Supreme Saturator на поле (если без альта)" }
    ],
    consumables: [
      "<strong>Field Dice / Smooth Dice / Loaded Dice</strong> — набить бафф Pine Tree x2–x4",
      "<strong>Glitter</strong> — обновить и продлить бафф поля до x4",
      "<strong>Super Smoothie</strong> (или <strong>Purple Potion</strong> для бюджетного буста)",
      "<strong>Blue Extract</strong> — буст синей пыльцы",
      "<strong>Tropical Drink, Oil, Enzymes</strong> — базовые множители на 10–15 мин",
      "<strong>Cloud Vial / Micro-Converters</strong> — сбор токенов и быстрый конверт",
      "<strong>Jelly Beans</strong> — если бустите вместе с другом / альтом"
    ],
    steps: [
      {
        phase: "До старта",
        title: "Разогрев и Winds",
        text: "Сделай донат в Wind Shrine, собери нужные нектары, набей Bubble Bloat и проверь, что на Pine Tree нет чужого мешающего спринклера. По возможности используй буст от Blue Field Booster."
      },
      {
        phase: "00:00",
        title: "Ролл поля (Dice → Glitter)",
        text: "Добейся высокого баффа на Pine Tree через Field Booster / Field Dice / Loaded Dice. Как только поймаешь нужный бафф, зафиксируй его Glitter, чтобы он не сгорел."
      },
      {
        phase: "00:30",
        title: "Запуск расходников",
        text: "Прожми Super Smoothie (или Purple Potion), Blue Extract, Oil, Enzymes и Tropical Drink. При необходимости кинь Cloud Vial и начни собирать пузыри + набивать Pop Star."
      },
      {
        phase: "01:00–14:00",
        title: "Основной цикл фарма",
        text: "Держи фокус и пузыри активными, попадай в Pop Star и старайся заполнять шары минимум на 75%+. По мере необходимости обновляй Blue Extract / Oil / Tropical Drink и бросай Glitter, когда таймер баффа поля подходит к концу."
      },
      {
        phase: "Конверт",
        title: "Сброс огромного шара у улья",
        text: "Не уходи с поля слишком часто на полупустых шарах. Когда рюкзак переполнен, используй Micro-Converter (или вернись на конверт под конец буста, чтобы забрать крупный Balloon Blessing и конвертировать шар с Honey At Hive)."
      }
    ],
    tips: [
      "Для синего улья <strong>часто выгоднее бустить с группой синих игроков / тадпол-альтом</strong> — больше пузырей и стабильнее Bubble Bloat.",
      "Следи за шаром у улья: если шар не заполняется до 75% за Pop Star, вернись к советам по составу во вкладке «Ульи»."
    ]
  },
  {
    id: "red",
    label: "🔴 Красный буст",
    title: "Ротация буста — Красный улей",
    verifiedAt: "",
    fields: "Pepper Patch (основное) • Strawberry / Rose (по квестам)",
    nectars: "Invigorating → Refreshing → Motivating → Satisfying",
    shrine: "Purple Potion / Red Extract / Stingers / Mythic Egg (КД 1 час)",
    shrineGuide: [
      {
        title: "🌶️ Pepper Patch / Rose",
        tag: "Топ-цель",
        items: [
          "<strong>1x Purple Potion</strong> — лучший стандартный донат: даёт сильные ветры сразу на несколько полей с отличным шансом зацепить <strong>Pepper Patch</strong> и <strong>Rose</strong>.",
          "<strong>5–10+ Stingers</strong> — в Wind Shrine привязаны к полям Vicious Bee (<strong>Pepper Patch</strong>, <strong>Rose</strong>, Mountain Top, Cactus, Spider, Clover) — хороший целевой ролл, если есть лишние Stingers.",
          "<strong>1x Mythic Egg / Atomic Treat / Super Smoothie</strong> — максимум силы ветров (x8–x12+) под рекордный буст на Pepper Patch."
        ]
      },
      {
        title: "🍓 Все красные поля",
        tag: "Целевой пул",
        items: [
          "<strong>1–5x Red Extract</strong> — бьёт строго по пулу красных полей (<strong>Pepper Patch, Rose, Strawberry, Mushroom</strong>).",
          "<strong>1–3x Star Jelly</strong> — частый вариант для хай-тир полей (включая Pepper Patch)."
        ]
      },
      {
        title: "🌱 Бюджет / Strawberry",
        tag: "Эконом",
        items: [
          "<strong>Strawberries (500+ шт.)</strong> — недорогой способ поймать ветер строго на красные поля (особенно под <strong>Strawberry</strong>), но множитель ветров будет скромным.",
          "<strong>Важно для красных:</strong> не сжигай последние Stingers в храм — оставь запас на поддержку <strong>Star Saw</strong> на весь буст."
        ]
      }
    ],
    shrineTip: "<strong>Правило Wind Shrine:</strong> донать строго <strong>до</strong> активации кубиков, Glitter и Smoothie. Если ветер упал не на Pepper, а на Rose или Strawberry — можно либо переждать 1 час, либо отбустить альтернативное красное поле, если оно подходит под квест.",
    prepChecklist: [
      { id: "nectars", text: "Проверить нектары (особенно Invigorating + Refreshing)" },
      { id: "winds", text: "Поймать Winds из Wind Shrine на нужное красное поле (ДО старта буста)" },
      { id: "stingers", text: "Зарядить Stingers (под Star Saw на весь буст)" },
      { id: "converters", text: "Подготовить Micro-Converters и Jelly Beans (при игре с группой)" },
      { id: "bees", text: "Проверить, что стоят Crimson, Precise, Spicy, Vector и Digital (если есть)" },
      { id: "booster", text: "Настроить тайминг Red Field Booster / Dice" }
    ],
    consumables: [
      "<strong>Field Dice / Smooth Dice / Loaded Dice</strong> — бафф на Pepper Patch / Strawberry / Rose",
      "<strong>Glitter</strong> — удержание и апгрейд баффа поля до x4",
      "<strong>Super Smoothie</strong> (или <strong>Purple Potion</strong> для бюджетного буста)",
      "<strong>Red Extract</strong> — основной множитель красного сбора",
      "<strong>Tropical Drink, Oil, Enzymes</strong> — множители и конверсия",
      "<strong>Stingers</strong> — постоянная поддержка Star Saw (главный источник инстанта)",
      "<strong>Cloud Vial / Micro-Converters</strong> — поддержание фарма без потери времени"
    ],
    steps: [
      {
        phase: "До старта",
        title: "Подготовка Stingers и нектаров",
        text: "Убедись, что нектары Invigorating и Refreshing на высоком уровне, а Stingers хватит на весь 15-минутный буст. Заранее набери Winds на выбранное красное поле."
      },
      {
        phase: "00:00",
        title: "Поле и Glitter",
        text: "Получи бафф через Red Field Booster и/или кубики (Loaded / Smooth Dice). Зафиксируй и продли бафф Glitter перед активацией дорогих расходников."
      },
      {
        phase: "00:30",
        title: "Запуск расходников и Star Saw",
        text: "Прожми Super Smoothie, Red Extract, Tropical Drink, Oil и Enzymes, активируй Stinger под Star Saw и начинай активно бить в мишени Precise Bee."
      },
      {
        phase: "01:00–14:30",
        title: "Точные мишени и X-Flame",
        text: "Главная задача — попадать в мишени Precise Bee (активируя суперкриты и марки), держать огонь Spicy Bee для Scorching Star и X-Flame и вовремя обновлять Stinger, чтобы Star Saw не падала."
      },
      {
        phase: "Конверт",
        title: "Micro-Converters и финиш",
        text: "Старайся почти не уходить к улью во время активного Scorching Star — сбрасывай переполненный рюкзак через Micro-Converters и Star Saw. Обнови Glitter на последних минутах, если хочешь продлить буст."
      }
    ],
    tips: [
      "В красном улье <strong>урон напрямую усиливает Star Saw</strong> — не забывай про мутации Attack % и Invigorating Nectar.",
      "Если на сервере лагает и токены пропадают, не экономь на Token Link биквипах (Bead Lizard / Paper Angel / Paperclip)."
    ]
  },
  {
    id: "white",
    label: "⚪ Белый буст",
    title: "Ротация буста — Белый улей",
    verifiedAt: "",
    fields: "Spider Field (основное) • Coconut / Pineapple (альтернативы)",
    nectars: "Satisfying → Motivating → Comforting → Refreshing",
    shrine: "Purple Potion / Glue / Tropical Drink / Enzymes (КД 1 час)",
    shrineGuide: [
      {
        title: "🕷️ Spider Field (основное)",
        tag: "Главное поле",
        items: [
          "<strong>1x Purple Potion</strong> — стандартный рабочий донат (сильные ветры сразу на несколько полей, отличный шанс на <strong>Spider</strong>).",
          "<strong>1–5x Glue</strong> — целевой донат на белые/Goo-поля (<strong>Spider</strong>, Coconut, Pineapple, Pumpkin, Dandelion).",
          "<strong>1x Gold / Gifted Gold / Star Egg / Atomic Treat</strong> — под крупные и рекордные бусты (мощные ветры на Spider и другие белые/хай-тир поля).",
          "<strong>1–3x Star Jelly</strong> — хороший запасной вариант на хай-тир поля."
        ]
      },
      {
        title: "🥥 Coconut Field",
        tag: "Целевой донат",
        items: [
          "<strong>1–5x Tropical Drink</strong> — лучший точечный донат именно на <strong>Coconut Field</strong> (очень высокий шанс попасть в цель).",
          "<strong>10–50x Coconuts</strong> — дешёвый способ пороллить ветер именно на Coconut (множитель ветров ниже, чем с Tropical Drink)."
        ]
      },
      {
        title: "🍍 Pineapple Patch",
        tag: "Целевой донат",
        items: [
          "<strong>1–5x Enzymes</strong> — лучший точечный донат на <strong>Pineapple Patch</strong>.",
          "<strong>Pineapples (500+ шт.)</strong> — бюджетный целевой вариант под Pineapple.",
          "<strong>1x Super Smoothie</strong> — универсальный мега-донат, если готов бустить любое белое поле, на которое выпадет высокий ветер."
        ]
      }
    ],
    shrineTip: "<strong>Совет для белого улья:</strong> у белых полей отличная привязка к конкретным предметам (<strong>Glue → Spider</strong>, <strong>Tropical Drink → Coconut</strong>, <strong>Enzymes → Pineapple</strong>). Для больших бустов всё равно лучше кидать <strong>Purple Potion / Egg / Atomic Treat / Super Smoothie</strong> — они дают гораздо более высокий множитель ветров при высоком Favor.",
    prepChecklist: [
      { id: "nectars", text: "Проверить нектары (особенно Satisfying + Motivating + Comforting)" },
      { id: "winds", text: "Поймать Winds из Wind Shrine на Spider / Coconut / Pineapple" },
      { id: "gumdrops", text: "Подготовить запас Gumdrops (для Gummy Star и Goo)" },
      { id: "stingers", text: "Подготовить запас Stingers (для Star Saw)" },
      { id: "party", text: "По возможности позвать друзей/альт с Jelly Beans и Fuzzy Bee (для опыления)" },
      { id: "beequips", text: "Заранее выставить Smiley Stickers и остальные марки-биквипы" }
    ],
    consumables: [
      "<strong>Field Dice / Smooth Dice / Loaded Dice</strong> — бафф на Spider / Coconut",
      "<strong>Glitter</strong> — удержание баффа поля до x4",
      "<strong>Super Smoothie</strong> (или <strong>Purple Potion</strong>)",
      "<strong>Gumdrops</strong> — обязательный спам для Goo и быстрого набива Gummy Star",
      "<strong>Stingers</strong> — активация Star Saw",
      "<strong>Tropical Drink, Oil, Enzymes</strong> — базовые множители (Enzymes особенно важны)",
      "<strong>Cloud Vial / Jelly Beans</strong> — максимизация токенов и Honey Mark"
    ],
    steps: [
      {
        phase: "До старта",
        title: "Опыление, нектары и команда",
        text: "Для белого улья критично качество поля (помогает Fuzzy alt / друзья) и нектары Satisfying + Motivating. Проверь запас Gumdrops и Stingers перед стартом."
      },
      {
        phase: "00:00",
        title: "Ролл поля (Dice → Glitter)",
        text: "Набей высокий бафф на Spider / Coconut через кубики (или Field Booster) и закрепи его Glitter."
      },
      {
        phase: "00:30",
        title: "Запуск расходников и Goo",
        text: "Прожми Super Smoothie, Tropical Drink, Oil, Enzymes, включи Stinger (Star Saw) и начни спамить Gumdrops, чтобы быстро набить и удерживать Gummy Star."
      },
      {
        phase: "01:00–14:30",
        title: "Марки, трианглы и сбор токенов",
        text: "Максимизируй количество Honey Mark и Precise Mark на поле, замыкай треугольники Vector Bee (Triangulate) и старайся ловить суперкриты в момент максимального накопления Gummy Star."
      },
      {
        phase: "Финал",
        title: "Продление и выход",
        text: "Используй Micro-Converters, если рюкзак переполняется посреди Gummy Star, и обновляй Glitter / Stingers вовремя. По завершении проверь баланс остатков Gumdrops и Stingers."
      }
    ],
    tips: [
      "Белый улей <strong>сильнее всех зависит от расходников, синергии марок и поддержки (альт/друзья)</strong>: без Gumdrops и хорошего набива Gummy Star профит резко падает.",
      "Сверь стат <strong>Super Crit Chance</strong> на Pink Shades (1 SCC ≈ 4.5 SCP) — он сильно влияет на пики сбора."
    ]
  }
];

// Инфо по челленджам
const CHALLENGES = [
  {
    id: "rbc",
    label: "🤖 Robo Bear Challenge (RBC)",
    title: "Robo Bear Challenge (RBC)",
    verifiedAt: "",
    theme: "rbc",
    overview: "Режим с волнами ограниченных по времени раундов: нужно выполнять задания на сбор пыльцы с конкретных полей/цветов и уничтожать Cog-мобов, постепенно собирая пчёл и апгрейды с нуля внутри забега.",
    blocks: [
      {
        title: "🎯 Приоритет пчёл и апгрейдов",
        items: [
          "<strong>Ранние раунды:</strong> бери мобильность, базовый сбор пыльцы, конверсию и недорогих полезных пчёл (Music, Baby/Tadpole, Carpenter, Looker).",
          "<strong>Средние и высокие раунды (10+):</strong> смещай фокус на <strong>урон и атаку</strong> (Precise, Spicy, Vicious, Rage, Brave) — без атаки Cog-мобы съедают всё время.",
          "<strong>Улучшения:</strong> выбирай стабильные баффы, которые усиливают весь состав (атака, крит, Ability Rate, конверсия), а не узкие ситуативные бонусы.",
          "<strong>Рероллы:</strong> не трать cogs на рероллы впустую — береги их, когда выбор совсем не подходит под раунд или квест."
        ]
      },
      {
        title: "💾 Drives (Драйвы)",
        items: [
          "<strong>Red / Blue / White Drive:</strong> дают сильный временный буст под конкретный тип сбора и помогают закрывать сложные профильные раунды.",
          "<strong>Glitched Drive:</strong> редкий и самый сильный — лучше придерживать под критические высокие раунды или фарм наград/Cog Amulet.",
          "После забега драйвы также используются для <strong>прокачки Digital Bee</strong> (особенно актуально для красных и белых ульев)."
        ]
      },
      {
        title: "🐝 Как чувствуют себя разные ульи",
        items: [
          "<strong>Красный улей:</strong> обычно самый удобный для высоких раундов благодаря мощной атаке Precise/Spicy и Star Saw.",
          "<strong>Белый улей:</strong> силён на сборе и неплохо держит темп при наличии Digital Bee и хороших марок.",
          "<strong>Синий улей:</strong> обычно тяжелее на поздних боевых волнах — помогают нектары (Invigorating), Stingers и приоритет на атакующих пчёл в пуле RBC."
        ]
      },
      {
        title: "🏅 Основные награды",
        items: [
          "<strong>Cog Amulet</strong> — от Bronze до Supreme (ключевой эндгейм-амулет, статы смотри во вкладке «Ульи»).",
          "<strong>Drives</strong> — для следующих забегов и прокачки Digital Bee.",
          "<strong>Ресурсы:</strong> в пуле наград есть <strong>Neonberries</strong>, а на высоких раундах — шанс выбить <strong>Turpentine</strong>."
        ]
      }
    ],
    tips: [
      "Перед серьёзным забегом на высокий раунд подготовь <strong>Invigorating Nectar</strong> (атака), плюс запас <strong>Stingers</strong>, <strong>Field Dice</strong>, <strong>Oil</strong>, <strong>Extracts</strong> и <strong>Tropical Drink</strong>.",
      "Не трать дорогие расходники на лёгкие первые раунды — оставляй их на пограничные волны."
    ]
  },
  {
    id: "retro",
    label: "🕹️ Retro Swarm Challenge",
    title: "Retro Swarm Challenge",
    verifiedAt: "",
    theme: "retro",
    overview: "Челлендж в стиле классического Roblox (соло или в команде): защищайся от волн зомби на отдельном поле, собирай мёд и трать заработанные внутри монеты (Brick Tokens) на оружие, броню, пчёл и апгрейды.",
    blocks: [
      {
        title: "⚔️ Старт и развитие экономики",
        items: [
          "В начале забега не сиди долго на базовом сборе: быстро бери первых пчёл и недорогие улучшения, чтобы разогнать приток монет.",
          "Чередуй <strong>апгрейды урона/выживания</strong> (оружие, броня, лечение) и <strong>экономики/сбора</strong>, чтобы не проседать на усиленных волнах.",
          "Старайся вкладываться в улучшения, которые остаются полезными до конца забега, а не тратить все токены на временные мелочи."
        ]
      },
      {
        title: "🏃 Тактика выживания и команда",
        items: [
          "<strong>Постоянно двигайся:</strong> кайть зомби по кругу и не давай зажать себя в углу поля.",
          "<strong>При игре в команде:</strong> заранее делите роли — кто фокусит крупных врагов и боссов, а кто быстрее забирает сбор и добивает мелочь.",
          "Береги расходники и лечилки на самые плотные волны ближе к середине и концу забега."
        ]
      },
      {
        title: "🏅 Награды",
        items: [
          "<strong>Turpentine</strong> — за попадание в топ-25 ежедневного лидерборда.",
          "<strong>Ресурсы и награды челленджа</strong> (подробные таблицы дропа и цен апгрейдов удобно сверять на BSS Wiki по кнопке в шапке)."
        ]
      }
    ],
    tips: [
      "Для стабильных высоких результатов проще всего играть сыгранной группой (с другом/пати), чтобы быстрее чистить волны и не терять время на респавнах.",
      "Актуальную мету оружия и пороговые волны проверяй в свежих гайдах — баланс челленджа иногда корректируется."
    ]
  }
];

// Таблица Bond Per Bee (прирост с уровня L-1 до L) на основе bee-bond.png
// 1 Treat = 10 Bond = 10 000 Honey (то есть 1 Bond = 1 000 Honey без бонусов)
const BEE_BOND_STEPS = [
  { level: 2, bond: 10n },
  { level: 3, bond: 40n },
  { level: 4, bond: 200n },
  { level: 5, bond: 750n },
  { level: 6, bond: 4000n },
  { level: 7, bond: 15000n },
  { level: 8, bond: 60000n },
  { level: 9, bond: 270000n },
  { level: 10, bond: 450000n },
  { level: 11, bond: 1200000n },
  { level: 12, bond: 2000000n },
  { level: 13, bond: 4000000n },
  { level: 14, bond: 7000000n },
  { level: 15, bond: 15000000n },
  { level: 16, bond: 120000000n },
  { level: 17, bond: 450000000n },
  { level: 18, bond: 1900000000n },
  { level: 19, bond: 7500000000n },
  { level: 20, bond: 15000000000n },
  { level: 21, bond: 475000000000n },
  { level: 22, bond: 4500000000000n },
  { level: 23, bond: 95000000000000n },
  { level: 24, bond: 5000000000000000n },
  { level: 25, bond: 95000000000000000n }
];


// === Трекер крафта эндгейм-гира ===
const CRAFT_ITEMS = {
  honey: { name: "Honey (Мёд)", icon: "🍯", isHoney: true },
  blue_extract: { name: "Blue Extract", icon: "🔵" },
  red_extract: { name: "Red Extract", icon: "🔴" },
  stinger: { name: "Stinger", icon: "🗡️" },
  tropical_drink: { name: "Tropical Drink", icon: "🍹" },
  swirled_wax: { name: "Swirled Wax", icon: "🌀" },
  caustic_wax: { name: "Caustic Wax", icon: "🧪" },
  hard_wax: { name: "Hard Wax", icon: "🧱" },
  soft_wax: { name: "Soft Wax", icon: "🕯️" },
  super_smoothie: { name: "Super Smoothie", icon: "🥤" },
  purple_potion: { name: "Purple Potion", icon: "🟣" },
  glue: { name: "Glue", icon: "🧴" },
  gumdrops: { name: "Gumdrops", icon: "🍬" },
  glitter: { name: "Glitter", icon: "✨" },
  turpentine: { name: "Turpentine", icon: "🏺" },
  coconut: { name: "Coconut", icon: "🥥" },
  magic_bean: { name: "Magic Bean", icon: "🌱" },
  enzymes: { name: "Enzymes", icon: "🧫" },
  oil: { name: "Oil", icon: "🛢️" },
  neonberry: { name: "Neonberry", icon: "💠" },
  bitterberry: { name: "Bitterberry", icon: "🫒" },
  honeysuckle: { name: "Honeysuckle", icon: "🌼" },
  star_jelly: { name: "Star Jelly", icon: "⭐" },
  royal_jelly: { name: "Royal Jelly", icon: "👑" },
  moon_charm: { name: "Moon Charm", icon: "🌙" },
  strawberry: { name: "Strawberry", icon: "🍓" },
  blueberry: { name: "Blueberry", icon: "🫐" },
  pineapple: { name: "Pineapple", icon: "🍍" },
  sunflower_seed: { name: "Sunflower Seed", icon: "🌻" },
  treat: { name: "Treat", icon: "🍪" },
  gold_egg: { name: "Gold Egg", icon: "🥚" },
  diamond_egg: { name: "Diamond Egg", icon: "💎" },
  spirit_petal: { name: "Spirit Petal", icon: "🌸" },
  comforting_vial: { name: "Comforting Vial", icon: "🧊" },
  invigorating_vial: { name: "Invigorating Vial", icon: "❤️‍🔥" },
  satisfying_vial: { name: "Satisfying Vial", icon: "🩷" },
  refreshing_vial: { name: "Refreshing Vial", icon: "💧" }
};

// Рецепты Блендера (1 единица результата)
// Star Jelly специально не разворачивается в Glitter (обычно фармится, а не крафтится)
const BLENDER_RECIPES = {
  red_extract: { strawberry: 50, royal_jelly: 10 },
  blue_extract: { blueberry: 50, royal_jelly: 10 },
  enzymes: { pineapple: 50, royal_jelly: 10 },
  oil: { sunflower_seed: 50, royal_jelly: 10 },
  glue: { gumdrops: 50, royal_jelly: 10 },
  tropical_drink: { coconut: 10, enzymes: 2, oil: 2 },
  glitter: { moon_charm: 25, magic_bean: 1 },
  purple_potion: { neonberry: 3, red_extract: 3, blue_extract: 3, glue: 3 },
  super_smoothie: { neonberry: 3, star_jelly: 3, purple_potion: 3, tropical_drink: 6 },
  soft_wax: { honeysuckle: 5, oil: 1, enzymes: 1, royal_jelly: 10 },
  hard_wax: { soft_wax: 3, enzymes: 3, bitterberry: 33, royal_jelly: 33 },
  swirled_wax: { hard_wax: 3, soft_wax: 9, purple_potion: 6, royal_jelly: 3333 },
  caustic_wax: { hard_wax: 5, enzymes: 5, neonberry: 25, royal_jelly: 5252 },
  turpentine: { super_smoothie: 10, caustic_wax: 10, star_jelly: 100, honeysuckle: 1000 }
};

// Топологический порядок крафтов Блендера (от высших к базовым)
const BLENDER_TOPO_ORDER = [
  "turpentine",
  "super_smoothie",
  "swirled_wax",
  "caustic_wax",
  "purple_potion",
  "hard_wax",
  "soft_wax",
  "tropical_drink",
  "glitter",
  "red_extract",
  "blue_extract",
  "enzymes",
  "oil",
  "glue"
];

// Цели на крафт (маски, экипировка, инструменты и плантаторы)
const CRAFT_GOALS = [
  // === Маски ===
  {
    id: "honey_mask",
    name: "Honey Mask",
    icon: "🍯",
    group: "masks",
    category: "Маска • Универсальная",
    theme: "accent",
    requirementNote: "Покупается в Ace Shop (15 пчёл)",
    materials: [
      { id: "honey", qty: 100000000 },
      { id: "treat", qty: 9999 },
      { id: "oil", qty: 50 },
      { id: "enzymes", qty: 25 },
      { id: "gold_egg", qty: 5 }
    ]
  },
  {
    id: "bubble_mask",
    name: "Bubble Mask",
    icon: "🫧",
    group: "masks",
    category: "Маска • Синий улей",
    theme: "blue",
    requirementNote: "Покупается в Blue HQ",
    materials: [
      { id: "honey", qty: 100000000 },
      { id: "blue_extract", qty: 50 },
      { id: "blueberry", qty: 500 },
      { id: "oil", qty: 25 },
      { id: "glitter", qty: 15 }
    ]
  },
  {
    id: "fire_mask",
    name: "Fire Mask",
    icon: "🔥",
    group: "masks",
    category: "Маска • Красный улей",
    theme: "red",
    requirementNote: "Покупается в Red HQ",
    materials: [
      { id: "honey", qty: 100000000 },
      { id: "red_extract", qty: 50 },
      { id: "strawberry", qty: 500 },
      { id: "enzymes", qty: 25 },
      { id: "glue", qty: 15 }
    ]
  },
  {
    id: "diamond_mask",
    name: "Diamond Mask",
    icon: "💎",
    group: "masks",
    category: "Маска • Синий улей",
    theme: "blue",
    requirementNote: "Покупается в Diamond Mask Shop (30 пчёл)",
    materials: [
      { id: "honey", qty: 5000000000 },
      { id: "blue_extract", qty: 250 },
      { id: "oil", qty: 150 },
      { id: "glitter", qty: 100 },
      { id: "diamond_egg", qty: 5 },
      { id: "comforting_vial", qty: 1 }
    ]
  },
  {
    id: "demon_mask",
    name: "Demon Mask",
    icon: "😈",
    group: "masks",
    category: "Маска • Красный улей",
    theme: "red",
    requirementNote: "Покупается в Demon Mask Shop (30 пчёл)",
    materials: [
      { id: "honey", qty: 5000000000 },
      { id: "stinger", qty: 500 },
      { id: "red_extract", qty: 250 },
      { id: "enzymes", qty: 150 },
      { id: "glue", qty: 100 },
      { id: "invigorating_vial", qty: 1 }
    ]
  },
  {
    id: "gummy_mask",
    name: "Gummy Mask",
    icon: "🍬",
    group: "masks",
    category: "Маска • Белый улей",
    theme: "white",
    requirementNote: "Покупается в Gummy Bear's Lair",
    materials: [
      { id: "honey", qty: 5000000000 },
      { id: "glue", qty: 250 },
      { id: "oil", qty: 100 },
      { id: "enzymes", qty: 100 },
      { id: "glitter", qty: 100 },
      { id: "satisfying_vial", qty: 1 }
    ]
  },

  // === Экипировка (пояса, наплечники, рюкзак, ботинки) ===
  {
    id: "honeycomb_belt",
    name: "Honeycomb Belt",
    icon: "🐝",
    group: "gear",
    category: "Экипировка • Пояс",
    theme: "accent",
    requirementNote: "Покупается в Ace Shop (15 пчёл)",
    materials: [
      { id: "honey", qty: 75000000 },
      { id: "enzymes", qty: 50 },
      { id: "glue", qty: 50 },
      { id: "oil", qty: 25 }
    ]
  },
  {
    id: "cobalt_guard",
    name: "Cobalt Guard",
    icon: "🛡️",
    group: "gear",
    category: "Экипировка • Наплечник",
    theme: "blue",
    requirementNote: "Покупается в Blue HQ",
    materials: [
      { id: "honey", qty: 200000000 },
      { id: "blue_extract", qty: 100 },
      { id: "stinger", qty: 100 },
      { id: "enzymes", qty: 50 },
      { id: "glitter", qty: 25 }
    ]
  },
  {
    id: "crimson_guard",
    name: "Crimson Guard",
    icon: "🛡️",
    group: "gear",
    category: "Экипировка • Наплечник",
    theme: "red",
    requirementNote: "Покупается в Red HQ",
    materials: [
      { id: "honey", qty: 200000000 },
      { id: "red_extract", qty: 100 },
      { id: "stinger", qty: 100 },
      { id: "oil", qty: 50 },
      { id: "glitter", qty: 25 }
    ]
  },
  {
    id: "petal_belt",
    name: "Petal Belt",
    icon: "🌸",
    group: "gear",
    category: "Экипировка • Пояс",
    theme: "white",
    requirementNote: "Покупается в Petal Shop (35 пчёл, нужен 1 Spirit Petal)",
    materials: [
      { id: "honey", qty: 15000000000 },
      { id: "spirit_petal", qty: 1 },
      { id: "star_jelly", qty: 25 },
      { id: "glitter", qty: 50 },
      { id: "glue", qty: 100 }
    ]
  },
  {
    id: "coconut_canister",
    name: "Coconut Canister",
    icon: "🎒",
    group: "gear",
    category: "Экипировка • Рюкзак",
    theme: "accent",
    requirementNote: "Покупается в Coconut Shop (35 пчёл)",
    materials: [
      { id: "honey", qty: 25000000000 },
      { id: "coconut", qty: 250 },
      { id: "tropical_drink", qty: 150 },
      { id: "red_extract", qty: 150 },
      { id: "blue_extract", qty: 150 },
      { id: "refreshing_vial", qty: 2 }
    ]
  },
  {
    id: "coconut_clogs",
    name: "Coconut Clogs",
    icon: "🩴",
    group: "gear",
    category: "Экипировка • Ботинки",
    theme: "accent",
    requirementNote: "Покупаются в Coconut Shop (35 пчёл)",
    materials: [
      { id: "honey", qty: 10000000000 },
      { id: "coconut", qty: 150 },
      { id: "tropical_drink", qty: 50 },
      { id: "glue", qty: 100 },
      { id: "oil", qty: 100 },
      { id: "refreshing_vial", qty: 1 }
    ]
  },
  {
    id: "gummy_boots",
    name: "Gummy Boots",
    icon: "🥾",
    group: "gear",
    category: "Экипировка • Ботинки",
    theme: "white",
    requirementNote: "Покупаются в Gummy Bear's Lair",
    materials: [
      { id: "honey", qty: 100000000000 },
      { id: "glue", qty: 500 },
      { id: "glitter", qty: 250 },
      { id: "red_extract", qty: 250 },
      { id: "blue_extract", qty: 250 }
    ]
  },
  {
    id: "coconut_belt",
    name: "Coconut Belt",
    icon: "🥥",
    group: "gear",
    category: "Экипировка • Пояс",
    theme: "accent",
    requirementNote: "Покупается в Coconut Shop",
    materials: [
      { id: "honey", qty: 7500000000000 },
      { id: "coconut", qty: 500 },
      { id: "tropical_drink", qty: 1500 },
      { id: "purple_potion", qty: 200 },
      { id: "hard_wax", qty: 200 },
      { id: "turpentine", qty: 3 }
    ]
  },

  // === Инструменты ===
  {
    id: "petal_wand",
    name: "Petal Wand",
    icon: "🪄",
    group: "tools",
    category: "Инструмент • Мид-гейм",
    theme: "white",
    requirementNote: "Покупается в Petal Shop (35 пчёл, нужен 1 Spirit Petal)",
    materials: [
      { id: "honey", qty: 1500000000 },
      { id: "spirit_petal", qty: 1 },
      { id: "star_jelly", qty: 10 },
      { id: "glitter", qty: 25 },
      { id: "enzymes", qty: 75 }
    ]
  },
  {
    id: "tide_popper",
    name: "Tide Popper",
    icon: "🌊",
    group: "tools",
    category: "Инструмент • Синий улей",
    theme: "blue",
    requirementNote: "Требуется 250 квестов Bucko Bee для покупки",
    milestone: { key: "bucko_quests", label: "Квесты Bucko Bee", icon: "📜", target: 250 },
    materials: [
      { id: "honey", qty: 2500000000000 },
      { id: "blue_extract", qty: 1500 },
      { id: "stinger", qty: 150 },
      { id: "tropical_drink", qty: 150 },
      { id: "swirled_wax", qty: 75 },
      { id: "super_smoothie", qty: 50 }
    ]
  },
  {
    id: "dark_scythe",
    name: "Dark Scythe",
    icon: "🔥",
    group: "tools",
    category: "Инструмент • Красный улей",
    theme: "red",
    requirementNote: "Требуется 250 квестов Riley Bee для покупки",
    milestone: { key: "riley_quests", label: "Квесты Riley Bee", icon: "📜", target: 250 },
    materials: [
      { id: "honey", qty: 2500000000000 },
      { id: "red_extract", qty: 1500 },
      { id: "stinger", qty: 150 },
      { id: "hard_wax", qty: 100 },
      { id: "caustic_wax", qty: 50 },
      { id: "super_smoothie", qty: 50 }
    ]
  },
  {
    id: "gummyballer",
    name: "Gummyballer",
    icon: "🍬",
    group: "tools",
    category: "Инструмент • Белый улей",
    theme: "white",
    requirementNote: "Требуются Gummy Mask, Gummy Boots и Goo Grandmaster Badge",
    materials: [
      { id: "honey", qty: 10000000000000 },
      { id: "glue", qty: 1500 },
      { id: "gumdrops", qty: 2000 },
      { id: "caustic_wax", qty: 50 },
      { id: "super_smoothie", qty: 50 },
      { id: "turpentine", qty: 5 }
    ]
  },

  // === Плантаторы ===
  {
    id: "candy_planter",
    name: "Candy Planter",
    icon: "🍭",
    group: "planters",
    category: "Плантатор • Ранний",
    theme: "white",
    requirementNote: "Покупается в Dapper Bear's Shop",
    materials: [
      { id: "honey", qty: 5000000 },
      { id: "gumdrops", qty: 100 },
      { id: "magic_bean", qty: 5 },
      { id: "soft_wax", qty: 5 }
    ]
  },
  {
    id: "blue_clay_planter",
    name: "Blue Clay Planter",
    icon: "🪴",
    group: "planters",
    category: "Плантатор • Синий",
    theme: "blue",
    requirementNote: "Покупается в Blue HQ",
    materials: [
      { id: "honey", qty: 10000000 },
      { id: "blue_extract", qty: 15 },
      { id: "magic_bean", qty: 10 },
      { id: "soft_wax", qty: 15 }
    ]
  },
  {
    id: "red_clay_planter",
    name: "Red Clay Planter",
    icon: "🪴",
    group: "planters",
    category: "Плантатор • Красный",
    theme: "red",
    requirementNote: "Покупается в Red HQ",
    materials: [
      { id: "honey", qty: 10000000 },
      { id: "red_extract", qty: 15 },
      { id: "magic_bean", qty: 10 },
      { id: "soft_wax", qty: 15 }
    ]
  },
  {
    id: "tacky_planter",
    name: "Tacky Planter",
    icon: "🪴",
    group: "planters",
    category: "Плантатор • Мид-гейм",
    theme: "accent",
    requirementNote: "Покупается в Dapper Bear's Shop",
    materials: [
      { id: "honey", qty: 50000000 },
      { id: "magic_bean", qty: 10 },
      { id: "purple_potion", qty: 1 },
      { id: "hard_wax", qty: 5 },
      { id: "soft_wax", qty: 20 }
    ]
  },
  {
    id: "pesticide_planter",
    name: "Pesticide Planter",
    icon: "☣️",
    group: "planters",
    category: "Плантатор • Мид-гейм",
    theme: "accent",
    requirementNote: "Покупается в Dapper Bear's Shop",
    materials: [
      { id: "honey", qty: 750000000 },
      { id: "magic_bean", qty: 25 },
      { id: "neonberry", qty: 25 },
      { id: "glue", qty: 15 },
      { id: "caustic_wax", qty: 3 },
      { id: "hard_wax", qty: 10 }
    ]
  },
  {
    id: "hydroponic_planter",
    name: "Hydroponic Planter",
    icon: "💧",
    group: "planters",
    category: "Плантатор • Синий",
    theme: "blue",
    requirementNote: "Покупается в Blue HQ",
    materials: [
      { id: "honey", qty: 75000000000 },
      { id: "blue_extract", qty: 750 },
      { id: "soft_wax", qty: 500 },
      { id: "caustic_wax", qty: 25 },
      { id: "magic_bean", qty: 75 }
    ]
  },
  {
    id: "heat_treated_planter",
    name: "Heat-Treated Planter",
    icon: "🌡️",
    group: "planters",
    category: "Плантатор • Красный",
    theme: "red",
    requirementNote: "Покупается в Red HQ",
    materials: [
      { id: "honey", qty: 75000000000 },
      { id: "red_extract", qty: 750 },
      { id: "hard_wax", qty: 150 },
      { id: "swirled_wax", qty: 25 },
      { id: "magic_bean", qty: 75 }
    ]
  },
  {
    id: "petal_planter",
    name: "Petal Planter",
    icon: "🌸",
    group: "planters",
    category: "Плантатор • Белый",
    theme: "white",
    requirementNote: "Покупается в Petal Shop (35 пчёл)",
    materials: [
      { id: "honey", qty: 5000000000000 },
      { id: "magic_bean", qty: 100 },
      { id: "glitter", qty: 100 },
      { id: "soft_wax", qty: 250 },
      { id: "swirled_wax", qty: 50 },
      { id: "super_smoothie", qty: 25 }
    ]
  },
  {
    id: "planter_of_plenty",
    name: "Planter of Plenty",
    icon: "🏆",
    group: "planters",
    category: "Плантатор • Эндгейм",
    theme: "accent",
    requirementNote: "Финальный эндгейм-плантатор (Dapper Bear's Shop)",
    materials: [
      { id: "honey", qty: 100000000000000 },
      { id: "magic_bean", qty: 100 },
      { id: "super_smoothie", qty: 100 },
      { id: "swirled_wax", qty: 100 },
      { id: "caustic_wax", qty: 100 },
      { id: "turpentine", qty: 25 }
    ]
  }
];


// === Блок «Где фармить нужный ресурс» ===
const FARM_GUIDES = [
  {
    id: "glitter",
    name: "Glitter",
    icon: "✨",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "глиттер блестки мун ростки мемори матч",
    bestShort: "Night / Extreme / Mega Memory Match + Moon Sprouts + Tunnel Bear и King Beetle",
    sources: [
      { tag: "🃏 Memory Match", text: "<strong>Night, Extreme и Mega Memory Match</strong> — один из самых стабильных и выгодных источников Glitter." },
      { tag: "🌙 Ростки и ночь", text: "<strong>Moon Sprouts</strong> (ночные ростки) и светлячки (Fireflies — редкий дроп)." },
      { tag: "👾 Боссы", text: "<strong>Tunnel Bear, King Beetle, Coconut Crab, Stump Snail и Mondo Chick</strong> регулярно дропают Glitter." },
      { tag: "🧪 Блендер", text: "<strong>25 Moon Charms + 1 Magic Bean</strong> (крафть только если Magic Beans с избытком)." }
    ],
    tip: "Не сжигай Glitter в крафт Star Jelly — в эндгейме Glitter нужен на бусты, Gummy Boots и Petal Planter."
  },
  {
    id: "glue",
    name: "Glue",
    icon: "🧴",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "клей глу диспенсер конфетный плантатор стамп гамми",
    bestShort: "Glue Dispenser (каждые 22ч) + Candy Planter 3× подряд на Stump Field (10 Glue)",
    sources: [
      { tag: "🧴 Диспенсер", text: "<strong>Glue Dispenser</strong> в Gummy Bear's Lair каждые 22 часа (до <strong>5 Glue</strong> за раз при Goo Grandmaster Badge)." },
      { tag: "🪴 Скрытый бонус плантатора", text: "<strong>Candy Planter 3 раза подряд</strong> до 100% на <strong>Stump Field</strong> → гарантированно <strong>10 Glue</strong> (КД ~7 дней)." },
      { tag: "👾 Мобы и ростки", text: "<strong>Stump Snail</strong> (много за килл), <strong>Werewolf</strong> (каждый час) и <strong>Gummy Sprouts</strong>." },
      { tag: "🧪 Блендер", text: "<strong>50 Gumdrops + 10 Royal Jelly</strong> — хороший способ конвертировать лишние Gumdrops." }
    ],
    tip: "Обязательно забегай в Glue Dispenser каждый день: за месяц на Goo Grandmaster набегает ~150+ бесплатного Glue."
  },
  {
    id: "caustic_wax",
    name: "Caustic Wax",
    icon: "🧪",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "едкий воск каустик плантаторы пафшрумы",
    bestShort: "Плантаторы по таблице воска (КД ~36 дней) + Epic/Legendary/Mythic Puffshrooms",
    sources: [
      { tag: "🪴 Плантаторы (КД ~36 дней)", text: "Гарантированные и частые связки: <strong>Red Clay на Clover</strong>, <strong>Candy на Mt Top</strong>, <strong>Tacky на Bamboo</strong>, <strong>Pesticide на Rose/Pepper</strong>, <strong>Heat-Treated на Strawberry</strong>, <strong>Hydroponic на Blue Flower</strong>, <strong>Petal на Clover</strong>." },
      { tag: "🍄 Puffshrooms", text: "Падает с <strong>Epic, Legendary и Mythic</strong> пафшрумов (особенно в паф-ранах с командой)." },
      { tag: "🧪 Блендер", text: "<strong>5 Hard Wax + 5 Enzymes + 25 Neonberries + 5 252 Royal Jelly</strong>." }
    ],
    tip: "Сверяй точные связки «плантатор + поле» в шпаргалке по воску — их нужно крутить по КД раз в ~36 дней.",
    guideImage: "img/wax.webp",
    guideLabel: "🖼️ Открыть схему воска"
  },
  {
    id: "swirled_wax",
    name: "Swirled Wax",
    icon: "🌀",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "крученый воск свирл плантаторы пафшрумы",
    bestShort: "Плантаторы по таблице воска (КД ~36 дней) + Rare+ Puffshrooms",
    sources: [
      { tag: "🪴 Плантаторы (КД ~36 дней)", text: "Связки: <strong>Blue Clay на Clover / Pine Tree</strong>, <strong>Tacky на Pumpkin</strong>, <strong>Pesticide на Strawberry</strong>, <strong>Hydroponic на Bamboo</strong>, <strong>Heat-Treated на Coconut</strong>, <strong>Petal на Strawberry</strong>, <strong>Planter of Plenty (×5)</strong>." },
      { tag: "🍄 Puffshrooms", text: "Регулярно падает с <strong>Rare, Epic, Legendary и Mythic</strong> пафшрумов — один из лучших активных источников." },
      { tag: "🧪 Блендер", text: "<strong>3 Hard Wax + 9 Soft Wax + 6 Purple Potions + 3 333 Royal Jelly</strong>." }
    ],
    tip: "Для Tide Popper (75 Swirled Wax) старайся закрывать максимум бесплатных дропов с плантаторов и паф-ранов, чтобы не сжечь все Purple Potions.",
    guideImage: "img/wax.webp",
    guideLabel: "🖼️ Открыть схему воска"
  },
  {
    id: "hard_wax",
    name: "Hard Wax",
    icon: "🧱",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "твердый воск хард плантаторы пафшрумы",
    bestShort: "Puffshrooms + плантаторы (Red Clay, Pesticide, Candy, Tacky, Heat-Treated)",
    sources: [
      { tag: "🪴 Плантаторы", text: "<strong>Red Clay, Pesticide, Heat-Treated, Candy и Tacky Planter</strong> стабильно дают Hard Wax при авто-фарме макросом." },
      { tag: "🍄 Puffshrooms", text: "Частый дроп с пафшрумов почти всех редкостей (даже с Common/Rare)." },
      { tag: "🃏 Memory Match", text: "<strong>Extreme и Night Memory Match</strong> периодически дают Hard Wax." },
      { tag: "🧪 Блендер", text: "<strong>3 Soft Wax + 3 Enzymes + 33 Bitterberries + 33 Royal Jelly</strong>." }
    ],
    guideImage: "img/planters.webp",
    guideLabel: "🖼️ Таблица плантаторов"
  },
  {
    id: "soft_wax",
    name: "Soft Wax",
    icon: "🕯️",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "мягкий воск софт плантаторы пафшрумы",
    bestShort: "Постоянная ротация плантаторов в макросе + Puffshrooms",
    sources: [
      { tag: "🪴 Плантаторы", text: "Массово падает почти со всех плантаторов (<strong>Plastic, Candy, Red/Blue Clay, Tacky, Pesticide</strong>) — при работе макроса копится само." },
      { tag: "🍄 Puffshrooms", text: "Очень частый дроп даже с обычных низкоуровневых пафшрумов." },
      { tag: "🧪 Блендер", text: "<strong>5 Honeysuckles + 1 Oil + 1 Enzymes + 10 Royal Jelly</strong> (лучше крафтить только при срочной нехватке)." }
    ],
    guideImage: "img/planters.webp",
    guideLabel: "🖼️ Таблица плантаторов"
  },
  {
    id: "super_smoothie",
    name: "Super Smoothie",
    icon: "🥤",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "супер смузи пластик плантатор изобилия блендер",
    bestShort: "Plastic Planter (раз в 36 дней) + крафт в Блендере + Beesmas-каталог",
    sources: [
      { tag: "🪴 Скрытый бонус плантаторов", text: "<strong>Plastic Planter</strong> на любом поле раз в ~36 дней даёт <strong>1 Super Smoothie</strong>. <strong>Planter of Plenty на Bamboo</strong> раз в ~36 дней — сразу <strong>10 шт.</strong>" },
      { tag: "🧪 Блендер", text: "<strong>3 Neonberries + 3 Star Jellies + 3 Purple Potions + 6 Tropical Drinks</strong> — основной стабильный способ набрать 50 шт. на эндгейм-инструмент." },
      { tag: "🎄 Ивенты", text: "Во время Beesmas часто продаётся выгодным паком в каталоге Bee Bear." }
    ],
    tip: "Не забывай ставить Plastic Planter раз в месяц, чтобы не терять бесплатный Super Smoothie.",
    guideImage: "img/wax.webp",
    guideLabel: "🖼️ Схема бонусов плантаторов"
  },
  {
    id: "purple_potion",
    name: "Purple Potion",
    icon: "🟣",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "фиолетовое зелье пурпл поушен блендер",
    bestShort: "Крафт в Блендере (3 Neon + 3 Red + 3 Blue Extract + 3 Glue) + редкий дроп с пафшрумов",
    sources: [
      { tag: "🧪 Блендер", text: "<strong>3 Neonberries + 3 Red Extracts + 3 Blue Extracts + 3 Glue</strong> — главный и предсказуемый источник." },
      { tag: "🍄 Пафшрумы и Memory Match", text: "Редкий дроп с высоких <strong>Puffshrooms</strong>, <strong>Night / Extreme Memory Match</strong> и <strong>Festive Planter</strong>." }
    ],
    tip: "Если копишь на Coconut Belt (200 Purple Potions) или Tide Popper, экономь Purple Potion и не жги их в Wind Shrine по пустякам."
  },
  {
    id: "turpentine",
    name: "Turpentine",
    icon: "🏺",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "турпентин скипидар мифик пафшрум ретро рбк самовар",
    bestShort: "Mythic Puffshroom (гарант) + Samovar (25-й сбор на Beesmas) + Retro топ-25 + Блендер",
    sources: [
      { tag: "🍄 Puffshrooms", text: "<strong>Mythic Puffshroom</strong> гарантированно даёт <strong>1 Turpentine</strong> (лучший способ в паф-пати)." },
      { tag: "🕹️ Челленджи", text: "<strong>Retro Swarm Challenge</strong> (топ-25 ежедневного лидерборда) и редкий дроп на высоких раундах <strong>Robo Bear Challenge</strong>." },
      { tag: "🪴 Ивенты и плантаторы", text: "<strong>Dapper Bear's Samovar</strong> (25-е использование на Beesmas) и <strong>Planter of Plenty</strong> (раз в 36 дней)." },
      { tag: "🧪 Блендер", text: "<strong>10 Super Smoothies + 10 Caustic Wax + 100 Star Jellies + 1 000 Honeysuckles</strong> (очень дорого — используй, только если не хватает последних 1–2 шт.)." }
    ],
    guideImage: "img/puffshroom-path.webp",
    guideLabel: "🖼️ Маршруты пафшрумов"
  },
  {
    id: "bitterberry",
    name: "Bitterberry",
    icon: "🫒",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "биттерберри горькие ягоды мондо чик пестицид пафшрумы",
    bestShort: "Mondo Chick + Pesticide Planter + Puffshrooms + боссы (King Beetle / Crab / Snail)",
    sources: [
      { tag: "🐥 Mondo Chick", text: "Спавнится каждый час в <strong>xx:00</strong> — чем быстрее убиваешь, тем лучше лут, Bitterberries сыплются пачками." },
      { tag: "🪴 Плантаторы", text: "<strong>Pesticide Planter</strong> — лучший плантатор на горькие ягоды (плюс попутно даёт Neonberries и воск)." },
      { tag: "🍄 Puffshrooms и боссы", text: "Массово падает с <strong>Puffshrooms</strong> любых уровней, а также с <strong>King Beetle, Tunnel Bear, Coconut Crab и Stump Snail</strong>." }
    ],
    guideImage: "img/planters.webp",
    guideLabel: "🖼️ Таблица плантаторов"
  },
  {
    id: "neonberry",
    name: "Neonberry",
    icon: "💠",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "неонберри неонки пестицид цепочка пафшрумы мондо",
    bestShort: "Цепочка Pesticide Planter (Stump → Mt Top → Coconut = 25+ шт., КД 7 дней) + Rare+ Puffshrooms",
    sources: [
      { tag: "🪴 Недельная цепочка", text: "Вырасти <strong>Pesticide Planter до 100%</strong> строго в порядке: <strong>Stump → Mountain Top → Coconut</strong> → гарантированно <strong>25+ Neonberries</strong> (КД 7 дней)." },
      { tag: "🍄 Puffshrooms", text: "Регулярно падают с <strong>Rare, Epic, Legendary и Mythic</strong> пафшрумов." },
      { tag: "👾 Боссы и RBC", text: "<strong>Mondo Chick</strong>, <strong>Robo Bear Challenge</strong>, редкий дроп с Coconut Crab / Tunnel Bear / King Beetle." }
    ],
    guideImage: "img/planters.webp",
    guideLabel: "🖼️ Таблица плантаторов"
  },
  {
    id: "honeysuckle",
    name: "Honeysuckle",
    icon: "🌼",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "ханисакл жимолость плантаторы самовар даппер пафшрумы",
    bestShort: "Постоянные плантаторы в макросе (Candy / Tacky / Plastic / Petal) + Puffshrooms + Samovar",
    sources: [
      { tag: "🪴 Плантаторы", text: "Самый стабильный АФК-источник: постоянно крути <strong>Candy, Plastic, Tacky, Petal</strong> в макросе — Honeysuckles копятся сотнями." },
      { tag: "🍄 Puffshrooms и квесты", text: "Часто падают с <strong>Puffshrooms</strong> и за квесты <strong>Dapper Bear</strong>." },
      { tag: "🫖 Beesmas", text: "<strong>Dapper Bear's Samovar</strong> выдаёт много Honeysuckles при каждом сборе." }
    ],
    tip: "Отключи авто-использование Honeysuckles в инвентаре, пока копишь на Turpentine (нужно 1 000 шт. на 1 крафт) или Soft Wax."
  },
  {
    id: "micro_converter",
    name: "Micro-Converter",
    icon: "🔋",
    category: "Спец-предметы",
    verifiedAt: "",
    keywords: "микро конвертер микроконвертер синяя глина паук мондо мемори",
    bestShort: "Blue Clay Planter на Spider Field (13–19 шт.) + Mondo Chick + Memory Match + боссы",
    sources: [
      { tag: "🪴 Топовая связка плантатора", text: "<strong>Blue Clay Planter на Spider Field</strong> по таблице воска даёт сразу <strong>13–19 Micro-Converters</strong> (лучший разовый дроп)." },
      { tag: "🐥 Mondo Chick и боссы", text: "<strong>Mondo Chick</strong> (каждый час в xx:00), <strong>King Beetle, Tunnel Bear и Coconut Crab</strong>." },
      { tag: "🃏 Memory Match и квесты", text: "Все <strong>Memory Match</strong> (особенно Extreme/Mega), квесты Brown / Polar / Riley / Bucko и Festive Gift." }
    ],
    tip: "Стандартный лимит в рюкзаке — <strong>15 шт.</strong> (сверх лимита можно получить только за квесты или подарки). Если копишь на буст — не трать их на обычный фарм.",
    guideImage: "img/wax.webp",
    guideLabel: "🖼️ Схема бонусов плантаторов"
  },
  {
    id: "stinger",
    name: "Stinger",
    icon: "🗡️",
    category: "Спец-предметы",
    verifiedAt: "",
    keywords: "стингер жало вишес би вишиус кактус термообработанный",
    bestShort: "Охота на Vicious Bee ночью (6 полей) + Heat-Treated Planter на Cactus Field (10+ шт.)",
    sources: [
      { tag: "🌙 Vicious Bee (главный фарм)", text: "Каждую ночь проверяй 6 полей: <strong>Clover, Spider, Cactus, Rose, Mountain Top, Pepper</strong>. Первая победа за день даёт ежедневный бонус Stingers." },
      { tag: "🪴 Плантатор", text: "<strong>Heat-Treated Planter на Cactus Field</strong> даёт <strong>10+ Stingers</strong> (по таблице бонусов плантаторов)." },
      { tag: "🃏 Прочее", text: "<strong>Night Memory Match</strong> и квесты. Stinger Dispenser (10 билетов за 1 шт.) — только в крайнем случае." }
    ],
    guideImage: "img/wax.webp",
    guideLabel: "🖼️ Схема бонусов плантаторов"
  },
  {
    id: "tropical_drink",
    name: "Tropical Drink",
    icon: "🍹",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "тропикал дринк напиток кокосовый краб кокос блендер",
    bestShort: "Coconut Crab каждые 36ч (главный источник) + крафт в Блендере (10 Coconuts + 2 Enzymes + 2 Oil)",
    sources: [
      { tag: "🦀 Coconut Crab", text: "Убивай по КД (36ч, с Gifted Vicious ~30.6ч) — за один килл падает много Tropical Drinks и Coconuts." },
      { tag: "🥥 Coconut Field", text: "Редкий дроп со сбора и с ростков на Coconut Field." },
      { tag: "🧪 Блендер", text: "<strong>10 Coconuts + 2 Enzymes + 2 Oil</strong> — особенно удобно, когда кокосов уже сотни после краба." }
    ]
  },
  {
    id: "blue_extract",
    name: "Blue Extract",
    icon: "🔵",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "блю экстракт синий экстракт черника бако синяя глина",
    bestShort: "Blue Clay на синих полях (10–20 шт.) + квесты Bucko Bee + Блендер (50 Blueberries + 10 RJ)",
    sources: [
      { tag: "🪴 Плантаторы", text: "<strong>Blue Clay Planter на синем поле</strong> даёт <strong>10–20 Blue Extracts</strong>; также хорошо падает с <strong>Hydroponic Planter</strong>." },
      { tag: "📜 Квесты и боссы", text: "Квесты <strong>Bucko Bee</strong>, <strong>King Beetle</strong>, <strong>Tunnel Bear</strong>, <strong>Coconut Crab</strong> и синие ростки." },
      { tag: "🧪 Блендер", text: "<strong>50 Blueberries + 10 Royal Jelly</strong> — при макросе на Pine Tree черники всегда хватает на массовый крафт." }
    ],
    guideImage: "img/wax.webp",
    guideLabel: "🖼️ Схема бонусов плантаторов"
  },
  {
    id: "red_extract",
    name: "Red Extract",
    icon: "🔴",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "ред экстракт красный экстракт клубника райли красная глина",
    bestShort: "Red Clay / Heat-Treated Planter + квесты Riley Bee + Блендер (50 Strawberries + 10 RJ)",
    sources: [
      { tag: "🪴 Плантаторы", text: "<strong>Red Clay Planter</strong> и <strong>Heat-Treated Planter</strong> на красных полях стабильно приносят Red Extracts." },
      { tag: "📜 Квесты и боссы", text: "Квесты <strong>Riley Bee</strong>, <strong>King Beetle</strong>, <strong>Tunnel Bear</strong>, <strong>Coconut Crab</strong> и красные ростки." },
      { tag: "🧪 Блендер", text: "<strong>50 Strawberries + 10 Royal Jelly</strong> — быстрый массовый крафт после фарм-сессий и ростков на Strawberry/Rose/Pepper." }
    ],
    guideImage: "img/planters.webp",
    guideLabel: "🖼️ Таблица плантаторов"
  },
  {
    id: "enzymes",
    name: "Enzymes",
    icon: "🧫",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "энзимы ананас блендер мемори матч боссы",
    bestShort: "Блендер (50 Pineapples + 10 RJ) + ростки на Pineapple Patch + Memory Match / боссы",
    sources: [
      { tag: "🧪 Блендер (основной)", text: "<strong>50 Pineapples + 10 Royal Jelly</strong> — быстрее всего набить ананасы ростками на <strong>Pineapple Patch</strong> и перегнать в Блендере." },
      { tag: "👾 Мобы и боссы", text: "<strong>Spider, Werewolf, Mantis, Tunnel Bear, Coconut Crab</strong> и Memory Match." },
      { tag: "🪴 Плантаторы", text: "<strong>Tacky, Pesticide и Petal Planter</strong> на Pineapple / белых полях." }
    ]
  },
  {
    id: "oil",
    name: "Oil",
    icon: "🛢️",
    category: "Блендер и баффы",
    verifiedAt: "",
    keywords: "ойл масло семечки подсолнух блендер",
    bestShort: "Блендер (50 Sunflower Seeds + 10 RJ) + ростки на Sunflower Field + Werewolf / боссы",
    sources: [
      { tag: "🧪 Блендер (основной)", text: "<strong>50 Sunflower Seeds + 10 Royal Jelly</strong> — самый быстрый способ: кидаешь ростки на <strong>Sunflower Field</strong> и крафтишь пачками." },
      { tag: "👾 Мобы и Memory Match", text: "<strong>Werewolf, Tunnel Bear, King Beetle</strong> и Memory Match." },
      { tag: "🪴 Плантаторы", text: "<strong>Tacky, Plastic и Petal Planter</strong> на стартовых полях (Sunflower / Dandelion)." }
    ]
  },
  {
    id: "star_jelly",
    name: "Star Jelly",
    icon: "⭐",
    category: "Воск и редкие",
    verifiedAt: "",
    keywords: "стар желе звездное желе краб мемори петал плантатор",
    bestShort: "Coconut Crab + Extreme/Night Memory Match + Petal Planter + Mondo Chick",
    sources: [
      { tag: "🦀 Боссы", text: "<strong>Coconut Crab</strong> (падает сразу по несколько штук), <strong>Mondo Chick</strong> и <strong>Tunnel Bear</strong>." },
      { tag: "🃏 Memory Match и плантаторы", text: "<strong>Extreme / Night Memory Match</strong> и <strong>Petal Planter</strong> (один из фирменных дропов)." },
      { tag: "⚠️ Блендер", text: "Крафт (100 RJ + 3 Glitter) крайне невыгоден — <strong>береги Glitter</strong> и фарми Star Jelly с боссов и Memory Match." }
    ]
  },
  {
    id: "magic_bean",
    name: "Magic Bean",
    icon: "🌱",
    category: "Спец-предметы",
    verifiedAt: "",
    keywords: "магический боб бобы ростки мемори матч боссы",
    bestShort: "Memory Match (все виды) + King Beetle / Tunnel Bear / Coconut Crab / Mondo Chick",
    sources: [
      { tag: "🃏 Memory Match", text: "Стабильный ежедневный приток из <strong>Memory Match (Mega, Night, Extreme)</strong>." },
      { tag: "👾 Боссы и квесты", text: "<strong>King Beetle, Tunnel Bear, Coconut Crab, Mondo Chick</strong>, а также квесты <strong>Brown Bear</strong> и <strong>Spirit Bear</strong>." },
      { tag: "💡 Совет", text: "Не покупай бобы за 20 билетов в Ticket Tent без острой необходимости — лучше копить их с боссов и Memory Match." }
    ]
  },
  {
    id: "coconut",
    name: "Coconut",
    icon: "🥥",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "кокос кокосы краб поле диспенсер",
    bestShort: "Coconut Crab (главный источник) + ростки на Coconut Field + Coconut Dispenser",
    sources: [
      { tag: "🦀 Coconut Crab", text: "Самый быстрый способ набирать кокосы десятками каждые 36 часов (~30.6ч с Gifted Vicious)." },
      { tag: "🥥 Coconut Field", text: "Падают при сборе, с <strong>Coconut Dispenser</strong> и с ростков прямо на Coconut Field." }
    ]
  },
  {
    id: "gumdrops",
    name: "Gumdrops",
    icon: "🍬",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "гамдропс мармеладки конфетный плантатор мобы ростки",
    bestShort: "Candy Planter + Gummy Sprouts + регулярный фарм мобов (Bug Run в макросе)",
    sources: [
      { tag: "🪴 Плантаторы и ростки", text: "<strong>Candy Planter</strong> (стабильно даёт сладости) и <strong>Gummy Sprouts</strong>." },
      { tag: "🪲 Мобы (Bug Run)", text: "<strong>Ladybug, Rhino Beetle, Spider, Mantis, Scorpion, Werewolf</strong> — при включённом Bug Run в макросе копятся сами." },
      { tag: "⚠️ Диспенсер", text: "Gumdrop Dispenser (1 билет = 3 Gumdrops) стоит использовать только если срочно добиваешь Gummy Bee или буст." }
    ]
  },
  {
    id: "moon_charm",
    name: "Moon Charm",
    icon: "🌙",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "мун чарм лунные амулеты светлячки ночь ростки",
    bestShort: "Светлячки ночью (Fireflies) + Moon Sprouts + Night Memory Match",
    sources: [
      { tag: "✨ Светлячки (Fireflies)", text: "Ночью бегай по кругу светлячков на поле — самый быстрый активный фарм Moon Charms." },
      { tag: "🌙 Ростки и Memory Match", text: "<strong>Moon Sprouts</strong>, <strong>Night Memory Match</strong> и дроп с ночных мобов / King Beetle / Werewolf." }
    ]
  },
  {
    id: "strawberry",
    name: "Strawberry",
    icon: "🍓",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "клубника ростки красные поля макрос",
    bestShort: "Ростки (Sprouts) на Strawberry / Rose / Pepper + макрос на красных полях",
    sources: [
      { tag: "🌱 Ростки (быстро)", text: "Кидай Magic Beans на <strong>Strawberry Field</strong> (или Rose/Pepper) — лучший способ быстро набить тысячи клубники под Red Extract." },
      { tag: "🤖 Макрос и плантаторы", text: "Сбор на красных полях, <strong>Ladybug / Scorpion</strong> и <strong>Red Clay / Candy Planter</strong>." }
    ]
  },
  {
    id: "blueberry",
    name: "Blueberry",
    icon: "🫐",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "черника ростки синие поля сосна макрос",
    bestShort: "Макрос на Pine Tree Forest + ростки (Sprouts) на Blue Flower / Bamboo / Pine Tree",
    sources: [
      { tag: "🌲 Макрос и ростки", text: "При макросе на <strong>Pine Tree Forest</strong> черника копится сама тысячами; для ускорения кидай ростки на <strong>Blue Flower / Bamboo / Pine Tree</strong>." },
      { tag: "🪲 Мобы и плантаторы", text: "<strong>Rhino Beetle / Mantis</strong> и <strong>Blue Clay / Hydroponic Planter</strong>." }
    ]
  },
  {
    id: "pineapple",
    name: "Pineapple",
    icon: "🍍",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "ананас ростки ананасовое поле энзимы",
    bestShort: "Ростки (Sprouts) на Pineapple Patch + макрос на Pineapple Patch",
    sources: [
      { tag: "🌱 Ростки (быстро)", text: "Кидай ростки на <strong>Pineapple Patch</strong> (вместе с другом быстрее чистить и делить бобы) — главный источник ананасов под Enzymes." },
      { tag: "🪴 Плантаторы и мобы", text: "<strong>Mantis</strong> на Pineapple Patch, <strong>Candy / Tacky / Petal Planter</strong>." }
    ]
  },
  {
    id: "sunflower_seed",
    name: "Sunflower Seed",
    icon: "🌻",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "семечки подсолнух ростки масло ойл",
    bestShort: "Ростки (Sprouts) на Sunflower Field + Tacky Planter на стартовых полях",
    sources: [
      { tag: "🌱 Ростки (быстро)", text: "Кидай Magic Beans на <strong>Sunflower Field</strong> — мгновенный набор семечек под крафт Oil." },
      { tag: "🪴 Плантаторы", text: "<strong>Tacky Planter</strong> на Sunflower / Dandelion / Clover (ускоренный рост в стартовой зоне и частый дроп семечек)." }
    ]
  },
  {
    id: "royal_jelly",
    name: "Royal Jelly",
    icon: "👑",
    category: "Ягоды и базовые",
    verifiedAt: "",
    keywords: "роял желе роялки диспенсер мед",
    bestShort: "Royal Jelly Dispenser возле Star Hall (1 000 000 мёда = 1 RJ)",
    sources: [
      { tag: "🍯 Диспенсер (главный)", text: "<strong>Royal Jelly Dispenser</strong> рядом со Star Hall: <strong>1M мёда = 1 RJ</strong> (1 000 RJ = 1B мёда, 100 000 RJ = 100B мёда)." },
      { tag: "👾 Попутный фарм", text: "Падает с мобов, плантаторов, Memory Match и ростков, но на крупные крафты (Swirled/Caustic Wax) проще докупать за мёд." }
    ]
  },
  {
    id: "cloud_vial",
    name: "Cloud Vial",
    icon: "☁️",
    category: "Спец-предметы",
    verifiedAt: "",
    keywords: "клауд виал облако винди би винд храм фавор",
    bestShort: "Wild Windy Bee (спавн на полях или призыв через донат в Wind Shrine)",
    sources: [
      { tag: "🌪️ Wild Windy Bee", text: "Побеждай Wild Windy Bee (обращай внимание на дрожание колокольчиков у Wind Shrine) — гарантированно падают Cloud Vials." },
      { tag: "🌬️ Призыв", text: "Донат <strong>5–10 Field Dice</strong> или <strong>1–2 Star Jellies</strong> в Wind Shrine часто призывает Wild Windy Bee." }
    ],
    tip: "Лимит в инвентаре — <strong>10 шт.</strong> Лишние Cloud Vials лучше сразу сливать в Wind Shrine для прокачки <strong>Favor</strong> и более сильных ветров."
  },
  {
    id: "field_dice",
    name: "Field / Smooth / Loaded Dice",
    icon: "🎲",
    category: "Спец-предметы",
    verifiedAt: "",
    keywords: "кубики дайсы филд дайс смус лоадед буст",
    bestShort: "Puffshrooms + плантаторы + Memory Match + крафт Smooth/Loaded Dice в Блендере",
    sources: [
      { tag: "🎲 Field Dice", text: "Массово падают с <strong>Puffshrooms</strong>, <strong>плантаторов</strong>, <strong>Memory Match</strong>, <strong>Mondo Chick</strong>, <strong>Coconut Crab</strong> и квестов Riley/Bucko." },
      { tag: "🧪 Smooth Dice (Блендер)", text: "<strong>3 Field Dice + 3 Soft Wax + 3 Whirligigs + 3 Oil</strong>." },
      { tag: "🧪 Loaded Dice (Блендер)", text: "<strong>3 Smooth Dice + 3 Hard Wax + 3 Oil + 1 Glue</strong> — лучший инструмент для гарантированного апгрейда нужного поля перед бустом." }
    ]
  }
];


// === Гайд: Ваксы и Грибы (Puffshrooms) ===
const WAX_PUFF_GUIDE = {
  verifiedAt: "",
  waxesIntro: "Ваксы — предметы, которые напрямую меняют характеристики биквипов (как в положительную, так и в отрицательную сторону).",
  waxTypes: [
    "<strong>🕯️ Soft Wax</strong> — даёт <strong>1 прокрут</strong> улучшения и <strong>100%</strong> шанс на прок.",
    "<strong>🧱 Hard Wax</strong> — даёт <strong>2 прокрута</strong> улучшения и <strong>60%</strong> шанс на прок.",
    "<strong>🌀 Swirled Wax</strong> — меняет все статы биквипа и перекручивает все прокруты улучшений.",
    "<strong>🧪 Caustic Wax</strong> — даёт <strong>4 прокрута</strong> улучшения, но имеет <strong>25%</strong> шанс на прок и <strong>75%</strong> шанс сломать биквип.",
    "<strong>🟩 Debug Wax</strong> — почти как Caustic Wax, но со <strong>100%</strong> шансом на прок."
  ],
  waxSources: [
    "<strong>Грибы (Puffshrooms) и Блендер</strong> — 2 самых простых и частых способа получить все ваксы (кроме Debug): Soft падает с любых грибов, Hard — с <strong>Rare+</strong>, Swirled — с <strong>Epic+</strong>, Caustic — с <strong>Legendary+</strong>.",
    "<strong>Квесты</strong> — тоже дают ваксы, но способ долгий и невыгодный.",
    "<strong>Ежемесячные плантаторы (~раз в 36 дней):</strong> можно забирать до <strong>12 Swirled Wax</strong> и <strong>11 Caustic Wax</strong> за выращивание плантаторов на нужных полях (<em>Candy Planter на Cactus работает только 1 раз</em>).",
    "<strong>Debug Wax:</strong> выдаётся за <strong>2 последних квеста BBM</strong>."
  ],
  puffIntro: "В эрли-гейме грибы нужны, чтобы нафармить <strong>Soft / Hard Wax</strong> на начальные плантаторы — а плантаторы позволяют держать нектары, которые сильно баффают фарм.",
  puffSpawn: [
    "<strong>На xx:15 и xx:45 каждого часа</strong> — на случайном поле спавнится гриб 1-го уровня.",
    "<strong>С дымящихся плантаторов</strong> — плантатор начинает дымиться на <strong>95% роста</strong> (шанс зависит от плантатора). Для продвинутого фарма грибы нужно фармить <strong>только с плантаторов</strong>."
  ],
  puffMechanics: [
    "<strong>Где сажать плантаторы:</strong> обязательно ставь их <strong>как можно дальше от 15-й зоны</strong> — в 15-й зоне вы будете фармить уже разогнанные сильные грибы.",
    "<strong>Разгон уровня:</strong> грибы лучше всего поднимают уровень на полях, где они <strong>не были последние 8 прыжков</strong> (максимум за 1 прыжок — <strong>+4 уровня</strong>). Если гриб прыгает по полям, на которых был в <strong>последние 3 прыжка</strong>, его уровень уменьшается или остаётся прежним.",
    "<strong>Спавн на xx:15 / xx:45:</strong> такие грибы очень тяжело разогнать до высоких уровней."
  ],
  earlyGame: [
    "Фармятся только с грибов, которые спавнятся на <strong>xx:15 и xx:45</strong> каждого часа (пока нет хороших плантаторов).",
    "Старайся перегонять грибы в <strong>15-ю зону</strong>, чтобы их было легче лопать."
  ],
  midLateNotes: [
    "<strong>Обязательно собери команду (тиму):</strong> в идеале <strong>1 синий + 4 красных</strong> (подойдёт также 2 синих + 2 красных и т.д.). Уровень улья у всех — <strong>15+</strong>.",
    "<strong>Деградация наград:</strong> в течение дня качество выпадающих с грибов ресурсов постепенно снижается.",
    "<strong>Баффы под 18+ уровень:</strong> без баффов высокие грибы ломаются тяжело. Важно держать <strong>x4 на своём поле</strong> (в идеале), <strong>Purple Potion</strong>, <strong>Sticker Stack</strong> и <strong>нектары</strong>.",
    "<strong>Лучшая расстановка по полям:</strong> 1 синий — на <strong>Pine Tree</strong>; по одному красному — на <strong>Cactus, Pumpkin, Rose и Strawberry</strong>. Белые ульи обычно не берут: белая пыльца слишком требовательна, и 15-е белые дают мало импакта."
  ],
  lateSteps: [
    {
      phase: "Шаг 1",
      title: "Готовность команды",
      text: "Убедись, что все тиммейты готовы к сбору плантатора и старту забега."
    },
    {
      phase: "Шаг 2",
      title: "Разгон до 14–15 уровня",
      text: "Когда кто-то из команды собрал дымящийся плантатор, разгоняйте грибы до 14–15 уровня (можно и выше, но сложнее). Главное — не ломать грибы в 15-й зоне, пока их уровень ещё слишком низкий."
    },
    {
      phase: "Шаг 3",
      title: "Выход на позиции (16+ ур.)",
      text: "Как только в 15-й зоне начинают появляться грибы достаточно высокого уровня (16+), сообщи команде — все расходятся по своим полям и прожимают баффы (x4 поле, Purple Potion, Sticker Stack, нектары)."
    },
    {
      phase: "Шаг 4",
      title: "Фарм и коллы на 18+ Rare/Leg/Mythic",
      text: "Фармите грибы на своих полях. Если на твоём поле выпал ценный гриб (18+ ур., Legendary или Mythic) — сразу зови тиммейтов помочь сломать и заранее договоритесь делать так взаимно."
    }
  ],
  quickSchemes: [
    { label: "🖼️ Схема воска с плантаторов", img: "img/wax.webp", title: "Воск с плантаторов (Caustic & Swirled)" },
    { label: "🗺️ Карта перелётов грибов", img: "img/puffshroom-path.webp", title: "Маршруты пафшрумов (Puffshroom Path Guide)" },
    { label: "📊 Таблица пыльцы грибов (1–30 ур.)", img: "img/puffshroom-hp.webp", title: "Таблица пыльцы пафшрумов (1–30 ур.)" },
    { label: "🪴 Таблица плантаторов и шансов", img: "img/planters.webp", title: "Таблица плантаторов" }
  ]
};

// Короткие текстовые памятки
const MEMOS = [
  {
    title: "🍄 Пафшрумы (Puffshrooms)",
    verifiedAt: "",
    items: [
      "Спавнятся на сервере сами каждые полчаса: в xx:15 и xx:45.",
      "С Rare+ падают Neonberries, с Mythic — гарантированный Turpentine."
    ]
  },
  {
    title: "🧪 Недельная цепочка на Neonberries",
    verifiedAt: "",
    items: [
      "Вырасти Pesticide Planter до 100% строго в порядке:",
      "Stump Field → Mountain Top Field → Coconut Field",
      "Гарантированно даёт 25+ Neonberries. Кулдаун — 7 дней."
    ]
  },
  {
    title: "⏱️ Таймеры боссов и спавнов",
    verifiedAt: "",
    items: [
      "King Beetle — 24ч | Coconut Crab — 36ч | Tunnel Bear — 48ч | Stump Snail — 96ч.",
      "Gifted Vicious Bee сокращает время респавна всех мобов и боссов на 15%.",
      "Mondo Chick: спавнится каждый час в xx:00 (исчезает через 15 минут).",
      "Vicious Bee (6 полей): Clover, Spider, Cactus, Rose, Mountain Top, Pepper."
    ]
  },
  {
    title: "🍓 Шансы на одарённость от фруктов",
    verifiedAt: "",
    items: [
      "Rare (Редкие): 1 / 8 000",
      "Epic (Эпические): 1 / 10 000",
      "Legendary (Легендарные): 1 / 12 000",
      "Mythic (Мифические): 1 / 24 000",
      "Gifted Basic Bee из обычного Basic Egg: 1 / 287"
    ]
  },
  {
    title: "🍯 Приоритет нектаров под цвет улья",
    verifiedAt: "",
    items: [
      "Синий: Comforting → Motivating → Satisfying → Refreshing",
      "Красный: Invigorating → Refreshing → Motivating → Satisfying",
      "Белый: Satisfying → Motivating → Comforting → Refreshing"
    ]
  },
  {
    title: "🪴 Скрытые бонусы плантаторов",
    verifiedAt: "",
    items: [
      "Candy Planter 3 раза подряд на Stump Field → гарантированно 10 Glue (КД ~7 дней).",
      "Plastic Planter на любом поле → Super Smoothie (КД ~36 дней).",
      "Pesticide Planter (Stump → Mountain Top → Coconut) → 25+ Neonberries (КД 7 дней)."
    ]
  },
  {
    title: "⭐ Шпаргалка по SSA (Supreme Star Amulet)",
    verifiedAt: "",
    items: [
      "Синий улей: Pop Star + Star Shower",
      "Красный улей: Scorching Star + Star Saw",
      "Белый улей: Gummy Star + Star Saw"
    ]
  },
  {
    title: "🌬️ Донат в Wind Shrine",
    verifiedAt: "",
    items: [
      "Кулдаун между донатами — 1 час.",
      "Лучше всего для ветров перед бустом: Purple Potion, Cloud Vial, Field Dice, Star Jelly."
    ]
  }
];

// Шансы, диапазоны и игровые цвета мутаций пчёл
const BEE_MUTATIONS = {
  title: "🧬 Шансы и значения мутаций пчёл",
  subtitle: "Вероятность выпадения конкретного стата при получении мутации (через Bitterberry после Neonberry или Atomic Treat), возможный диапазон и цвет подписи в игре.",
  note: "Самые редкие мутации — +Movespeed, +Critical Chance и %Ability Rate (BAR): шанс каждой всего 1.7241% (~1 из 58 успешных мутаций), поэтому для них запасай больше Bitterberries и Neonberries.",
  verifiedAt: "",
  rows: [
    {
      stat: "% Convert Amount",
      ruLabel: "Конвертация (%)",
      chance: 17.2414,
      odds: "≈ 1 из 6",
      tier: "common",
      range: "10%–30%",
      step: "шаг 1%",
      colorHex: "#feca41",
      colorName: "Оранжевый"
    },
    {
      stat: "+ Convert Amount",
      ruLabel: "Конвертация (+)",
      chance: 8.6207,
      odds: "≈ 1 из 12",
      tier: "uncommon",
      range: "20–80",
      step: "шаг 1",
      colorHex: "#feca41",
      colorName: "Оранжевый"
    },
    {
      stat: "% Attack",
      ruLabel: "Атака (%)",
      chance: 17.2414,
      odds: "≈ 1 из 6",
      tier: "common",
      range: "5%–20%",
      step: "шаг 1%",
      colorHex: "#e83a36",
      colorName: "Красный"
    },
    {
      stat: "+ Attack",
      ruLabel: "Атака (+)",
      chance: 4.3103,
      odds: "≈ 1 из 23",
      tier: "rare",
      range: "1–2",
      step: "шаг 1",
      colorHex: "#e83a36",
      colorName: "Красный"
    },
    {
      stat: "% Gather Amount",
      ruLabel: "Сбор пыльцы (%)",
      chance: 17.2414,
      odds: "≈ 1 из 6",
      tier: "common",
      range: "10%–30%",
      step: "шаг 1%",
      colorHex: "#ceff80",
      colorName: "Салатовый"
    },
    {
      stat: "+ Gather Amount",
      ruLabel: "Сбор пыльцы (+)",
      chance: 8.6207,
      odds: "≈ 1 из 12",
      tier: "uncommon",
      range: "2–10",
      step: "шаг 1",
      colorHex: "#ceff80",
      colorName: "Салатовый"
    },
    {
      stat: "% Energy",
      ruLabel: "Энергия (%)",
      chance: 17.2414,
      odds: "≈ 1 из 6",
      tier: "common",
      range: "10%–40%",
      step: "шаг 1%",
      colorHex: "#ac8c58",
      colorName: "Коричневый"
    },
    {
      stat: "+ Instant Conversion",
      ruLabel: "Мгновенная конвертация",
      chance: 4.3103,
      odds: "≈ 1 из 23",
      tier: "rare",
      range: "8%–20%",
      step: "шаг 1%",
      colorHex: "#f3fe1e",
      colorName: "Жёлтый"
    },
    {
      stat: "+ Movespeed",
      ruLabel: "Скорость полёта",
      chance: 1.7241,
      odds: "1 из 58",
      tier: "ultra",
      range: "2–6",
      step: "шаг 1",
      colorHex: "#4fb8f0",
      colorName: "Голубой"
    },
    {
      stat: "+ Critical Chance",
      ruLabel: "Шанс крита",
      chance: 1.7241,
      odds: "1 из 58",
      tier: "ultra",
      range: "1%–3%",
      step: "шаг 1%",
      colorHex: "#47cf72",
      colorName: "Зелёный"
    },
    {
      stat: "% Ability Rate",
      ruLabel: "Частота способностей (BAR)",
      chance: 1.7241,
      odds: "1 из 58",
      tier: "ultra",
      range: "1%–5%",
      step: "шаг 1%",
      colorHex: "#b8a5ed",
      colorName: "Фиолетовый"
    }
  ]
};

// Гайд по Бисмасу (подготовка, очерёдность подарков по пыльце и цветочки для квестов)
const BEESMAS_GUIDE = {
  // Условный срок показа баннера и авторежима «Бисмас идёт» (не официальная дата окончания; поправить после объявления)
  event: { from: "2026-12-25", to: "2027-01-31" },
  prep: {
    verifiedAt: "",
    intro: "Бисмас (Beesmas) — главный зимний ивент Bee Swarm Simulator с праздничными квестами NPC, орнаментами на ёлку, каталогом Bee Bear, снежинками и пряничными мишками. Чем лучше подготовлен аккаунт до старта, тем быстрее ты откроешь подарки, машины и лимитированный каталог.",
    checklist: [
      { id: "bm_npcs", text: "Открыть всех NPC, переводчики (Bucko / Riley / Stick Bug) и доделать основные цепочки квестов" },
      { id: "bm_stickers", text: "Расширить Sticker Book и отложить редкие/сезонные стикеры под праздничные квесты и обмены в Hive Hub" },
      { id: "bm_beequips", text: "Открыть максимум слотов под биквипы у Dapper Bear и накопить воски (Soft, Hard, Caustic, Swirled Wax)" },
      { id: "bm_consumables", text: "Подготовить запас Tickets, Magic Beans, Micro-Converters, Field Dice, Glitter, Stingers и Cloud Vials" },
      { id: "bm_planters", text: "Держать готовые плантаторы для быстрого сбора 3–5 нектаров и выбивания пафшрумов в квестах" },
      { id: "bm_macro", text: "Настроить макрос на регулярный сбор Gingerbread House, Stockings, Feast, Samovar и Snow Machine" },
      { id: "bm_honeyday", text: "Не активировать подарок с Honeyday (x2 на 48 часов) впопыхах — оставить под свободное время и бусты" }
    ],
    blocks: [
      {
        title: "🎯 Квесты NPC и праздничные машины",
        items: [
          "<strong>Открой всех квестовых NPC заранее:</strong> чтобы сразу брать задания Бисмаса и вешать орнаменты на ёлку, нужны открытые зоны (до 35 пчёл), переводчики для <strong>Bucko Bee, Riley Bee и Stick Bug</strong>, а также доступ к <strong>Robo Bear</strong> и <strong>Dapper Bear</strong>.",
          "<strong>Орнаменты и машины:</strong> выполнение Бисмас-квестов открывает постоянные баффы на весь ивент (Ornaments) и полезные генераторы по кулдауну — <strong>Stockings, Wreath, Honeyday Candles, Feast, Gingerbread House, Snow Machine, Samovar, Lid Art</strong>.",
          "<strong>Уровень пчёл и амулеты:</strong> заранее подтяни уровень улья и боевые амулеты — на ивенте придётся регулярно закрывать <strong>Snowbear</strong>, <strong>Stick Bug</strong> и волны <strong>Robo Bear Challenge</strong>."
        ]
      },
      {
        title: "🏷️ Стикеры, биквипы и воски",
        items: [
          "<strong>Запас стикеров:</strong> в квестах Бисмаса NPC часто требуют конкретные стикеры — не отдавай редкие стикеры в Stack без нужды и держи свободные слоты под торговлю в <strong>Hive Hub</strong>.",
          "<strong>Слоты под биквипы:</strong> квесты <strong>Dapper Bear</strong> в приоритете — на Бисмасе выбиваются и покупаются топовые сезонные биквипы (<strong>Reindeer Antlers, Festive Wreath, Poinsettias, Elf Caps, Snow Tiara, Icicles, Toy Drum</strong> и др.).",
          "<strong>Копи воски:</strong> для ролла сильных бонусов на сезонных биквипах понадобится много <strong>Soft / Hard / Swirled / Caustic Wax</strong>."
        ]
      },
      {
        title: "🧪 Расходники, плантаторы и фарм валюты",
        items: [
          "<strong>Базовый запас:</strong> держи под рукой <strong>Magic Beans</strong> (ростки в квестах), <strong>Field Dice / Glitter</strong>, <strong>Micro-Converters</strong>, <strong>Stingers</strong> и <strong>Cloud Vials</strong>.",
          "<strong>Плантаторы и пафшрумы:</strong> держи плантаторы готовыми к сбору — задания на нектары и редкие пафшрумы встречаются почти в каждой линейке Бисмаса.",
          "<strong>Снежинки и Gingerbread Bears:</strong> обязательно собирай <strong>Gingerbread House</strong> (раз в 2 часа) и запускай <strong>Snow Machine / Snowbear</strong> в пати — пряничные мишки и снежинки нужны на каталог Bee Bear и одарение пчёл."
        ]
      },
      {
        title: "🛍️ Каталог Bee Bear и Honeyday",
        items: [
          "<strong>Не трать валюту в первый день:</strong> сначала накопи <strong>Snowflakes</strong> и <strong>Gingerbread Bears</strong> на самые ценные и лимитированные наборы (<strong>Turpentine, Super Smoothies, Swirled/Caustic Wax, Star Treat, праздничные биквипы, Mythic/Gifted Eggs</strong> и крупные бандлы).",
          "<strong>Выбирай подарки по цвету улья:</strong> первые праздничные подарки (<strong>Presents</strong>) всегда отдавай тем NPC, чьи баффы сильнее всего усиливают твой цвет пыльцы (смотри вкладку <strong>«🎁 Подарки по пыльце»</strong>).",
          "<strong>Береги Honeyday Event:</strong> крупный подарок с <strong>x2 Pollen &amp; Convert Rate на 48 часов</strong> открывай только тогда, когда готовы полные нектары, расходники, буст-ротация и время на фарм или макрос."
        ]
      }
    ]
  },
  gifts: {
    verifiedAt: "2026-01",
    intro: "Очерёдность, кому отдавать праздничные подарки (Presents) на Бисмасе в зависимости от цвета твоего улья — от самых приоритетных NPC к второстепенным.",
    note: "<strong>Важно для Синего улья:</strong> <strong>Panda Bear (Панда)</strong> берётся 5-м <strong>только с Tad Sync (тад синсом)</strong> — то есть при игре с синхронизированным тапко-альтом. Если играешь соло без Tad Sync, пропускай Панду и сразу переходи к Spirit Bear.",
    colors: [
      {
        id: "blue",
        label: "🔵 Синий улей (Блю)",
        theme: "blue",
        shortChain: "Бако → ББМ → Робо → Гамми → Панда (только с тад синсом) → Спирит → Чёрный → Стик → Учёный → Мама",
        order: [
          { name: "Bucko Bee", short: "Бако" },
          { name: "Bubble Bee Man", short: "ББМ" },
          { name: "Robo Bear", short: "Робо" },
          { name: "Gummy Bear", short: "Гамми" },
          { name: "Panda Bear", short: "Панда", note: "только с тад синсом (Tad Sync)" },
          { name: "Spirit Bear", short: "Спирит" },
          { name: "Black Bear", short: "Чёрный" },
          { name: "Stick Bug", short: "Стик" },
          { name: "Science Bear", short: "Учёный" },
          { name: "Mother Bear", short: "Мама" }
        ]
      },
      {
        id: "red",
        label: "🔴 Красный улей (Ред)",
        theme: "red",
        shortChain: "Стик → Спирит → Робо → Чёрный → Мама → Райли",
        order: [
          { name: "Stick Bug", short: "Стик" },
          { name: "Spirit Bear", short: "Спирит" },
          { name: "Robo Bear", short: "Робо" },
          { name: "Black Bear", short: "Чёрный" },
          { name: "Mother Bear", short: "Мама" },
          { name: "Riley Bee", short: "Райли" }
        ]
      },
      {
        id: "white",
        label: "⚪ Белый улей (Вайт)",
        theme: "white",
        shortChain: "Гамми → Спирит → Хани → Робо → Стик → Полар → Мама",
        order: [
          { name: "Gummy Bear", short: "Гамми" },
          { name: "Spirit Bear", short: "Спирит" },
          { name: "Honey Bee", short: "Хани" },
          { name: "Robo Bear", short: "Робо" },
          { name: "Stick Bug", short: "Стик" },
          { name: "Polar Bear", short: "Полар" },
          { name: "Mother Bear", short: "Мама" }
        ]
      }
    ]
  },
  flowers: {
    verifiedAt: "2026-01",
    intro: "Где лучше всего собирать цветы нужного оттенка для квестов Бисмаса (гайд на цветочки). Знак «>» показывает приоритет поля слева направо.",
    items: [
      { icon: "❤️", name: "Scarlet", swatch: "#EF4444", fields: "Pepper Patch" },
      { icon: "🔴", name: "Red", swatch: "#DC2626", fields: "Pepper Patch, Strawberry" },
      { icon: "🟠", name: "Marigold", swatch: "#F97316", fields: "Sunflower" },
      { icon: "🟡", name: "Yellow", swatch: "#EAB308", fields: "Sunflower" },
      { icon: "💜", name: "Periwinkle", swatch: "#8B5CF6", fields: "Hive Hub > Stump" },
      { icon: "🟣", name: "Violet", swatch: "#A855F7", fields: "Clover > Hive Hub" },
      { icon: "🩵", name: "Cyan", swatch: "#38BDF8", fields: "Pumpkin Patch" },
      { icon: "🩷", name: "Pink", swatch: "#F472B6", fields: "Strawberry" },
      { icon: "🤍", name: "White", swatch: "#F8FAFC", fields: "Dandelion" },
      { icon: "🩶", name: "Grey", swatch: "#94A3B8", fields: "Pumpkin Patch" }
    ]
  }
};

// === Справочник квестовых NPC (вехи наград, советы и счётчик прогресса) ===
const NPC_QUESTS = [
  // --- Сюжетные / конечные линейки ---
  {
    id: "black_bear",
    name: "Black Bear",
    ruName: "Чёрный медведь",
    icon: "🐻",
    group: "story",
    groupLabel: "Сюжет • 75 квестов",
    location: "Стартовая зона (у ульев)",
    unlock: "0 пчёл",
    totalQuests: 75,
    maxTrack: 75,
    repeatableAfter: true,
    milestones: [
      { at: 20, text: "Серебряное и золотое яйца в ранней линейке" },
      { at: 55, text: "Diamond Egg (нужен для Diamond Mask — не тратить!)" },
      { at: 75, text: "Mythic Egg (финал сюжетки «Mythic in the Making», далее повторяемые квесты)" }
    ],
    tip: "По гайду прогрессии обязательно дойди минимум до <strong>Diamond Egg</strong> и не трать его на раннем этапе — оно нужно на Diamond Mask.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Black_Bear",
    internalLink: { type: "progression", subTab: "roadmap", label: "📈 План развития" }
  },
  {
    id: "mother_bear",
    name: "Mother Bear",
    ruName: "Мама-медведь",
    icon: "🧸",
    group: "story",
    groupLabel: "Сюжет • 16 квестов",
    location: "У Sunflower Field (стартовая зона)",
    unlock: "0 пчёл",
    totalQuests: 16,
    maxTrack: 16,
    milestones: [
      { at: 12, text: "Star Egg (сохрани до получения всех одарённых от Basic до Legendary)" },
      { at: 16, text: "Star Treat (финал «Family Final» — первый бесплатный Star Treat)" }
    ],
    tip: "Линейка завязана на прокачку уровней пчёл (Bond / Treats). <strong>Star Egg не трать рано</strong> — прибереги его вместе со Star Egg от Panda Bear под SSA.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Mother_Bear",
    internalLink: { type: "progression", subTab: "roadmap", label: "⭐ Совет по Star Eggs" }
  },
  {
    id: "panda_bear",
    name: "Panda Bear",
    ruName: "Панда-медведь",
    icon: "🐼",
    group: "story",
    groupLabel: "Сюжет • 20 квестов",
    location: "У Bamboo Field (зона 5 пчёл)",
    unlock: "5 пчёл",
    totalQuests: 20,
    maxTrack: 20,
    milestones: [
      { at: 10, text: "Боевые квесты на жуков и Ant Challenge (Silver / Gold Egg)" },
      { at: 15, text: "Star Egg в линейке Ant Challenge (сохрани до SSA!)" },
      { at: 20, text: "Star Treat (финал боевой линейки)" }
    ],
    tip: "Обязательная линейка ради второго <strong>Star Egg</strong> и <strong>Star Treat</strong>. Удобно совмещать с прокачкой Ant Amulet и убийством мобов.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Panda_Bear",
    internalLink: { type: "progression", subTab: "roadmap", label: "⭐ Совет по Star Eggs" }
  },
  {
    id: "science_bear",
    name: "Science Bear",
    ruName: "Учёный медведь",
    icon: "🔬",
    group: "story",
    groupLabel: "Сюжет • 31 квест",
    location: "Зона 10 пчёл (рядом с Pineapple Patch)",
    unlock: "10 пчёл",
    totalQuests: 31,
    maxTrack: 31,
    milestones: [
      { at: 21, text: "1-й Translator (Переводчик) — отдаём Bucko Bee" },
      { at: 26, text: "2-й Translator — отдаём Stick Bug" },
      { at: 31, text: "3-й Translator — отдаём Riley Bee (макс. Science Enhancement)" }
    ],
    tip: "Каждый квест навсегда даёт стак <strong>Science Enhancement (+25% Convert Rate)</strong>. Если попался тяжёлый квест на красные бусты — временно поставь пару красных пчёл и потом убери.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Science_Bear",
    internalLink: { type: "progression", subTab: "roadmap", label: "🗣️ Порядок переводчиков" }
  },
  {
    id: "spirit_bear",
    name: "Spirit Bear",
    ruName: "Спирит-медведь",
    icon: "🌸",
    group: "story",
    groupLabel: "Сюжет • 30 квестов",
    location: "Зона 35 пчёл (у Petal Shop)",
    unlock: "35 пчёл",
    totalQuests: 30,
    maxTrack: 30,
    milestones: [
      { at: 10, text: "1-й Spirit Petal → крафтим Petal Belt (после Diamond Mask)" },
      { at: 20, text: "2-й Spirit Petal → донатим в Wind Shrine на Windy Bee" },
      { at: 30, text: "3-й Spirit Petal → Petal Wand (финал линейки)" }
    ],
    tip: "Делай минимум до <strong>двух лепестков</strong>. Перед донатом 2-го лепестка заранее кидай Cloud Vials в Wind Shrine — благосклонность (Favor) копится заранее.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Spirit_Bear",
    internalLink: { type: "craft_goal", id: "petal_belt", label: "🌸 Трекер: Petal Belt" }
  },
  {
    id: "dapper_bear",
    name: "Dapper Bear",
    ruName: "Даппер-медведь",
    icon: "🎩",
    group: "story",
    groupLabel: "Сюжет • Биквипы",
    location: "Dapper Bear's Shop (зона 10 пчёл)",
    unlock: "10 пчёл",
    totalQuests: 15,
    maxTrack: 15,
    milestones: [
      { at: 5, text: "Первые доп. слоты под биквипы, плантаторы и воски" },
      { at: 10, text: "Расширение Beequip Case и редкие воски / Smoothies" },
      { at: 15, text: "Максимальные слоты под биквипы и эндгейм-награды" }
    ],
    tip: "<strong>Обязателен на любом этапе:</strong> без открытых слотов под биквипы улей теряет огромную долю капасити, конверта и пыльцы. Закрывай параллельно с плантаторами.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Dapper_Bear",
    internalLink: { type: "farm_guide", section: "waxes", label: "🕯️ Гайд: Ваксы" }
  },
  {
    id: "onett",
    name: "Onett",
    ruName: "Онетт",
    icon: "⭐",
    group: "story",
    groupLabel: "Сюжет • 5 квестов",
    location: "Крыша Star Hall (зона 30 пчёл)",
    unlock: "30 пчёл",
    totalQuests: 5,
    maxTrack: 5,
    milestones: [
      { at: 1, text: "Star Journey 1 — стартовый длинный квест на токены и поля" },
      { at: 3, text: "Star Journey 3 — миллионы пыльцы и десятки тысяч токенов" },
      { at: 5, text: "Star Journey 5 — финальный Star Treat" }
    ],
    tip: "Не гонись за закрытием любой ценой: квесты Onett занимают очень много времени, их удобно закрывать фоном в мид-/лейт-гейме, а не тормозить ради них прогресс.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Onett"
  },

  // --- Бесконечные квесты ---
  {
    id: "polar_bear",
    name: "Polar Bear",
    ruName: "Полярный медведь",
    icon: "🐻‍❄️",
    group: "infinite",
    groupLabel: "Бесконечные • Энергия",
    location: "Зона 15 пчёл (между Pumpkin и Cactus)",
    unlock: "15 пчёл",
    totalQuests: null,
    targetTrack: 100,
    maxTrack: 10000,
    unitLabel: "Polar Power",
    milestones: [
      { at: 50, text: "50 Polar Power (+250% Bee Energy — заметно реже спят пчёлы)" },
      { at: 100, text: "100 Polar Power (+500% Bee Energy — комфорт на длинных бустах)" },
      { at: 250, text: "250+ Polar Power (комфортный эндгейм, лимита нет)" }
    ],
    tip: "Каждый квест даёт <strong>+1 Polar Power (+5% к энергии пчёл)</strong>. Лимита нет — держи включённым сбор квестов Полара на макросе постоянно.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Polar_Bear"
  },
  {
    id: "brown_bear",
    name: "Brown Bear",
    ruName: "Бурый медведь",
    icon: "🧸",
    group: "infinite",
    groupLabel: "Бесконечные • КД 1 ч",
    location: "У Clover Field (стартовая зона)",
    unlock: "0 пчёл",
    totalQuests: null,
    targetTrack: 300,
    maxTrack: 10000,
    milestones: [
      { at: 25, text: "25 квестов — Silver Egg + регулярные Royal Jelly / билеты" },
      { at: 50, text: "50 квестов — Gold Egg" },
      { at: 75, text: "75 квестов — Diamond Egg (поможет для Diamond Mask)" },
      { at: 100, text: "100 квестов — Mythic Egg" },
      { at: 300, text: "300 квестов — скин Brown Cub Buddy" }
    ],
    tip: "Откат между заданиями — <strong>1 час</strong> (зависит от надетых баффов/макроса). Хороший стабильный источник билетов, Royal Jelly, яиц и редких вех на дистанции.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Brown_Bear"
  },
  {
    id: "bucko_bee",
    name: "Bucko Bee",
    ruName: "Бако Би",
    icon: "🔵",
    group: "infinite",
    groupLabel: "Бесконечные • Синий",
    theme: "blue",
    location: "Blue HQ (зона 5 пчёл)",
    unlock: "Translator от Science Bear",
    totalQuests: null,
    targetTrack: 250,
    maxTrack: 10000,
    craftMilestoneKey: "bucko_quests",
    milestones: [
      { at: 50, text: "50 квестов — стабильный фарм Blue Extracts и старт прогресса" },
      { at: 150, text: "150 квестов — больше половины пути до Tide Popper" },
      { at: 250, text: "250 квестов — открывается покупка Tide Popper!" }
    ],
    tip: "Отдавай Бако <strong>1-й переводчик</strong>. Счётчик здесь напрямую синхронизирован с целью <strong>Tide Popper</strong> в трекере крафта.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Bucko_Bee",
    internalLink: { type: "craft_goal", id: "tide_popper", label: "🌊 Трекер: Tide Popper" }
  },
  {
    id: "riley_bee",
    name: "Riley Bee",
    ruName: "Райли Би",
    icon: "🔴",
    group: "infinite",
    groupLabel: "Бесконечные • Красный",
    theme: "red",
    location: "Red HQ (зона 15 пчёл)",
    unlock: "Translator от Science Bear",
    totalQuests: null,
    targetTrack: 250,
    maxTrack: 10000,
    craftMilestoneKey: "riley_quests",
    milestones: [
      { at: 50, text: "50 квестов — стабильный фарм Red Extracts и Stingers по вехам" },
      { at: 150, text: "150 квестов — больше половины пути до Dark Scythe" },
      { at: 250, text: "250 квестов — открывается покупка Dark Scythe!" }
    ],
    tip: "Счётчик напрямую синхронизирован с целью <strong>Dark Scythe</strong> в трекере крафта. Если планируешь переход в Красный — копи квесты Райли заранее.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Riley_Bee",
    internalLink: { type: "craft_goal", id: "dark_scythe", label: "🔥 Трекер: Dark Scythe" }
  },

  // --- Особые и ивентовые NPC ---
  {
    id: "robo_bear",
    name: "Robo Bear",
    ruName: "Робо-медведь",
    icon: "🤖",
    group: "special",
    groupLabel: "Особый • RBC / Drives",
    location: "Зона 30 пчёл (рядом с Rose Field)",
    unlock: "Починка: 4 Drives (White, Red, Blue, Glitched)",
    totalQuests: null,
    targetTrack: 25,
    maxTrack: 25,
    unitLabel: "макс. раунд RBC",
    milestones: [
      { at: 10, text: "10-й раунд RBC — Bronze / Silver Cog Amulet и первые Drives" },
      { at: 20, text: "20-й раунд RBC — Gold / Diamond Cog Amulet и Digital Bee" },
      { at: 25, text: "25-й раунд RBC — Supreme Cog Amulet и максимум Drives" }
    ],
    tip: "После починки выдаёт бесплатный Robo Pass раз в 22 часа и запускает <strong>Robo Bear Challenge</strong>. Главный источник Drives для Digital Bee и Cog Amulet.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Robo_Bear",
    internalLink: { type: "challenge", id: "rbc", label: "🤖 Гайд по RBC" }
  },
  {
    id: "stick_bug",
    name: "Stick Bug",
    ruName: "Палочник",
    icon: "🦗",
    group: "special",
    groupLabel: "Особый • Челлендж",
    theme: "green",
    location: "Вершина гигантского гриба (у Mushroom Field)",
    unlock: "Translator от Science Bear",
    totalQuests: null,
    milestones: [
      { text: "Бесплатный запуск Stick Bug Challenge раз в 36 часов (или за 50 Tickets)" },
      { text: "Выдаёт Stick Bug Amulet (Bronze → Diamond) и редкие награды за высокий счёт" },
      { text: "Участвует в Бисмас-квестах и даёт важный бафф подарка для Красного улья" }
    ],
    tip: "Рекомендуется отдавать Палочнику <strong>2-й переводчик</strong> — без своего запуска тяжело ловить амулет и закрывать квесты на Stick Nymphs / Stick Bug.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Stick_Bug"
  },
  {
    id: "gummy_bear",
    name: "Gummy Bear",
    ruName: "Гамми-медведь",
    icon: "🍬",
    group: "special",
    groupLabel: "Особый • Goo / Белый",
    theme: "white",
    location: "Gummy Bear's Lair (через Gummy Bee в зоне 20 пчёл)",
    unlock: "Gumdrop на платформе у Gummy Bee + Gummy Mask (для полного доступа)",
    totalQuests: null,
    milestones: [
      { text: "В логове покупаются Gummy Mask, Gummy Boots и Gummyballer" },
      { text: "Выдаёт Goo-квесты, Glue Dispenser (бесплатный клей раз в 22 часа) и Бисмас-квест" },
      { text: "Приоритетный подарок №1 на Бисмасе для Белого улья (и №4 для Синего)" }
    ],
    tip: "Обязательно забирай ежедневный клей из <strong>Glue Dispenser</strong> в логове Гамми — это один из главных бесплатных источников Glue на всю игру.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Gummy_Bear",
    internalLink: { type: "craft_goal", id: "gummy_mask", label: "🍬 Трекер: Gummy Mask" }
  },
  {
    id: "bee_bear",
    name: "Bee Bear",
    ruName: "Би-медведь (Бисмас)",
    icon: "🎄",
    group: "special",
    groupLabel: "Ивент • Бисмас",
    location: "Стартовая зона (возле Ёлки во время Бисмаса)",
    unlock: "Только во время зимнего ивента Beesmas",
    totalQuests: null,
    milestones: [
      { text: "Основная цепочка праздничных квестов Бисмаса (награды: Snowflakes, Gingerbread Bears, биквипы)" },
      { text: "Открывает Bee Bear's Catalog с лимитированными наборами (Turpentine, Wax, Smoothies, яйца)" },
      { text: "Финальные квесты дают праздничный Cub Buddy / эксклюзивный скин и подарки" }
    ],
    tip: "Всю подготовку, приоритет подарков по цвету пыльцы и поля для квестов на цветочки смотри во вкладке <strong>«🎄 Бисмас»</strong>.",
    wikiUrl: "https://bee-swarm-simulator.fandom.com/wiki/Bee_Bear",
    internalLink: { type: "beesmas", subTab: "prep", label: "🎄 Раздел Бисмас" }
  }
];

// === Таймеры пасеки (значения взяты строго из MEMOS и данных проекта) ===
const TIMERS = [
  // По часам (type: "clock")
  {
    id: "puffshrooms",
    type: "clock",
    label: "Пафшрумы (Puffshrooms)",
    icon: "🍄",
    minutes: [15, 45],
    note: "Спавнятся на сервере каждые полчаса: в xx:15 и xx:45"
  },
  {
    id: "mondo_chick",
    type: "clock",
    label: "Mondo Chick",
    icon: "🐥",
    minutes: [0],
    activeMin: 15,
    note: "Спавнится каждый час в xx:00, исчезает через 15 минут"
  },

  // Боссы и мобы (type: "cooldown", viciousBonus: true → -15% с Gifted Vicious Bee)
  {
    id: "king_beetle",
    type: "cooldown",
    label: "King Beetle",
    icon: "🪲",
    durationMin: 24 * 60,
    viciousBonus: true,
    note: "Базовый откат: 24ч"
  },
  {
    id: "coconut_crab",
    type: "cooldown",
    label: "Coconut Crab",
    icon: "🦀",
    durationMin: 36 * 60,
    viciousBonus: true,
    note: "Базовый откат: 36ч"
  },
  {
    id: "tunnel_bear",
    type: "cooldown",
    label: "Tunnel Bear",
    icon: "🐻",
    durationMin: 48 * 60,
    viciousBonus: true,
    note: "Базовый откат: 48ч"
  },
  {
    id: "stump_snail",
    type: "cooldown",
    label: "Stump Snail",
    icon: "🐌",
    durationMin: 96 * 60,
    viciousBonus: true,
    note: "Базовый откат: 96ч"
  },
  {
    id: "werewolf",
    type: "cooldown",
    label: "Werewolf",
    icon: "🐺",
    durationMin: 60,
    viciousBonus: true,
    note: "Из раздела Фарм (Glue): каждый час"
  },

  // Активности, диспенсеры и плантаторы (type: "cooldown")
  {
    id: "wind_shrine",
    type: "cooldown",
    label: "Донат в Wind Shrine",
    icon: "🌬️",
    durationMin: 60,
    note: "Кулдаун между донатами — 1 час"
  },
  {
    id: "brown_bear_quest",
    type: "cooldown",
    label: "Квест Brown Bear",
    icon: "🧸",
    durationMin: 60,
    note: "Откат между заданиями — 1 час"
  },
  {
    id: "glue_dispenser",
    type: "cooldown",
    label: "Glue Dispenser",
    icon: "🧴",
    durationMin: 22 * 60,
    note: "Логово Gummy Bear — каждые 22 часа"
  },
  {
    id: "robo_pass",
    type: "cooldown",
    label: "Бесплатный Robo Pass",
    icon: "🤖",
    durationMin: 22 * 60,
    note: "У Robo Bear — раз в 22 часа"
  },
  {
    id: "stick_bug_challenge",
    type: "cooldown",
    label: "Stick Bug Challenge",
    icon: "🦗",
    durationMin: 36 * 60,
    note: "Бесплатный запуск — раз в 36 часов"
  },
  {
    id: "gingerbread_house",
    type: "cooldown",
    label: "Gingerbread House",
    icon: "🏠",
    durationMin: 120,
    note: "Бисмас — сбор раз в 2 часа"
  },
  {
    id: "neonberries_chain",
    type: "cooldown",
    label: "Цепочка на Neonberries",
    icon: "🧪",
    durationMin: 7 * 24 * 60,
    note: "Pesticide Planter: Stump → Mountain Top → Coconut (КД 7 дней)"
  },
  {
    id: "candy_stump_glue",
    type: "cooldown",
    label: "Candy Planter ×3 на Stump",
    icon: "🍬",
    durationMin: 7 * 24 * 60,
    note: "Гарантированно 10 Glue (КД ~7 дней)"
  },
  {
    id: "plastic_smoothie",
    type: "cooldown",
    label: "Plastic Planter → Smoothie",
    icon: "🥤",
    durationMin: 36 * 24 * 60,
    note: "Super Smoothie на любом поле (КД ~36 дней)"
  }
];

// === Сводка текущего обновления (вкладка «📋 Обновление», заполняется вручную) ===
// Как обновлять:
// 1. Поменяй title и status: "announced" (Анонс) | "active" (Идёт) | "ended" (Завершено).
// 2. Укажи даты в формате "ГГГГ-ММ-ДД" (startDate / endDate) и verifiedAt ("ГГГГ-ММ" или "ГГГГ-ММ-ДД").
//    Пустые строки не отображаются. При необходимости задай ptrWarning (предупреждение о тестовом сервере).
// 3. Заполни summary (краткий итог на 2–3 строки) и секции sections:
//    - В added / changed / removed пункты можно задавать объектом { title, group, text, images? }
//      (title — короткий заголовок из самого текста, group — тема для подзаголовка) или строкой.
//    - В notes — обычный короткий список строк без сворачивания.
//    Пустые секции скрываются автоматически; если пусты все, выводится заглушка.
// 4. При необходимости добавь galleries (галереи скриншотов), rewards (сворачиваемые списки наград/паков),
//    links ({ label, hash }), images ({ src: "img/...", alt, caption }) и sources ({ label, url: "https://..." }).
// 5. После правки проверь страницу с ?check=1 в адресе (validate.js проверит status, даты, title/group, картинки и hash-ссылки).
//
// ПРИМЕР ЗАПОЛНЕННОЙ ЗАПИСИ (не используется в данных — только образец формата):
// const UPDATE_INFO_EXAMPLE = {
//   title: "Beesmas 2026",
//   status: "active",
//   startDate: "2026-12-25",
//   endDate: "2027-01-31",
//   verifiedAt: "2026-12-26",
//   ptrWarning: "",
//   summary: "Краткое описание главного в обновлении (1–2 предложения).",
//   sections: {
//     added: [
//       {
//         title: "Новый квест / предмет",
//         group: "Ивент и магазин",
//         text: "Добавлен новый квест / предмет (проверено в игре).",
//         images: [
//           { src: "img/planters.webp", alt: "Схема плантаторов", caption: "Короткая подпись" }
//         ]
//       }
//     ],
//     changed: [
//       { title: "Изменение баланса", group: "Боссы", text: "Изменён баланс или механика." }
//     ],
//     removed: ["Убран временный ивентовый предмет"],
//     notes: ["Заметка: на что обратить внимание в первую очередь"]
//   },
//   links: [
//     { label: "🎄 Гайд и чек-лист Бисмаса", hash: "#beesmas" },
//     { label: "🛠️ Трекер крафта", hash: "#calc/craft/tide_popper" }
//   ],
//   images: [],
//   sources: [
//     { label: "BSS Wiki — Update History", url: "https://bee-swarm-simulator.fandom.com/wiki/Update_History" }
//   ]
// };
const UPDATE_INFO = {
  title: "Beesmas 2026",
  status: "announced",
  startDate: "",
  endDate: "", // заполнить, когда дату объявят
  verifiedAt: "",
  ptrWarning: "Тестовый сервер (PTR): скриншоты и параметры взяты с теста — до релиза в основной игре баланс и детали могут измениться.",
  summary: "Сводка PTR по Beesmas 2026: каталог Bee Bear и паки, награды квестов и подарков NPC, апгрейды RBC, ребаланс боссов и Hive Combos, поиск в Sticker Index, скрытые предметы и Gift Boxes.",
  sections: {
    added: [
      {
        title: "За разговор с Onett выдают бафф Honeyday.",
        group: "Ивент и магазин",
        text: "За разговор с Onett выдают бафф Honeyday."
      },
      {
        title: "Новый каталог Bee Bear (Beesmas Catalog)",
        group: "Ивент и магазин",
        text: "Новый каталог Bee Bear (Beesmas Catalog): Present, Slot Swappers, Bloom Shakers, Rune Shards, Snow Tiara, Toy Drum, Antlers, Turpentine, яйца до Gifted Mythic Egg, Star Treat, 50 Super Smoothies и скины.",
        images: [
          { src: "img/update-beesmas-catalog.webp", alt: "Новый каталог Bee Bear (Beesmas 2026)", caption: "Каталог Bee Bear (клик для зума)" }
        ]
      },
      {
        title: "4 новых Бисмас-пака (400 / 800 / 1 700 / 4 500 Robux)",
        group: "Ивент и магазин",
        text: "4 новых Бисмас-пака (400 / 800 / 1 700 / 4 500 Robux, лимит 1 на аккаунт) — подробный состав вынесен в блок «Новые Бисмас-паки (Robux)» ниже.",
        images: [
          { src: "img/update-packs-frosty-lion.webp", alt: "Бисмас-паки: Lion's Royal Riches (800 R$) и Frosty's Fun Pack (400 R$)", caption: "Lion's Royal Riches и Frosty's Fun Pack" },
          { src: "img/update-packs-starlight-mythic.webp", alt: "Бисмас-паки: Merry Mythic Megabundle (4500 R$) и Snowy Starlight Special (1700 R$)", caption: "Merry Mythic и Snowy Starlight" }
        ]
      },
      {
        title: "2 новых лимитированных скина на улей (Black Crowned и Hex Trim)",
        group: "Ивент и магазин",
        text: "2 новых лимитированных скина на улей (+10 000 Capacity и 5 билетов в стеке): Black Crowned (источник «???») и Hex Trim (за все 4 Special Offers Beesmas 2026).",
        images: [
          { src: "img/update-skin-black-crowned.webp", alt: "Карточка скина Black Crowned Hive Skin", caption: "Black Crowned Hive Skin" },
          { src: "img/update-skin-hex-trim.webp", alt: "Карточка скина Hex Trim Hive Skin", caption: "Hex Trim Hive Skin" }
        ]
      },
      {
        title: "Поиск по Sticker Index и слоты Looking For / Trading",
        group: "Интерфейс",
        text: "Поиск по Sticker Index и Hive Stickers + слоты Looking For / Trading над головой (Display Looking For) и кнопка Post in Chat.",
        images: [
          { src: "img/update-sticker-trade-ui.webp", alt: "Окно Sticker Index с поиском и слотами Looking For / Trading", caption: "Sticker Index: поиск и LF / Trading" },
          { src: "img/update-sticker-overhead.webp", alt: "Отображение Looking For и Trading над головой игрока", caption: "Looking For / Trading над головой" },
          { src: "img/update-sticker-search.webp", alt: "Строка поиска в индексе стикеров Hive Stickers", caption: "Поиск в Hive Stickers" }
        ]
      },
      {
        title: "Предупреждение (Yes / No) перед сдачей квеста со стикерами",
        group: "Интерфейс",
        text: "Предупреждение (Yes / No) перед сдачей квеста, который забирает стикеры.",
        images: [
          { src: "img/update-sticker-quest-warning.webp", alt: "Окно предупреждения перед сдачей квеста со стикерами", caption: "Окно подтверждения (Yes / No)" }
        ]
      },
      {
        title: "Предпросмотр 3D-модельки Cub Buddy и скина улья в индексе",
        group: "Интерфейс",
        text: "Предпросмотр 3D-модельки при нажатии на Cub Buddy или скин улья прямо в индексе.",
        images: [
          { src: "img/update-preview-hive.webp", alt: "3D-предпросмотр скина Black Crowned Hive Skin из индекса", caption: "3D-моделька скина улья" },
          { src: "img/update-preview-cub.webp", alt: "3D-предпросмотр модельки Cub Buddy в индексе", caption: "3D-моделька Cub Buddy" }
        ]
      },
      {
        title: "Все 5 скрытых предметов на карте",
        group: "Секреты и карта",
        text: "Все 5 скрытых предметов на карте: 1) под пандусом в локации за 30 пчёл; 2) под ёлкой; 3) на вершине ёлки; 4) у входа в испытание муравьёв; 5) на вершине магазина с блендером.",
        images: [
          { src: "img/update-hidden-30bee-ramp.webp", alt: "Скрытый предмет под пандусом в локации за 30 пчёл", caption: "#1: под пандусом (30 пчёл)" },
          { src: "img/update-hidden-tree.webp", alt: "Скрытые предметы у ёлки (под ёлкой и на вершине ёлки)", caption: "#2–3: под ёлкой и на вершине" },
          { src: "img/update-hidden-ant-entrance.webp", alt: "Скрытый предмет у входа в испытание муравьёв", caption: "#4: у входа в Ant Challenge" },
          { src: "img/update-hidden-blender-roof.webp", alt: "Скрытый предмет на вершине магазина с блендером", caption: "#5: на крыше блендера" }
        ]
      },
      {
        title: "Wind Shrine: одноразовый донат Slot Swapper (+5 Rune Shards)",
        group: "Секреты и карта",
        text: "Wind Shrine: одноразовый донат Slot Swapper с бейджем Hive Combos активирует все аномалии (ветры x10: Sunflower, Rose, Bamboo) и выдаёт +5 Rune Shards.",
        images: [
          { src: "img/update-shrine-slot-swapper.webp", alt: "Активация аномалий, ветров x10 и +5 Rune Shards за донат Slot Swapper в Wind Shrine", caption: "Ветры x10 и +5 Rune Shards" }
        ]
      },
      {
        title: "Сбежавшие муравьи (Escaped Ant) у подарка за 8 квестов",
        group: "Секреты и карта",
        text: "Сбежавшие муравьи (Escaped Ant) появляются каждые 2 часа рядом с подарком за 8 квестов.",
        images: [
          { src: "img/update-escaped-ants.webp", alt: "Сбежавшие муравьи Escaped Ant у подарка за 8 квестов", caption: "Escaped Ant у подарка №8" }
        ]
      },
      {
        title: "King Beetle: новый дроп и статы King Beetle Amulet",
        group: "Боссы и амулеты",
        text: "King Beetle: новый дроп (Bloom Shakers, Rune Shards) и новые статы King Beetle Amulet (например, +1 Max Blue Boost Stacks).",
        images: [
          { src: "img/update-king-beetle-amulet.webp", alt: "Дроп и новый амулет King Beetle Amulet с +1 Max Blue Boost Stacks", caption: "Дроп и амулет (+1 Blue Boost)" }
        ]
      },
      {
        title: "5 новых апгрейдов в Robo Bear Challenge (RBC)",
        group: "Robo Bear Challenge",
        text: "5 новых апгрейдов в Robo Bear Challenge (RBC): [Virus], [DDoS], [Credit], [Monetize] и [Autocomplete] — полные статы вынесены в блок «Новые апгрейды в Robo Bear Challenge (RBC)» ниже.",
        images: [
          { src: "img/update-rbc-upgrades-1.webp", alt: "Новые апгрейды в Robo Bear Challenge: Virus, DDoS, Credit", caption: "RBC: Virus, DDoS и Credit" },
          { src: "img/update-rbc-monetize.webp", alt: "Новый апгрейд в Robo Bear Challenge: Monetize", caption: "RBC: Monetize (+1 Cog / комбо)" },
          { src: "img/update-rbc-autocomplete.webp", alt: "Новый апгрейд в Robo Bear Challenge: Autocomplete", caption: "RBC: Autocomplete (Hive Combo)" }
        ]
      }
    ],
    changed: [
      {
        title: "Snowbear: +5 000 HP за каждый уровень после 30-го",
        group: "Боссы",
        text: "Snowbear (Сноубир): HP больше не останавливается на 200 000 на 30-м уровне — по новой формуле Onett после 30-го уровня добавляется по +5 000 HP за каждый уровень."
      },
      {
        title: "King Beetle: новая фаза без полоски HP",
        group: "Боссы",
        text: "King Beetle (Королевский жук): появилась новая фаза — полностью пропадает полоска HP, и босс становится сильнее."
      },
      {
        title: "Tunnel Bear: 500 000 HP с сохранением урона",
        group: "Боссы",
        text: "Tunnel Bear (Туннельный медведь): похожая механика с 500 000 HP, причём снятое HP сохраняется между попытками (как у Stump Snail)."
      },
      {
        title: "Hive Combos: ребаланс комбо (пример «Unexpected Surprise»)",
        group: "Комбо и пчёлы",
        text: "Hive Combos (Комбо улья): Onett немного ребаланснул часть комбо (например, «Unexpected Surprise»: +20% Capacity и 0.5% шанс у бомб выдать Inspire) и сообщил, что продолжит дальше их менять.",
        images: [
          { src: "img/update-combo-rebalance.webp", alt: "Карточка комбо Unexpected Surprise после ребаланса", caption: "Комбо «Unexpected Surprise»" }
        ]
      }
    ],
    removed: [],
    notes: [
      "Подарочные коробки Бисмаса (Gift Boxes): в блоке «Где находятся подарки Бисмаса» ниже собраны скриншоты коробок №3–14 и №16 (подарка №15 пока нет).",
      "По текущему таймеру Бисмас заканчивается 1 марта 2027 (даты могут измениться до/после релиза).",
      "Это пока только часть изменений — сводка будет дополняться по мере выхода новых подробностей."
    ]
  },
  galleries: [
    {
      id: "gift_locations",
      tocLabel: "🎁 Подарки на карте",
      title: "🎁 Где находятся подарки Бисмаса (Gift Boxes)",
      subtitle: "Расположение коробок №3–14 и №16 (подарка №15 пока нет) — нажми на фото, чтобы приблизить",
      images: [
        { src: "img/update-gift-03.webp", alt: "Подарочная коробка Бисмаса №3", caption: "Подарок №3 (3 квеста)" },
        { src: "img/update-gift-04.webp", alt: "Подарочная коробка Бисмаса №4", caption: "Подарок №4 (4 квеста)" },
        { src: "img/update-gift-05.webp", alt: "Подарочная коробка Бисмаса №5", caption: "Подарок №5 (5 квестов)" },
        { src: "img/update-gift-06.webp", alt: "Подарочная коробка Бисмаса №6", caption: "Подарок №6 (6 квестов)" },
        { src: "img/update-gift-07.webp", alt: "Подарочная коробка Бисмаса №7", caption: "Подарок №7 (7 квестов)" },
        { src: "img/update-gift-08.webp", alt: "Подарочная коробка Бисмаса №8", caption: "Подарок №8 (8 квестов)" },
        { src: "img/update-gift-09.webp", alt: "Подарочная коробка Бисмаса №9", caption: "Подарок №9 (9 квестов)" },
        { src: "img/update-gift-10.webp", alt: "Подарочная коробка Бисмаса №10", caption: "Подарок №10 (10 квестов)" },
        { src: "img/update-gift-11.webp", alt: "Подарочная коробка Бисмаса №11", caption: "Подарок №11 (11 квестов)" },
        { src: "img/update-gift-12.webp", alt: "Подарочная коробка Бисмаса №12", caption: "Подарок №12 (12 квестов)" },
        { src: "img/update-gift-13.webp", alt: "Подарочная коробка Бисмаса №13", caption: "Подарок №13 (13 квестов)" },
        { src: "img/update-gift-14.webp", alt: "Подарочная коробка Бисмаса №14", caption: "Подарок №14 (14 квестов)" },
        { src: "img/update-gift-16.webp", alt: "Подарочная коробка Бисмаса №16", caption: "Подарок №16 (16 квестов)" }
      ]
    }
  ],
  rewards: [
    {
      id: "beesmas_packs",
      tocLabel: "🛍️ Бисмас-паки",
      title: "🛍️ Новые Бисмас-паки (Robux)",
      subtitle: "Лимит 1 на аккаунт, эксклюзивно для ивента Beesmas 2026",
      items: [
        {
          name: "Frosty's Fun Pack — 400 Robux",
          rewards: ["Gifted Frosty Bee Egg ×1", "Festive Bean ×3", "Ticket Voucher ×3", "Slot Swapper ×5", "Glitter ×25", "Enzymes ×25", "Snowflakes ×500"]
        },
        {
          name: "Lion's Royal Riches — 800 Robux",
          rewards: ["Gifted Lion Bee Egg ×1", "Toy Drum ×1", "Paper Angel ×1", "Super Smoothie ×5", "Festive Planter ×5", "Glue ×25", "Gingerbread Bear ×25", "Tickets ×500"]
        },
        {
          name: "Snowy Starlight Special — 1 700 Robux",
          rewards: ["Star Egg ×1", "Offline Voucher ×1", "Pinecone ×1", "Slot Swapper ×10", "Loaded Dice ×10", "Bloom Shaker ×25", "Glitter ×50", "Snowflakes ×1 000"]
        },
        {
          name: "Merry Mythic Megabundle — 4 500 Robux",
          rewards: ["Choose-A-Mythic Egg ×1", "Star Treat ×1", "Turpentine ×1", "Nectar Shower Vial ×10", "Rune Shards ×25", "Caustic & Swirled Wax ×25", "Gingerbread Bear ×100", "Tickets ×1 500"]
        }
      ]
    },
    {
      id: "rbc_upgrades",
      tocLabel: "🤖 Апгрейды RBC",
      title: "🤖 Новые апгрейды в Robo Bear Challenge (RBC)",
      subtitle: "5 новых апгрейдов с тестового сервера (PTR)",
      items: [
        {
          name: "[Virus] — 10 Cogs (до 3 ур.)",
          rewards: ["+1 Bee Attack", "+1% Critical Chance", "x0.9 Pollen"]
        },
        {
          name: "[DDoS] — 14 Cogs (макс. 1 ур.)",
          rewards: ["10% шанс у пчёл с бомбами бросить бомбу при атаке и сборе"]
        },
        {
          name: "[Credit] — 8 Cogs (до 3 ур.)",
          rewards: ["+4 Cogs за раунд (на 2 ур.)"]
        },
        {
          name: "[Monetize] — 10 Cogs (макс. 1 ур.)",
          rewards: ["+1 Cog за раунд за каждое активное Hive Combo"]
        },
        {
          name: "[Autocomplete] — 14 Cogs (макс. 1 ур.)",
          rewards: ["Один из вариантов пчелы всегда продолжает Hive Combo"]
        }
      ]
    },
    {
      id: "beesmas_quests",
      tocLabel: "🎄 Квесты NPC",
      title: "🎄 Награды за Бисмас-квесты NPC",
      subtitle: "15 квестов (PTR — до релиза награды могут измениться)",
      items: [
        {
          name: "Black Bear's Honey Wreath",
          rewards: ["Honey ×25 000", "Ticket ×5", "Field Dice ×3", "Royal Jelly ×1", "Snowflake ×10", "Xmas2026Tracker ×1"]
        },
        {
          name: "Mother Bear's Gingerbread House",
          rewards: ["Honey ×100 000", "Ticket ×5", "Honeysuckle ×5", "Neonberry ×5", "Gingerbread Bear ×1", "Xmas2026Tracker ×1"]
        },
        {
          name: "Brown Bear's Stockings",
          rewards: ["Honey ×3 000 000", "Ticket ×10", "Star Jelly ×1", "Slot-Swapper ×1", "Gingerbread Bear ×1", "Xmas2026Tracker ×1"]
        },
        {
          name: "Panda Bear's Snowbear",
          rewards: ["Honey ×500 000", "Ticket ×10", "Ant Pass ×1", "Loaded Dice ×1", "Stinger ×10", "Snowflake ×25", "Xmas2026Tracker ×1"]
        },
        {
          name: "Science Bear's Beesmas Lights",
          rewards: ["Honey ×5 759 599", "Ticket ×10", "Glue ×1", "Slot-Swapper ×1", "Neonberry ×10", "Snowflake ×25", "Xmas2026Tracker ×1"]
        },
        {
          name: "Polar Bear's Beesmas Feast",
          rewards: ["Honey ×25 000 000", "Ticket ×10", "White Balloon ×1", "Oil ×5", "Neonberry ×10", "Jelly Beans ×25", "Gingerbread Bear ×3", "Xmas2026Tracker ×1"]
        },
        {
          name: "Bucko Bee's Snow Machine",
          rewards: ["Honey ×250 000 000", "Ticket ×25", "Blue Extract ×10", "Comforting Vial ×1", "Swirled Wax ×1", "Snowglobe ×1", "Snowflake ×50", "Xmas2026Tracker ×1"]
        },
        {
          name: "Onett's Yard Art on The Lid",
          rewards: ["Honey ×500 000 000", "Ticket Voucher ×1", "Festive Planter ×1", "Slot-Swapper ×5", "Super Smoothie ×1", "Snowflake ×50", "Xmas2026Tracker ×1"]
        },
        {
          name: "Riley Bee's Honeyday Candles",
          rewards: ["Honey ×2 500 000 000", "Ticket ×25", "Red Extract ×10", "Invigorating Vial ×1", "Caustic Wax ×1", "Electric Candle ×1", "Gingerbread Bear ×5", "Xmas2026Tracker ×1"]
        },
        {
          name: "Stick Bug's Nymph Hats",
          rewards: ["Honey ×25 000 000 000", "Turpentine ×1", "Pinecone ×1", "Rune Shards ×5", "Ticket Planter ×5", "Loaded Dice ×5", "Swirled Wax ×5", "Gingerbread Bear ×10", "Xmas2026Tracker ×1"]
        },
        {
          name: "Dapper Bear's Samovar",
          rewards: ["Honey ×100 000 000", "Ticket Planter ×1", "Slot-Swapper ×1", "Nectar Shower Vial ×1", "Magic Bean ×5", "Snowflake ×25", "Xmas2026Tracker ×1"]
        },
        {
          name: "Robo Bear's Party Cake",
          rewards: ["Honey ×2 147 483 648", "Snowflake ×128", "Ticket ×64", "Neonberry ×32", "Hard Wax ×16", "Bloom Shaker ×8", "Rune Shards ×4", "Super Smoothie ×2", "Sweatband ×1", "Xmas2026Tracker ×1"]
        },
        {
          name: "Spirit Bear's Galentine's Shrine",
          rewards: ["Honey ×12 000 000 000", "Festive Planter ×1", "Pink Balloon ×3", "Soft Wax ×10", "Glitter ×10", "Bloom Shaker ×10", "Snowflake ×100", "Xmas2026Tracker ×1"]
        },
        {
          name: "Gummy Bear's Goo Years Beacon",
          rewards: ["Honey ×100 000 000 000", "Ticket ×100", "Glowering Gummy Bear ×1", "Candy Ring ×1", "Rune Shards ×10", "Festive Bean ×1", "Caustic Wax ×5", "Glue ×50", "Snowflake ×500", "Xmas2026Tracker ×1"]
        },
        {
          name: "Honey Bee's Honey Wreath?",
          rewards: ["Honey ×999 999 999", "Ticket ×99", "Treat ×999 999", "Slot-Swapper ×9", "Enzymes ×9", "Tropical Drink ×9", "Marshmallow Bee ×9", "Gingerbread Bear ×9", "Pink Shades ×1", "Conversion Boost ×6", "Xmas2026Tracker ×1"]
        }
      ]
    },
    {
      id: "present_rewards",
      tocLabel: "🎁 Подарки NPC",
      title: "🎁 Награды за подаренный Present каждому NPC",
      subtitle: "17 NPC (PTR — до релиза награды могут измениться)",
      items: [
        {
          name: "Black Bear",
          rewards: ["Snowflake ×25", "Royal Jelly ×3", "Black Balloon ×1", "Honey Jar", "Sunflower Field Boost ×3"]
        },
        {
          name: "Mother Bear",
          rewards: ["Gingerbread Bear ×3", "Jelly Beans ×15", "Stuffed Heart", "Dandelion Field Boost ×3"]
        },
        {
          name: "Brown Bear",
          rewards: ["Gingerbread Bear ×1", "Star Jelly ×1", "Royal Jelly", "Clover Field Boost ×3"]
        },
        {
          name: "Panda Bear",
          rewards: ["Snowflake ×25", "Ant Pass ×10", "Boxing Glove", "Bamboo Field Boost ×3"]
        },
        {
          name: "Science Bear",
          rewards: ["Snowflake ×25", "Atomic Treat ×1", "Loaded Dice ×1", "Conical Flask", "Pineapple Patch Boost ×3"]
        },
        {
          name: "Polar Bear",
          rewards: ["Snowflake ×25", "Oil ×3", "Bloom Shaker ×1", "Cast Iron Skillet", "Pumpkin Patch Boost ×3"]
        },
        {
          name: "Gifted Bucko Bee",
          rewards: ["Snowflake ×50", "Blue Extract ×10", "Comforting Vial ×1", "Snowman", "Blue Extract", "Blue Flower Field Boost ×3"]
        },
        {
          name: "Onett",
          rewards: ["Gingerbread Bear ×1", "Bloom Shaker ×3", "Loaded Dice ×1", "Candy Cane Reindeer", "Super Smoothie", "Mountain Top Field Boost ×3"]
        },
        {
          name: "Gifted Riley Bee",
          rewards: ["Gingerbread Bear ×1", "Red Extract ×10", "Invigorating Vial ×1", "Electric Candle", "Red Extract", "Rose Field Boost ×3"]
        },
        {
          name: "Dapper Bear",
          rewards: ["Ticket Planter ×2 (1 + 1)", "Beret ×1", "Potpourri", "Spider Field Boost ×3"]
        },
        {
          name: "Stick Bug",
          rewards: ["Gingerbread Bear ×3", "Black Balloon ×1", "Tropical Drink ×5", "Partridge In A Stick Bug"]
        },
        {
          name: "Robo Bear",
          rewards: ["Snowflake ×25", "Robo Pass ×5", "Oil ×3", "Digital Pet", "Cactus Field Boost ×3"]
        },
        {
          name: "Spirit Bear",
          rewards: ["Snowflake ×25", "Glitter ×3", "White Balloon ×1", "Memory Match"]
        },
        {
          name: "Gummy Bear",
          rewards: ["Robo Pass ×5", "Bloom Shaker ×5", "Gummy Globe", "Coconut Field Boost ×3"]
        },
        {
          name: "Honey Bee",
          rewards: ["Gingerbread Bear ×1", "Swirled Wax ×3", "Honeysuckle ×33", "Bag Of Honey", "Conversion Boost ×4", "Pine Tree Forest Boost ×3"]
        },
        {
          name: "Bubble Bee Man",
          rewards: ["Box-O-Frogs ×9", "Robo Pass ×4", "Brick ×2", "Buoyant Bee Jelly ×1", "Gingerbread Bear ×1", "Bread Clip", "Mushroom Field Boost ×4", "Blue Boost ×2"]
        },
        {
          name: "Sun Bear",
          rewards: ["Gingerbread Bear ×1", "Jelly Beans ×15", "Steering Wheel", "Clover Field Boost ×3"]
        }
      ]
    }
  ],
  links: [
    { label: "🎄 Гайд и чек-лист Бисмаса", hash: "#beesmas" },
    { label: "🤖 Гайд по RBC", hash: "#challenges/rbc" },
    { label: "✨ Hive Combos (PTR)", hash: "#hives/combos" }
  ],
  images: [],
  sources: []
};
