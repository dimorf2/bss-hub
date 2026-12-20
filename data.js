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
    image: "img/planters.webp"
  },
  {
    title: "Воск с плантаторов (Caustic & Swirled)",
    category: "Воск",
    description: "Связки «плантатор + поле» для гарантированного и частого дропа воска (КД ~36 дней).",
    image: "img/wax.webp"
  },
  {
    title: "Типы нектаров и поля",
    category: "Нектары",
    description: "Баффы всех 5 нектаров (Refreshing, Comforting, Satisfying, Motivating, Invigorating) и поля.",
    image: "img/nectars.webp"
  },
  {
    title: "Любимые угощения пчёл (Favorite Treats)",
    category: "Пчёлы",
    description: "Каким пчёлам какие фрукты/семечки давать для шанса на одарённость (семечки, клубника, ананас, черника).",
    image: "img/favorite-treats.webp"
  },
  {
    title: "Маршруты пафшрумов (Puffshroom Path Guide)",
    category: "Пафшрумы",
    description: "Карта переходов пафшрумов между полями (By JillyFesh).",
    image: "img/puffshroom-path.webp"
  },
  {
    title: "Настроение пчёл и поля (Bee Moods)",
    category: "Пчёлы",
    description: "Любимые и нелюбимые поля всех пчёл (Common, Rare, Epic, Legendary, Mythic, Event).",
    image: "img/bee-moods.webp"
  },
  {
    title: "Калькулятор прокачки пчёл (Bee Bond)",
    category: "Пчёлы",
    description: "Сколько бонда и мёда нужно на прокачку до 2–25 уровня (обычно, с Moon Amulet, Puppy Bee и с обоими).",
    image: "img/bee-bond.webp"
  }
];

