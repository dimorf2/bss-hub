// Каталог комбинаций улья (Hive Combos) для BSS Hub
// Полная база: 204 комбо (осевые координаты сот q, r; пчёлы, gifted-звёзды и мутации).
//
// ФОРМАТ ЗАПИСИ В COMBOS_DATA:
// {
//   id: "уникальный_slug",
//   order: 1,
//   name: "In-Game Combo Name",
//   category: ["Blue", "Bomb"],
//   effects: ["Описание эффекта"],
//   cells: [
//     { q: 0, r: 0, bee: "Basic", gifted: false, mutation: "" }
//   ],
//   verifiedAt: "2026-12"
// }
const COMBOS_DATA = [
  {
    "id": "forever_young",
    "order": 1,
    "name": "Forever Young",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Одарённые Basic Bee с мутацией на частоту способностей во время сбора бросают Inspire",
      "Вся пыльца уменьшается на четверть (x0.75)",
      "Inspire действует на четверть меньше",
      "Брошенные способности на четверть меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Diamond",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Basic",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Basic",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Baby",
        "gifted": true,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "boom_boom_boom_boom",
    "order": 2,
    "name": "Boom, Boom, Boom, Boom!!",
    "category": [
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "Бомбы собирают на 10% больше пыльцы",
      "+10% уникальной мгновенной переработки пыльцы от бомб",
      "Бомбы бросают свои маленькие копии"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Commander",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Buoyant",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Bomber",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 3,
        "r": -3,
        "bee": "Demo",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "puddle_buddies",
    "order": 3,
    "name": "Puddle Buddies",
    "category": [
      "Blue",
      "Convert & Capacity"
    ],
    "effects": [
      "На синих полях рюкзак вмещает на 10% больше",
      "+10% к синей пыльце"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 3,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "knock_on_wood",
    "order": 4,
    "name": "Knock On Wood",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Бомбы собирают на 10% больше пыльцы",
      "Если поймать кокос, на поле летит Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Carpenter",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "furry_friends",
    "order": 5,
    "name": "Furry Friends",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Ивентовые пчёлы собирают на 10% больше пыльцы",
      "Рюкзак вмещает на 10% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Tabby",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bear",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "wish_upon_a_mark",
    "order": 6,
    "name": "Wish Upon a Mark",
    "category": [
      "White",
      "Abilities & Buffs"
    ],
    "effects": [
      "+10% к белой пыльце",
      "Если простоять в метке 5 секунд, появится Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Cool",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Shocked",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 3,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "big_jug",
    "order": 7,
    "name": "Big Jug",
    "category": [
      "White",
      "Convert & Capacity"
    ],
    "effects": [
      "На белых полях рюкзак вмещает на 20% больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Carpenter",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "flower_power",
    "order": 8,
    "name": "Flower Power",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Bloom может вызвать Shooting Star, шанс растёт с уровнем Bloom"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Shy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Baby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Shy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "teddy_toss",
    "order": 9,
    "name": "Teddy Toss",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Bear Morph бросает Inspire"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Bear",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Exhausted",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Baby",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "furry_frenzy",
    "order": 10,
    "name": "Furry Frenzy",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Buzz Bomb с шансом 20% бросает ещё одну Buzz Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bear",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "frisbee_team",
    "order": 11,
    "name": "Frisbee Team",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Blue Boost с шансом 20% бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "big_snowman",
    "order": 12,
    "name": "Big Snowman",
    "category": [
      "Blue",
      "Convert & Capacity"
    ],
    "effects": [
      "На синих полях рюкзак вмещает на 20% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Frosty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Frosty",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "hateful_heart",
    "order": 13,
    "name": "Hateful Heart",
    "category": [
      "Red",
      "Convert & Capacity"
    ],
    "effects": [
      "На красных полях рюкзак вмещает на 20% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "battle_momentum",
    "order": 14,
    "name": "Battle Momentum",
    "category": [
      "Attack",
      "Abilities & Buffs"
    ],
    "effects": [
      "Каждый стак Haste ускоряет атаку пчёл на 2%"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "jugglers",
    "order": 15,
    "name": "Jugglers",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности отскакивают на 1 раз больше",
      "Fetch бросает на поле Buzz Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "detonation_team",
    "order": 16,
    "name": "Detonation Team",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Bomb Combo копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "honey_fountain",
    "order": 17,
    "name": "Honey Fountain",
    "category": [
      "White",
      "Convert & Capacity"
    ],
    "effects": [
      "Honey Mark при первом срабатывании бросает Honey Gift"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Carpenter",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "colors_of_the_world_unite",
    "order": 18,
    "name": "Colors Of The World Unite",
    "category": [
      "Blue",
      "Red",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Red Pulse и Blue Pulse бросают ещё по Colorless Pulse",
      "+25% пыльцы от Pulse",
      "+25% мгновенной переработки пыльцы от Pulse"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Crimson",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Cobalt",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "hot_air_balloon",
    "order": 19,
    "name": "Hot Air Balloon",
    "category": [
      "Blue",
      "Red",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "Каждые 5 секунд шарики над огнём бросают Buzz Bomb",
      "Шарик улья перерабатывает пыльцу в 1.2 раза быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Fire",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Fire",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_infants",
    "order": 20,
    "name": "The Infants",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Baby Love действует на 10% дольше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Baby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Tadpole",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Puppy",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_synthesizers",
    "order": 21,
    "name": "The Synthesizers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Melody действует на 20% дольше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Digital",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "triangle_trap",
    "order": 22,
    "name": "Triangle Trap",
    "category": [
      "White",
      "Attack"
    ],
    "effects": [
      "Враги, попавшие в Triangulate, получают Impale"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Vicious",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "pyronado",
    "order": 23,
    "name": "Pyronado",
    "category": [
      "Red",
      "Bomb"
    ],
    "effects": [
      "Огонь, задетый Tornado, бросает Red Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Windy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Spicy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "explosively_cool",
    "order": 24,
    "name": "Explosively Cool",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Blue Boost с шансом 10% бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "call_of_the_pride",
    "order": 25,
    "name": "Call of The Pride",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Scratch заставляет каждую Lion Bee бросить Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Tabby",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "sprout_slayers",
    "order": 26,
    "name": "Sprout Slayers",
    "category": [
      "Attack"
    ],
    "effects": [
      "Пчёлы сами собирают на 10% больше пыльцы",
      "Пчёлы разбивают ростки в 2 раза быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Riley",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Looker",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "i_want_my_honey_and_i_want_it_now",
    "order": 27,
    "name": "I Want My Honey And I Want It Now",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Токены дают на 10% больше мёда",
      "Пыльца перерабатывается в 1.2 раза быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Honey",
        "gifted": true,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Diamond",
        "gifted": true,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": "Convert Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Gummy",
        "gifted": true,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fighter_jet",
    "order": 28,
    "name": "Fighter Jet",
    "category": [
      "White",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+10% к белой пыльце",
      "На белых полях рюкзак вмещает на 10% больше",
      "+10% уникальной мгновенной переработки пыльцы",
      "Triangulate бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Precise",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Commander",
        "gifted": true,
        "mutation": "Movespeed"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "trampoline",
    "order": 29,
    "name": "Trampoline",
    "category": [
      "White",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности 1 раз отскакивают от края поля",
      "Triangulate собирает на 10% больше пыльцы",
      "Брошенные способности отскакивают от Triangulate"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "true_blue",
    "order": 30,
    "name": "True Blue",
    "category": [
      "Blue",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+10% к синей пыльце",
      "Blue Bomb собирает на 10% больше пыльцы",
      "На синих полях рюкзак вмещает на 10% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Frosty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Diamond",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bubblegum_grenades",
    "order": 31,
    "name": "Bubblegum Grenades",
    "category": [
      "Blue",
      "White",
      "Bomb",
      "Attack",
      "Convert & Capacity"
    ],
    "effects": [
      "+5% мёда от Goo",
      "Пузырь, лопнувший на Goo, впитывает его и становится сильнее: собирает больше пыльцы, бросает Buzz Bomb+ и бьёт врагов рядом"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Gummy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "buzzble_buddies",
    "order": 32,
    "name": "Buzzble Buddies",
    "category": [
      "Blue",
      "Bomb"
    ],
    "effects": [
      "Пузыри с шансом 5% бросают Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "red_faction",
    "order": 33,
    "name": "Red Faction",
    "category": [
      "Red",
      "Abilities & Buffs"
    ],
    "effects": [
      "Red Boost копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Rad",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Riley",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Precise",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "static_fur",
    "order": 34,
    "name": "Static Fur",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Пчёлы сами собирают на 25% больше пыльцы",
      "+25% мгновенной переработки пыльцы, которую собирают пчёлы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Basic",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "quick_converters",
    "order": 35,
    "name": "Quick Converters",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Пыльца перерабатывается в 1.1 раза быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Brave",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bloat_buddies",
    "order": 36,
    "name": "Bloat Buddies",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Рюкзак вмещает на 20% больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "viscous_bee",
    "order": 37,
    "name": "Viscous Bee",
    "category": [
      "Blue",
      "White",
      "Bomb",
      "Attack",
      "Convert & Capacity"
    ],
    "effects": [
      "Синие пчёлы получают +1 к атаке",
      "Honey Mark бросает Blue Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Vicious",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": "Attack"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "money_mark",
    "order": 38,
    "name": "Money Mark",
    "category": [
      "White",
      "Convert & Capacity"
    ],
    "effects": [
      "Pollen Mark при первом срабатывании бросает Honey Gift"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_non_chalanters",
    "order": 39,
    "name": "The Non-Chalanters",
    "category": [
      "Blue",
      "Abilities & Buffs"
    ],
    "effects": [
      "Blue Boost копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "hot_potato",
    "order": 40,
    "name": "Hot Potato",
    "category": [
      "Red",
      "Bomb"
    ],
    "effects": [
      "Fuzz Bomb бросает Inferno"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Fire",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "ray_of_light",
    "order": 41,
    "name": "Ray Of Light",
    "category": [
      "Attack"
    ],
    "effects": [
      "Beamstorm полностью опыляет цветы, по которым бьёт"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Photon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_observed",
    "order": 42,
    "name": "The Observed",
    "category": [
      "Attack"
    ],
    "effects": [
      "Криты на 10% сильнее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_defenders",
    "order": 43,
    "name": "The Defenders",
    "category": [
      "Attack"
    ],
    "effects": [
      "Редкие пчёлы получают +2 к атаке"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "peekaboo",
    "order": 44,
    "name": "Peekaboo",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Baby Love бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Baby",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "traffic_jam",
    "order": 45,
    "name": "Traffic Jam",
    "category": [
      "Attack"
    ],
    "effects": [
      "Rage копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Rage",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "boundary_bouncers",
    "order": 46,
    "name": "Boundary Bouncers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности 1 раз отскакивают от края поля",
      "Брошенные способности собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Carpenter",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_pluckers",
    "order": 47,
    "name": "The Pluckers",
    "category": [
      "Blue",
      "Abilities & Buffs"
    ],
    "effects": [
      "Пузыри собирают на 10% больше пыльцы",
      "Если поймать лепесток Bloom, на поле появится пузырь"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "super_rangers",
    "order": 48,
    "name": "Super Rangers",
    "category": [
      "Blue",
      "Red",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Photon Bee получает способность Colorless Pulse",
      "Colorless Pulse бросает Red Pulse и Blue Pulse",
      "+25% мгновенной переработки пыльцы от Pulse"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Crimson",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Photon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Cobalt",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "big_brothers",
    "order": 49,
    "name": "Big Brothers",
    "category": [
      "Attack"
    ],
    "effects": [
      "+10% ко всей пыльце",
      "Пчёлы атакуют на 10% сильнее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Baby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Brave",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "feel_the_force",
    "order": 50,
    "name": "Feel The Force",
    "category": [
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "Бомбы собирают на 25% больше пыльцы",
      "+25% уникальной мгновенной переработки пыльцы от бомб"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bomber",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_kindlers",
    "order": 51,
    "name": "The Kindlers",
    "category": [
      "Red",
      "Abilities & Buffs"
    ],
    "effects": [
      "Если поймать лепесток Bloom, с шансом 50% на поле загорится огонь"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Fire",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "white_out",
    "order": 52,
    "name": "White Out",
    "category": [
      "White",
      "Bomb",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "+20% уникальной мгновенной переработки пыльцы от Triangulate",
      "+20% уникальной мгновенной переработки пыльцы от бомб",
      "Если поймать брошенную бомбу, с шансом 5% на поле летит White Boost"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": "Instant Conversion"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Instant Conversion"
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": "Instant Conversion"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "out_of_reach",
    "order": 53,
    "name": "Out Of Reach",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности собирают на 25% больше пыльцы",
      "Token Link больше не собирает токены",
      "Token Link бросает Buzz Bomb+ два раза"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Rage",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Exhausted",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Shocked",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fertile_fields",
    "order": 54,
    "name": "Fertile Fields",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Field Boost копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Festive",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 3,
        "r": -3,
        "bee": "Bear",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "double_time",
    "order": 55,
    "name": "Double Time",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Любой токен способности с шансом 10% бросает свою копию",
      "Токены способностей живут в 2 раза меньше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Digital",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Looker",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "reaction_time",
    "order": 56,
    "name": "Reaction Time",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Рюкзак вмещает в 1.25 раза больше",
      "Токены способностей живут в 2 раза меньше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Looker",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bucko",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Hasty",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "shuriken_shards",
    "order": 57,
    "name": "Shuriken Shards",
    "category": [
      "Blue",
      "Bomb"
    ],
    "effects": [
      "Если лопнуть пузырь Petal Shuriken или Tidal Wave, на поле летит Blue Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bubble",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Ninja",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "cayennester",
    "order": 58,
    "name": "Cayennester",
    "category": [
      "Red",
      "Convert & Capacity"
    ],
    "effects": [
      "На красных полях рюкзак вмещает в 1.1 раза больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Spicy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Spicy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tough_crowd",
    "order": 59,
    "name": "Tough Crowd",
    "category": [
      "Attack",
      "Abilities & Buffs"
    ],
    "effects": [
      "Focus с шансом 20% бросает Rage"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Rage",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "microboosters",
    "order": 60,
    "name": "Microboosters",
    "category": [
      "General"
    ],
    "effects": [
      "+5% ко всей пыльце"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bumble_buddies",
    "order": 61,
    "name": "Bumble Buddies",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Рюкзак вмещает на 10% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "sillies",
    "order": 62,
    "name": "Sillies",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Рюкзак вмещает на 25% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tnt_time",
    "order": 63,
    "name": "TNT Time",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Бомбы собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "red_handed",
    "order": 64,
    "name": "Red Handed",
    "category": [
      "Red",
      "Convert & Capacity"
    ],
    "effects": [
      "На красных полях рюкзак вмещает на 20% больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "degunkulation",
    "order": 65,
    "name": "Degunkulation",
    "category": [
      "White"
    ],
    "effects": [
      "+10% к белой пыльце",
      "Triangulate впитывает Goo и собирает в 1.1-2 раза больше пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Honey",
        "gifted": true,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "on_the_mark",
    "order": 66,
    "name": "On The Mark",
    "category": [
      "Blue",
      "White",
      "Bomb"
    ],
    "effects": [
      "Если попасть по метке Petal Shuriken, Gummyball или Tidal Wave, на поле летит Buzz Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_accelerators",
    "order": 67,
    "name": "The Accelerators",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Каждый стак Color Boost даёт ещё +10% к пыльце своего цвета",
      "Color Boost действует в 2 раза меньше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Rad",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Cool",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fleeting_tune",
    "order": 68,
    "name": "Fleeting Tune",
    "category": [
      "Attack",
      "Abilities & Buffs"
    ],
    "effects": [
      "Melody усиливает криты ещё на 50%",
      "Melody действует в 2 раза меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_overclockers",
    "order": 69,
    "name": "The Overclockers",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Копии способностей от Digital Bee собирают в 2 раза больше пыльцы",
      "+50% уникальной мгновенной переработки пыльцы от копий способностей",
      "Токены копий живут в 2 раза меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Digital",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Hasty",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "aphid_hunters",
    "order": 70,
    "name": "Aphid Hunters",
    "category": [
      "Attack"
    ],
    "effects": [
      "Пчёлы атакуют на 5% сильнее",
      "Пчёлы бьют тлю в 2 раза сильнее",
      "Из тли выпадает Stinger"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bet_it_all_on_boosts",
    "order": 71,
    "name": "Bet It All On Boosts",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Color Boost копится на 3 стака больше",
      "Color Boost действует в 2 раза меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Honey",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Riley",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bucko",
        "gifted": true,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fleeting_focus",
    "order": 72,
    "name": "Fleeting Focus",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Focus копится на 2 стака больше",
      "Focus действует в 2 раза меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Looker",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Baby",
        "gifted": false,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_sprinters",
    "order": 73,
    "name": "The Sprinters",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Haste копится на 2 стака больше",
      "Haste действует в 2 раза меньше"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Hasty",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Shy",
        "gifted": false,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tenuous_collaboration",
    "order": 74,
    "name": "Tenuous Collaboration",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Каждый стак Color Boost даёт +1% ко всей пыльце",
      "Color Boost действует на четверть меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Riley",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "boosted_bombs",
    "order": 75,
    "name": "Boosted Bombs",
    "category": [
      "Blue",
      "Red",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Бомбы собирают на 10% больше пыльцы",
      "Buzz Bomb с шансом 25-75% бросает Red Boost или Blue Boost (чем выше уровень пчёл, тем выше шанс)"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Bucko",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Riley",
        "gifted": false,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "balloon_barrage",
    "order": 76,
    "name": "Balloon Barrage",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Бомбы собирают на 10% больше пыльцы",
      "Брошенные способности собирают на 10% больше пыльцы",
      "Если попасть Tidal Wave по шарику, он всегда бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "malice",
    "order": 77,
    "name": "Malice",
    "category": [
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+25% уникальной мгновенной переработки пыльцы от бомб"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vicious",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "rare_squad",
    "order": 78,
    "name": "Rare Squad",
    "category": [
      "General"
    ],
    "effects": [
      "Редкие пчёлы собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": -2,
        "r": 1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "epic_squad",
    "order": 79,
    "name": "Epic Squad",
    "category": [
      "General"
    ],
    "effects": [
      "Эпические пчёлы собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": -2,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Riley",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "legendary_squad",
    "order": 80,
    "name": "Legendary Squad",
    "category": [
      "General"
    ],
    "effects": [
      "Легендарные пчёлы собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": -2,
        "r": 1,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Baby",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Carpenter",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "basic_squad",
    "order": 81,
    "name": "Basic Squad",
    "category": [
      "General"
    ],
    "effects": [
      "Basic Bee собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": -2,
        "r": 1,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "gummy_force",
    "order": 82,
    "name": "Gummy Force",
    "category": [
      "White",
      "Bomb",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "+5% мёда от Goo",
      "Бомбы бросают Glob"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Gummy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Precise",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Commander",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Bomber",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_radicals",
    "order": 83,
    "name": "The Radicals",
    "category": [
      "Red",
      "Abilities & Buffs"
    ],
    "effects": [
      "Red Boost копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Riley",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "meal_replacement",
    "order": 84,
    "name": "Meal Replacement",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Satisfying Nectar копится на 5% быстрее"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rad",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "brilliant_blend",
    "order": 85,
    "name": "Brilliant Blend",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Motivating Nectar копится на 5% быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Commander",
        "gifted": false,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "sleepy_time_tea",
    "order": 86,
    "name": "Sleepy-Time Tea",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Comforting Nectar копится на 5% быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Baby",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "nectar_of_the_gods",
    "order": 87,
    "name": "Nectar Of The Gods",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Все нектары копятся на 5% быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Shy",
        "gifted": true,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": "Convert Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "king_of_fighters",
    "order": 88,
    "name": "King Of Fighters",
    "category": [
      "Attack"
    ],
    "effects": [
      "Все пчёлы получают +1 к атаке"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": true,
        "mutation": "Attack"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rage",
        "gifted": true,
        "mutation": "Attack"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Brave",
        "gifted": true,
        "mutation": "Attack"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "red_team_go",
    "order": 89,
    "name": "Red Team Go!",
    "category": [
      "Red"
    ],
    "effects": [
      "+15% к красной пыльце"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Riley",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "rest_azured",
    "order": 90,
    "name": "Rest Azured",
    "category": [
      "Blue",
      "Bomb"
    ],
    "effects": [
      "+10% к синей пыльце",
      "Blue Bomb собирает на 10% больше пыльцы",
      "Пчёлы получают на 10% больше энергии"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Ninja",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "spelunky_pup",
    "order": 91,
    "name": "Spelunky Pup",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Puppy Love бросает угощения (Treat)"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "petals_in_the_wind",
    "order": 92,
    "name": "Petals in the Wind",
    "category": [
      "White",
      "Abilities & Buffs"
    ],
    "effects": [
      "Bloom с шансом от 5% до 75% бросает White Boost, шанс растёт с уровнем Bloom"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Windy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "natural_disaster",
    "order": 93,
    "name": "Natural Disaster",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Tornado бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Windy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "brilliant_bombs",
    "order": 94,
    "name": "Brilliant Bombs",
    "category": [
      "Blue",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+10% к синей пыльце",
      "Бомбы собирают на 10% больше пыльцы",
      "Honey Gift бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Demo",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bucko",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "flames_of_fury",
    "order": 95,
    "name": "Flames of Fury",
    "category": [
      "Red",
      "Attack"
    ],
    "effects": [
      "Огонь собирает на 10% больше пыльцы",
      "Inferno бросает Rage",
      "Каждый стак Rage даёт +10% к пыльце от огня"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Spicy",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Rage",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Spicy",
        "gifted": true,
        "mutation": "Critical Chance"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "pentamarks",
    "order": 96,
    "name": "Pentamarks",
    "category": [
      "White",
      "Abilities & Buffs"
    ],
    "effects": [
      "Метки собирают на 5% больше пыльцы",
      "Если в Triangulate попали 5 меток и больше, появится Shooting Star"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Hasty",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "frog_s_farewell",
    "order": 97,
    "name": "Frog's Farewell",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Пузыри собирают на 10% больше пыльцы",
      "Бомбы собирают на 10% больше пыльцы",
      "Лягушка, исчезая, бросает Blue Bomb+",
      "Одарённая лягушка, исчезая, с шансом 5% бросает Inspire"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bomber",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "greyscale",
    "order": 98,
    "name": "Greyscale",
    "category": [
      "White",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+10% к белой пыльце",
      "На белых полях рюкзак вмещает на 10% больше",
      "Бомбы собирают на 10% больше пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bullies",
    "order": 99,
    "name": "Bullies",
    "category": [
      "Bomb",
      "Attack",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Бомбы собирают в 1.2 раза больше пыльцы",
      "+10% уникальной мгновенной переработки пыльцы",
      "Пчёлы атакуют на 10% сильнее",
      "Baby Love действует на 25% меньше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Rascal",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Baby",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": "Attack"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "yellow_magic_orchestra",
    "order": 100,
    "name": "Yellow Magic Orchestra",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Пока действует Melody, токены дают на 25% больше мёда",
      "Melody с шансом 25% бросает Honey Gift"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "walk_on_the_wild_side",
    "order": 101,
    "name": "Walk On The Wild Side",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Рюкзак вмещает в 1.2 раза больше",
      "Каждый стак Haste умножает всю пыльцу на 1.05",
      "Haste действует в 2 раза меньше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Spicy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Vicious",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 2,
        "bee": "Ninja",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "epic_jugglers",
    "order": 102,
    "name": "Epic Jugglers",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности собирают на 10% больше пыльцы",
      "+10% уникальной мгновенной переработки пыльцы от брошенных способностей",
      "Эпические пчёлы используют способности в 2 раза чаще",
      "Эпические пчёлы сразу бросают способности, а не оставляют токены"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Commander",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Frosty",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 3,
        "bee": "Shocked",
        "gifted": false,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "gotta_go_fast",
    "order": 103,
    "name": "Gotta Go Fast",
    "category": [
      "Attack"
    ],
    "effects": [
      "Пчёлы летают на 1% быстрее",
      "Пчёлы атакуют на 5% быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Ninja",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Movespeed"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "blitzkrieg_pop",
    "order": 104,
    "name": "Blitzkrieg Pop",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Haste бросает Buzz Bomb",
      "Haste выпускает на поле пузырь"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Precise",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": "Movespeed"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fast_fetchers",
    "order": 105,
    "name": "Fast Fetchers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности собирают на 50% больше пыльцы",
      "Брошенные способности летят на 25% быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Puppy",
        "gifted": false,
        "mutation": "Movespeed"
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": "Movespeed"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tiny_dancers",
    "order": 106,
    "name": "Tiny Dancers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности собирают на 50% больше пыльцы",
      "Брошенные способности на 40% меньше по размеру"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Precise",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Baby",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "rascal_traps",
    "order": 107,
    "name": "Rascal Traps",
    "category": [
      "Red",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности 1 раз отскакивают от края поля",
      "Red Bomb собирает на 10% больше пыльцы",
      "Bloom бросает Red Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "dazzling_drain",
    "order": 108,
    "name": "Dazzling Drain",
    "category": [
      "Blue",
      "Bomb",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Пыльца перерабатывается в 1.05 раза быстрее",
      "Diamond Drain бросает 3 Blue Bomb+",
      "Diamond Drain бросает 3 Buzz Bomb+",
      "Diamond Drain бросает 3 Inspire"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Buoyant",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Vector",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 3,
        "r": 0,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fleeting_marks",
    "order": 109,
    "name": "Fleeting Marks",
    "category": [
      "White",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Pollen Mark копится на 2 стака больше",
      "Honey Mark копится на 2 стака больше",
      "Pollen Mark и Honey Mark держатся на четверть меньше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Precise",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Hasty",
        "gifted": true,
        "mutation": "Movespeed"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Movespeed"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "loose_tooth",
    "order": 110,
    "name": "Loose Tooth",
    "category": [
      "Attack"
    ],
    "effects": [
      "Lion Bee получает +1 к атаке",
      "Lion Bee при атаке иногда бросает Stinger (чем выше уровень пчелы, тем чаще)"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Shocked",
        "gifted": false,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Critical Chance"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "extra_oomphers",
    "order": 111,
    "name": "Extra Oomphers",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Бомбы собирают на 25% больше пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Rascal",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Ninja",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Frosty",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "liquid_gold",
    "order": 112,
    "name": "Liquid Gold",
    "category": [
      "Blue",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности 1 раз отскакивают от края поля",
      "Золотые пузыри бросают Honey Gift"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Tadpole",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "leafy_landmines",
    "order": 113,
    "name": "Leafy Landmines",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Листья бросают Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "blue_barrage",
    "order": 114,
    "name": "Blue Barrage",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Бомбы собирают на 10% больше пыльцы",
      "Blue Bomb собирает на 10% больше пыльцы",
      "Шарик, в который попала брошенная способность, бросает Blue Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "instant_gratification",
    "order": 115,
    "name": "Instant Gratification",
    "category": [
      "White",
      "Convert & Capacity"
    ],
    "effects": [
      "+10% к белой пыльце",
      "+10% уникальной мгновенной переработки пыльцы",
      "Мгновенная переработка даёт на 10% больше мёда"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Precise",
        "gifted": true,
        "mutation": "Instant Conversion"
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Honey",
        "gifted": true,
        "mutation": "Instant Conversion"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Instant Conversion"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Demon",
        "gifted": true,
        "mutation": "Instant Conversion"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "normies",
    "order": 116,
    "name": "Normies",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "+10% ко всей пыльце",
      "Рюкзак вмещает на 10% больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 3,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 4,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "forest_fire",
    "order": 117,
    "name": "Forest Fire",
    "category": [
      "Red",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Bear Morph даёт +25% уникальной мгновенной переработки пыльцы",
      "Bear Morph даёт +25% к пыльце от огня"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bear",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "hyper_pop",
    "order": 118,
    "name": "Hyper Pop",
    "category": [
      "Blue",
      "Abilities & Buffs"
    ],
    "effects": [
      "Пузыри собирают на 10% больше пыльцы",
      "Melody выпускает на поле 2 пузыря"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": "Energy"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Tadpole",
        "gifted": true,
        "mutation": "Energy"
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": true,
        "mutation": "Energy"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "melting_malice",
    "order": 119,
    "name": "Melting Malice",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "+20% уникальной мгновенной переработки пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "red_buds",
    "order": 120,
    "name": "Red Buds",
    "category": [
      "Red",
      "Abilities & Buffs"
    ],
    "effects": [
      "Bloom бросает Red Boost"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rad",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Riley",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "blue_buds",
    "order": 121,
    "name": "Blue Buds",
    "category": [
      "Blue",
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Bloom бросает Blue Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "blue_team_go",
    "order": 122,
    "name": "Blue Team Go!",
    "category": [
      "Blue"
    ],
    "effects": [
      "+15% к синей пыльце"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_undyed",
    "order": 123,
    "name": "The Undyed",
    "category": [
      "White"
    ],
    "effects": [
      "+10% к белой пыльце"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_handsome",
    "order": 124,
    "name": "The Handsome",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Honey Gift с шансом 75% бросает ещё один Honey Gift"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "red_riches",
    "order": 125,
    "name": "Red Riches",
    "category": [
      "Red",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "+10% к красной пыльце",
      "Токены дают на 10% больше мёда",
      "Honey Gift бросает Red Boost"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Riley",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "crystal_snowballs",
    "order": 126,
    "name": "Crystal Snowballs",
    "category": [
      "Blue",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "Пыльца перерабатывается на 10% быстрее",
      "+10% к синей пыльце",
      "Honey Gift бросает Blue Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Diamond",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Frosty",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "winds_of_wealth",
    "order": 127,
    "name": "Winds Of Wealth",
    "category": [
      "White",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Honey Gift бросает White Boost"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Windy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "hot_shot",
    "order": 128,
    "name": "Hot Shot",
    "category": [
      "Red",
      "Attack",
      "Convert & Capacity"
    ],
    "effects": [
      "Криты на 5% сильнее",
      "+15% уникальной мгновенной переработки красной пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Crimson",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Precise",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "prairie_dogs",
    "order": 129,
    "name": "Prairie Dogs",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Fetch бросает Focus"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tri_top_triad",
    "order": 130,
    "name": "Tri-Top Triad",
    "category": [
      "Blue",
      "Red",
      "White",
      "Abilities & Buffs"
    ],
    "effects": [
      "Triangulate вызывает Shooting Star за каждый Red Boost или Blue Boost, который в него попал"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bucko",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Riley",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "courage",
    "order": 131,
    "name": "Courage",
    "category": [
      "Attack"
    ],
    "effects": [
      "Brave Bee получает +4 к атаке"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "lucky_stars",
    "order": 132,
    "name": "Lucky Stars",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "+10% к удаче на добычу (Loot Luck)"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Baby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Festive",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "rock_star",
    "order": 133,
    "name": "Rock Star",
    "category": [
      "Attack",
      "Abilities & Buffs"
    ],
    "effects": [
      "Melody усиливает супер-криты на 25%",
      "Melody с шансом 50% вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Spicy",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Buoyant",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 1,
        "r": 2,
        "bee": "Music",
        "gifted": true,
        "mutation": "Critical Chance"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "baby_hate",
    "order": 134,
    "name": "Baby Hate",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Baby Love даёт +25% уникальной мгновенной переработки пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Baby",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demon",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "melting_point",
    "order": 135,
    "name": "Melting Point",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "+20% уникальной мгновенной переработки пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Frosty",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Demon",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "candlestack",
    "order": 136,
    "name": "Candlestack",
    "category": [
      "Red",
      "Bomb"
    ],
    "effects": [
      "Каждый стак Bomb Combo даёт +10% к пыльце от огня"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "better_off_alone",
    "order": 137,
    "name": "Better Off Alone",
    "category": [
      "Blue",
      "Red",
      "White",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "+5% ко всей пыльце, а также отдельно к красной, белой и синей",
      "Рюкзак вмещает на 5% больше",
      "Пыльца перерабатывается на 5% быстрее, в улье тоже",
      "+5% мёда в улье и от токенов",
      "+5% уникальной мгновенной переработки пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Demon",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "imploders",
    "order": 138,
    "name": "Imploders",
    "category": [
      "Blue",
      "Bomb"
    ],
    "effects": [
      "Бомбы собирают на 10% больше пыльцы",
      "Пузыри собирают на 10% больше пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tri_toss",
    "order": 139,
    "name": "Tri-Toss",
    "category": [
      "White",
      "Bomb"
    ],
    "effects": [
      "+10% к белой пыльце",
      "Buzz Bomb, попавшая в Triangulate, бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Commander",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "goo_unit",
    "order": 140,
    "name": "Goo Unit",
    "category": [
      "White",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "+5% мёда от Goo",
      "Токены дают на 5% больше мёда"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Gummy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bounce_brigade",
    "order": 141,
    "name": "Bounce Brigade",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности отскакивают на 2 раза больше",
      "Брошенные способности собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Precise",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bluems",
    "order": 142,
    "name": "Bluems",
    "category": [
      "Blue",
      "Abilities & Buffs"
    ],
    "effects": [
      "Bloom бросает Blue Boost"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Basic",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "honey_buds",
    "order": 143,
    "name": "Honey Buds",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Токены дают на 10% больше мёда",
      "Bloom бросает Honey Gift"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "duping_dippers",
    "order": 144,
    "name": "Duping Dippers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Пчела, которая пьёт из плантера, бросает одну из своих способностей"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Digital",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Basic",
        "gifted": false,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "cosmic_coconuts",
    "order": 145,
    "name": "Cosmic Coconuts",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Если поймать кокос, с шансом 50% появится Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Looker",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "lobbing_links",
    "order": 146,
    "name": "Lobbing Links",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Token Link бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Rage",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "blunter_gatherers",
    "order": 147,
    "name": "Blunter Gatherers",
    "category": [
      "Blue",
      "Attack"
    ],
    "effects": [
      "+10% к синей пыльце",
      "Пчёлы сами собирают на 10% больше пыльцы",
      "Синие пчёлы атакуют на 5% сильнее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Bubble",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "hive_hustle",
    "order": 148,
    "name": "Hive Hustle",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "В улье пыльца перерабатывается в 1.2 раза быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Honey",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Festive",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "chubby_cheeks",
    "order": 149,
    "name": "Chubby Cheeks",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Рюкзак вмещает на 25% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Bumble",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bumble",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Bumble",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "mischief_maker",
    "order": 150,
    "name": "Mischief Maker",
    "category": [
      "Red",
      "Bomb",
      "Attack",
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности отскакивают на 1 раз больше",
      "За каждого врага, побеждённого на поле, на поле летит Red Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "swift_scooper",
    "order": 151,
    "name": "Swift Scooper",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Инструмент собирает на 10% быстрее"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "crater_conversion",
    "order": 152,
    "name": "Crater Conversion",
    "category": [
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+50% уникальной мгновенной переработки пыльцы от Buzz Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Exhausted",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "myth_o_logy",
    "order": 153,
    "name": "Myth-O-Logy",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Рюкзак вмещает в 1.1 раза больше",
      "Мифическая пчела, создавая токен способности, с шансом 5% сразу бросает его копии"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Spicy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Precise",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "traitor",
    "order": 154,
    "name": "Traitor",
    "category": [
      "Blue",
      "Red",
      "Bomb"
    ],
    "effects": [
      "Пузыри с шансом 10% бросают Red Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Riley",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "tis_the_season",
    "order": 155,
    "name": "Tis The Season",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Festive Gift бросает снежинки (только на Beesmas)"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Frosty",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Festive",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Frosty",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Frosty",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "wish_upon_a_star",
    "order": 156,
    "name": "Wish Upon A Star",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Melody с шансом 25% вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Music",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Music",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "timmy_s_wish",
    "order": 157,
    "name": "Timmy's Wish",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Lion Bee во время сбора с шансом 10% вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "wishful_wealth",
    "order": 158,
    "name": "Wishful Wealth",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Honey Gift вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fervent_wish",
    "order": 159,
    "name": "Fervent Wish",
    "category": [
      "Red",
      "Abilities & Buffs"
    ],
    "effects": [
      "Dark Flame собирает на 10% больше пыльцы",
      "Dark Flame при появлении с шансом 5% вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Spicy",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Fire",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Diamond",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Spicy",
        "gifted": true,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "floating_wish",
    "order": 160,
    "name": "Floating Wish",
    "category": [
      "Blue",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Рюкзак вмещает на 10% больше",
      "Если попасть Tidal Wave по шарику, появится Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Buoyant",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Shocked",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Bumble",
        "gifted": true,
        "mutation": "Ability Rate"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Tadpole",
        "gifted": true,
        "mutation": "Ability Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "leader_s_wish",
    "order": 161,
    "name": "Leader's Wish",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Инструмент собирает в 1.2 раза больше пыльцы",
      "Каждый 40-й взмах инструментом вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Commander",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Bucko",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Riley",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "mythic_trio",
    "order": 162,
    "name": "Mythic Trio",
    "category": [
      "General"
    ],
    "effects": [
      "Мифические пчёлы собирают на 5% больше пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Spicy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "snowball_fighters",
    "order": 163,
    "name": "Snowball Fighters",
    "category": [
      "Blue",
      "Bomb"
    ],
    "effects": [
      "Blue Bomb с шансом 20% бросает ещё одну Blue Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Frosty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "molotovers",
    "order": 164,
    "name": "Molotovers",
    "category": [
      "Red",
      "Bomb"
    ],
    "effects": [
      "Red Bomb с шансом 20% бросает ещё одну Red Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Rascal",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "limit_breakers",
    "order": 165,
    "name": "Limit Breakers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Color Boost копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Windy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Diamond",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "locked_in",
    "order": 166,
    "name": "Locked In",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Focus копится на 1 стак больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Photon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Precise",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "flow_state",
    "order": 167,
    "name": "Flow State",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Focus действует на 10% дольше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Music",
        "gifted": true,
        "mutation": "Energy"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Commander",
        "gifted": true,
        "mutation": "Energy"
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Looker",
        "gifted": true,
        "mutation": "Energy"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "cat_nap",
    "order": 168,
    "name": "Cat Nap",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Tabby Bee собирает на 25% больше пыльцы",
      "Tabby Love бросает 2 Inspire"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Tabby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Exhausted",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Stubborn",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "detonation_marks",
    "order": 169,
    "name": "Detonation Marks",
    "category": [
      "White",
      "Bomb"
    ],
    "effects": [
      "Любая метка при первом срабатывании бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Carpenter",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_diligent",
    "order": 170,
    "name": "The Diligent",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "+50% уникальной мгновенной переработки пыльцы, которую собирают пчёлы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "getting_revenge",
    "order": 171,
    "name": "Getting Revenge",
    "category": [
      "Blue",
      "Red",
      "White",
      "Convert & Capacity"
    ],
    "effects": [
      "+15% к белой пыльце",
      "+15% к красной пыльце",
      "+5% уникальной мгновенной переработки пыльцы",
      "-30% к синей пыльце"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Precise",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "chain_of_command",
    "order": 172,
    "name": "Chain Of Command",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Token Link бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Commander",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Shocked",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Commander",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "anger_unmanagement",
    "order": 173,
    "name": "Anger Unmanagement",
    "category": [
      "Attack"
    ],
    "effects": [
      "Каждый стак Rage усиливает криты на 10%"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Rage",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Looker",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Rage",
        "gifted": false,
        "mutation": "Attack"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_furious",
    "order": 174,
    "name": "The Furious",
    "category": [
      "Attack"
    ],
    "effects": [
      "Каждый стак Rage даёт +1% к шансу супер-крита"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Precise",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Rage",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rage",
        "gifted": true,
        "mutation": "Critical Chance"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "secret_assault",
    "order": 175,
    "name": "Secret Assault",
    "category": [
      "Blue",
      "Bomb"
    ],
    "effects": [
      "Ninja Bee во время сбора с шансом 50% бросает Blue Bomb"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "unbelievable_bloat",
    "order": 176,
    "name": "Unbelievable Bloat",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Рюкзак вмещает на 20% больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "sensei_s_speed",
    "order": 177,
    "name": "Sensei's Speed",
    "category": [
      "Attack"
    ],
    "effects": [
      "Brave Bee атакует в 2 раза быстрее",
      "Brave Bee летает на 25% быстрее",
      "Brave Bee получает +2 к атаке"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Ninja",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "unexpected_surprise",
    "order": 178,
    "name": "Unexpected Surprise",
    "category": [
      "Bomb",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Рюкзак вмещает на 20% больше",
      "Бомбы с шансом 0.5% бросают Inspire"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": "Critical Chance"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": "Critical Chance"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Shocked",
        "gifted": true,
        "mutation": "Critical Chance"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "inciner_hate",
    "order": 179,
    "name": "Inciner-Hate",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "+20% уникальной мгновенной переработки пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Photon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "soda_sippers",
    "order": 180,
    "name": "Soda Sippers",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Refreshing Nectar копится на 5% быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": "Convert Rate"
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Convert Rate"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "pre_workout",
    "order": 181,
    "name": "Pre-Workout",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Invigorating Nectar копится на 5% быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rage",
        "gifted": false,
        "mutation": "Attack"
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Fuzzy",
        "gifted": false,
        "mutation": "Attack"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_main_event",
    "order": 182,
    "name": "The Main Event",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "Ивентовые пчёлы собирают в 1.05 раза больше пыльцы",
      "Пчёлы сами собирают в 1.05 раза больше пыльцы",
      "Рюкзак вмещает в 1.05 раза больше",
      "Пыльца перерабатывается в 1.05 раза быстрее"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Photon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Tabby",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Gummy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Festive",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Bear",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "bleached_boosters",
    "order": 183,
    "name": "Bleached Boosters",
    "category": [
      "White",
      "Bomb"
    ],
    "effects": [
      "Белая пыльца x1.05",
      "Бомбы собирают в 1.05 раза больше пыльцы",
      "На Coconut Field пыльцы в 1.05 раза больше"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Bomber",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Lion",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Baby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Carpenter",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "culling_polygons",
    "order": 184,
    "name": "Culling Polygons",
    "category": [
      "Blue",
      "Red",
      "White",
      "Bomb"
    ],
    "effects": [
      "Triangulate собирает на 20% больше пыльцы",
      "Огонь или пузырь, попавший в Triangulate, исчезает и бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Spicy",
        "gifted": false,
        "mutation": "Energy"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Vector",
        "gifted": false,
        "mutation": "Energy"
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bubble",
        "gifted": false,
        "mutation": "Energy"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "lobflation",
    "order": 185,
    "name": "Lobflation",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Рюкзак вмещает на 10% больше",
      "Брошенные способности на 25% больше"
    ],
    "cells": [
      {
        "q": 1,
        "r": -1,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "cool_catchers",
    "order": 186,
    "name": "Cool Catchers",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Брошенные способности отскакивают на 1 раз больше",
      "Брошенные способности на 10% больше",
      "Брошенные способности летят на 10% медленнее"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Frosty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 2,
        "bee": "Puppy",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "evapor_hate",
    "order": 187,
    "name": "Evapor-Hate",
    "category": [
      "Blue",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Каждый стак Blue Boost даёт +5% уникальной мгновенной переработки пыльцы"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Demon",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Bucko",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "fusion_bomb",
    "order": 188,
    "name": "Fusion Bomb",
    "category": [
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+20% уникальной мгновенной переработки пыльцы от бомб",
      "Бомбы собирают на 20% больше пыльцы"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Bubble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "lickity_split",
    "order": 189,
    "name": "Lickity Split",
    "category": [
      "Blue",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+25% уникальной мгновенной переработки пыльцы от бомб",
      "Лягушка, лизнувшая шарик, бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Tadpole",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 3,
        "r": 0,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "demo_derby",
    "order": 190,
    "name": "Demo Derby",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Haste бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "distraction",
    "order": 191,
    "name": "Distraction",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Focus бросает Buzz Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 2,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "brave_bomber",
    "order": 192,
    "name": "Brave Bomber",
    "category": [
      "Bomb"
    ],
    "effects": [
      "Brave Bee во время сбора бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "stuck_in_our_ways",
    "order": 193,
    "name": "Stuck In Our Ways",
    "category": [
      "White",
      "Bomb"
    ],
    "effects": [
      "Pollen Mark при первом срабатывании бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": 0,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "popular_pupil",
    "order": 194,
    "name": "Popular Pupil",
    "category": [
      "Blue",
      "Bomb",
      "Convert & Capacity"
    ],
    "effects": [
      "+20% мгновенной переработки пыльцы от Blue Bomb"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Cool",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -2,
        "bee": "Cobalt",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "my_mixtape",
    "order": 195,
    "name": "My Mixtape",
    "category": [
      "Red",
      "Abilities & Buffs"
    ],
    "effects": [
      "Melody с шансом 5% бросает Inferno"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Fire",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Spicy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "chain_of_stars",
    "order": 196,
    "name": "Chain Of Stars",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Inspire с шансом 25% вызывает Shooting Star"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Diamond",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Basic",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Photon",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Rad",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "happy_cat",
    "order": 197,
    "name": "Happy Cat",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Scratch опыляет цветы",
      "Scratch бросает Inspire"
    ],
    "cells": [
      {
        "q": -1,
        "r": 1,
        "bee": "Tabby",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Fuzzy",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Rascal",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "emboldening_song",
    "order": 198,
    "name": "Emboldening Song",
    "category": [
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "Пока действует Melody, рюкзак вмещает на 25% больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Bumble",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Buoyant",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 1,
        "bee": "Music",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "buzz_buds",
    "order": 199,
    "name": "Buzz Buds",
    "category": [
      "Bomb",
      "Abilities & Buffs"
    ],
    "effects": [
      "Bloom бросает Buzz Bomb+"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Demo",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "sip_of_life",
    "order": 200,
    "name": "Sip Of Life",
    "category": [
      "White",
      "Convert & Capacity",
      "Abilities & Buffs"
    ],
    "effects": [
      "+5% мёда от Goo",
      "Пчела, которая пьёт из плантера, с шансом 10% бросает Inspire"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Shy",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Gummy",
        "gifted": true,
        "mutation": "Gather Amount"
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Shy",
        "gifted": true,
        "mutation": "Gather Amount"
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "the_three_kings",
    "order": 201,
    "name": "The Three Kings",
    "category": [
      "Convert & Capacity"
    ],
    "effects": [
      "+10% ко всей пыльце",
      "Рюкзак вмещает на 10% больше"
    ],
    "cells": [
      {
        "q": 0,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 1,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "safari",
    "order": 202,
    "name": "Safari",
    "category": [
      "General"
    ],
    "effects": [
      "+10% ко всей пыльце"
    ],
    "cells": [
      {
        "q": -1,
        "r": 0,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Looker",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Shocked",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Lion",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "little_legion",
    "order": 203,
    "name": "Little Legion",
    "category": [
      "Attack"
    ],
    "effects": [
      "Все пчёлы получают +1 к атаке"
    ],
    "cells": [
      {
        "q": 0,
        "r": -1,
        "bee": "Hasty",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Brave",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 1,
        "bee": "Stubborn",
        "gifted": false,
        "mutation": ""
      },
      {
        "q": 1,
        "r": 0,
        "bee": "Bomber",
        "gifted": false,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  },
  {
    "id": "epic_winners",
    "order": 204,
    "name": "Epic Winners",
    "category": [
      "Abilities & Buffs"
    ],
    "effects": [
      "Эпические пчёлы во время сбора с шансом 5% бросают Inspire"
    ],
    "cells": [
      {
        "q": -2,
        "r": 1,
        "bee": "Frosty",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": -1,
        "r": 0,
        "bee": "Commander",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 0,
        "r": 0,
        "bee": "Honey",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 1,
        "r": -1,
        "bee": "Exhausted",
        "gifted": true,
        "mutation": ""
      },
      {
        "q": 2,
        "r": -1,
        "bee": "Rage",
        "gifted": true,
        "mutation": ""
      }
    ],
    "verifiedAt": "2026-12"
  }
];