// Ульи по цветам пыльцы (Синий, Красный, Белый)
const HIVES = [
  {
    id: "blue",
    label: "🔵 Синий улей",
    title: "Синий улей (Blue Hive)",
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
    ]
  },
  {
    id: "red",
    label: "🔴 Красный улей",
    title: "Красный улей (Red Hive)",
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

// Подраздел: Hive Combos (PTR, декабрь 2026)
// После выхода обновления добавляй конкретные связки в массив savedCombos
const HIVE_COMBOS = {
  status: "Public Test Realm • Декабрь 2026",
  warning: "Система находится в тестировании: Onett планирует ребалансить комбо (в том числе комбо с Inspire, которые назвал слишком сильными) и добавлять новые варианты. Не перестраивай основной улей до выхода обновления.",
  rules: [
    "На тестовом сервере обкатывается около <strong>125 разных комбо</strong> для синих, красных, белых и смешанных ульев.",
    "Чтобы активировать комбо, нужно расставить нужных пчёл в соседних слотах в <strong>определённой геометрической фигуре</strong> (например, буквой V или в линию).",
    "Часть комбо требует одарённых (<strong>Gifted</strong>) пчёл или конкретные мутации.",
    "Одна пчела может входить только в одно комбо, но в улье можно собрать сразу несколько комбо одновременно (на тестах собирали до ~9).",
    "Активные комбо подсвечиваются контуром на улье, а при попытке заменить нужную пчелу игра выдаёт предупреждение."
  ],
  bonusExamples: [
    "+1 к максимуму стаков Red/Blue Boost и Rage",
    "Уникальная мгновенная конверсия (Unique Instant Conversion)",
    "Спавн падающих звёзд (Shooting Stars) от тёмного огня или треугольников",
    "Дополнительные проки бомб, глобов и Inspire"
  ],
  slotSwapper: [
    "Новый предмет для перестановки двух пчёл в улье <strong>без потери уровня и мутаций</strong>.",
    "Способ получения в основной игре пока не объявлен."
  ],
  // Шаблон для заполнения после релиза — просто дописывай объекты сюда
  savedCombos: [
    {
      name: "Синий улей — связки появятся после релиза",
      hive: "Blue",
      pattern: "Фигура / слоты (TBD)",
      effect: "Бонус комбо появится после финального патча и ребаланса."
    },
    {
      name: "Красный улей — связки появятся после релиза",
      hive: "Red",
      pattern: "Фигура / слоты (TBD)",
      effect: "Бонус комбо появится после финального патча и ребаланса."
    },
    {
      name: "Белый улей — связки появятся после релиза",
      hive: "White",
      pattern: "Фигура / слоты (TBD)",
      effect: "Бонус комбо появится после финального патча и ребаланса."
    }
  ]
};

// Ротация буста по цветам пыльцы
const BOOST_ROTATIONS = [
  {
    id: "blue",
    label: "🔵 Синий буст",
    title: "Ротация буста — Синий улей",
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
  sunflower_seed: { name: "Sunflower Seed", icon: "🌻" }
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

// Цели на крафт (эндгейм-гир и плантаторы)
const CRAFT_GOALS = [
  {
    id: "tide_popper",
    name: "Tide Popper",
    icon: "🌊",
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
  {
    id: "coconut_belt",
    name: "Coconut Belt",
    icon: "🥥",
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
  {
    id: "gummy_boots",
    name: "Gummy Boots",
    icon: "🥾",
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
    id: "hydroponic_planter",
    name: "Hydroponic Planter",
    icon: "💧",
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
    keywords: "кубики дайсы филд дайс смус лоадед буст",
    bestShort: "Puffshrooms + плантаторы + Memory Match + крафт Smooth/Loaded Dice в Блендере",
    sources: [
      { tag: "🎲 Field Dice", text: "Массово падают с <strong>Puffshrooms</strong>, <strong>плантаторов</strong>, <strong>Memory Match</strong>, <strong>Mondo Chick</strong>, <strong>Coconut Crab</strong> и квестов Riley/Bucko." },
      { tag: "🧪 Smooth Dice (Блендер)", text: "<strong>3 Field Dice + 3 Soft Wax + 3 Whirligigs + 3 Oil</strong>." },
      { tag: "🧪 Loaded Dice (Блендер)", text: "<strong>3 Smooth Dice + 3 Hard Wax + 3 Oil + 1 Glue</strong> — лучший инструмент для гарантированного апгрейда нужного поля перед бустом." }
    ]
  }
];

// Короткие текстовые памятки
const MEMOS = [
  {
    title: "🍄 Пафшрумы (Puffshrooms)",
    items: [
      "Спавнятся на сервере сами каждые полчаса: в xx:15 и xx:45.",
      "С Rare+ падают Neonberries, с Mythic — гарантированный Turpentine."
    ]
  },
  {
    title: "🧪 Недельная цепочка на Neonberries",
    items: [
      "Вырасти Pesticide Planter до 100% строго в порядке:",
      "Stump Field → Mountain Top Field → Coconut Field",
      "Гарантированно даёт 25+ Neonberries. Кулдаун — 7 дней."
    ]
  },
  {
    title: "⏱️ Таймеры боссов и спавнов",
    items: [
      "King Beetle — 24ч | Coconut Crab — 36ч | Tunnel Bear — 48ч | Stump Snail — 96ч.",
      "Gifted Vicious Bee сокращает время респавна всех мобов и боссов на 15%.",
      "Mondo Chick: спавнится каждый час в xx:00 (исчезает через 15 минут).",
      "Vicious Bee (6 полей): Clover, Spider, Cactus, Rose, Mountain Top, Pepper."
    ]
  },
  {
    title: "🍓 Шансы на одарённость от фруктов",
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
    items: [
      "Синий: Comforting → Motivating → Satisfying → Refreshing",
      "Красный: Invigorating → Refreshing → Motivating → Satisfying",
      "Белый: Satisfying → Motivating → Comforting → Refreshing"
    ]
  },
  {
    title: "🪴 Скрытые бонусы плантаторов",
    items: [
      "Candy Planter 3 раза подряд на Stump Field → гарантированно 10 Glue (КД ~7 дней).",
      "Plastic Planter на любом поле → Super Smoothie (КД ~36 дней).",
      "Pesticide Planter (Stump → Mountain Top → Coconut) → 25+ Neonberries (КД 7 дней)."
    ]
  },
  {
    title: "⭐ Шпаргалка по SSA (Supreme Star Amulet)",
    items: [
      "Синий улей: Pop Star + Star Shower",
      "Красный улей: Scorching Star + Star Saw",
      "Белый улей: Gummy Star + Star Saw"
    ]
  },
  {
    title: "🌬️ Донат в Wind Shrine",
    items: [
      "Кулдаун между донатами — 1 час.",
      "Лучше всего для ветров перед бустом: Purple Potion, Cloud Vial, Field Dice, Star Jelly."
    ]
  }
];
